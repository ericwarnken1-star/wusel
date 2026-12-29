/* Prüft, was die Uhr selbst ausrechnet. Braucht weder Mac noch Simulator, nur Swift:
   swiftc ios/App/FluseloUhr/Daten.swift ios/App/FluseloUhr/Kurz.swift test/uhr-rechnung/main.swift -o /tmp/uhr && /tmp/uhr */
import Foundation

var gut = 0, schlecht = 0
func gleich<T: Equatable>(_ a: T, _ b: T, _ was: String) { if a == b { gut += 1 } else { schlecht += 1; print("✗ \(was): \(a) statt \(b)") } }

let J = 1_800_000_000_000.0, MIN = 60_000.0
func auf(_ id: String, _ schritte: [String] = [], schon: Int = 0, ab: Double? = nil, zu: Double? = nil, gef: Bool? = nil) -> Aufgabe {
    Aufgabe(id: id, t: "T" + id, m: 25, s: ab == nil ? "" : "15:30", ab: ab, zu: zu, c: 0, sch: schritte.enumerated().map { Schritt(i: $0.offset, t: $0.element, m: gef == true ? 10 : nil) }, schon: schon, gef: gef)
}
func lauf(_ id: String, _ t: String, ende: Double, pause: Bool? = nil) -> Lauf { Lauf(auf: id, t: t, c: 0, pause: pause, an: true, ende: ende, rest: 0, ganz: 1500) }
func tat(_ art: Tat.Art, _ id: String, _ at: Double, i: Int? = nil, t: String? = nil, s: Double? = nil, nr: String = UUID().uuidString) -> Tat { Tat(id: nr, art: art, at: at, auf: id, i: i, t: t, s: s) }
let ENDE = J + 600 * MIN
func stand(_ a: [Aufgabe], _ l: Lauf? = nil, geheim: Bool = false) -> Stand { Stand(bis: ENDE, geheim: geheim, ok: ["da"], fertig: 0, auf: a, timer: l) }
func z(_ j: Double) -> Date { Date(timeIntervalSince1970: j / 1000) }

// Termin: erst „Als Nächstes“, eine Viertelstunde vorher rückt er nach vorn, danach wieder zurück
let termin = auf("b", ab: J + 60 * MIN, zu: J + 90 * MIN), tag = stand([auf("a", ["Tippen"]), termin])
gleich(tag.dran(J).auf?.first?.id, "a", "Termin noch nicht dran")
gleich(tag.dran(J + 61 * MIN).auf?.map(\.id), ["b", "a"], "Termin dran")
gleich(tag.dran(J + 91 * MIN).auf?.first?.id, "a", "Termin vorbei")
let k = Kurz(tag, J)
func titel(_ k: Kurz, _ j: Double) -> String {
    switch k.bild(z(j)) {
    case .timer(let t): "Timer " + t.titel
    case .neuerTag: "neuer Tag"
    case .nichts: "nichts"
    case .geheim: "geheim"
    case .sache(let a, let s): (s ? "später " : "") + a.titel + (a.schritt.isEmpty ? "" : "/" + a.schritt)
    }
}
gleich([J, J + 61 * MIN, J + 91 * MIN, ENDE].map { titel(k, $0) }, ["Ta/Tippen", "Tb", "Ta/Tippen", "neuer Tag"], "Zifferblatt über den Tag")
gleich(k.wechsel(nach: z(J)), [J + 60 * MIN, J + 90 * MIN, ENDE].map(z), "Zifferblatt wechselt")
gleich(titel(Kurz(stand([termin]), J), J), "später Tb", "Nur ein Termin am Nachmittag")

// Timer auf der zweiten Aufgabe: Danach gehören Titel und Schritt wieder zusammen
let kt = Kurz(stand([auf("a", ["Tippen"]), auf("c", ["Milch"])], lauf("c", "Tc", ende: J + 10 * MIN)), J)
gleich([J, J + 11 * MIN].map { titel(kt, $0) }, ["Timer Tc", "Ta/Tippen"], "Zifferblatt nach dem Timer")
gleich(titel(Kurz(stand([auf("a")], lauf("a", "Ta", ende: J + MIN, pause: true)), J), J), "Timer Kurze Pause", "Pause heißt Pause")
let kg = Kurz(stand([auf("a", ["Tippen"]), termin], lauf("a", "Ta", ende: J + MIN), geheim: true), J)
gleich([J, J + 2 * MIN].map { titel(kg, $0) }, ["Timer Fokus", "geheim"], "Nur ein Hinweis")
gleich(String(data: try JSONEncoder().encode(kg), encoding: .utf8)!.contains("Ta"), false, "Kein Titel im Schlüsselbund")
gleich(titel(Kurz(stand([]), J), J), "nichts", "Nichts offen")

// Taten
let zwei = stand([auf("a", ["Eins", "Zwei"]), auf("b")])
gleich(zwei.mit([tat(.schritt, "a", J, i: 0, t: "Eins")]).auf?.first?.sch.map(\.t), ["Zwei"], "Schritt abgehakt")
gleich(zwei.mit([tat(.schritt, "a", J, i: 0, t: "Eins", nr: "da")]).auf?.first?.sch.count, 2, "Schon bestätigt, zählt nicht doppelt")
let fertig = zwei.mit([tat(.schritt, "a", J, i: 0, t: "Eins"), tat(.schritt, "a", J, i: 1, t: "Zwei")])
gleich([fertig.auf?.count, fertig.fertig], [1, 1], "Letzter Schritt schließt ab")
gleich(stand([auf("a", ["Eins"])]).mit([tat(.schritt, "a", J, i: 0, t: "Eins")]).auf?.count, 1, "Ein einzelner Schritt schließt nicht ab")
let jetzt = jetztMs(), r = stand([auf("r", ["Eins", "Zwei"], gef: true)]).mit([tat(.start, "r", jetzt - 60_000, t: "Tr", s: 600), tat(.schritt, "r", jetzt, i: 0, t: "Eins")])
gleich([r.timer?.st, r.timer.map { "\(Int(($0.ende - jetzt) / 1000))" }], ["Zwei", "600"], "Geführt geht es mit dem nächsten Schritt weiter")
let p = zwei.mit([tat(.start, "a", jetzt - 600_000, t: "Ta", s: 1500), tat(.pause, "a", jetzt - 300_000), tat(.weiter, "a", jetzt)])
gleich(p.timer.map { Int(($0.ende - jetzt) / 1000) }, 1200, "Anhalten und weiter")

// Tag vorbei, auch bei einem alten Stand ohne „bis“. Unbekannte Felder und fehlende stören nicht.
gleich([zwei.vorbei(ENDE - 1), zwei.vorbei(ENDE)], [false, true], "Tag vorbei")
gleich([Stand(tag: "2020-01-01").vorbei(J), Stand(tag: Stand.heute).vorbei(J), Stand().vorbei(J)], [true, false, false], "Tag vorbei ohne Endzeit")
gleich(try JSONDecoder().decode(Stand.self, from: Data(#"{"ab":true,"neu":[1]}"#.utf8)).ab, true, "Abgemeldet")

print("\(gut) gut, \(schlecht) nicht")
exit(schlecht == 0 ? 0 : 1)
