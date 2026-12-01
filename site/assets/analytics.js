// Material initializes the Google tag and its queue after analytics consent.
function trackWebsiteEvent() {
  window.dataLayer.push(arguments);
}

document.addEventListener("click", function (event) {
  const link = event.target.closest("a[data-installer], a[data-quote-plan], a[data-evaluation]");
  if (!link || !window.__md_get("__consent")?.analytics || !window.dataLayer) return;

  if (link.hasAttribute("data-installer")) {
    trackWebsiteEvent("event", "installer_click", { platform: link.dataset.installer });
  } else if (link.hasAttribute("data-quote-plan")) {
    trackWebsiteEvent("event", "quote_email_click", { plan: link.dataset.quotePlan });
  } else {
    trackWebsiteEvent("event", "evaluation_email_click");
  }
});
