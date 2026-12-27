package de.fluselo.app;

import android.content.res.Configuration;
import android.graphics.drawable.ColorDrawable;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        hintergrund(getResources().getConfiguration());
    }

    @Override
    public void onConfigurationChanged(Configuration neu) {
        super.onConfigurationChanged(neu);
        hintergrund(neu);
    }

    /** Zu sehen, bis Fluselo gezeichnet ist, und bei älteren Webansichten hinter Status- und Navigationsleiste. Gleiche Farben wie --bg in index.html. */
    private void hintergrund(Configuration c) {
        int farbe = (c.uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES ? 0xFF0D0F17 : 0xFFEEF0F5;
        getWindow().setBackgroundDrawable(new ColorDrawable(farbe));
        if (getBridge() != null) getBridge().getWebView().setBackgroundColor(farbe);
    }
}
