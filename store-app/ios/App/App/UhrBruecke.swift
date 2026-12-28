import Foundation
import Capacitor
import WatchConnectivity

/* Verbindung zur Apple Watch.
   Hin: Die Web-App gibt ihren Stand als JSON-Text ab, der letzte gewinnt.
   Zurück: Was am Handgelenk passiert („Taten“), kommt auch an, wenn Fluselo zu ist. Die Web-Ansicht läuft dann aber nicht.
   Deshalb liegen die Taten hier, bis die Web-App sie abholt und mit weg() bestätigt. */
final class UhrBruecke: NSObject, WCSessionDelegate {
    static let shared = UhrBruecke()
    private let ablage = UserDefaults.standard, STAND = "fluselo.uhr.stand", TATEN = "fluselo.uhr.taten"
    var neueTat: (() -> Void)?

    func starten() {
        guard WCSession.isSupported() else { return }
        WCSession.default.delegate = self
        WCSession.default.activate()
    }

    // Alles, was die Ablage anfasst, läuft auf dem Haupt-Thread, WatchConnectivity meldet sich von woanders.
    func stand(_ json: String) {
        ablage.set(json, forKey: STAND)
        schicken()
    }

    private func schicken() {
        guard WCSession.isSupported() else { return }
        let s = WCSession.default
        guard s.activationState == .activated, s.isPaired, s.isWatchAppInstalled, let json = ablage.string(forKey: STAND) else { return }
        do { try s.updateApplicationContext(["stand": json]) } catch { NSLog("Uhr: Stand ging nicht raus: %@", error.localizedDescription) }
    }

    var taten: [String: String] { ablage.dictionary(forKey: TATEN) as? [String: String] ?? [:] }

    func weg(_ ids: [String]) {
        ablage.set(taten.filter { !ids.contains($0.key) }, forKey: TATEN)
    }

    func leeren() { ablage.removeObject(forKey: TATEN) }

    private func merken(_ m: [String: Any]) {
        guard let id = m["id"] as? String, let tat = m["tat"] as? String else { return }
        DispatchQueue.main.async {
            var t = self.taten
            t[id] = tat
            self.ablage.set(t, forKey: self.TATEN)
            self.neueTat?()
        }
    }

    func session(_ session: WCSession, activationDidCompleteWith state: WCSessionActivationState, error: Error?) {
        DispatchQueue.main.async { self.schicken() }
    }
    func sessionDidBecomeInactive(_ session: WCSession) {}
    // Andere Uhr am selben iPhone
    func sessionDidDeactivate(_ session: WCSession) { session.activate() }
    func sessionWatchStateDidChange(_ session: WCSession) { DispatchQueue.main.async { self.schicken() } }
    func session(_ session: WCSession, didReceiveMessage message: [String: Any], replyHandler: @escaping ([String: Any]) -> Void) {
        merken(message)
        replyHandler([:])
    }
    func session(_ session: WCSession, didReceiveUserInfo userInfo: [String: Any] = [:]) { merken(userInfo) }
}

@objc(UhrPlugin)
final class UhrPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "UhrPlugin"
    let jsName = "Uhr"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "stand", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "holen", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "weg", returnType: CAPPluginReturnPromise)
    ]

    override func load() {
        UhrBruecke.shared.neueTat = { [weak self] in self?.notifyListeners("tat", data: [:]) }
    }

    // leeren: beim Abmelden, dann gelten auch wartende Taten nicht mehr
    @objc func stand(_ call: CAPPluginCall) {
        let json = call.getString("json") ?? "", leeren = call.getBool("leeren") ?? false
        DispatchQueue.main.async {
            if leeren { UhrBruecke.shared.leeren() }
            UhrBruecke.shared.stand(json)
            call.resolve()
        }
    }

    @objc func holen(_ call: CAPPluginCall) {
        DispatchQueue.main.async { call.resolve(["taten": Array(UhrBruecke.shared.taten.values)]) }
    }

    @objc func weg(_ call: CAPPluginCall) {
        let ids = (call.getArray("ids") ?? []).compactMap { $0 as? String }
        DispatchQueue.main.async {
            UhrBruecke.shared.weg(ids)
            call.resolve()
        }
    }
}
