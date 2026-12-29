import SwiftUI

@main
struct FluseloUhrApp: App {
    @StateObject private var sp = Speicher.shared
    @Environment(\.scenePhase) private var phase

    var body: some Scene {
        WindowGroup {
            Start().environmentObject(sp)
                .onChange(of: phase) { _, p in if p == .active { sp.auffrischen() } else { sp.abschicken() } }
        }
        .backgroundTask(.watchConnectivity) { await Speicher.shared.imHintergrund() }
    }
}

#if DEBUG
/// Feste Beispiele für die Fotos beim Probe-Bau: SIMCTL_CHILD_PROBE=heute|kauf|fokus|um|fertig|leer
@MainActor enum Probe {
    /// Für test/uhr.mjs: hakt den ersten Schritt ab und startet danach den Timer, sobald der Stand vom iPhone da ist
    static let tippen = ProcessInfo.processInfo.environment["PROBE_TIPPEN"] != nil
    private static var los = tippen
    static func tippe(_ sp: Speicher) {
        guard los, let a = sp.sicht?.auf?.first, let n = a.sch.first else { return }
        los = false
        Task {
            sp.tu(.schritt, a.id, i: n.i, t: n.t)
            try? await Task.sleep(for: .seconds(10))
            sp.tu(.start, a.id, t: a.t, s: a.sekunden)
        }
    }
    /// Zum Nachsehen von außen: Was ist an der Uhr angekommen?
    static func merke(_ json: String) {
        guard tippen else { return }
        try? json.write(to: URL.documentsDirectory.appending(path: "stand.json"), atomically: true, encoding: .utf8)
    }
    static var name: String? { ProcessInfo.processInfo.environment["PROBE"] }
    static var stand: Stand? {
        guard let name else { return nil }
        let bericht = Aufgabe(id: "a", t: "Projektbericht schreiben", m: 25, s: "11:00", c: 0, h: nil, kauf: nil, sch: [Schritt(i: 1, t: "Gliederung mit drei Punkten tippen"), Schritt(i: 2, t: "Den ersten Punkt ausformulieren")], schon: 1)
        let arzt = Aufgabe(id: "b", t: "Zahnarzt anrufen", m: 10, s: "15:30", c: 1, h: "Nummer raussuchen", kauf: nil, sch: [], schon: 0)
        let kauf = Aufgabe(id: "c", t: "Einkaufen", m: 45, s: nil, c: 2, h: nil, kauf: true, sch: ["Milch", "Brot", "Äpfel", "Spülmittel"].enumerated().map { Schritt(i: $0.offset, t: $0.element) }, schon: 2)
        var s = Stand(ab: nil, tag: Stand.heute, push: false, ok: [], fertig: 3, auf: [bericht, arzt, kauf], timer: nil)
        let l = Lauf(auf: "a", t: bericht.t, c: 0, pause: nil, an: true, ende: jetztMs() + 17.4 * 60_000, rest: 0, ganz: 1500)
        switch name {
        case "kauf": s.auf = [kauf, bericht]
        case "fokus": s.timer = l
        case "um": s.timer = l; s.timer?.ende = jetztMs() - 1000
        case "fertig": s.auf = []
        case "leer": s = Stand(ab: true)
        default: break
        }
        return s
    }
}
#endif
