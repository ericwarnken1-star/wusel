import ActivityKit
import Foundation
import Security

/// Was gerade dran ist, für App und Widget. Den Stand schreibt index.html (jetztStand), er bleibt auf dem Gerät.
struct JetztStand: Codable {
    struct Schritt: Codable, Hashable { var t: String; var d: Bool }
    struct Aufgabe: Codable, Hashable {
        var id: String; var titel: String; var um: String; var schritte: [Schritt]
        /// Vorher ist die Aufgabe noch nicht dran
        var ab: Double?
        var offen: Int? { schritte.firstIndex { !$0.d } }
    }
    struct Termin: Codable { var ab: Double; var bis: Double; var aufgabe: Aufgabe }
    struct Timer: Codable { var titel: String; var schritt: String; var phase: String; var laeuft: Bool; var bis: Double }
    var bis: Double, fertig: Int, geheim: Bool, sperr: Bool
    var aufgabe: Aufgabe?, termine: [Termin], timer: Timer?

    static func ms(_ d: Date) -> Double { d.timeIntervalSince1970 * 1000 }
    static func datum(_ ms: Double) -> Date { Date(timeIntervalSince1970: ms / 1000) }

    /// Ein Termin rückt nach vorn, wenn es Zeit wird. Sonst gilt, was die App vorgeschlagen hat.
    func dran(_ d: Date) -> Aufgabe? {
        termine.first { $0.ab <= Self.ms(d) && Self.ms(d) < $0.bis }?.aufgabe ?? aufgabe
    }
    func laeuft(_ d: Date) -> Timer? {
        guard let t = timer, t.laeuft, t.bis > Self.ms(d) else { return nil }
        return t
    }
    /// Wann das Widget anders aussehen muss, ohne dass jemand die App öffnet
    func wechsel(nach d: Date) -> [Date] {
        let alle = [bis, timer?.laeuft == true ? timer!.bis : 0, aufgabe?.ab ?? 0] + termine.flatMap { [$0.ab, $0.bis] }
        return Set(alle.filter { $0 > Self.ms(d) && $0 <= bis }).sorted().map { Self.datum($0) }
    }

    static func lies() -> JetztStand? { Ablage.lies("stand").flatMap { try? JSONDecoder().decode(JetztStand.self, from: $0) } }
    func sichere() { if let d = try? JSONEncoder().encode(self) { Ablage.schreib("stand", d) } }
}

/// Was im Widget angetippt wurde. Wartet, bis index.html es abholt (jetztTat).
struct JetztTat: Codable {
    var art: String, id: String, nr: Int, t: String, at: Double

    static func merke(_ art: String, id: String, nr: Int = -1, t: String = "") {
        let neu = JetztTat(art: art, id: id, nr: nr, t: t, at: JetztStand.ms(Date()).rounded())
        if let d = try? JSONEncoder().encode(alle() + [neu]) { Ablage.schreib("taten", d) }
    }
    private static func alle() -> [JetztTat] { Ablage.lies("taten").flatMap { try? JSONDecoder().decode([JetztTat].self, from: $0) } ?? [] }
    static func hole() -> String {
        guard let d = Ablage.lies("taten"), let s = String(data: d, encoding: .utf8) else { return "[]" }
        Ablage.schreib("taten", nil)
        return s
    }
}

/// App und Widget teilen sich einen Schlüsselbund-Bereich (keychain-access-groups in beiden .entitlements).
/// Eine App Group müsste jemand erst von Hand bei Apple anlegen, der Schlüsselbund geht ohne.
/// Ohne Angabe nimmt iOS den ersten Bereich aus der Liste, deshalb steht der Name hier nicht.
enum Ablage {
    private static func frage(_ name: String) -> [String: Any] {
        [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: "fluselo.jetzt", kSecAttrAccount as String: name]
    }
    static func lies(_ name: String) -> Data? {
        var q = frage(name), r: CFTypeRef?
        q[kSecReturnData as String] = true
        return SecItemCopyMatching(q as CFDictionary, &r) == errSecSuccess ? r as? Data : nil
    }
    @discardableResult
    static func schreib(_ name: String, _ d: Data?) -> Bool {
        guard let d else { return SecItemDelete(frage(name) as CFDictionary) == errSecSuccess }
        let neu: [String: Any] = [kSecValueData as String: d]
        var s = SecItemUpdate(frage(name) as CFDictionary, neu as CFDictionary)
        if s == errSecItemNotFound {
            // Auch bei gesperrtem iPhone lesbar, sonst bliebe das Widget leer. Wandert nicht ins Backup.
            let q = frage(name).merging(neu) { a, _ in a }.merging([kSecAttrAccessible as String: kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly]) { a, _ in a }
            s = SecItemAdd(q as CFDictionary, nil)
        }
        return s == errSecSuccess
    }
}

/// Der laufende Fokus-Timer auf dem Sperrbildschirm und in der Dynamic Island
@available(iOS 16.2, *)
struct FokusAnzeige: ActivityAttributes {
    struct ContentState: Codable, Hashable { var titel: String; var schritt: String; var von: Date; var bis: Date }
}
