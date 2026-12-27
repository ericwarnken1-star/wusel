import XCTest

/// Führt Tipps und Eingaben aus, die test/handy-iphone.mjs als Dateien in /tmp/handy ablegt. Der Simulator darf auf die Platte des Macs zugreifen.
final class Bediener: XCTestCase {
    let app = XCUIApplication(bundleIdentifier: "de.fluselo.app")
    let system = XCUIApplication(bundleIdentifier: "com.apple.springboard")

    func finde(_ wo: XCUIApplication, _ muster: String) -> XCUIElement? {
        let p = NSPredicate(format: "label MATCHES[c] %@ OR identifier MATCHES[c] %@", muster, muster)
        for q in [wo.buttons, wo.cells, wo.images, wo.staticTexts, wo.otherElements] {
            let e = q.matching(p).firstMatch
            if e.exists { return e }
        }
        return nil
    }

    func testBedienen() throws {
        continueAfterFailure = true
        executionTimeAllowance = 3000
        let ordner = "/tmp/handy/"
        FileManager.default.createFile(atPath: ordner + "bereit", contents: nil)
        var n = 1
        while true {
            guard let d = FileManager.default.contents(atPath: ordner + "\(n).json"),
                  let b = try? JSONSerialization.jsonObject(with: d) as? [String: Any], let was = b["was"] as? String else { usleep(80_000); continue }
            var r: [String: Any] = ["ok": true]
            let text = b["text"] as? String ?? ""
            let andere = (b["app"] as? String).map { XCUIApplication(bundleIdentifier: $0) }
            switch was {
            case "ende": return
            case "start": app.launch()
            case "vor": app.activate()
            case "beende": app.terminate()
            case "home": XCUIDevice.shared.press(.home)
            case "tipp":
                app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: b["x"] as? Double ?? 0, dy: b["y"] as? Double ?? 0)).tap()
            case "text": app.typeText(text)
            case "knopf":
                let ende = Date().addingTimeInterval(b["warten"] as? Double ?? 10)
                var e: XCUIElement?
                repeat { e = finde(andere ?? app, text) ?? (andere == nil ? finde(system, text) : nil); if e == nil { usleep(300_000) } } while e == nil && Date() < ende
                if let e { r["label"] = e.label; e.tap() } else { r["ok"] = false }
            case "da": r["ok"] = finde(andere ?? app, text) != nil || (andere == nil && finde(system, text) != nil)
            case "tastatur": r["ok"] = app.keyboards.count > 0; if app.keyboards.count > 0 { r["y"] = app.keyboards.firstMatch.frame.minY }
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
