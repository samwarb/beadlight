(function () {
  const isSpanish = document.documentElement.lang === "es";
  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
      return;
    }

    callback();
  }

  function track(eventNames, properties = {}, eventCallback) {
    if (!eventNames || window.beadlightAnalyticsAllowed === false) {
      if (typeof eventCallback === "function") eventCallback();
      return;
    }

    if (typeof window.gtag !== "function" && document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", () => {
        track(eventNames, properties, eventCallback);
      }, { once: true });
      return;
    }

    String(eventNames)
      .split(/[\s,]+/)
      .filter(Boolean)
      .forEach((eventName) => {
        const payload = {
          event_category: "Beadlight Website",
          ...properties
        };

        if (typeof window.gtag === "function") {
          window.gtag("event", eventName, eventCallback
            ? { ...payload, event_callback: eventCallback }
            : payload);
        }

        if (typeof window.plausible === "function") {
          window.plausible(eventName, { props: payload });
        }

        if (Array.isArray(window.dataLayer)) {
          window.dataLayer.push({ event: eventName, ...payload });
        }
      });

    if (typeof eventCallback === "function" && typeof window.gtag !== "function") {
      eventCallback();
    }
  }

  const campaignContextKeys = [
    ["campaign_id", "campaign_id"],
    ["campaign", "campaign_id"],
    ["utm_campaign", "campaign_id"],
    ["partner_id", "partner_id"],
    ["partner", "partner_id"],
    ["offer_code", "offer_code"],
    ["offer", "offer_code"],
    ["utm_source", "utm_source"],
    ["utm_medium", "utm_medium"],
    ["utm_content", "utm_content"],
    ["utm_term", "utm_term"]
  ];

  function boundedCampaignValue(value) {
    return String(value || "").trim().replace(/[^A-Za-z0-9._~%+\- ]/g, "").slice(0, 80);
  }

  function readCampaignContext() {
    const allowedContextKeys = new Set(campaignContextKeys.map(([, targetKey]) => targetKey));
    const defaults = window.beadlightCampaignDefaults && typeof window.beadlightCampaignDefaults === "object"
      ? window.beadlightCampaignDefaults
      : {};
    const context = {};
    const params = new URLSearchParams(window.location.search);

    Object.entries(defaults).forEach(([key, value]) => {
      if (!allowedContextKeys.has(key)) return;
      const bounded = boundedCampaignValue(value);
      if (bounded) context[key] = bounded;
    });

    campaignContextKeys.forEach(([sourceKey, targetKey]) => {
      const value = boundedCampaignValue(params.get(sourceKey));
      if (value) context[targetKey] = value;
    });

    try {
      if (window.beadlightAnalyticsAllowed !== false && Object.keys(context).length) {
        window.sessionStorage.setItem("beadlight_campaign_context", JSON.stringify(context));
      } else if (window.beadlightAnalyticsAllowed !== false && !Object.keys(context).length) {
        const stored = JSON.parse(window.sessionStorage.getItem("beadlight_campaign_context") || "{}");
        if (stored && typeof stored === "object") Object.assign(context, stored);
      }
    } catch (error) {
      // Storage can be unavailable in private browsing; tracking still works without it.
    }

    return context;
  }

  const campaignContext = readCampaignContext();

  function trackStoreEvent(eventName, properties = {}, eventCallback) {
    track(eventName, {
      ...campaignContext,
      ...properties
    }, eventCallback);
  }

  window.beadlightTrack = track;
  window.beadlightCampaignContext = campaignContext;
  window.beadlightTrackStoreHandoff = (properties = {}) => trackStoreEvent("store_handoff_attempt", {
    handoff_type: "automatic",
    ...properties
  });
  window.beadlightTrackStoreLink = (properties = {}, eventCallback) => trackStoreEvent("store_link_click", {
    handoff_type: "manual",
    ...properties
  }, eventCallback);
  window.beadlightTrackCampaignLanding = (properties = {}) => trackStoreEvent("parish_campaign_landing", {
    handoff_type: "qr_landing",
    ...properties
  });

  function initAnalyticsDelegation() {
    document.addEventListener("click", (event) => {
      const target = event.target.closest("[data-analytics-event]");
      if (!target) return;

      track(target.dataset.analyticsEvent, {
        label: target.textContent.trim(),
        href: target.href || null
      });
    });
  }

  function initMenu() {
    const header = document.querySelector("[data-site-header]");
    const toggle = document.querySelector("[data-menu-toggle]");
    const nav = document.getElementById("siteNav");

    if (!header || !toggle || !nav) return;

    header.classList.add("has-menu");
    function setOpen(isOpen) {
      header.classList.toggle("is-menu-open", isOpen);
      if (isOpen) nav.querySelector("a").focus();
      toggle.setAttribute("aria-expanded", String(isOpen));
    }

    toggle.addEventListener("click", () => {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && header.classList.contains("is-menu-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    header.addEventListener("focusout", event => {
      if (event.relatedTarget && !header.contains(event.relatedTarget)) setOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (!header.classList.contains("is-menu-open")) return;
      if (header.contains(event.target)) return;
      setOpen(false);
    });
  }

  function initFaqTracking() {
    document.querySelectorAll(".faq-list details").forEach((details) => {
      details.addEventListener("toggle", () => {
        if (!details.open) return;

        const summary = details.querySelector("summary");
        track("faq_interaction", {
          question: summary ? summary.textContent.trim() : "FAQ item"
        });
      });
    });
  }

  function initJournal() {
    const search = document.querySelector("#journal-search");
    if (!search) return;
    const posts = Array.from(document.querySelectorAll(".blog-post-card"));
    const count = document.querySelector("#journal-count");
    search.parentElement.hidden = false;
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      let matches = 0;
      posts.forEach(post => {
        post.hidden = !(post.textContent + " " + post.dataset.topics).toLowerCase().includes(q);
        if (!post.hidden) matches++;
      });
      count.textContent = !q ? "" : matches ? matches + (matches === 1 ? " result" : " results") : "No matches. Try a different word.";
    });
  }

  ready(() => {
    initJournal();
    document.querySelectorAll(".main-nav a").forEach(link => {
      if (!link.hash && link.pathname === location.pathname) link.setAttribute("aria-current", "page");
    });
    initAnalyticsDelegation();
    initMenu();
    initFaqTracking();
  });
}());
