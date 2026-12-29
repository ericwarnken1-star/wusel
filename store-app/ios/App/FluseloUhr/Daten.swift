import Foundation

/* Der Stand kommt fertig vom iPhone (uhrStand in wusel-app/index.html). Die Uhr rechnet selbst nichts aus,
   sie legt nur ihre eigenen Taten darüber, die das iPhone noch nicht bestätigt hat. Zeiten sind Millisekunden wie in JavaScript. */
struct Stand: Codable, Equatable {
    var ab: Bool?            // abgemeldet
    var tag: String?         // JJJJ-MM-TT, an dem der Stand gilt
    var bis: Double?         // Ende dieses Tages, er kann auch erst nachts um vier enden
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
    var ab: Double?          // Termin: vorher ist er noch nicht dran,
    var zu: Double?          // danach ist er vorbei
    var c: Int               // Farbe
    var h: String?           // Starthilfe, wenn es keine Schritte gibt
    var kauf: Bool?          // Einkaufsliste
    var sch: [Schritt]       // nur die offenen
    var schon: Int           // schon erledigte Schritte
    var gef: Bool?           // geführte Routine: jeder Schritt hat seine eigene Zeit
    var sekunden: Double { Double((gef == true ? sch.first?.m : nil) ?? m) * 60 }
}

struct Schritt: Codable, Equatable, Identifiable {
    var i: Int
    var t: String
    var m: Int?              // Minuten, nur geführt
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
    var gef: Bool?
    var st: String?          // Schritt, der geführt gerade läuft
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

extension Stand {
    static var heute: String {
        let k = Calendar.current.dateComponents([.year, .month, .day], from: Date())
        return String(format: "%04d-%02d-%02d", k.year ?? 0, k.month ?? 0, k.day ?? 0)
    }
    /// Der Tag ist um, und das iPhone hat noch keinen neuen geschickt
    func vorbei(_ j: Double) -> Bool { bis.map { $0 <= j } ?? tag.map { $0 < Self.heute } ?? false }

    /// Ein Termin rückt nach vorn, wenn es Zeit wird, auch wenn Fluselo am iPhone zu ist (wie beim Widget dort)
    func dran(_ j: Double) -> Stand {
        guard var alle = auf, let n = alle.firstIndex(where: { $0.ab ?? .infinity <= j && j < $0.zu ?? 0 }), n > 0 else { return self }
        var x = self
        alle.insert(alle.remove(at: n), at: 0)
        x.auf = alle
        return x
    }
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
                    let a = alle[n], l = x.timer?.auf == a.id ? x.timer : nil
                    // Der letzte von mehreren Schritten schließt die Aufgabe mit ab, genau wie am iPhone
                    if a.sch.isEmpty, a.schon > 1 {
                        alle.remove(at: n)
                        x.fertig = (x.fertig ?? 0) + 1
                        if l != nil { x.timer = nil }
                    } else if var l, l.gef == true, l.st == tat.t, let w = a.sch.first(where: { $0.i > (tat.i ?? -1) }) {
                        l.st = w.t
                        l.ganz = Double(w.m ?? 2) * 60
                        l.an = true
                        l.ende = tat.at + l.ganz * 1000
                        x.timer = l
                    }
                }
            case .fertig:
                if let n {
                    alle.remove(at: n)
                    x.fertig = (x.fertig ?? 0) + 1
                }
                if x.timer?.auf == tat.auf { x.timer = nil }
            case .start:
                let s = tat.s ?? 900
                x.timer = Lauf(auf: tat.auf, t: tat.t ?? "", c: n.map { alle[$0].c } ?? x.timer?.c ?? 0, pause: nil, an: true, ende: tat.at + s * 1000, rest: s, ganz: s,
                               gef: n.map { alle[$0].gef == true && !alle[$0].sch.isEmpty }, st: n.flatMap { alle[$0].sch.first?.t })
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

/// Fürs Zifferblatt. Steht hier und nicht in Kurz.swift, weil die Anzeige dort nur Kurz kennt.
extension Kurz {
    /// s: der Stand mit allen Taten von der Uhr, aber noch in der Reihenfolge vom iPhone
    init(_ s: Stand, _ j: Double) {
        let alle = s.auf ?? [], geheim = s.geheim == true
        // Verrät nichts, auch nicht im Schlüsselbund
        let sachen = geheim ? [] : alle.map { Sache(titel: $0.t, schritt: $0.sch.first?.t ?? "", um: $0.s ?? "", ab: $0.ab, zu: $0.zu) }
        self.init(jetzt: sachen.first, termine: sachen.filter { $0.ab != nil && $0.zu ?? 0 > j }.sorted { $0.ab ?? 0 < $1.ab ?? 0 }, offen: alle.count, geheim: geheim, bis: s.bis,
                  timer: s.timer.flatMap { $0.an && $0.ende > j ? Timer(titel: $0.pause == true ? "Kurze Pause" : geheim ? "Fokus" : $0.t, ende: $0.ende, ganz: $0.ganz, pause: $0.pause == true) : nil })
    }
}
