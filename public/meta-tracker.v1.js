(function () {
  "use strict";
  if (window.psicoMeta || location.pathname !== "/") return;
  var tag = document.currentScript;
  var pixelId = tag && tag.getAttribute("data-pixel-id");
  if (!pixelId) return;
  var params = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "utm_id",
    "campaign_id",
    "adset_id",
    "ad_id",
    "fbclid",
    "gclid",
    "ttclid",
    "msclkid",
  ];
  var checkoutIds = ["c5206cde71eadc83", "ca106b3ab212a766", "9ccf98ec57105650"];
  var current = new URLSearchParams(location.search);
  var attribution = {};
  try {
    var stored = JSON.parse(sessionStorage.getItem("psico_attribution") || "{}");
    if (stored && typeof stored === "object" && !Array.isArray(stored)) attribution = stored;
  } catch (_) {}
  params.forEach(function (key) {
    var value = current.get(key);
    if (value && value.length <= 600) attribution[key] = value;
  });
  try {
    sessionStorage.setItem("psico_attribution", JSON.stringify(attribution));
  } catch (_) {}

  function cookie(name) {
    var match = document.cookie.split("; ").find(function (item) {
      return item.indexOf(name + "=") === 0;
    });
    try {
      return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
    } catch (_) {
      return "";
    }
  }
  function setCookie(name, value) {
    document.cookie =
      name +
      "=" +
      encodeURIComponent(value) +
      ";path=/;max-age=7776000;SameSite=Lax" +
      (location.protocol === "https:" ? ";Secure" : "");
  }
  function uuid() {
    if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
    var bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    var hex = Array.from(bytes, function (byte) {
      return byte.toString(16).padStart(2, "0");
    }).join("");
    return (
      hex.slice(0, 8) +
      "-" +
      hex.slice(8, 12) +
      "-" +
      hex.slice(12, 16) +
      "-" +
      hex.slice(16, 20) +
      "-" +
      hex.slice(20)
    );
  }
  var visitorId = cookie("_psico_vid");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(visitorId)) {
    visitorId = uuid();
    setCookie("_psico_vid", visitorId);
  }
  var fbp = cookie("_fbp");
  if (!/^fb\.\d+\.\d{10,13}\.\d+$/.test(fbp)) {
    fbp = "fb.1." + Date.now() + "." + crypto.getRandomValues(new Uint32Array(1))[0];
    setCookie("_fbp", fbp);
  }
  var fbc = cookie("_fbc");
  var fbclid = current.get("fbclid");
  if (
    fbclid &&
    /^[A-Za-z0-9._~-]{1,500}$/.test(fbclid) &&
    fbc.split(".").slice(3).join(".") !== fbclid
  ) {
    fbc = "fb.1." + Date.now() + "." + fbclid;
    setCookie("_fbc", fbc);
  }
  if (!/^fb\.\d+\.\d{10,13}\.[A-Za-z0-9._~-]+$/.test(fbc)) fbc = "";
  if (!attribution.fbclid && fbc) attribution.fbclid = fbc.split(".").slice(3).join(".");

  if (!window.fbq) {
    var fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
      else fbq.queue.push(arguments);
    };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = "2.0";
    window.fbq = fbq;
    window._fbq = fbq;
    var sdk = document.createElement("script");
    sdk.async = true;
    // Keep the hero and fonts ahead on constrained networks; fbq queues events.
    sdk.fetchPriority = "low";
    sdk.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(sdk);
  }
  window.fbq("init", pixelId, { external_id: visitorId });

  function send(payload, attempt) {
    fetch("/api/meta-events", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
      credentials: "same-origin",
    })
      .then(function (response) {
        if (response.status >= 500 && !attempt)
          setTimeout(function () {
            send(payload, 1);
          }, 800);
      })
      .catch(function () {
        if (!attempt)
          setTimeout(function () {
            send(payload, 1);
          }, 800);
      });
  }
  function track(name, checkoutId) {
    var id = name + "." + uuid();
    var event = { name: name, id: id };
    if (checkoutId) event.checkoutId = checkoutId;
    window.fbq(
      name === "CheckoutClick" ? "trackCustom" : "track",
      name,
      checkoutId ? { checkout_id: checkoutId } : {},
      { eventID: id },
    );
    var payload = {
      events: [event],
      pageUrl: location.origin + "/",
      visitorId: visitorId,
      fbp: cookie("_fbp") || fbp,
    };
    if (fbc) payload.fbc = fbc;
    send(payload, 0);
  }
  function checkoutUrl(href) {
    try {
      var url = new URL(href, location.href);
      if (
        url.hostname !== "app.zuptos.com.br" ||
        checkoutIds.indexOf(url.pathname.split("/").pop()) < 0
      )
        return href;
      params.forEach(function (key) {
        if (attribution[key] && !url.searchParams.has(key))
          url.searchParams.set(key, attribution[key]);
      });
      return url.toString();
    } catch (_) {
      return href;
    }
  }
  window.psicoMeta = { checkoutUrl: checkoutUrl };
  track("PageView");
  function contentReady() {
    track("ViewContent");
  }
  if (document.querySelector("main h1")) contentReady();
  else document.addEventListener("DOMContentLoaded", contentReady, { once: true });

  // Window bubbling runs after React has handled or cancelled the navigation.
  window.addEventListener(
    "click",
    function (event) {
      if (event.defaultPrevented) return;
      var anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!anchor) return;
      var href = checkoutUrl(anchor.href);
      var url;
      try {
        url = new URL(href);
      } catch (_) {
        return;
      }
      var checkoutId = url.pathname.split("/").pop();
      if (url.hostname !== "app.zuptos.com.br" || checkoutIds.indexOf(checkoutId) < 0) return;
      anchor.href = href;
      track("CheckoutClick", checkoutId);
    },
    false,
  );
})();
