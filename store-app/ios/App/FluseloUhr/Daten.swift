import Foundation

/* Der Stand kommt fertig vom iPhone (uhrStand in wusel-app/index.html). Die Uhr rechnet selbst nichts aus,
   sie legt nur ihre eigenen Taten darüber, die das iPhone noch nicht bestätigt hat. Zeiten sind Millisekunden wie in JavaScript. */
struct Stand: Codable, Equatable {
    var ab: Bool?            // abgemeldet
    var tag: String?         // JJJJ-MM-TT, an dem der Stand gilt
    var push: Bool?          // das iPhone meldet das Timer-Ende selbst
    var geheim: Bool?        // keine Titel, wo andere sie sehen können
    var ok: [String]?        // Taten, die das iPhone schon eingetragen hat
    var fertig: Int?
    var auf: [Aufgabe]?
    var timer: Lauf?
}

struct Aufgabe: Codable, Equatable, Identifiable {
    var id: String
    var t: String            // Titel
    var m: Int               // Minuten für den Timer
    var s: String?           // Uhrzeit
    var c: Int               // Farbe
    var h: String?           // Starthilfe, wenn es keine Schritte gibt
    var kauf: Bool?          // Einkaufsliste
    var sch: [Schritt]       // nur die offenen
    var schon: Int           // schon erledigte Schritte
}

struct Schritt: Codable, Equatable, Identifiable {
    var i: Int
    var t: String
    var id: Int { i }
}

struct Lauf: Codable, Equatable {
    var auf: String          // Aufgabe, leer bei freiem Fokus
    var t: String
    var c: Int
    var pause: Bool?         // Pausenzeit nach dem Fokus, nicht „angehalten“
    var an: Bool
    var ende: Double
    var rest: Double         // Sekunden, gilt nur angehalten
    var ganz: Double
    var endet: Date { Date(timeIntervalSince1970: ende / 1000) }
}

struct Tat: Codable, Equatable, Identifiable {
    enum Art: String, Codable { case schritt, fertig, start, pause, weiter, stopp }
    var id: String
    var art: Art
    var at: Double
    var auf: String
    var i: Int?
    var t: String?
    var s: Double?           // Länge des Timers in Sekunden
}

func jetztMs() -> Double { (Date().timeIntervalSince1970 * 1000).rounded() }

extension Stand {
    /// Der Stand, wie er nach den Taten aussieht. Reine Rechnung, damit sie sich prüfen lässt.
    func mit(_ taten: [Tat]) -> Stand {
        var x = self
        let da = Set(ok ?? [])
        for tat in taten where !da.contains(tat.id) {
            var alle = x.auf ?? []
            let n = alle.firstIndex { $0.id == tat.auf }
            switch tat.art {
            case .schritt:
                if let n, let k = alle[n].sch.firstIndex(where: { $0.i == tat.i && $0.t == tat.t }) ?? alle[n].sch.firstIndex(where: { $0.t == tat.t }) {
                    alle[n].sch.remove(at: k)
                    alle[n].schon += 1
                }
            case .fertig:
                if let n {
                    alle.remove(at: n)
                    x.fertig = (x.fertig ?? 0) + 1
                }
                if x.timer?.auf == tat.auf { x.timer = nil }
            case .start:
                let s = tat.s ?? 900
                x.timer = Lauf(auf: tat.auf, t: tat.t ?? "", c: n.map { alle[$0].c } ?? x.timer?.c ?? 0, pause: nil, an: true, ende: tat.at + s * 1000, rest: s, ganz: s)
            case .pause:
                if var l = x.timer, l.an, l.auf == tat.auf {
                    l.an = false
                    l.rest = max(0, (l.ende - tat.at) / 1000)
                    x.timer = l
                }
            case .weiter:
                if var l = x.timer, !l.an, l.auf == tat.auf {
                    l.an = true
                    l.ende = tat.at + l.rest * 1000
                    x.timer = l
                }
            case .stopp:
                if x.timer?.auf == tat.auf { x.timer = nil }
            }
            x.auf = alle
        }
        // Ein Timer, der lange vorbei ist, hält den Tag nicht auf. Das iPhone macht es genauso (FOC_ALT).
        if let l = x.timer, l.an, jetztMs() - l.ende > 2 * 3_600_000 { x.timer = nil }
        return x
    }
}
