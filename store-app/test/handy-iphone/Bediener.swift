import XCTest

/// Führt Tipps und Eingaben aus, die test/handy-iphone.mjs als Dateien in /tmp/handy ablegt. Der Simulator darf auf die Platte des Macs zugreifen.
/// Steigt er aus, startet ihn der Workflow neu, und er macht beim ersten Auftrag ohne Antwort weiter.
final class Bediener: XCTestCase {
    let app = XCUIApplication(bundleIdentifier: "de.fluselo.app")
    let system = XCUIApplication(bundleIdentifier: "com.apple.springboard")

    /// Vor jedem Tipp wartet XCTest bis zu 60 Sekunden, bis sich nichts mehr bewegt. Bei einer Webansicht passiert das fast nie.
    static let ohneWarten: Void = {
        guard let c = NSClassFromString("XCUIApplicationProcess") else { return }
        if let m = class_getInstanceMethod(c, NSSelectorFromString("waitForQuiescenceIncludingAnimationsIdle:")) {
            method_setImplementation(m, imp_implementationWithBlock({ (_: AnyObject, _: Bool) in } as @convention(block) (AnyObject, Bool) -> Void))
        }
        if let m = class_getInstanceMethod(c, NSSelectorFromString("waitForQuiescenceIncludingAnimationsIdle:isPreEvent:")) {
            method_setImplementation(m, imp_implementationWithBlock({ (_: AnyObject, _: Bool, _: Bool) in } as @convention(block) (AnyObject, Bool, Bool) -> Void))
        }
    }()

    func finde(_ wo: XCUIApplication, _ muster: String) -> XCUIElement? {
        let p = NSPredicate(format: "label MATCHES[c] %@ OR identifier MATCHES[c] %@", muster, muster)
        for q in [wo.buttons, wo.descendants(matching: .any)] {
            let e = q.matching(p).firstMatch
            if e.exists { return e }
        }
        return nil
    }

    func testBedienen() throws {
        continueAfterFailure = true
        _ = Self.ohneWarten
        let ordner = "/tmp/handy/", da = FileManager.default
        var n = 1
        while da.fileExists(atPath: ordner + "\(n).aus.json") { n += 1 }
        da.createFile(atPath: ordner + "bereit", contents: nil)
        while true {
            guard let d = da.contents(atPath: ordner + "\(n).json"),
                  let b = try? JSONSerialization.jsonObject(with: d) as? [String: Any], let was = b["was"] as? String else { usleep(80_000); continue }
            var r: [String: Any] = ["ok": true]
            let text = b["text"] as? String ?? ""
            let andere = (b["app"] as? String).map { XCUIApplication(bundleIdentifier: $0) }
            switch was {
            case "ende": return
            case "home": XCUIDevice.shared.press(.home)
            case "tipp":
                // Über den Home-Bildschirm getippt: Der ist gleich groß, und XCTest muss dafür nicht die ganze Webseite auslesen
                system.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: b["x"] as? Double ?? 0, dy: b["y"] as? Double ?? 0)).tap()
            case "lang":
                system.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: b["x"] as? Double ?? 0, dy: b["y"] as? Double ?? 0)).press(forDuration: 2)
            case "seite": // eine Seite weiter auf dem Home-Bildschirm
                let von = system.coordinate(withNormalizedOffset: CGVector(dx: 0.9, dy: 0.62))
                von.press(forDuration: 0.05, thenDragTo: system.coordinate(withNormalizedOffset: CGVector(dx: 0.1, dy: 0.62)))
            case "sperren": // sperren und wieder aufwecken: Danach ist der Sperrbildschirm zu sehen
                let taste = NSSelectorFromString("pressLockButton")
                XCUIDevice.shared.perform(taste); sleep(3); XCUIDevice.shared.perform(taste)
            case "text": (andere ?? app).typeText(text)
            case "knopf":
                let ende = Date().addingTimeInterval(b["warten"] as? Double ?? 20)
                var e: XCUIElement?
                repeat { e = finde(andere ?? app, text) ?? (andere == nil ? finde(system, text) : nil); if e == nil { usleep(300_000) } } while e == nil && Date() < ende
                if let e { r["label"] = e.label; e.tap() } else { r["ok"] = false }
            case "da": r["ok"] = finde(andere ?? app, text) != nil || (andere == nil && finde(system, text) != nil)
            case "zustand": r["app"] = app.state.rawValue; if let andere { r["andere"] = andere.state.rawValue }
            case "baum": r["text"] = (andere ?? app).debugDescription
            default: r["ok"] = false
            }
            let aus = try JSONSerialization.data(withJSONObject: r)
            try aus.write(to: URL(fileURLWithPath: ordner + "\(n).aus.json"), options: .atomic)
            n += 1
        }
    }
}
