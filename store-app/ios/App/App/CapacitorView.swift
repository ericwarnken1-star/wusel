import SwiftUI
import Capacitor

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        FluseloBruecke()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

// Plugins, die nicht aus einem Paket kommen, muss man hier selbst anmelden.
final class FluseloBruecke: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(JetztPlugin())
        bridge?.registerPluginInstance(UhrPlugin())
    }
}
