import ActivityKit
import Capacitor
import WidgetKit

/// Verbindet nativ.js mit dem Widget und dem Timer auf dem Sperrbildschirm
@objc(JetztPlugin)
public class JetztPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "JetztPlugin"
    public let jsName = "Jetzt"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "setze", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "taten", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "weg", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "info", returnType: CAPPluginReturnPromise)
    ]
    static let getippt = Notification.Name("fluseloTat")
    /// Eins nach dem anderen, sonst startet der Timer auf dem Sperrbildschirm doppelt
    private var kette: Task<Void, Never>?

    override public func load() {
        // Der Schlüsselbund überlebt das Löschen der App. Nach einer neuen Installation soll nichts Altes im Widget stehen.
        if !UserDefaults.standard.bool(forKey: "fluselo.jetzt") {
            Ablage.schreib("stand", nil)
            Ablage.schreib("taten", nil)
            UserDefaults.standard.set(true, forKey: "fluselo.jetzt")
        }
        NotificationCenter.default.addObserver(forName: Self.getippt, object: nil, queue: .main) { [weak self] _ in
            self?.notifyListeners("tat", data: [:])
        }
    }

    /// Links aus dem Widget. Sie kommen nur von dort: Eine eigene Adresse, die auch Webseiten aufrufen könnten, meldet Fluselo nicht an.
    static func oeffne(_ url: URL) -> Bool {
        guard url.scheme == "fluselo" else { return false }
        if url.host == "fokus" {
            JetztTat.merke("fokus", id: url.lastPathComponent)
            NotificationCenter.default.post(name: getippt, object: nil)
        }
        return true
    }

    @objc func setze(_ call: CAPPluginCall) {
        guard let d = call.getString("json")?.data(using: .utf8), let s = try? JSONDecoder().decode(JetztStand.self, from: d) else { return call.reject("json") }
        s.sichere()
        WidgetCenter.shared.reloadAllTimelines()
        sperrbildschirm(s)
        call.resolve()
    }

    @objc func taten(_ call: CAPPluginCall) { call.resolve(["json": JetztTat.hole()]) }

    @objc func weg(_ call: CAPPluginCall) {
        Ablage.schreib("stand", nil)
        Ablage.schreib("taten", nil)
        WidgetCenter.shared.reloadAllTimelines()
        sperrbildschirm(nil)
        call.resolve()
    }

    @objc func info(_ call: CAPPluginCall) {
        // gelesen: Zeigt der Probe-Prüfung, dass der gemeinsame Bereich funktioniert
        var r: [String: Any] = ["gelesen": JetztStand.lies() != nil, "anheften": false]
        if #available(iOS 16.2, *) { r["timer"] = Activity<FokusAnzeige>.activities.filter { $0.activityState == .active }.count }
        WidgetCenter.shared.getCurrentConfigurations { w in
            r["da"] = !((try? w.get()) ?? []).isEmpty
            call.resolve(r)
        }
    }

    private func sperrbildschirm(_ s: JetztStand?) {
        guard #available(iOS 16.2, *) else { return }
        let vorher = kette
        kette = Task {
            await vorher?.value
            let da = Activity<FokusAnzeige>.activities.filter { $0.activityState == .active || $0.activityState == .stale }
            guard let s, s.sperr, let t = s.laeuft(Date()), ActivityAuthorizationInfo().areActivitiesEnabled else {
                for a in da { await a.end(nil, dismissalPolicy: .immediate) }
                return
            }
            let bis = JetztStand.datum(t.bis), titel = t.phase == "break" ? "Kurze Pause" : t.titel.isEmpty ? "Fokus" : t.titel
            // Gleiche Zeit wie vorher: Der Balken soll nicht neu anfangen, wenn sich nur der Schritt ändert
            let von = da.first.flatMap { $0.content.state.bis == bis ? $0.content.state.von : nil } ?? Date()
            let inhalt = ActivityContent(state: FokusAnzeige.ContentState(titel: titel, schritt: t.schritt, von: von, bis: bis), staleDate: bis)
            if let a = da.first { await a.update(inhalt) } else { _ = try? Activity.request(attributes: FokusAnzeige(), content: inhalt) }
            for a in da.dropFirst() { await a.end(nil, dismissalPolicy: .immediate) }
        }
    }
}
