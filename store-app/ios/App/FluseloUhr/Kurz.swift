import Foundation
#if canImport(Security)
import Security
import WidgetKit
#endif

/// Das Wenige, was aufs Zifferblatt passt. Die App schreibt es, die Anzeige liest es und wechselt von selbst, wenn es Zeit wird.
struct Kurz: Codable, Equatable {
    struct Sache: Codable, Equatable {
        var titel: String, schritt: String, um: String
        var ab: Double?
        var zu: Double?
    }
    struct Timer: Codable, Equatable {
        var titel: String, ende: Double, ganz: Double, pause: Bool
        var endet: Date { Date(timeIntervalSince1970: ende / 1000) }
    }
    var jetzt: Sache?
    var termine: [Sache]
    var offen: Int
    var geheim: Bool
    var bis: Double?
    var timer: Timer?

    enum Bild: Equatable { case timer(Timer), neuerTag, nichts, geheim, sache(Sache, spaeter: Bool) }

    func bild(_ d: Date) -> Bild {
        let j = d.timeIntervalSince1970 * 1000
        if let t = timer, t.ende > j { return .timer(t) }
        if let bis, bis <= j { return .neuerTag }
        if offen == 0 { return .nichts }
        guard !geheim, let a = termine.first(where: { $0.ab ?? 0 <= j && j < $0.zu ?? 0 }) ?? jetzt else { return .geheim }
        return .sache(a, spaeter: a.ab ?? 0 > j)
    }

    /// Wann das Zifferblatt anders aussehen muss, ohne dass jemand die App öffnet
    func wechsel(nach d: Date) -> [Date] {
        let j = d.timeIntervalSince1970 * 1000, ende = max(bis ?? .infinity, timer?.ende ?? 0)
        let alle = [bis, timer?.ende, jetzt?.ab] + termine.flatMap { [$0.ab, $0.zu] }
        return Set(alle.compactMap { $0 }.filter { $0 > j && $0 <= ende }).sorted().map { Date(timeIntervalSince1970: $0 / 1000) }
    }
}

#if canImport(Security)
/// Liegt im gemeinsamen Schlüsselbund der Uhr, dafür muss bei Apple nichts angelegt werden (wie beim Widget am iPhone).
extension Kurz {
    private static let frage: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: "fluselo.uhr", kSecAttrAccount as String: "kurz"]

    static func lies() -> Kurz? {
        var q = frage, r: CFTypeRef?
        q[kSecReturnData as String] = true
        guard SecItemCopyMatching(q as CFDictionary, &r) == errSecSuccess, let d = r as? Data else { return nil }
        return try? JSONDecoder().decode(Kurz.self, from: d)
    }

    static func sichern(_ k: Kurz?) {
        SecItemDelete(frage as CFDictionary)
        if let k, let d = try? JSONEncoder().encode(k) {
            var q = frage
            q[kSecValueData as String] = d
            q[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
            let s = SecItemAdd(q as CFDictionary, nil)
            if s != errSecSuccess { NSLog("Uhr: Zifferblatt nicht gesichert (%d)", s) }
        }
        WidgetCenter.shared.reloadAllTimelines()
    }
}
#endif
