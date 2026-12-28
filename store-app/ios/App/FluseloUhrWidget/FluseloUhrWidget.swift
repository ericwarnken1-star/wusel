import SwiftUI
import WidgetKit

struct Eintrag: TimelineEntry { let date: Date; let k: Kurz? }

struct Zeitplan: TimelineProvider {
    static let beispiel = Kurz(titel: "Wäsche waschen", schritt: "Den Wäschekorb holen", um: "", offen: 3, geheim: false, tag: "")
    func placeholder(in context: Context) -> Eintrag { Eintrag(date: Date(), k: Self.beispiel) }
    func getSnapshot(in context: Context, completion: @escaping (Eintrag) -> Void) { completion(Eintrag(date: Date(), k: context.isPreview ? Self.beispiel : Kurz.lies())) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<Eintrag>) -> Void) {
        let k = Kurz.lies(), jetzt = Date()
        // Zweites Bild für den Moment, in dem der Timer abläuft
        completion(Timeline(entries: ([jetzt] + [k?.endet].compactMap { $0 }.filter { $0 > jetzt }).map { Eintrag(date: $0, k: k) }, policy: .never))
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
    private var endet: Date? { e.k?.endet.flatMap { $0 > e.date ? $0 : nil } }
    private var satz: String {
        guard let k = e.k else { return "Fluselo öffnen" }
        if k.offen == 0 { return "Gerade nichts offen" }
        if k.geheim { return "Dein nächster Schritt wartet" }
        return k.schritt.isEmpty ? k.titel : k.schritt
    }

    var body: some View {
        switch art {
        case .accessoryInline:
            if let endet { Text("Fokus ") + Text(timerInterval: e.date...endet, countsDown: true) } else { Text(satz).privacySensitive() }
        case .accessoryCircular:
            if let endet { ring(endet) } else { zahl }
        case .accessoryCorner:
            if let endet {
                Image(systemName: "timer").font(.title2).widgetLabel { Text(timerInterval: e.date...endet, countsDown: true) }
            } else {
                Image(systemName: "checkmark.circle").font(.title2).widgetLabel { Text(satz).privacySensitive() }
            }
        default: breit
        }
    }

    private func ring(_ endet: Date) -> some View {
        ProgressView(timerInterval: endet.addingTimeInterval(-(e.k?.ganz ?? 1500))...endet, countsDown: true, label: { Image(systemName: "timer") }, currentValueLabel: { Image(systemName: "timer") })
            .progressViewStyle(.circular).widgetAccentable().accessibilityLabel("Fokus-Timer läuft")
    }

    private var zahl: some View {
        ZStack {
            AccessoryWidgetBackground()
            VStack(spacing: 0) {
                Image(systemName: "checkmark").font(.caption.bold()).widgetAccentable()
                Text("\(e.k?.offen ?? 0)").font(.title3.bold())
            }
        }.accessibilityElement(children: .ignore).accessibilityLabel("Noch \(e.k?.offen ?? 0) offen")
    }

    private var breit: some View {
        VStack(alignment: .leading, spacing: 1) {
            if let endet {
                Text(e.k?.titel.isEmpty == false ? e.k!.titel : "Fokus").font(.headline).lineLimit(1).widgetAccentable().privacySensitive()
                Text(timerInterval: e.date...endet, countsDown: true).font(.title2.bold().monospacedDigit())
            } else if let k = e.k, k.offen > 0, !k.geheim {
                Text(k.um.isEmpty ? k.titel : k.um + " " + k.titel).font(.headline).lineLimit(1).widgetAccentable().privacySensitive()
                Text(k.schritt.isEmpty ? "Jetzt dran" : k.schritt).font(.body).lineLimit(2).privacySensitive()
            } else {
                Text("Fluselo").font(.headline).widgetAccentable()
                Text(satz).font(.body).lineLimit(2)
            }
        }.frame(maxWidth: .infinity, alignment: .leading)
    }
}
