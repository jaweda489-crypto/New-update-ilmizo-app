package com.ilmizo.tarbiyah;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import java.util.Locale;

/**
 * Full-screen native Android Salah Focus Shield displayed whenever a user opens a
 * blocked distraction app during an active Salah Focus session.
 * Includes a live countdown, "Return to Ilmizo" action, and a safe 3x Dhikr Mindful Exit.
 */
public class IlmizoSalahBlockOverlayActivity extends Activity {

    public static final String EXTRA_BLOCKED_PACKAGE = "blockedPackage";
    public static final String EXTRA_NEXT_PRAYER = "nextPrayerName";

    private static final String[] DHIKR_STEPS = new String[] {
        "SubhanAllah (1/3)",
        "Alhamdulillah (2/3)",
        "Allahu Akbar · Unlock (3/3)"
    };

    private final Handler timerHandler = new Handler(Looper.getMainLooper());
    private TextView countdownView;
    private TextView subtitleView;
    private Button mindfulExitBtn;
    private int dhikrTapCount = 0;

    private final Runnable tickRunnable = new Runnable() {
        @Override
        public void run() {
            int remainingSec = IlmizoSalahBlockerStore.getRemainingSeconds(IlmizoSalahBlockOverlayActivity.this);
            if (remainingSec <= 0) {
                finish();
                return;
            }
            if (countdownView != null) {
                int mins = remainingSec / 60;
                int secs = remainingSec % 60;
                countdownView.setText(String.format(Locale.US, "%02d:%02d", mins, secs));
            }
            timerHandler.postDelayed(this, 1000L);
        }
    };

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        buildUi();
        updateFromIntent(getIntent());
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        dhikrTapCount = 0;
        updateFromIntent(intent);
        updateExitButtonLabel();
    }

    @Override
    protected void onResume() {
        super.onResume();
        timerHandler.removeCallbacks(tickRunnable);
        timerHandler.post(tickRunnable);
    }

    @Override
    protected void onPause() {
        super.onPause();
        timerHandler.removeCallbacks(tickRunnable);
    }

    @Override
    public void onBackPressed() {
        // Send user to Android Home rather than back into the blocked distraction app
        Intent homeIntent = new Intent(Intent.ACTION_MAIN);
        homeIntent.addCategory(Intent.CATEGORY_HOME);
        homeIntent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivity(homeIntent);
        finish();
    }

    private void buildUi() {
        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setGravity(Gravity.CENTER);
        root.setBackgroundColor(Color.parseColor("#062314"));
        int padH = dp(24);
        int padV = dp(32);
        root.setPadding(padH, padV, padH, padV);

        // Badge pill
        TextView badge = new TextView(this);
        badge.setText("SALAH FOCUS SHIELD ACTIVE");
        badge.setTextColor(Color.parseColor("#FDE68A"));
        badge.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12);
        badge.setTypeface(Typeface.DEFAULT_BOLD);
        badge.setPadding(dp(16), dp(8), dp(16), dp(8));
        GradientDrawable badgeBg = new GradientDrawable();
        badgeBg.setColor(Color.parseColor("#14492B"));
        badgeBg.setCornerRadius(dp(999));
        badgeBg.setStroke(dp(1), Color.parseColor("#DFB958"));
        badge.setBackground(badgeBg);
        LinearLayout.LayoutParams badgeLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.WRAP_CONTENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        badgeLp.bottomMargin = dp(20);
        root.addView(badge, badgeLp);

        // Countdown timer
        countdownView = new TextView(this);
        countdownView.setText("10:00");
        countdownView.setTextColor(Color.WHITE);
        countdownView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 52);
        countdownView.setTypeface(Typeface.DEFAULT_BOLD);
        countdownView.setGravity(Gravity.CENTER);
        root.addView(countdownView);

        // Subtitle naming the blocked app & prayer
        subtitleView = new TextView(this);
        subtitleView.setText("This app is paused for your Salah.");
        subtitleView.setTextColor(Color.parseColor("#BBF7D0"));
        subtitleView.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        subtitleView.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams subLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        subLp.topMargin = dp(8);
        subLp.bottomMargin = dp(24);
        root.addView(subtitleView, subLp);

        // Quran 23:1-2 anchor card
        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setGravity(Gravity.CENTER);
        card.setPadding(dp(20), dp(18), dp(20), dp(18));
        GradientDrawable cardBg = new GradientDrawable();
        cardBg.setColor(Color.parseColor("#0D3822"));
        cardBg.setCornerRadius(dp(22));
        cardBg.setStroke(dp(1), Color.parseColor("#4DDFB958"));
        card.setBackground(cardBg);

        TextView arabic = new TextView(this);
        arabic.setText("قَدْ أَفْلَحَ ٱلْمُؤْمِنُونَ ۝ ٱلَّذِينَ هُمْ فِى صَلَاتِهِمْ خَـٰشِعُونَ");
        arabic.setTextColor(Color.WHITE);
        arabic.setTextSize(TypedValue.COMPLEX_UNIT_SP, 22);
        arabic.setGravity(Gravity.CENTER);
        card.addView(arabic);

        TextView translation = new TextView(this);
        translation.setText("“Successful indeed are the believers — those who humble themselves in their Salah.” (23:1–2)");
        translation.setTextColor(Color.parseColor("#D1FAE5"));
        translation.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        translation.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams trLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        trLp.topMargin = dp(10);
        card.addView(translation, trLp);

        LinearLayout.LayoutParams cardLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        cardLp.bottomMargin = dp(28);
        root.addView(card, cardLp);

        // Primary CTA: Return to Ilmizo Sanctuary
        Button returnBtn = new Button(this);
        returnBtn.setText("Return to Ilmizo Salah Sanctuary");
        returnBtn.setAllCaps(false);
        returnBtn.setTextColor(Color.parseColor("#112A1E"));
        returnBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        returnBtn.setTypeface(Typeface.DEFAULT_BOLD);
        GradientDrawable goldBg = new GradientDrawable();
        goldBg.setColor(Color.parseColor("#F5B935"));
        goldBg.setCornerRadius(dp(16));
        returnBtn.setBackground(goldBg);
        returnBtn.setMinHeight(dp(52));
        returnBtn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                Intent ilmizoIntent = new Intent(IlmizoSalahBlockOverlayActivity.this, MainActivity.class);
                ilmizoIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP | Intent.FLAG_ACTIVITY_CLEAR_TOP);
                startActivity(ilmizoIntent);
                finish();
            }
        });
        LinearLayout.LayoutParams returnLp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        );
        returnLp.bottomMargin = dp(12);
        root.addView(returnBtn, returnLp);

        // Safe Escape Hatch: 3x Dhikr Mindful Exit
        mindfulExitBtn = new Button(this);
        mindfulExitBtn.setAllCaps(false);
        mindfulExitBtn.setTextColor(Color.parseColor("#E2E8F0"));
        mindfulExitBtn.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
        GradientDrawable subtleBg = new GradientDrawable();
        subtleBg.setColor(Color.parseColor("#193D29"));
        subtleBg.setCornerRadius(dp(16));
        subtleBg.setStroke(dp(1), Color.parseColor("#33FFFFFF"));
        mindfulExitBtn.setBackground(subtleBg);
        mindfulExitBtn.setMinHeight(dp(48));
        updateExitButtonLabel();
        mindfulExitBtn.setOnClickListener(new View.OnClickListener() {
            @Override
            public void onClick(View v) {
                boolean gateEnabled = IlmizoSalahBlockerStore.isMindfulExitGateEnabled(IlmizoSalahBlockOverlayActivity.this);
                if (!gateEnabled) {
                    IlmizoSalahBlockerStore.stopSession(IlmizoSalahBlockOverlayActivity.this);
                    finish();
                    return;
                }
                dhikrTapCount += 1;
                if (dhikrTapCount >= 3) {
                    IlmizoSalahBlockerStore.stopSession(IlmizoSalahBlockOverlayActivity.this);
                    finish();
                } else {
                    updateExitButtonLabel();
                }
            }
        });
        root.addView(
            mindfulExitBtn,
            new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            )
        );

        setContentView(root);
    }

    private void updateFromIntent(Intent intent) {
        String blockedPkg = intent != null ? intent.getStringExtra(EXTRA_BLOCKED_PACKAGE) : null;
        String prayerName = intent != null ? intent.getStringExtra(EXTRA_NEXT_PRAYER) : null;
        if (prayerName == null || prayerName.trim().isEmpty()) {
            prayerName = IlmizoSalahBlockerStore.getNextPrayerName(this);
        }
        String appLabel = resolveAppLabel(blockedPkg);
        if (subtitleView != null) {
            subtitleView.setText(appLabel + " is paused for " + prayerName + " Focus.\nTake a breath and stand before Allah.");
        }
    }

    private void updateExitButtonLabel() {
        if (mindfulExitBtn == null) {
            return;
        }
        boolean gateEnabled = IlmizoSalahBlockerStore.isMindfulExitGateEnabled(this);
        if (!gateEnabled) {
            mindfulExitBtn.setText("Emergency Exit · Pause Focus Shield");
            return;
        }
        int idx = Math.max(0, Math.min(dhikrTapCount, DHIKR_STEPS.length - 1));
        mindfulExitBtn.setText("Need Emergency Exit? Tap Dhikr: " + DHIKR_STEPS[idx]);
    }

    private String resolveAppLabel(String packageName) {
        if (packageName == null || packageName.trim().isEmpty()) {
            return "This distraction app";
        }
        try {
            PackageManager pm = getPackageManager();
            ApplicationInfo ai = pm.getApplicationInfo(packageName, 0);
            CharSequence label = pm.getApplicationLabel(ai);
            if (label != null && label.length() > 0) {
                return label.toString();
            }
        } catch (Exception ignored) {
            // Fall through to clean fallback
        }
        if (packageName.contains("instagram")) return "Instagram";
        if (packageName.contains("youtube")) return "YouTube";
        if (packageName.contains("musically") || packageName.contains("trill")) return "TikTok";
        if (packageName.contains("twitter")) return "X";
        if (packageName.contains("whatsapp")) return "WhatsApp";
        if (packageName.contains("snapchat")) return "Snapchat";
        if (packageName.contains("facebook")) return "Facebook";
        return "This app";
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }
}
