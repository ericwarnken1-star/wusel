import SwiftUI
import Capacitor

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        FluseloBruecke()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

/// Meldet die eigenen Plugins an, die nicht als Paket kommen
class FluseloBruecke: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(JetztPlugin())
    }
}
