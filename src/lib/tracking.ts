type Fbq = (action: string, eventName: string, params?: Record<string, unknown>) => void;

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

export function initMetaPixel(pixelId: string | undefined) {
  if (!pixelId || typeof window === "undefined" || window.fbq) return;

  window.fbq = (...args) => {
    if (import.meta.env.DEV) {
      console.info("[tracking:fbq]", ...args);
    }
  };
}

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  if (window.fbq) {
    window.fbq("trackCustom", eventName, params);
    return;
  }

  if (import.meta.env.DEV) {
    console.info("[tracking]", eventName, params ?? {});
  }
}
