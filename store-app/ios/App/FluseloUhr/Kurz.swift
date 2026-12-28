import Foundation
import Security
import WidgetKit

/// Das Wenige, was aufs Zifferblatt passt. Die App schreibt es, die Anzeige liest es.
/// Es liegt im gemeinsamen Schlüsselbund der Uhr, dafür muss bei Apple nichts angelegt werden (wie beim Widget am iPhone).
struct Kurz: Codable, Equatable {
    var titel: String, schritt: String, um: String, offen: Int, geheim: Bool, tag: String
    var ende: Double?, ganz: Double?
    var endet: Date? { ende.map { Date(timeIntervalSince1970: $0 / 1000) } }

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
