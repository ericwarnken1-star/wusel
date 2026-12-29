import SwiftUI

// Dieselben Farben wie in Fluselo im dunklen Design
private func hex(_ h: UInt32) -> Color { Color(red: Double(h >> 16 & 255) / 255, green: Double(h >> 8 & 255) / 255, blue: Double(h & 255) / 255) }
enum Ton {
    static let karte = hex(0x1E2231), leise = hex(0xA9AEC4), dunkel = hex(0x0D0F17)
    static func farbe(_ c: Int) -> Color { [hex(0xFF6045), hex(0x6B80FF), hex(0x2CCB9B), hex(0xFFC933), hex(0xA68CFF)][((c % 5) + 5) % 5] }
}

struct Start: View {
    @EnvironmentObject var sp: Speicher
    @Environment(\.isLuminanceReduced) private var liegt // Handgelenk unten, das Bild bleibt gedimmt stehen
    var body: some View {
        Group {
            if let s = sp.sicht, s.ab != true {
                if let l = s.timer { FokusAnsicht(lauf: l, aufgabe: s.auf?.first { $0.id == l.auf }) } else { Heute(s: s) }
            } else if sp.stand?.ab == true {
                Hinweis(bild: "person.crop.circle", titel: "Hallo!", text: "Melde dich in Fluselo auf dem iPhone an. Dann erscheint dein Tag hier.")
            } else {
                Hinweis(bild: "iphone", titel: "Fast fertig", text: "Öffne Fluselo einmal auf deinem iPhone. Dann erscheint dein Tag hier.")
            }
        }
        .fontDesign(.rounded)
        // „Nur ein Hinweis“ am iPhone gewählt: Dann liest auch hier niemand mit
        .redacted(reason: liegt && sp.stand?.geheim == true ? .privacy : [])
        .overlay(alignment: .bottom) {
            if sp.rueck != nil {
                Button { sp.zurueck() } label: { Label("Rückgängig", systemImage: "arrow.uturn.backward").font(.footnote.weight(.semibold)).padding(.horizontal, 14).frame(minHeight: 40).background(.white, in: Capsule()).foregroundStyle(Ton.dunkel) }
                    .buttonStyle(.plain)
                    .transition(.move(edge: .bottom).combined(with: .opacity))
            }
        }
    }
}

struct Hinweis: View {
    let bild: String, titel: String, text: String
    var body: some View {
        ScrollView {
            VStack(spacing: 8) {
                Image(systemName: bild).font(.title2).foregroundStyle(Ton.farbe(0)).accessibilityHidden(true)
                Text(titel).font(.headline)
                Text(text).font(.footnote).foregroundStyle(Ton.leise).multilineTextAlignment(.center)
            }.frame(maxWidth: .infinity).padding(.horizontal, 6).padding(.top, 10)
        }
    }
}

struct Heute: View {
    @EnvironmentObject var sp: Speicher
    let s: Stand
    var body: some View {
        let auf = s.auf ?? []
        NavigationStack {
            if let jetzt = auf.first {
                ScrollView {
                    VStack(alignment: .leading, spacing: 8) {
                        // Neuer Tag, iPhone noch nicht geöffnet: sagen, woher die Liste kommt, statt sie zu verstecken
                        if s.vorbei(jetztMs()) { Text("Das war dein letzter Stand. Öffne Fluselo auf dem iPhone für heute.").font(.caption2).foregroundStyle(Ton.leise) }
                        Karte(a: jetzt)
                        if auf.count > 1 {
                            Text("Heute noch").font(.footnote.weight(.semibold)).foregroundStyle(Ton.leise).padding(.top, 10)
                            ForEach(auf.dropFirst()) { a in
                                NavigationLink(value: a.id) {
                                    HStack(spacing: 8) {
                                        Capsule().fill(Ton.farbe(a.c)).frame(width: 4, height: 26).accessibilityHidden(true)
                                        VStack(alignment: .leading, spacing: 1) {
                                            Text(a.t).font(.body).lineLimit(2).privacySensitive()
                                            if let u = a.s, !u.isEmpty { Text(u + " Uhr").font(.caption2).foregroundStyle(Ton.leise) }
                                        }
                                        Spacer(minLength: 0)
                                    }
                                }
                            }
                        }
                    }.padding(.horizontal, 4).padding(.bottom, 44) // unten Platz für „Rückgängig“
                }
                .navigationDestination(for: String.self) { id in Einzeln(id: id) }
            } else {
                Hinweis(bild: "checkmark.circle.fill", titel: (s.fertig ?? 0) > 0 ? "Alles erledigt" : "Heute ist frei",
                        text: (s.fertig ?? 0) > 0 ? "\(s.fertig == 1 ? "Eine Sache" : "\(s.fertig ?? 0) Dinge") geschafft. Der Rest des Tages gehört dir." : "Gerade steht nichts an. Neues schreibst du am iPhone auf.")
            }
        }
    }
}

struct Einzeln: View {
    @EnvironmentObject var sp: Speicher
    @Environment(\.dismiss) private var zu
    let id: String
    var body: some View {
        let a = sp.sicht?.auf?.first { $0.id == id }
        ScrollView { if let a { Karte(a: a).padding(.horizontal, 4).padding(.bottom, 44) } }
            .onChange(of: a == nil) { _, weg in if weg { zu() } }
    }
}

/// Eine Aufgabe: Titel, genau ein nächster Schritt, ein großer Knopf. Nur beim Einkaufen steht die ganze Liste da.
struct Karte: View {
    @EnvironmentObject var sp: Speicher
    let a: Aufgabe
    var body: some View {
        let f = Ton.farbe(a.c)
        VStack(alignment: .leading, spacing: 6) {
            if let u = a.s, !u.isEmpty { Text(u + " Uhr").font(.footnote.weight(.semibold)).foregroundStyle(f) }
            Text(a.t).font(.headline).fixedSize(horizontal: false, vertical: true).accessibilityAddTraits(.isHeader).privacySensitive()
            if a.kauf == true {
                ForEach(a.sch) { Haken(a: a, s: $0) }
            } else if let n = a.sch.first {
                Haken(a: a, s: n)
            } else if let h = a.h, a.schon == 0 {
                Text(h).font(.footnote).foregroundStyle(Ton.leise).privacySensitive()
            }
            if a.kauf != true {
                Button { sp.tu(.start, a.id, t: a.t, s: a.sekunden) } label: { Label("Los, \(Int(a.sekunden / 60)) Min.", systemImage: "play.fill").frame(maxWidth: .infinity) }
                    .buttonStyle(.borderedProminent).tint(f).foregroundStyle(Ton.dunkel).fontWeight(.semibold)
            }
            Button { sp.tu(.fertig, a.id) } label: { Label(a.kauf == true ? "Einkauf fertig" : "Erledigt", systemImage: "checkmark").frame(maxWidth: .infinity) }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct Haken: View {
    @EnvironmentObject var sp: Speicher
    let a: Aufgabe, s: Schritt
    var body: some View {
        Button { sp.tu(.schritt, a.id, i: s.i, t: s.t) } label: {
            HStack(spacing: 10) {
                Circle().strokeBorder(Ton.farbe(a.c), lineWidth: 2.5).frame(width: 24, height: 24)
                Text(s.t).font(.callout).multilineTextAlignment(.leading).privacySensitive()
                Spacer(minLength: 0)
            }.padding(.horizontal, 10).padding(.vertical, 6).frame(minHeight: 44).background(Ton.karte, in: RoundedRectangle(cornerRadius: 14)).contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("Schritt abhaken: " + s.t)
        .id(s.i)
    }
}

struct FokusAnsicht: View {
    @EnvironmentObject var sp: Speicher
    let lauf: Lauf, aufgabe: Aufgabe?
    var body: some View {
        let f = Ton.farbe(lauf.pause == true ? 2 : lauf.c)
        TimelineView(.periodic(from: .now, by: 1)) { z in
            let rest = lauf.an ? max(0, lauf.endet.timeIntervalSince(z.date)) : lauf.rest
            if lauf.an && rest <= 0 { um(f) } else { laeuft(f, rest) }
        }
    }

    /// Geführt der Schritt, der gerade seine Zeit hat, sonst der nächste offene
    private var schritt: Schritt? {
        guard let a = aufgabe, a.kauf != true else { return nil }
        return (lauf.gef == true ? a.sch.first { $0.t == lauf.st } : nil) ?? a.sch.first
    }

    private func laeuft(_ f: Color, _ rest: Double) -> some View {
        ScrollView {
            VStack(spacing: 8) {
                ZStack {
                    Circle().stroke(Ton.karte, lineWidth: 8)
                    Circle().trim(from: 0, to: min(1, rest / max(1, lauf.ganz))).stroke(f, style: StrokeStyle(lineWidth: 8, lineCap: .round)).rotationEffect(.degrees(-90))
                    VStack(spacing: 0) {
                        Text(zeit(rest)).font(.system(size: 30, weight: .bold, design: .rounded)).monospacedDigit().lineLimit(1).minimumScaleFactor(0.6)
                        Text(lauf.an ? (lauf.pause == true ? "Pause" : "Fokus") : "Angehalten").font(.caption2).foregroundStyle(Ton.leise).lineLimit(1).minimumScaleFactor(0.6).padding(.horizontal, 6)
                    }.padding(.horizontal, 7)
                }
                .aspectRatio(1, contentMode: .fit).containerRelativeFrame(.vertical) { h, _ in min(124, h * 0.56) }.padding(5)
                .accessibilityElement(children: .ignore).accessibilityLabel("Noch \(max(1, Int((rest / 60).rounded(.up)))) Minuten")
                HStack(spacing: 8) {
                    Button { sp.tu(lauf.an ? .pause : .weiter, lauf.auf) } label: { Image(systemName: lauf.an ? "pause.fill" : "play.fill").frame(maxWidth: .infinity) }.tint(f).accessibilityLabel(lauf.an ? "Anhalten" : "Weiter")
                    if aufgabe != nil { Button { sp.tu(.fertig, lauf.auf) } label: { Image(systemName: "checkmark").frame(maxWidth: .infinity) }.accessibilityLabel("Aufgabe erledigt") }
                    Button { sp.tu(.stopp, lauf.auf) } label: { Image(systemName: "xmark").frame(maxWidth: .infinity) }.accessibilityLabel("Beenden")
                }
                VStack(alignment: .leading, spacing: 6) {
                    Text(lauf.t).font(.headline).privacySensitive()
                    if let a = aufgabe, let n = schritt { Haken(a: a, s: n) }
                }.frame(maxWidth: .infinity, alignment: .leading).padding(.top, 6)
            }.padding(.bottom, 44)
        }
    }

    private func um(_ f: Color) -> some View {
        ScrollView {
            VStack(spacing: 8) {
                Text(lauf.pause == true ? "Pause vorbei" : "Zeit um").font(.title2.weight(.bold))
                Text(lauf.pause == true ? "Magst du weitermachen?" : "Kurz strecken, was trinken?").font(.footnote).foregroundStyle(Ton.leise)
                if lauf.gef == true, let a = aufgabe, let n = schritt {
                    Haken(a: a, s: n)
                } else if aufgabe != nil {
                    Button { sp.tu(.fertig, lauf.auf) } label: { Label("Erledigt", systemImage: "checkmark").frame(maxWidth: .infinity) }.buttonStyle(.borderedProminent).tint(f).foregroundStyle(Ton.dunkel).fontWeight(.semibold)
                }
                Button(lauf.pause == true ? "Weiter, 10 Min." : lauf.gef == true ? "Noch 5 Min." : "Noch 10 Min.") { sp.tu(.start, lauf.auf, t: lauf.t, s: lauf.gef == true ? 300 : 600) }
                Button("Reicht für jetzt") { sp.tu(.stopp, lauf.auf) }
            }.frame(maxWidth: .infinity).padding(.bottom, 44)
        }
    }

    private func zeit(_ s: Double) -> String { let n = Int(s.rounded(.up)); return String(format: "%d:%02d", n / 60, n % 60) }
}
