package de.fluselo.app;

import android.content.res.Configuration;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        // Android hatte Fluselo im Hintergrund beendet und bringt jetzt den Aufruf von damals wieder mit. Ein alter Tipp im Widget soll keinen Timer starten.
        if (savedInstanceState != null && getIntent() != null) getIntent().removeExtra(Jetzt.EXTRA_TAT);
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
