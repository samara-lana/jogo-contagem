package io.github.samara_lana.contagem;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Insets;
import android.net.ConnectivityManager;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.webkit.WebViewAssetLoader;

/** Shows the game from its site, so updates arrive without a new release, and from the copy inside the app when offline. */
public class GameActivity extends Activity {
    private static final String HOST = "samara-lana.github.io";
    private static final String PATH = "/jogo-contagem/";
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.setBackgroundColor(0xFF59CFE5);
        setContentView(web);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setTextZoom(100);

        WebViewAssetLoader inside = new WebViewAssetLoader.Builder()
            .setDomain(HOST).addPathHandler(PATH, new WebViewAssetLoader.AssetsPathHandler(this)).build();
        boolean offline = !online();
        web.setWebViewClient(new WebViewClient() {
            private boolean fallback = offline;

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return fallback ? inside.shouldInterceptRequest(request.getUrl()) : null;
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, android.webkit.WebResourceError error) {
                if (request.isForMainFrame() && !fallback) { fallback = true; view.loadUrl(home()); }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri url = request.getUrl();
                if (HOST.equals(url.getHost())) return false;
                startActivity(new Intent(Intent.ACTION_VIEW, url));
                return true;
            }
        });
        if (Build.VERSION.SDK_INT >= 30) web.setOnApplyWindowInsetsListener((view, insets) -> {
            Insets keyboard = insets.getInsets(WindowInsets.Type.ime());
            view.setPadding(0, 0, 0, keyboard.bottom);
            return view.onApplyWindowInsets(insets);
        });
        if (state == null || web.restoreState(state) == null) web.loadUrl(home());
    }

    private static String home() { return "https://" + HOST + PATH + "index.html"; }

    private boolean online() {
        ConnectivityManager manager = getSystemService(ConnectivityManager.class);
        NetworkCapabilities now = manager.getNetworkCapabilities(manager.getActiveNetwork());
        return now != null && now.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
    }

    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onSaveInstanceState(Bundle state) { super.onSaveInstanceState(state); web.saveState(state); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
