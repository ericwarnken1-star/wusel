import Foundation
import SwiftUI
import UserNotifications
import WatchConnectivity
import WatchKit
import WidgetKit

/// Merkt sich den letzten Stand vom iPhone und alles, was an der Uhr passiert ist, bis das iPhone es bestätigt.
@MainActor
final class Speicher: NSObject, ObservableObject {
    static let shared = Speicher()
    @Published private(set) var stand: Stand?
    @Published private(set) var offen: [Tat] = []
    @Published private(set) var rueck: Tat?   // lässt sich noch zurückholen und ist deshalb noch nicht raus
    private let ablage = UserDefaults.standard
    private var raus: Set<String> = []        // schon übergeben
    private var rueckUhr: Task<Void, Never>?
    private var endeUhr: Task<Void, Never>?
    private var probe = false

    var sicht: Stand? { stand?.mit(offen).dran(jetztMs()) }

    override init() {
        super.init()
        #if DEBUG
        if let p = Probe.stand { stand = p; probe = true; return }
        #endif
        stand = lies("stand")
        offen = lies("offen") ?? []
        raus = Set(ablage.stringArray(forKey: "raus") ?? [])
        if WCSession.isSupported() {
            WCSession.default.delegate = self
            WCSession.default.activate()
        }
        endeStellen()
    }

    private func lies<T: Decodable>(_ k: String) -> T? { ablage.data(forKey: k).flatMap { try? JSONDecoder().decode(T.self, from: $0) } }
    private func sichern() {
        guard !probe else { return }
        ablage.set(try? JSONEncoder().encode(stand), forKey: "stand")
        ablage.set(try? JSONEncoder().encode(offen), forKey: "offen")
        ablage.set(Array(raus), forKey: "raus")
    }

    // MARK: Vom iPhone

    private func neuerStand(_ json: String, _ at: Double?) {
        // Der Stand kommt auf zwei Wegen. Ein älterer, der unterwegs überholt wurde, zählt nicht mehr.
        if let at, at < ablage.double(forKey: "standAt") { return }
        guard let s = try? JSONDecoder().decode(Stand.self, from: Data(json.utf8)) else { return }
        if let at { ablage.set(at, forKey: "standAt") }
        stand = s
        if s.ab == true {
            offen = []; raus = []; rueck = nil; rueckUhr?.cancel()
        } else {
            let ok = Set(s.ok ?? []), alt = jetztMs() - 14 * 86_400_000
            offen.removeAll { ok.contains($0.id) || $0.at < alt }
            raus.formIntersection(offen.map(\.id))
        }
        sichern()
        endeStellen()
        #if DEBUG
        Probe.merke(json)
        Probe.tippe(self)
        #endif
    }

    // MARK: An der Uhr

    func tu(_ art: Tat.Art, _ auf: String, i: Int? = nil, t: String? = nil, s: Double? = nil) {
        abschicken()
        let tat = Tat(id: "u" + UUID().uuidString.prefix(12).lowercased(), art: art, at: jetztMs(), auf: auf, i: i, t: t, s: s)
        withAnimation(.snappy) { offen.append(tat) }
        sichern()
        // Abgehakt ist schnell mal aus Versehen: vier Sekunden Zeit, bevor es ans iPhone geht
        if art == .schritt || art == .fertig {
            WKInterfaceDevice.current().play(.success)
            withAnimation(.snappy) { rueck = tat }
            rueckUhr = Task { [weak self] in
                try? await Task.sleep(for: .seconds(4))
                if !Task.isCancelled { self?.abschicken() }
            }
        } else {
            WKInterfaceDevice.current().play(art == .start || art == .weiter ? .start : .stop)
            gib(tat)
        }
        endeStellen()
    }

    func zurueck() {
        guard let r = rueck else { return }
        rueckUhr?.cancel()
        withAnimation(.snappy) { offen.removeAll { $0.id == r.id }; rueck = nil }
        sichern()
        endeStellen()
    }

    /// Alles, was noch hier liegt, auf den Weg bringen. Auch beim Weglegen der Uhr, sonst ginge der letzte Haken erst beim nächsten Öffnen raus.
    func abschicken() {
        rueckUhr?.cancel()
        withAnimation(.snappy) { rueck = nil }
        offen.filter { !raus.contains($0.id) }.forEach(gib)
    }

    private func gib(_ tat: Tat) {
        guard !probe, WCSession.default.activationState == .activated, let d = try? JSONEncoder().encode(tat), let json = String(data: d, encoding: .utf8) else { return }
        raus.insert(tat.id)
        sichern()
        let m = ["id": tat.id, "tat": json]
        // Direkt, wenn das iPhone da ist. Sonst in die Warteschlange von watchOS, die kommt an, sobald beide wieder verbunden sind.
        // Kommt eine Tat doppelt an, trägt Fluselo sie über ihre Nummer trotzdem nur einmal ein.
        if WCSession.default.isReachable {
            WCSession.default.sendMessage(m, replyHandler: { _ in }, errorHandler: { _ in WCSession.default.transferUserInfo(m) })
        } else {
            WCSession.default.transferUserInfo(m)
        }
    }

    /// Die Warteschlange von watchOS lässt sich manchmal Zeit. Ist das iPhone wieder da, geht alles Unbestätigte gleich noch mal direkt hin.
    private func nachreichen() {
        guard !probe else { return }
        for tat in offen where raus.contains(tat.id) {
            guard let d = try? JSONEncoder().encode(tat), let json = String(data: d, encoding: .utf8) else { continue }
            WCSession.default.sendMessage(["id": tat.id, "tat": json], replyHandler: { _ in }, errorHandler: { _ in })
        }
    }

    // MARK: Zifferblatt

    /// Beim Öffnen: Inzwischen kann ein Termin dran oder der Tag vorbei sein
    func auffrischen() {
        objectWillChange.send()
        endeStellen()
    }

    private var kurz: Kurz?
    private func zifferblatt() {
        guard let s = stand?.mit(offen), s.ab != true else {
            kurz = nil
            return Kurz.sichern(nil)
        }
        let k = Kurz(s, jetztMs())
        guard k != kurz else { return }
        kurz = k
        Kurz.sichern(k)
    }

    /// watchOS weckt die App kurz, wenn vom iPhone etwas Neues da ist. Warten, bis es abgeholt ist.
    func imHintergrund() async {
        for _ in 0..<20 where WCSession.default.activationState != .activated || WCSession.default.hasContentPending { try? await Task.sleep(for: .milliseconds(250)) }
        try? await Task.sleep(for: .milliseconds(300))
    }

    // MARK: Ende vom Timer

    private static let meldung = "fokus-ende"
    /// Ist die App offen, tippt die Uhr selbst ans Handgelenk. Sonst kommt eine Meldung, aber nur, wenn das iPhone keine eigene plant.
    private func endeStellen() {
        endeUhr?.cancel()
        guard !probe else { return }
        zifferblatt()
        let lauf = sicht?.timer, vomIphone = stand?.timer?.an == true && stand?.timer?.ende == lauf?.ende
        let hier = lauf?.an == true && (!vomIphone || eigen == lauf?.ende)
        UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: [Self.meldung])
        guard let l = lauf, l.an, l.endet > Date() else { return }
        if hier { eigen = l.ende }
        endeUhr = Task {
            try? await Task.sleep(for: .seconds(max(0, l.endet.timeIntervalSinceNow)))
            if !Task.isCancelled, WKApplication.shared().applicationState == .active { WKInterfaceDevice.current().play(.notification) }
        }
        guard hier, !(vomIphone && stand?.push == true) else { return }
        #if DEBUG
        if Probe.tippen { return } // die Frage nach Mitteilungen läge auf den Fotos über der App
        #endif
        let c = UNMutableNotificationContent()
        c.title = l.pause == true ? "Pause vorbei" : "Zeit um"
        c.body = l.pause == true ? "Magst du weitermachen?" : "Kurz strecken und was trinken. Dann schaust du, wie es weitergeht."
        c.sound = .default
        let r = UNNotificationRequest(identifier: Self.meldung, content: c, trigger: UNTimeIntervalNotificationTrigger(timeInterval: max(1, l.endet.timeIntervalSinceNow), repeats: false))
        Task {
            // Fragt nur beim ersten Timer, den man an der Uhr startet
            if (try? await UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound])) == true, self.sicht?.timer?.ende == l.ende {
                try? await UNUserNotificationCenter.current().add(r)
            }
        }
    }
    /// Endzeit des letzten Timers, der von der Uhr kam
    private var eigen: Double {
        get { ablage.double(forKey: "eigen") }
        set { ablage.set(newValue, forKey: "eigen") }
    }
}

extension Speicher: WCSessionDelegate {
    nonisolated func session(_ session: WCSession, activationDidCompleteWith state: WCSessionActivationState, error: Error?) {
        let json = session.receivedApplicationContext["stand"] as? String, at = session.receivedApplicationContext["at"] as? Double
        Task { @MainActor in
            if let json { self.neuerStand(json, at) }
            if self.rueck == nil { self.abschicken() }
        }
    }
    nonisolated func session(_ session: WCSession, didReceiveApplicationContext ctx: [String: Any]) {
        guard let json = ctx["stand"] as? String else { return }
        let at = ctx["at"] as? Double
        Task { @MainActor in self.neuerStand(json, at) }
    }
    // Der schnelle Weg, solange die App offen ist
    nonisolated func session(_ session: WCSession, didReceiveMessage message: [String: Any]) {
        guard let json = message["stand"] as? String else { return }
        let at = message["at"] as? Double
        Task { @MainActor in self.neuerStand(json, at) }
    }
    nonisolated func sessionReachabilityDidChange(_ session: WCSession) {
        guard session.isReachable else { return }
        Task { @MainActor in self.nachreichen() }
    }
    // Dieser Weg kommt auch an, wenn die App zu ist, aber nur mit Fluselo auf dem Zifferblatt
    nonisolated func session(_ session: WCSession, didReceiveUserInfo userInfo: [String: Any] = [:]) {
        guard let json = userInfo["stand"] as? String else { return }
        let at = userInfo["at"] as? Double
        Task { @MainActor in self.neuerStand(json, at) }
    }
}
