package de.fluselo.app;

import android.content.res.Configuration;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // Bis Fluselo gezeichnet ist, sieht man nur diese Farbe. Sie entspricht --bg in index.html, sonst blitzt es im hellen Design erst dunkel auf.
        boolean dunkel = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
        getBridge().getWebView().setBackgroundColor(dunkel ? 0xFF0D0F17 : 0xFFEEF0F5);
    }
}
