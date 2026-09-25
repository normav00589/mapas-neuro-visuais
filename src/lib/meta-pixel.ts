import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";

const META_PIXEL_ID = "1120246797191706";
const META_GRAPH_API_VERSION = "v26.0";

type MetaEventName = "PageView" | "ViewContent" | "InitiateCheckout";
type MetaCustomData = Record<string, string | number | boolean | null | undefined>;

type MetaServerEventInput = {
  eventName: MetaEventName;
  eventSourceUrl?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
  customData?: MetaCustomData;
};

declare global {
  interface Window {
    fbq?: MetaFbq;
    _fbq?: MetaFbq;
  }
}

type MetaFbq = {
  (...args: Array<unknown>): void;
  callMethod?: (...args: Array<unknown>) => void;
  queue?: Array<Array<unknown>>;
  loaded?: boolean;
  version?: string;
};

export const sendMetaServerEvent = createServerFn({ method: "POST" })
  .validator((input: MetaServerEventInput) => ({
    eventName: input.eventName,
    eventSourceUrl: input.eventSourceUrl,
    userAgent: input.userAgent,
    fbp: input.fbp,
    fbc: input.fbc,
    customData: input.customData,
  }))
  .handler(async ({ data }) => {
    const accessToken = process.env.META_CAPI_ACCESS_TOKEN;
    if (!accessToken) {
      console.warn("META_CAPI_ACCESS_TOKEN is not configured.");
      return { ok: false, skipped: true };
    }

    const payload = {
      data: [
        compactObject({
          event_name: data.eventName,
          event_time: Math.floor(Date.now() / 1000),
          action_source: "website",
          event_source_url: data.eventSourceUrl,
          user_data: compactObject({
            client_ip_address: getRequestIP({ xForwardedFor: true }),
            client_user_agent: data.userAgent,
            fbp: data.fbp,
            fbc: data.fbc,
          }),
          custom_data: compactObject(data.customData ?? {}),
        }),
      ],
    };

    const response = await fetch(
      `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${META_PIXEL_ID}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      console.error("Meta CAPI request failed", {
        status: response.status,
        body: await response.text(),
      });
      return { ok: false, status: response.status };
    }

    return { ok: true };
  });

export function trackMetaEvent(eventName: MetaEventName, customData?: MetaCustomData) {
  if (typeof window === "undefined") return;

  scheduleMetaPixelLoad(() => {
    window.fbq?.("track", eventName, compactObject(customData ?? {}));

    void sendMetaServerEvent({
      data: {
        eventName,
        eventSourceUrl: window.location.href,
        userAgent: window.navigator.userAgent,
        fbp: getCookie("_fbp"),
        fbc: getCookie("_fbc"),
        customData,
      },
    }).catch((error) => {
      console.warn("Meta CAPI event failed", error);
    });
  });
}

function scheduleMetaPixelLoad(callback: () => void) {
  if (window.fbq?.loaded) {
    callback();
    return;
  }

  const load = () => {
    installMetaPixel();
    callback();
  };

  if (document.readyState === "complete") {
    runWhenIdle(load);
    return;
  }

  window.addEventListener("load", () => runWhenIdle(load), { once: true });
}

function installMetaPixel() {
  if (window.fbq?.loaded) return;

  const fbq = function (...args: Array<unknown>) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
      return;
    }
    fbq.queue?.push(args);
  } as MetaFbq;

  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;

  fbq("init", META_PIXEL_ID);

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
}

function runWhenIdle(callback: () => void) {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(callback, { timeout: 2000 });
    return;
  }
  window.setTimeout(callback, 1000);
}

function getCookie(name: string) {
  return document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${name}=`))
    ?.split("=")[1];
}

function compactObject<T extends Record<string, unknown>>(value: T) {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => entry !== undefined && entry !== null && entry !== ""),
  ) as Partial<T>;
}
