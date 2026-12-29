import SwiftUI
import WidgetKit

struct Eintrag: TimelineEntry { let date: Date; let k: Kurz? }

struct Zeitplan: TimelineProvider {
    static let beispiel = Kurz(jetzt: .init(titel: "Wäsche waschen", schritt: "Den Wäschekorb holen", um: ""), termine: [], offen: 3, geheim: false)
    func placeholder(in context: Context) -> Eintrag { Eintrag(date: Date(), k: Self.beispiel) }
    func getSnapshot(in context: Context, completion: @escaping (Eintrag) -> Void) { completion(Eintrag(date: Date(), k: context.isPreview ? Self.beispiel : Kurz.lies())) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<Eintrag>) -> Void) {
        let k = Kurz.lies(), jetzt = Date()
        // Weitere Bilder: Timer um, Termin dran, Tag vorbei
        completion(Timeline(entries: ([jetzt] + (k?.wechsel(nach: jetzt) ?? [])).map { Eintrag(date: $0, k: k) }, policy: .never))
    }
}

@main
struct FluseloZifferblatt: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "FluseloZifferblatt", provider: Zeitplan()) { Blick(e: $0).containerBackground(.clear, for: .widget) }
            .configurationDisplayName("Dein nächster Schritt")
            .description("Zeigt, was jetzt dran ist, und den laufenden Fokus-Timer.")
            .supportedFamilies([.accessoryRectangular, .accessoryCircular, .accessoryInline, .accessoryCorner])
    }
}

struct Blick: View {
    let e: Eintrag
    @Environment(\.widgetFamily) private var art
    private var bild: Kurz.Bild? { e.k?.bild(e.date) }
    private var timer: Kurz.Timer? { if case .timer(let t) = bild { t } else { nil } }
    private var satz: String {
        switch bild {
        case nil: "Fluselo öffnen"
        case .neuerTag: "Neuer Tag. Öffne Fluselo am iPhone."
        case .nichts: "Gerade nichts offen"
        case .geheim: "Dein nächster Schritt wartet"
        case .sache(let a, _): a.schritt.isEmpty ? a.titel : a.schritt
        case .timer(let t): t.titel
        }
    }

    var body: some View {
        switch art {
        case .accessoryInline:
            if let timer { Text(timer.pause ? "Pause " : "Fokus ") + zeit(timer) } else { Text(satz).privacySensitive() }
        case .accessoryCircular:
            if let timer { ring(timer) } else { zahl }
        case .accessoryCorner:
            if let timer {
                Image(systemName: "timer").font(.title2).widgetLabel { zeit(timer) }
            } else {
                Image(systemName: "checkmark.circle").font(.title2).widgetLabel { Text(satz).privacySensitive() }
            }
        default: breit
        }
    }

    private func zeit(_ t: Kurz.Timer) -> Text { Text(timerInterval: e.date...t.endet, countsDown: true) }

    private func ring(_ t: Kurz.Timer) -> some View {
        ProgressView(timerInterval: t.endet.addingTimeInterval(-t.ganz)...t.endet, countsDown: true, label: { Image(systemName: "timer") }, currentValueLabel: { Image(systemName: "timer") })
            .progressViewStyle(.circular).widgetAccentable().accessibilityLabel(t.pause ? "Pause läuft" : "Fokus-Timer läuft")
    }

    /// Eine Zahl gibt es nur, wenn sie stimmt: nicht ohne Stand und nicht mehr am nächsten Tag
    private var zahl: some View {
        let n = bild == nil || bild == .neuerTag ? nil : e.k?.offen
        return ZStack {
            AccessoryWidgetBackground()
            VStack(spacing: 0) {
                Image(systemName: "checkmark").font(n == nil ? .title3.bold() : .caption.bold()).widgetAccentable()
                if let n { Text("\(n)").font(.title3.bold()) }
            }
        }.accessibilityElement(children: .ignore).accessibilityLabel(n.map { "Noch \($0) offen" } ?? satz)
    }

    private var breit: some View {
        VStack(alignment: .leading, spacing: 1) {
            switch bild {
            case .timer(let t):
                Text(t.titel).font(.headline).lineLimit(1).widgetAccentable().privacySensitive()
                zeit(t).font(.title2.bold().monospacedDigit())
            case .sache(let a, let spaeter):
                Text(a.um.isEmpty ? a.titel : a.um + " " + a.titel).font(.headline).lineLimit(1).widgetAccentable().privacySensitive()
                Text(a.schritt.isEmpty ? (spaeter ? "Als Nächstes" : "Jetzt dran") : a.schritt).font(.body).lineLimit(2).privacySensitive()
            default:
                Text("Fluselo").font(.headline).widgetAccentable()
                Text(satz).font(.body).lineLimit(2)
            }
        }.frame(maxWidth: .infinity, alignment: .leading)
    }
}
