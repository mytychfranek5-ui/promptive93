"use client";

import toast from "react-hot-toast";
import { usePreferencesStore } from "@/lib/store";

export type NotificationPermissionState = "granted" | "denied" | "default" | "unsupported";

/**
 * Check if the Notifications API is supported in the current environment
 */
export function isNotificationSupported(): boolean {
  return typeof window !== "undefined" && "Notification" in window;
}

/**
 * Get current browser notification permission status
 */
export function getNotificationPermission(): NotificationPermissionState {
  if (!isNotificationSupported()) return "unsupported";
  return Notification.permission;
}

/**
 * Request notification permission from the user
 */
export async function requestNotificationPermission(): Promise<NotificationPermissionState> {
  if (!isNotificationSupported()) return "unsupported";
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      usePreferencesStore.getState().setPreference("browserNotificationsEnabled", true);
    }
    return permission;
  } catch {
    return "denied";
  }
}

/**
 * Play a clean, modern melodic chime using Web Audio API
 */
export function playNotificationChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioContextClass =
      window.AudioContext ||
      // @ts-expect-error webkitAudioContext fallback
      window.webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const now = ctx.currentTime;

    // First note (D5 - 587.33 Hz)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(587.33, now);
    gain1.gain.setValueAtTime(0, now);
    gain1.gain.linearRampToValueAtTime(0.12, now + 0.02);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.35);

    // Second note higher (A5 - 880 Hz)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(880, now + 0.08);
    gain2.gain.setValueAtTime(0, now + 0.08);
    gain2.gain.linearRampToValueAtTime(0.15, now + 0.1);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.08);
    osc2.stop(now + 0.55);
  } catch {
    // Ignore audio context autoplay limitations
  }
}

export interface TaskNotificationOptions {
  title: string;
  body: string;
  icon?: string;
  tag?: string;
  url?: string;
  forceSound?: boolean;
}

/**
 * Notify the user when an AI generation, site build, or prompt is finished.
 * Dispatches a native OS/Browser notification even when playing games, switched to other tabs, or minimized.
 */
export function notifyTaskComplete({
  title,
  body,
  icon = "/favicon.png",
  tag,
  url,
  forceSound = false,
}: TaskNotificationOptions) {
  if (typeof window === "undefined") return;

  const prefs = usePreferencesStore.getState();
  const isBackground = typeof document !== "undefined" ? document.hidden : true;

  // Play audio alert if enabled
  if (prefs.notificationSoundEnabled || forceSound) {
    playNotificationChime();
  }

  // If browser notifications are enabled in app preferences and granted by browser
  if (
    prefs.browserNotificationsEnabled &&
    isNotificationSupported() &&
    Notification.permission === "granted"
  ) {
    try {
      const notif = new Notification(title, {
        body,
        icon: icon || "/favicon.png",
        tag: tag || "promptive-task",
        badge: "/favicon.png",
        silent: !prefs.notificationSoundEnabled,
      });

      notif.onclick = () => {
        window.focus();
        if (url && typeof window !== "undefined") {
          window.location.hash = url;
        }
        notif.close();
      };
    } catch {
      // Notification failed or blocked in iframe
    }
  }

  // If in active tab, also trigger subtle toast
  if (!isBackground) {
    toast.success(`${title} — ${body}`, {
      id: tag || undefined,
      duration: 4500,
      icon: "✨",
    });
  }
}
