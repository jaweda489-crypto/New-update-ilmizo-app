package com.ilmizo.tarbiyah;

import android.app.AppOpsManager;
import android.app.NotificationManager;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.Process;
import android.provider.Settings;
import android.text.TextUtils;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

/**
 * Shared local-only storage & OS permission inspector for Ilmizo's native Android
 * Salah Focus App Blocker. All session data stays strictly on-device.
 */
public final class IlmizoSalahBlockerStore {

    public static final String PREFS_NAME = "ilmizo_salah_app_blocker_v1";

    private static final String KEY_ACTIVE = "active";
    private static final String KEY_ENDS_AT_MS = "endsAtMs";
    private static final String KEY_NEXT_PRAYER = "nextPrayerName";
    private static final String KEY_BLOCKED_PACKAGES = "blockedPackages";
    private static final String KEY_MINDFUL_EXIT = "mindfulExitGateEnabled";
    private static final String KEY_DND_BY_BLOCKER = "dndActivatedByBlocker";
    private static final String KEY_PREV_DND_FILTER = "previousDndFilter";
    private static final String KEY_INTERCEPTIONS = "blockedInterceptionsCount";
    private static final String KEY_AUTO_AZAN_ENABLED = "autoBlockAtAzanEnabled";
    private static final String KEY_AUTO_AZAN_PACKAGES = "autoBlockPackages";
    private static final String KEY_AUTO_AZAN_DURATION_MIN = "autoBlockDurationMinutes";
    private static final String KEY_AUTO_AZAN_DND = "autoBlockEnableDnd";
    private static final String KEY_AUTO_AZAN_MINDFUL_EXIT = "autoBlockMindfulExit";

    private IlmizoSalahBlockerStore() {}

    public static SharedPreferences prefs(Context context) {
        return context.getApplicationContext().getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
    }

    public static void startSession(
        Context context,
        Set<String> blockedPackages,
        long durationSeconds,
        String nextPrayerName,
        boolean enableDnd,
        boolean mindfulExitGateEnabled
    ) {
        long safeDurationSec = Math.max(30L, Math.min(durationSeconds, 7200L));
        long endsAtMs = System.currentTimeMillis() + (safeDurationSec * 1000L);

        Set<String> sanitized = new HashSet<>();
        String ownPkg = context.getPackageName();
        if (blockedPackages != null) {
            for (String pkg : blockedPackages) {
                if (pkg != null) {
                    String trimmed = pkg.trim();
                    if (!trimmed.isEmpty() && !trimmed.equals(ownPkg)) {
                        sanitized.add(trimmed);
                    }
                }
            }
        }

        SharedPreferences sp = prefs(context);
        SharedPreferences.Editor editor = sp.edit();
        editor.putBoolean(KEY_ACTIVE, true);
        editor.putLong(KEY_ENDS_AT_MS, endsAtMs);
        editor.putString(KEY_NEXT_PRAYER, nextPrayerName != null && !nextPrayerName.trim().isEmpty() ? nextPrayerName.trim() : "Salah");
        editor.putStringSet(KEY_BLOCKED_PACKAGES, sanitized);
        editor.putBoolean(KEY_MINDFUL_EXIT, mindfulExitGateEnabled);

        if (enableDnd && isDndAccessGranted(context)) {
            applyDndForSalah(context, editor);
        }

        editor.apply();
    }

    public static void stopSession(Context context) {
        SharedPreferences sp = prefs(context);
        restoreDndIfNeeded(context, sp);
        sp.edit()
            .putBoolean(KEY_ACTIVE, false)
            .putLong(KEY_ENDS_AT_MS, 0L)
            .putBoolean(KEY_DND_BY_BLOCKER, false)
            .apply();
    }

    public static boolean isSessionCurrentlyActive(Context context) {
        SharedPreferences sp = prefs(context);
        boolean active = sp.getBoolean(KEY_ACTIVE, false);
        if (!active) {
            return false;
        }
        long endsAtMs = sp.getLong(KEY_ENDS_AT_MS, 0L);
        if (endsAtMs <= System.currentTimeMillis()) {
            stopSession(context);
            return false;
        }
        return true;
    }

    public static long getEndsAtMs(Context context) {
        if (!isSessionCurrentlyActive(context)) {
            return 0L;
        }
        return prefs(context).getLong(KEY_ENDS_AT_MS, 0L);
    }

    public static int getRemainingSeconds(Context context) {
        long endsAtMs = getEndsAtMs(context);
        if (endsAtMs <= 0L) {
            return 0;
        }
        long diffMs = endsAtMs - System.currentTimeMillis();
        return diffMs > 0L ? (int) Math.ceil(diffMs / 1000.0) : 0;
    }

    public static String getNextPrayerName(Context context) {
        return prefs(context).getString(KEY_NEXT_PRAYER, "Salah");
    }

    public static boolean isMindfulExitGateEnabled(Context context) {
        return prefs(context).getBoolean(KEY_MINDFUL_EXIT, true);
    }

    public static Set<String> getBlockedPackages(Context context) {
        Set<String> stored = prefs(context).getStringSet(KEY_BLOCKED_PACKAGES, null);
        if (stored == null || stored.isEmpty()) {
            return Collections.emptySet();
        }
        return new HashSet<>(stored);
    }

    public static boolean isPackageCurrentlyBlocked(Context context, String packageName) {
        if (TextUtils.isEmpty(packageName)) {
            return false;
        }
        if (packageName.equals(context.getPackageName())) {
            return false;
        }
        if (!isSessionCurrentlyActive(context)) {
            return false;
        }
        return getBlockedPackages(context).contains(packageName);
    }

    public static int incrementInterceptionCount(Context context) {
        SharedPreferences sp = prefs(context);
        int next = sp.getInt(KEY_INTERCEPTIONS, 0) + 1;
        sp.edit().putInt(KEY_INTERCEPTIONS, next).apply();
        return next;
    }

    public static int getInterceptionCount(Context context) {
        return prefs(context).getInt(KEY_INTERCEPTIONS, 0);
    }

    public static void saveAutoAzanConfig(
        Context context,
        boolean enabled,
        Set<String> blockedPackages,
        int durationMinutes,
        boolean enableDnd,
        boolean mindfulExitGateEnabled
    ) {
        int safeMinutes = Math.max(5, Math.min(durationMinutes, 60));
        Set<String> sanitized = new HashSet<>();
        String ownPkg = context.getPackageName();
        if (blockedPackages != null) {
            for (String pkg : blockedPackages) {
                if (pkg != null) {
                    String trimmed = pkg.trim();
                    if (!trimmed.isEmpty() && !trimmed.equals(ownPkg)) {
                        sanitized.add(trimmed);
                    }
                }
            }
        }
        prefs(context).edit()
            .putBoolean(KEY_AUTO_AZAN_ENABLED, enabled)
            .putStringSet(KEY_AUTO_AZAN_PACKAGES, sanitized)
            .putInt(KEY_AUTO_AZAN_DURATION_MIN, safeMinutes)
            .putBoolean(KEY_AUTO_AZAN_DND, enableDnd)
            .putBoolean(KEY_AUTO_AZAN_MINDFUL_EXIT, mindfulExitGateEnabled)
            .apply();
    }

    public static boolean isAutoBlockAtAzanEnabled(Context context) {
        return prefs(context).getBoolean(KEY_AUTO_AZAN_ENABLED, false);
    }

    /**
     * Invoked automatically by IlmizoExactAdhanReceiver when a scheduled prayer Azan fires.
     * Starts an OS-level Salah Focus app-block session if the user enabled Auto-Lock at Azan
     * and granted Accessibility Shield permission.
     */
    public static boolean triggerAutoBlockIfEnabled(Context context, String prayerName) {
        SharedPreferences sp = prefs(context);
        if (!sp.getBoolean(KEY_AUTO_AZAN_ENABLED, false)) {
            return false;
        }
        if (!isAccessibilityServiceEnabled(context)) {
            return false;
        }
        Set<String> storedPkgs = sp.getStringSet(KEY_AUTO_AZAN_PACKAGES, null);
        if (storedPkgs == null || storedPkgs.isEmpty()) {
            return false;
        }
        int durationMin = Math.max(5, Math.min(sp.getInt(KEY_AUTO_AZAN_DURATION_MIN, 10), 60));
        boolean enableDnd = sp.getBoolean(KEY_AUTO_AZAN_DND, true);
        boolean mindfulExit = sp.getBoolean(KEY_AUTO_AZAN_MINDFUL_EXIT, true);

        startSession(
            context,
            new HashSet<>(storedPkgs),
            durationMin * 60L,
            prayerName != null && !prayerName.trim().isEmpty() ? prayerName.trim() : "Salah",
            enableDnd,
            mindfulExit
        );
        return true;
    }

    public static boolean isAccessibilityServiceEnabled(Context context) {
        try {
            int enabled = Settings.Secure.getInt(
                context.getContentResolver(),
                Settings.Secure.ACCESSIBILITY_ENABLED,
                0
            );
            if (enabled != 1) {
                return false;
            }
            String enabledServices = Settings.Secure.getString(
                context.getContentResolver(),
                Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES
            );
            if (TextUtils.isEmpty(enabledServices)) {
                return false;
            }
            ComponentName expected = new ComponentName(
                context.getPackageName(),
                IlmizoSalahBlockerAccessibilityService.class.getName()
            );
            String expectedFlat = expected.flattenToString();
            String expectedShort = expected.flattenToShortString();
            TextUtils.SimpleStringSplitter splitter = new TextUtils.SimpleStringSplitter(':');
            splitter.setString(enabledServices);
            while (splitter.hasNext()) {
                String entry = splitter.next();
                if (entry.equalsIgnoreCase(expectedFlat) || entry.equalsIgnoreCase(expectedShort)) {
                    return true;
                }
            }
        } catch (Exception ignored) {
            return false;
        }
        return false;
    }

    public static boolean isOverlayPermissionGranted(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
            return true;
        }
        try {
            return Settings.canDrawOverlays(context);
        } catch (Exception ignored) {
            return false;
        }
    }

    public static boolean isUsageStatsPermissionGranted(Context context) {
        try {
            AppOpsManager appOps = (AppOpsManager) context.getSystemService(Context.APP_OPS_SERVICE);
            if (appOps == null) {
                return false;
            }
            int mode;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                mode = appOps.unsafeCheckOpNoThrow(
                    AppOpsManager.OPSTR_GET_USAGE_STATS,
                    Process.myUid(),
                    context.getPackageName()
                );
            } else {
                mode = appOps.checkOpNoThrow(
                    AppOpsManager.OPSTR_GET_USAGE_STATS,
                    Process.myUid(),
                    context.getPackageName()
                );
            }
            return mode == AppOpsManager.MODE_ALLOWED;
        } catch (Exception ignored) {
            return false;
        }
    }

    public static boolean isDndAccessGranted(Context context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
            return false;
        }
        try {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            return nm != null && nm.isNotificationPolicyAccessGranted();
        } catch (Exception ignored) {
            return false;
        }
    }

    private static void applyDndForSalah(Context context, SharedPreferences.Editor editor) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
            return;
        }
        try {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null && nm.isNotificationPolicyAccessGranted()) {
                int prevFilter = nm.getCurrentInterruptionFilter();
                editor.putInt(KEY_PREV_DND_FILTER, prevFilter);
                editor.putBoolean(KEY_DND_BY_BLOCKER, true);
                // Alarms remain audible so Adhan / emergency alarms still ring
                nm.setInterruptionFilter(NotificationManager.INTERRUPTION_FILTER_ALARMS);
            }
        } catch (Exception ignored) {
            // Gracefully ignore OEM DND restrictions
        }
    }

    private static void restoreDndIfNeeded(Context context, SharedPreferences sp) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.M) {
            return;
        }
        if (!sp.getBoolean(KEY_DND_BY_BLOCKER, false)) {
            return;
        }
        try {
            NotificationManager nm = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (nm != null && nm.isNotificationPolicyAccessGranted()) {
                int prevFilter = sp.getInt(KEY_PREV_DND_FILTER, NotificationManager.INTERRUPTION_FILTER_ALL);
                nm.setInterruptionFilter(prevFilter);
            }
        } catch (Exception ignored) {
            // Ignore restore failure
        }
    }
}
