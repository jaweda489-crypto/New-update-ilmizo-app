package com.ilmizo.tarbiyah;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.json.JSONException;

/**
 * Capacitor Plugin bridge exposing native Android OS-level Salah App Blocking,
 * live Accessibility/Overlay/UsageStats/DND permission checks, 1-tap System Settings launchers,
 * and automatic Do Not Disturb activation during active Salah Focus sessions.
 */
@CapacitorPlugin(name = "IlmizoSalahBlocker")
public class IlmizoSalahBlockerPlugin extends Plugin {

    @PluginMethod
    public void getStatus(PluginCall call) {
        call.resolve(buildStatusObject(getContext()));
    }

    @PluginMethod
    public void startFocusBlock(PluginCall call) {
        Context context = getContext();
        Set<String> packages = new HashSet<>();
        JSArray arr = call.getArray("blockedPackages");
        if (arr != null) {
            try {
                List<String> list = arr.toList();
                for (Object item : list) {
                    if (item != null) {
                        packages.add(String.valueOf(item));
                    }
                }
            } catch (JSONException ignored) {
                // Keep sanitized list
            }
        }

        int durationSeconds = call.getInt("durationSeconds", 600);
        String nextPrayerName = call.getString("nextPrayerName", "Salah");
        boolean enableDnd = Boolean.TRUE.equals(call.getBoolean("enableDnd", true));
        boolean mindfulExitGateEnabled = Boolean.TRUE.equals(call.getBoolean("mindfulExitGateEnabled", true));

        IlmizoSalahBlockerStore.startSession(
            context,
            packages,
            durationSeconds,
            nextPrayerName,
            enableDnd,
            mindfulExitGateEnabled
        );

        call.resolve(buildStatusObject(context));
    }

    @PluginMethod
    public void stopFocusBlock(PluginCall call) {
        Context context = getContext();
        IlmizoSalahBlockerStore.stopSession(context);
        call.resolve(buildStatusObject(context));
    }

    @PluginMethod
    public void configureAutoAzanBlock(PluginCall call) {
        Context context = getContext();
        boolean enabled = Boolean.TRUE.equals(call.getBoolean("enabled", false));
        int durationMinutes = call.getInt("durationMinutes", 10);
        boolean enableDnd = Boolean.TRUE.equals(call.getBoolean("enableDnd", true));
        boolean mindfulExitGateEnabled = Boolean.TRUE.equals(call.getBoolean("mindfulExitGateEnabled", true));

        Set<String> packages = new HashSet<>();
        JSArray arr = call.getArray("blockedPackages");
        if (arr != null) {
            try {
                List<String> list = arr.toList();
                for (Object item : list) {
                    if (item != null) {
                        packages.add(String.valueOf(item));
                    }
                }
            } catch (JSONException ignored) {
                // Keep sanitized packages
            }
        }

        IlmizoSalahBlockerStore.saveAutoAzanConfig(
            context,
            enabled,
            packages,
            durationMinutes,
            enableDnd,
            mindfulExitGateEnabled
        );
        call.resolve(buildStatusObject(context));
    }

    @PluginMethod
    public void openAccessibilitySettings(PluginCall call) {
        openSettingsIntent(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS), call);
    }

    @PluginMethod
    public void openOverlaySettings(PluginCall call) {
        Intent intent;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            intent = new Intent(
                Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                Uri.parse("package:" + getContext().getPackageName())
            );
        } else {
            intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
        }
        openSettingsIntent(intent, call);
    }

    @PluginMethod
    public void openUsageAccessSettings(PluginCall call) {
        openSettingsIntent(new Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS), call);
    }

    @PluginMethod
    public void openDndSettings(PluginCall call) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            openSettingsIntent(new Intent(Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS), call);
        } else {
            openSettingsIntent(new Intent(Settings.ACTION_SOUND_SETTINGS), call);
        }
    }

    private void openSettingsIntent(Intent intent, PluginCall call) {
        try {
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            JSObject ret = new JSObject();
            ret.put("opened", true);
            call.resolve(ret);
        } catch (Exception ex) {
            JSObject ret = new JSObject();
            ret.put("opened", false);
            ret.put("reason", ex.getMessage());
            call.resolve(ret);
        }
    }

    private JSObject buildStatusObject(Context context) {
        boolean active = IlmizoSalahBlockerStore.isSessionCurrentlyActive(context);
        JSArray blockedArr = new JSArray();
        for (String pkg : IlmizoSalahBlockerStore.getBlockedPackages(context)) {
            blockedArr.put(pkg);
        }

        JSObject ret = new JSObject();
        ret.put("supported", true);
        ret.put("platform", "android");
        ret.put("accessibilityEnabled", IlmizoSalahBlockerStore.isAccessibilityServiceEnabled(context));
        ret.put("overlayEnabled", IlmizoSalahBlockerStore.isOverlayPermissionGranted(context));
        ret.put("usageStatsEnabled", IlmizoSalahBlockerStore.isUsageStatsPermissionGranted(context));
        ret.put("dndAccessEnabled", IlmizoSalahBlockerStore.isDndAccessGranted(context));
        ret.put("active", active);
        ret.put("endsAtMs", IlmizoSalahBlockerStore.getEndsAtMs(context));
        ret.put("remainingSeconds", IlmizoSalahBlockerStore.getRemainingSeconds(context));
        ret.put("nextPrayerName", IlmizoSalahBlockerStore.getNextPrayerName(context));
        ret.put("blockedPackages", blockedArr);
        ret.put("blockedInterceptionsCount", IlmizoSalahBlockerStore.getInterceptionCount(context));
        ret.put("autoBlockAtAzanEnabled", IlmizoSalahBlockerStore.isAutoBlockAtAzanEnabled(context));
        return ret;
    }
}
