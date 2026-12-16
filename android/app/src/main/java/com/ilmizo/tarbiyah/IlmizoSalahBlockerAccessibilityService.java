package com.ilmizo.tarbiyah;

import android.accessibilityservice.AccessibilityService;
import android.content.Intent;
import android.text.TextUtils;
import android.view.accessibility.AccessibilityEvent;

/**
 * Privacy-first Android AccessibilityService for Ilmizo Salah Focus Mode.
 * Only inspects foreground window package names (canRetrieveWindowContent="false")
 * while an active Salah Focus session is running, launching IlmizoSalahBlockOverlayActivity
 * whenever a user opens a distraction app they explicitly chose to pause.
 */
public class IlmizoSalahBlockerAccessibilityService extends AccessibilityService {

    private String lastInterceptedPackage = "";
    private long lastInterceptedAtMs = 0L;

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        if (event == null || event.getEventType() != AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED) {
            return;
        }
        CharSequence pkgSeq = event.getPackageName();
        if (TextUtils.isEmpty(pkgSeq)) {
            return;
        }
        String pkg = pkgSeq.toString();

        // Never block Ilmizo itself, Android System UI, or Settings
        if (
            pkg.equals(getPackageName()) ||
            pkg.equals("com.android.systemui") ||
            pkg.equals("com.android.settings")
        ) {
            return;
        }

        if (!IlmizoSalahBlockerStore.isPackageCurrentlyBlocked(this, pkg)) {
            return;
        }

        long now = System.currentTimeMillis();
        if (pkg.equals(lastInterceptedPackage) && (now - lastInterceptedAtMs) < 900L) {
            return;
        }
        lastInterceptedPackage = pkg;
        lastInterceptedAtMs = now;

        IlmizoSalahBlockerStore.incrementInterceptionCount(this);

        Intent shieldIntent = new Intent(this, IlmizoSalahBlockOverlayActivity.class);
        shieldIntent.addFlags(
            Intent.FLAG_ACTIVITY_NEW_TASK |
            Intent.FLAG_ACTIVITY_CLEAR_TOP |
            Intent.FLAG_ACTIVITY_SINGLE_TOP |
            Intent.FLAG_ACTIVITY_EXCLUDE_FROM_RECENTS
        );
        shieldIntent.putExtra(IlmizoSalahBlockOverlayActivity.EXTRA_BLOCKED_PACKAGE, pkg);
        shieldIntent.putExtra(
            IlmizoSalahBlockOverlayActivity.EXTRA_NEXT_PRAYER,
            IlmizoSalahBlockerStore.getNextPrayerName(this)
        );
        startActivity(shieldIntent);
    }

    @Override
    public void onInterrupt() {
        // Nothing to tear down
    }
}
