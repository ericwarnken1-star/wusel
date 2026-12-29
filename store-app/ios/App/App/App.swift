import SwiftUI
import Capacitor

@main
struct CapacitorApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate

    var body: some Scene {
        WindowGroup {
            CapacitorView()
                // Nur die festen Ränder ignorieren, nicht die Tastatur. Sonst setzt SwiftUI die Höhe zurück,
                // die das Keyboard-Plugin einstellt, und die Tastatur verdeckt Knöpfe wie „Festhalten“.
                .ignoresSafeArea(.container)
                .onOpenURL { url in
                    if JetztPlugin.oeffne(url) { return }
                    SceneDelegateProxy.shared.handle(openURL: url)
                }
                .onContinueUserActivity(NSUserActivityTypeBrowsingWeb) { activity in
                    SceneDelegateProxy.shared.handle(userActivity: activity)
                }
        }
    }
}
