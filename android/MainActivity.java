package com.rymikx.moscowcityrun;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.pm.ApplicationInfo;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.IOException;
import java.util.Collections;

public final class MainActivity extends Activity {
    private static final String GAME = "https://appassets.androidplatform.net/assets/index.html";
    private FrameLayout root;
    private WebView game;
    private boolean active;
    private boolean failed;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        root = new FrameLayout(this);
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets safe = insets.getInsets(WindowInsets.Type.displayCutout());
                view.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return insets;
            });
        }
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                android.window.OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::navigateBack);
        }
        openGame();
    }

    private void openGame() {
        failed = false;
        game = new WebView(this);
        WebView.setWebContentsDebuggingEnabled(
            (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        WebSettings settings = game.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowContentAccess(false);
        settings.setAllowFileAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        game.setOverScrollMode(View.OVER_SCROLL_NEVER);
        game.setBackgroundColor(0xff152446);
        game.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return !GAME.equals(request.getUrl().toString());
            }

            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (request.isForMainFrame() && GAME.equals(request.getUrl().toString())) {
                    try {
                        return new WebResourceResponse("text/html", "UTF-8", getAssets().open("index.html"));
                    } catch (IOException error) {
                        view.post(() -> reportError(view));
                    }
                }
                return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    Collections.emptyMap(), null);
            }

            @Override public void onPageFinished(WebView view, String url) {
                if (view != game) return;
                view.evaluateJavascript("!!window.MoscowAndroid", ready -> {
                    if (!"true".equals(ready)) reportError(view);
                    else if (!active && game == view) pauseGame();
                });
            }

            @Override public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                reportError(view);
                return true;
            }
        });
        root.addView(game);
        game.loadUrl(GAME);
    }

    private void reportError(WebView view) {
        if (game != view || failed || isFinishing() || isDestroyed()) return;
        failed = true;
        disposeGame();
        new AlertDialog.Builder(this)
            .setTitle("Moscow City Run")
            .setMessage("Игра не запустилась. Проверьте поддержку WebGL и обновите Android System WebView.")
            .setPositiveButton("Повторить", (dialog, which) -> openGame())
            .setNegativeButton("Закрыть", (dialog, which) -> finish())
            .setCancelable(false).show();
    }

    @Override public void onWindowFocusChanged(boolean focused) {
        super.onWindowFocusChanged(focused);
        if (!focused) return;
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController bars = getWindow().getInsetsController();
            if (bars != null) {
                bars.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                bars.hide(WindowInsets.Type.systemBars());
            }
        } else {
            root.setSystemUiVisibility(View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY);
        }
    }

    @Override public void onBackPressed() {
        navigateBack();
    }

    private void navigateBack() {
        if (game == null) return;
        game.evaluateJavascript("window.MoscowAndroid && window.MoscowAndroid.back()", result -> {
            if (active && "false".equals(result)) moveTaskToBack(true);
        });
    }

    private void pauseGame() {
        game.evaluateJavascript("window.MoscowAndroid && window.MoscowAndroid.background()", null);
    }

    @Override protected void onPause() {
        active = false;
        if (game != null) {
            pauseGame();
            game.onPause();
        }
        super.onPause();
    }

    @Override protected void onResume() {
        super.onResume();
        active = true;
        if (game != null) game.onResume();
    }

    private void disposeGame() {
        if (game == null) return;
        root.removeView(game);
        game.destroy();
        game = null;
    }

    @Override protected void onDestroy() {
        disposeGame();
        super.onDestroy();
    }
}
