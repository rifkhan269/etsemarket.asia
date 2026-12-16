(function () {
  var DEFAULTS = {
    siteName: "EtseMarket.Asia",
    contactEmail: "infoetsemarket.asia@gmail.com",
    whatsappNumber: "94725306238",
    whatsappDisplay: "0094725306238",
    feeText: "Single Ad $1 / 3 Months",
    footerText: "EtseMarket.Asia is an advertising platform only \u2014 it does not sell or deliver products itself."
  };
  var pairs = [];
  var settings = null;
  var applying = false;

  function buildPairs(s) {
    var list = [];
    function add(from, to) {
      if (from && to && from !== to) list.push([from, to]);
    }
    add(DEFAULTS.footerText, s.footerText);
    add(DEFAULTS.feeText, s.feeText);
    add("Single Ad $1 / 3 months", s.feeText);
    var feeShort = s.feeText.replace(/^Single Ad\s+/i, "");
    add("$1 / 3 Months", feeShort);
    add("$1 / 3 months", feeShort);
    add(DEFAULTS.contactEmail, s.contactEmail);
    add(DEFAULTS.whatsappDisplay, s.whatsappDisplay);
    add(DEFAULTS.siteName, s.siteName);
    add("EtseMarket.asia", s.siteName);
    list.sort(function (a, b) { return b[0].length - a[0].length; });
    return list;
  }

  function replaceAll(str) {
    var out = str;
    for (var i = 0; i < pairs.length; i++) {
      if (out.indexOf(pairs[i][0]) !== -1) out = out.split(pairs[i][0]).join(pairs[i][1]);
    }
    return out;
  }

  function applyTo(root) {
    if (!pairs.length && (!settings || settings.whatsappNumber === DEFAULTS.whatsappNumber)) return;
    applying = true;
    try {
      if (document.title) {
        var t = replaceAll(document.title);
        if (t !== document.title) document.title = t;
      }
      var walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          var p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          var tag = p.tagName;
          if (tag === "SCRIPT" || tag === "STYLE" || tag === "TEXTAREA" || tag === "INPUT" || tag === "OPTION") return NodeFilter.FILTER_REJECT;
          if (p.closest && p.closest("[data-site-settings-skip]")) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      var nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach(function (node) {
        var v = replaceAll(node.nodeValue);
        if (v !== node.nodeValue) node.nodeValue = v;
      });
      document.querySelectorAll("a[href]").forEach(function (a) {
        var href = a.getAttribute("href") || "";
        var next = href;
        if (settings && settings.whatsappNumber && settings.whatsappNumber !== DEFAULTS.whatsappNumber) {
          next = next.split(DEFAULTS.whatsappNumber).join(settings.whatsappNumber.replace(/\D/g, ""));
        }
        if (settings && settings.contactEmail && settings.contactEmail !== DEFAULTS.contactEmail) {
          next = next.split(DEFAULTS.contactEmail).join(settings.contactEmail);
        }
        if (next !== href) a.setAttribute("href", next);
      });
    } catch (e) { /* never break the site */ }
    applying = false;
  }

  function injectAdminButton() {
    try {
      var isAdmin = /[?&]view=admin(&|$)/.test(location.search);
      var existing = document.getElementById("site-settings-admin-btn");
      if (!isAdmin) { if (existing) existing.remove(); return; }
      if (existing || !document.body) return;
      var a = document.createElement("a");
      a.id = "site-settings-admin-btn";
      a.href = "/site-settings.html";
      a.textContent = "\u2699\uFE0F Site Settings";
      a.setAttribute("data-site-settings-skip", "1");
      a.style.cssText = "position:fixed;right:14px;bottom:86px;z-index:99999;background:#0f766e;color:#fff;font:700 16px system-ui,sans-serif;padding:13px 18px;border-radius:999px;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.35)";
      document.body.appendChild(a);
    } catch (e) {}
  }

  function start() {
    injectAdminButton();
    setInterval(injectAdminButton, 1000);
    fetch("/actions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "getSiteSettings", args: {} })
    }).then(function (r) { return r.json(); }).then(function (j) {
      settings = (j && j.data && j.data.settings) || null;
      if (!settings) return;
      pairs = buildPairs(settings);
      applyTo(document.body);
      var timer = null;
      var obs = new MutationObserver(function () {
        if (applying) return;
        clearTimeout(timer);
        timer = setTimeout(function () { applyTo(document.body); injectAdminButton(); }, 120);
      });
      obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    }).catch(function () {});
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
