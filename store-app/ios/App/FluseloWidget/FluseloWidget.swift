import ActivityKit
import AppIntents
import SwiftUI
import WidgetKit

@main
struct FluseloWidgets: WidgetBundle {
    var body: some Widget {
        NaechsterSchritt()
        FokusAktivitaet()
    }
}

// Dieselben Farben wie in index.html (surface, ink, mute, red-f, on)
enum Farbe {
    static func f(_ hell: UInt32, _ dunkel: UInt32) -> Color {
        Color(UIColor { t in
            let h = t.userInterfaceStyle == .dark ? dunkel : hell
            return UIColor(red: CGFloat(h >> 16 & 255) / 255, green: CGFloat(h >> 8 & 255) / 255, blue: CGFloat(h & 255) / 255, alpha: 1)
        })
    }
    static let flaeche = f(0xFFFFFF, 0x171A26), text = f(0x12141F, 0xF2F3F9), leise = f(0x5B6074, 0x9CA1B8), knopf = f(0xD4331B, 0xFF6045), aufKnopf = f(0xFFFFFF, 0x0D0F17)
}

/* ---- Widget „Dein nächster Schritt“ ---- */

struct Eintrag: TimelineEntry { let date: Date; let stand: JetztStand? }

struct Zeitplan: TimelineProvider {
    static let beispiel = JetztStand(bis: .greatestFiniteMagnitude, fertig: 0, geheim: false, sperr: true,
        aufgabe: .init(id: "", titel: "Wäsche waschen", um: "", schritte: [.init(t: "Den Wäschekorb holen", d: false)]), termine: [], timer: nil)

    func placeholder(in context: Context) -> Eintrag { Eintrag(date: Date(), stand: Self.beispiel) }
    func getSnapshot(in context: Context, completion: @escaping (Eintrag) -> Void) {
        completion(Eintrag(date: Date(), stand: context.isPreview ? Self.beispiel : JetztStand.lies()))
    }
    func getTimeline(in context: Context, completion: @escaping (Timeline<Eintrag>) -> Void) {
        let s = JetztStand.lies(), jetzt = Date()
        completion(Timeline(entries: ([jetzt] + (s?.wechsel(nach: jetzt) ?? [])).map { Eintrag(date: $0, stand: s) }, policy: .never))
    }
}

struct NaechsterSchritt: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "NaechsterSchritt", provider: Zeitplan()) { SchrittAnsicht(e: $0) }
            .configurationDisplayName("Dein nächster Schritt")
            .description("Zeigt, was jetzt dran ist, und den laufenden Fokus-Timer.")
            .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular, .accessoryInline])
    }
}

/// Hakt einen Schritt gleich im Widget ab, damit der nächste erscheint, ohne dass Fluselo aufgeht
@available(iOS 17.0, *)
struct SchrittAbhaken: AppIntent {
    static var title: LocalizedStringResource = "Schritt abhaken"
    static var isDiscoverable = false
    @Parameter(title: "Aufgabe") var id: String
    @Parameter(title: "Schritt") var nr: Int
    init() {}
    init(id: String, nr: Int) { self.id = id; self.nr = nr }

    func perform() async throws -> some IntentResult {
        guard var s = JetztStand.lies() else { return .result() }
        var text: String?
        func hake(_ a: inout JetztStand.Aufgabe) {
            guard a.id == id, a.schritte.indices.contains(nr), !a.schritte[nr].d else { return } // zweimal getippt
            a.schritte[nr].d = true
            text = a.schritte[nr].t
        }
        if var a = s.aufgabe { hake(&a); s.aufgabe = a }
        for i in s.termine.indices { hake(&s.termine[i].aufgabe) }
        guard let text else { return .result() }
        s.sichere()
        JetztTat.merke("schritt", id: id, nr: nr, t: text)
        return .result()
    }
}

struct SchrittAnsicht: View {
    let e: Eintrag
    @Environment(\.widgetFamily) private var art

    private enum Lage { case timer(JetztStand.Timer), aufgabe(JetztStand.Aufgabe), hinweis(String, String) }
    private var lage: Lage {
        guard let s = e.stand else { return .hinweis("Fluselo", "Öffne Fluselo, dann steht hier dein nächster Schritt.") }
        if let t = s.laeuft(e.date) { return .timer(t) }
        if s.bis <= JetztStand.ms(e.date) { return .hinweis("Neuer Tag", "Tipp hier und schau, was heute passt.") }
        guard let a = s.dran(e.date) else { return .hinweis("Fluselo", s.geheim ? "Gerade ist nichts offen." : s.fertig > 0 ? "Alles geschafft für heute." : "Was steht an?") }
        return s.geheim ? .hinweis("Fluselo", "Dein nächster Schritt wartet.") : .aufgabe(a)
    }
    private func spaeter(_ a: JetztStand.Aufgabe) -> Bool { JetztStand.ms(e.date) < a.ab ?? 0 }
    private func titel(_ t: JetztStand.Timer) -> String { t.phase == "break" ? "Kurze Pause" : t.titel.isEmpty ? "Fokus" : t.titel }

    var body: some View {
        Group {
            switch art {
            case .accessoryInline: zeile
            case .accessoryRectangular: sperr
            default: gross
            }
        }
        .hintergrund(art == .systemSmall || art == .systemMedium)
    }

    @ViewBuilder private var zeile: some View {
        switch lage {
        case .timer(let t): Text(timerInterval: e.date...JetztStand.datum(t.bis), countsDown: true)
        case .aufgabe(let a): Text(a.offen.map { a.schritte[$0].t } ?? a.titel).privacySensitive()
        case .hinweis(_, let x): Text(x)
        }
    }

    private var sperr: some View {
        VStack(alignment: .leading, spacing: 1) {
            switch lage {
            case .timer(let t):
                Text(titel(t)).font(.headline).lineLimit(1).privacySensitive()
                Text(timerInterval: e.date...JetztStand.datum(t.bis), countsDown: true).font(.title2.monospacedDigit())
            case .aufgabe(let a):
                Text(a.titel).font(.headline).lineLimit(1).privacySensitive()
                Text(a.offen.map { a.schritte[$0].t } ?? (spaeter(a) ? "Um \(a.um) Uhr" : "Jetzt dran")).font(.subheadline).lineLimit(2).privacySensitive()
            case .hinweis(_, let x): Text(x).font(.subheadline).lineLimit(3)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private var gross: some View {
        VStack(alignment: .leading, spacing: 4) {
            switch lage {
            case .timer(let t):
                kopf(t.phase == "break" ? "Durchatmen" : "Im Fokus", titel(t), 2)
                Spacer(minLength: 0)
                Text(timerInterval: e.date...JetztStand.datum(t.bis), countsDown: true)
                    .font(.system(size: 34, weight: .bold, design: .rounded).monospacedDigit()).foregroundStyle(Farbe.text)
            case .aufgabe(let a):
                kopf((spaeter(a) ? "Als Nächstes" : "Jetzt dran") + (a.um.isEmpty ? "" : " · \(a.um) Uhr"), a.titel, a.schritte.isEmpty ? 3 : 1)
                if let n = a.offen { schritt(a, n) } else if !a.schritte.isEmpty { Text("Alle Schritte geschafft.").font(.subheadline).foregroundStyle(Farbe.text) }
                Spacer(minLength: 0)
                if art == .systemMedium { knopf(a) }
            case .hinweis(let o, let x):
                kopf(o, x, 4)
                Spacer(minLength: 0)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    private func kopf(_ oben: String, _ titel: String, _ zeilen: Int) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(oben).font(.footnote).foregroundStyle(Farbe.leise).lineLimit(1)
            Text(titel).font(.headline).foregroundStyle(Farbe.text).lineLimit(zeilen).privacySensitive()
        }
    }

    @ViewBuilder private func schritt(_ a: JetztStand.Aufgabe, _ n: Int) -> some View {
        let text = Text(a.schritte[n].t).font(.subheadline).foregroundStyle(Farbe.text).lineLimit(art == .systemSmall ? 3 : 2).privacySensitive()
        if #available(iOS 17.0, *) {
            Button(intent: SchrittAbhaken(id: a.id, nr: n)) {
                HStack(alignment: .firstTextBaseline, spacing: 8) { Image(systemName: "circle").foregroundStyle(Farbe.leise); text }
                    .frame(maxWidth: .infinity, minHeight: 36, alignment: .leading).contentShape(Rectangle())
            }
            .buttonStyle(.plain).accessibilityLabel("Schritt abhaken: \(a.schritte[n].t)")
        } else { text }
    }

    @ViewBuilder private func knopf(_ a: JetztStand.Aufgabe) -> some View {
        let fertig = a.offen == nil && !a.schritte.isEmpty
        if let url = URL(string: fertig ? "fluselo://heute" : "fluselo://fokus/\(a.id)") {
            Link(destination: url) {
                Text(fertig ? "Abhaken" : spaeter(a) ? "Schon anfangen" : "Los geht’s").font(.subheadline.bold()).foregroundStyle(Farbe.aufKnopf)
                    .padding(.horizontal, 18).frame(minHeight: 36).background(Farbe.knopf, in: RoundedRectangle(cornerRadius: 12))
            }
        }
    }
}

extension View {
    /// iOS 17 will den Hintergrund getrennt, davor gehört er samt Rand in die Ansicht
    @ViewBuilder func hintergrund(_ gross: Bool) -> some View {
        if #available(iOS 17.0, *) {
            containerBackground(for: .widget) { if gross { Farbe.flaeche } else { Color.clear } }
        } else if gross {
            padding(16).background(Farbe.flaeche)
        } else { self }
    }
}

/* ---- Fokus-Timer auf dem Sperrbildschirm und in der Dynamic Island ---- */

struct FokusAktivitaet: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: FokusAnzeige.self) { c in
            HStack(spacing: 14) {
                VStack(alignment: .leading, spacing: 3) {
                    Text(c.state.titel).font(.headline).lineLimit(2).privacySensitive()
                    if !c.state.schritt.isEmpty, !c.isStale { Text(c.state.schritt).font(.subheadline).foregroundStyle(.secondary).lineLimit(2).privacySensitive() }
                    if !c.isStale { balken(c.state) }
                }
                Spacer(minLength: 0)
                zeit(c, 32)
            }
            .padding(16) // Farben vom System: Der Sperrbildschirm mischt hell und dunkel, eigene Farben wären dort weiß auf weiß
        } dynamicIsland: { c in
            DynamicIsland {
                DynamicIslandExpandedRegion(.leading) { Text(c.state.titel).font(.headline).lineLimit(2).padding(.leading, 4) }
                DynamicIslandExpandedRegion(.trailing) { zeit(c, 26) }
                DynamicIslandExpandedRegion(.bottom) { if !c.state.schritt.isEmpty, !c.isStale { Text(c.state.schritt).font(.subheadline).foregroundStyle(.secondary).lineLimit(2) } }
            } compactLeading: {
                Image(systemName: "timer").foregroundStyle(.orange)
            } compactTrailing: {
                zeit(c, 14).frame(maxWidth: 48)
            } minimal: {
                Image(systemName: "timer").foregroundStyle(.orange)
            }
        }
    }

    private func balken(_ s: FokusAnzeige.ContentState) -> some View {
        ProgressView(timerInterval: s.von...max(s.von, s.bis), countsDown: true, label: { EmptyView() }, currentValueLabel: { EmptyView() }).tint(Farbe.knopf)
    }

    /// Nach dem Ende kann die App im Hintergrund nicht aufräumen, deshalb steht dann hier „Zeit um“
    @ViewBuilder private func zeit(_ c: ActivityViewContext<FokusAnzeige>, _ groesse: CGFloat) -> some View {
        if c.isStale || c.state.bis <= c.state.von {
            Text("Zeit um").font(.system(size: min(groesse, 20), weight: .bold))
        } else {
            Text(timerInterval: c.state.von...c.state.bis, countsDown: true).multilineTextAlignment(.trailing)
                .font(.system(size: groesse, weight: .bold, design: .rounded).monospacedDigit()).frame(maxWidth: groesse * 3.2, alignment: .trailing)
        }
    }
}
