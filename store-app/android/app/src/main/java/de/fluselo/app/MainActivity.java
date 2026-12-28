package de.fluselo.app;

import android.content.res.Configuration;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        registerPlugin(JetztPlugin.class);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        hintergrund();
    }

    @Override
    public void onConfigurationChanged(Configuration neu) {
        super.onConfigurationChanged(neu);
        hintergrund();
    }

    // Sonst ist die Webansicht beim Start dunkel (backgroundColor in capacitor.config.json) und blitzt im hellen Design auf
    private void hintergrund() {
        if (getBridge() != null) getBridge().getWebView().setBackgroundColor(getColor(R.color.hintergrund));
    }
}
