// Lead Radar demo. All companies and numbers below are sample data.
(function () {
  "use strict";

  var SIGNALS = {
    startups: "Funded startup",
    hiring: "Hiring developers",
    oldsite: "Outdated website",
    apps: "Low-rated app",
    einv: "E-invoicing deadline"
  };

  var STAGES = [
    { key: "new", name: "New" },
    { key: "qualified", name: "Qualified" },
    { key: "intro", name: "Intro sent" },
    { key: "proposal", name: "Proposal" },
    { key: "won", name: "Won" }
  ];

  var LEADS = [
    { id: 1, name: "Fjordwise Energy", cc: "no", country: "Norway", sector: "Energy", signal: "hiring", stage: "new", score: 58, value: 30,
      need: "Customer self-service portal", note: "Posted 3 full-stack roles in 30 days.",
      scope: ["Customer login + usage dashboard", "Billing history and PDF invoices", "Sync with existing CRM"], next: "Confirm the budget owner" },
    { id: 2, name: "Oakline Retail", cc: "gb", country: "United Kingdom", sector: "Retail", signal: "oldsite", stage: "new", score: 52, value: 12,
      need: "B2B ordering website", note: "Site loads in 9.8 s on mobile, built in 2014.",
      scope: ["Rebuild on a modern stack", "Trade-account pricing", "Stock sync with warehouse"], next: "Find the decision maker" },
    { id: 3, name: "Tidepool Labs", cc: "nl", country: "Netherlands", sector: "Climate tech", signal: "startups", stage: "new", score: 61, value: 25,
      need: "MVP web app", note: "Closed a pre-seed round last month.",
      scope: ["Prototype to MVP", "Auth, data upload, reports", "Admin panel"], next: "Book a discovery call" },
    { id: 4, name: "Marlow & Finch", cc: "ie", country: "Ireland", sector: "Hospitality", signal: "apps", stage: "new", score: 49, value: 18,
      need: "Booking app rebuild", note: "2.1 star app, reviews say \"crashes at checkout\".",
      scope: ["Crash audit", "Rebuild checkout flow", "iOS + Android release"], next: "Confirm the timeline" },
    { id: 5, name: "Kestrel Dental Group", cc: "de", country: "Germany", sector: "Healthcare", signal: "einv", stage: "new", score: 64, value: 14,
      need: "XRechnung e-invoice export", note: "German e-invoice issuing duty starts 2027.",
      scope: ["XRechnung / ZUGFeRD export", "Validation + archive", "Accounting connector"], next: "Confirm the budget" },
    { id: 6, name: "Norra Ledger", cc: "se", country: "Sweden", sector: "Accounting SaaS", signal: "einv", stage: "qualified", score: 82, value: 28,
      need: "Peppol access point integration", note: "Belgian customers must send Peppol e-invoices (since Jan 2026).",
      scope: ["Peppol BIS 3.0 (UBL) invoice generator", "Access point API: send, receive, status", "Admin log + retry queue"], next: "Intro call with your tech lead" },
    { id: 7, name: "Brightfold Health", cc: "gb", country: "United Kingdom", sector: "Health tech", signal: "startups", stage: "qualified", score: 78, value: 45,
      need: "Telehealth MVP, web + mobile", note: "Seed round closed, hiring a CTO.",
      scope: ["Video consult + booking", "Patient app (iOS / Android)", "Clinician dashboard"], next: "Send scope to the CTO" },
    { id: 8, name: "Velto Freight", cc: "pl", country: "Poland", sector: "Logistics", signal: "einv", stage: "qualified", score: 74, value: 22,
      need: "KSeF connector for ERP", note: "Polish KSeF e-invoicing mandatory in 2026.",
      scope: ["ERP to KSeF API connector", "Invoice status sync", "Error dashboard"], next: "Agree a start date" },
    { id: 9, name: "Quayside Interiors", cc: "be", country: "Belgium", sector: "Interior design", signal: "einv", stage: "qualified", score: 71, value: 16,
      need: "Peppol in their billing app", note: "Belgian B2B e-invoicing is now mandatory.",
      scope: ["Peppol sending from billing app", "Customer ID lookup", "Status notifications"], next: "Share the estimate" },
    { id: 10, name: "Arbor Analytics", cc: "dk", country: "Denmark", sector: "Data", signal: "hiring", stage: "intro", score: 80, value: 38,
      need: "Cloud migration to Kubernetes", note: "Hiring 2 DevOps engineers for 6+ months.",
      scope: ["Terraform infrastructure as code", "Kubernetes cluster + CI/CD", "Monitoring and backups"], next: "Intro call booked" },
    { id: 11, name: "Pellucid Foods", cc: "fr", country: "France", sector: "Food & beverage", signal: "oldsite", stage: "intro", score: 73, value: 19,
      need: "Online shop + stock sync", note: "Shop runs on an outdated plugin, checkout errors.",
      scope: ["New shop front", "Stock sync with ERP", "Payment and shipping rules"], next: "Intro call booked" },
    { id: 12, name: "Lumen Ridge", cc: "at", country: "Austria", sector: "Fitness", signal: "apps", stage: "intro", score: 76, value: 26,
      need: "Booking app v2", note: "2.4 star app, reviews say \"slow\" and \"logs me out\".",
      scope: ["Performance audit", "New booking engine", "Push notifications"], next: "Waiting for feedback" },
    { id: 13, name: "Saltmarsh Mobility", cc: "nl", country: "Netherlands", sector: "Mobility", signal: "startups", stage: "proposal", score: 85, value: 60,
      need: "Fleet tracking dashboard", note: "Series A, expanding to 3 new cities.",
      scope: ["Live map + vehicle status", "Driver mobile app", "Reports and alerts"], next: "Proposal under review" },
    { id: 14, name: "Cinder & Co Accounting", cc: "be", country: "Belgium", sector: "Accounting", signal: "einv", stage: "proposal", score: 81, value: 24,
      need: "Peppol + client portal", note: "Their clients are asking for Peppol invoices.",
      scope: ["Peppol send / receive", "Client document portal", "Bank export"], next: "Proposal under review" },
    { id: 15, name: "Halden Systems", cc: "de", country: "Germany", sector: "Manufacturing", signal: "hiring", stage: "won", score: 88, value: 32,
      need: "Private cloud on Proxmox + Linux", note: "Hiring a sysadmin for a \"cluster rebuild\".",
      scope: ["Redundant Proxmox cluster", "Backups + monitoring", "Handover docs"], next: "Milestone 2 paid" }
  ];

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n) { return n.toLocaleString("en-US"); };

  /* ---------- nav ---------- */
  var nav = $("#nav");
  var links = $$(".nav-links a");
  var sections = links.map(function (a) { return $(a.getAttribute("href")); });
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    var current = -1;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) current = i; });
    links.forEach(function (a, i) { a.classList.toggle("active", i === current); });
    var hv = $(".hero-video");
    if (hv && y < window.innerHeight) hv.style.transform = "scale(1.06) translateY(" + (y * 0.18) + "px)";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", onScroll);
  onScroll();

  /* ---------- reveal ---------- */
  function stagger(selector, step) {
    $$(selector).forEach(function (group) {
      $$(".reveal", group).forEach(function (el, i) { el.style.setProperty("--delay", (i * step) + "s"); });
    });
  }
  stagger(".steps", 0.12);
  stagger(".cards", 0.1);
  stagger(".stats", 0.1);
  stagger(".timeline", 0.15);
  stagger(".funnel-kpis", 0.1);
  stagger(".hero-inner", 0.12);

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
      if (e.target.dataset.count) countUp(e.target);
      if (e.target.classList.contains("brief-card")) fillMeters(e.target);
      if (e.target.id === "funnelChart") growFunnel();
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal, .steps-line, .timeline, [data-count]").forEach(function (el) { io.observe(el); });

  /* ---------- count up ---------- */
  function countUp(el) {
    var end = +el.dataset.count, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    var t0 = null, dur = 1600;
    function tick(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(Math.round(end * e)) + suf;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------- meters ---------- */
  function fillMeters(root) {
    $$(".fill", root).forEach(function (f, i) {
      setTimeout(function () { f.style.width = (+f.dataset.v / 20 * 100) + "%"; }, 200 + i * 120);
    });
  }

  /* ---------- pipeline ---------- */
  var board = $("#board");
  var chips = $("#chips");
  var filter = "all";

  function renderChips() {
    var opts = [["all", "All signals"]].concat(Object.keys(SIGNALS).map(function (k) { return [k, SIGNALS[k]]; }));
    chips.innerHTML = opts.map(function (o) {
      return '<button class="chip' + (o[0] === filter ? " on" : "") + '" data-f="' + o[0] + '" aria-pressed="' + (o[0] === filter) + '">' + o[1] + "</button>";
    }).join("");
  }
  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    filter = b.dataset.f;
    renderChips();
    $$(".lead", board).forEach(function (card) {
      var lead = LEADS[+card.dataset.i];
      card.classList.toggle("dim", filter !== "all" && lead.signal !== filter);
    });
  });

  function renderBoard() {
    board.innerHTML = STAGES.map(function (st) {
      var items = LEADS.filter(function (l) { return l.stage === st.key; });
      var sum = items.reduce(function (a, l) { return a + l.value; }, 0);
      return '<div class="col reveal"><div class="col-head"><span>' + st.name + ' <span class="count">' + items.length + '</span></span><span class="sum">€' + sum + 'K</span></div>' +
        items.map(function (l, i) {
          return '<div class="lead" tabindex="0" role="button" data-i="' + LEADS.indexOf(l) + '" style="--delay:' + (i * 0.08) + 's" aria-label="' + l.name + ', score ' + l.score + '">' +
            '<div class="lead-top"><img class="flag" src="assets/flags/' + l.cc + '.png" alt=""><span class="lead-name">' + l.name + "</span></div>" +
            '<p class="lead-need">' + l.need + "</p>" +
            '<span class="tag">' + SIGNALS[l.signal] + "</span>" +
            '<div class="lead-foot"><span class="lead-score"><b>' + l.score + '</b><span class="mini-track"><i style="width:' + l.score + '%"></i></span></span><span class="lead-val">€' + l.value + "K</span></div>" +
            "</div>";
        }).join("") + "</div>";
    }).join("");
    $$(".col", board).forEach(function (c, i) { c.style.setProperty("--delay", (i * 0.1) + "s"); io.observe(c); });
  }

  /* ---------- modal ---------- */
  var modal = $("#modal");
  var lastFocus = null;
  function openLead(l) {
    lastFocus = document.activeElement;
    $("#mFlag").src = "assets/flags/" + l.cc + ".png";
    $("#mTitle").textContent = l.name;
    $("#mSub").textContent = l.sector + " · " + l.country + " · Lead #" + String(l.id).padStart(3, "0");
    $("#mScore").textContent = l.score;
    $("#mRing").style.setProperty("--v", l.score);
    $("#mSignal").textContent = SIGNALS[l.signal] + ". " + l.note;
    $("#mNeed").textContent = l.need;
    $("#mScope").innerHTML = l.scope.map(function (s) { return "<li>" + s + "</li>"; }).join("");
    $("#mValue").innerHTML = "<b>€" + l.value + "K</b> estimated · your 20% of net ≈ <b>€" + fmt(Math.round(l.value * 1000 * 0.9 * 0.2)) + "</b>";
    $("#mNext").textContent = "Next step: " + l.next;
    modal.hidden = false;
    $(".modal-x", modal).focus();
  }
  function closeModal() {
    modal.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  board.addEventListener("click", function (e) {
    var c = e.target.closest(".lead");
    if (c) openLead(LEADS[+c.dataset.i]);
  });
  board.addEventListener("keydown", function (e) {
    var c = e.target.closest(".lead");
    if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLead(LEADS[+c.dataset.i]); }
  });
  modal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ---------- funnel ---------- */
  var FUNNEL = [
    { stage: "Messages", n: 400 },
    { stage: "Replies", n: 24 },
    { stage: "Qualified", n: 8 },
    { stage: "Proposals", n: 3 },
    { stage: "Won", n: 1 }
  ];
  var MAX = 400, TICKS = [0, 100, 200, 300, 400];
  var funnel = $("#funnelChart"), tip = $("#tip"), chart = $(".chart");

  function renderFunnel() {
    funnel.innerHTML = '<div class="grid-lines">' + TICKS.slice(1).map(function (t) { return '<i style="left:' + (t / MAX * 100) + '%"></i>'; }).join("") + "</div>" +
      FUNNEL.map(function (d, i) {
        return '<div class="f-row" data-i="' + i + '"><span class="f-label">' + d.stage + '</span><div class="f-bar-area"><div class="f-bar" data-w="' + (d.n / MAX * 100) + '"></div><span class="f-val">' + fmt(d.n) + "</span></div></div>";
      }).join("");
    $("#funnelAxis").innerHTML = TICKS.map(function (t) { return '<span style="left:' + (t / MAX * 100) + '%">' + t + "</span>"; }).join("");
    $("#funnelTable tbody").innerHTML = FUNNEL.map(function (d, i) {
      var conv = i ? (d.n / FUNNEL[i - 1].n * 100).toFixed(1) + "%" : "–";
      return "<tr><td>" + d.stage + "</td><td>" + fmt(d.n) + "</td><td>" + conv + "</td></tr>";
    }).join("");
    io.observe(funnel);
  }
  function growFunnel() {
    funnel.classList.add("in");
    $$(".f-bar", funnel).forEach(function (b, i) {
      setTimeout(function () { b.style.width = "calc((100% - 48px) * " + (+b.dataset.w / 100) + ")"; }, i * 140);
    });
  }
  function showTip(row) {
    var i = +row.dataset.i, d = FUNNEL[i];
    $$(".f-row", funnel).forEach(function (r) { r.classList.toggle("hover", r === row); });
    var conv = i ? (d.n / FUNNEL[i - 1].n * 100).toFixed(1) + "% of " + FUNNEL[i - 1].stage.toLowerCase() : "Targeted outreach, per month";
    tip.innerHTML = "<b>" + d.stage + ": " + fmt(d.n) + "</b>" + conv;
    tip.hidden = false;
    var cr = chart.getBoundingClientRect(), rr = row.getBoundingClientRect(), bar = $(".f-bar", row).getBoundingClientRect();
    tip.style.left = Math.min(bar.right - cr.left + 64, cr.width - tip.offsetWidth - 16) + "px";
    tip.style.top = (rr.top - cr.top + rr.height / 2 - tip.offsetHeight / 2) + "px";
  }
  funnel.addEventListener("mouseover", function (e) { var r = e.target.closest(".f-row"); if (r) showTip(r); });
  funnel.addEventListener("mouseleave", function () { tip.hidden = true; $$(".f-row", funnel).forEach(function (r) { r.classList.remove("hover"); }); });

  /* ---------- calculator ---------- */
  var amt = $("#calcAmount"), fee = $("#calcFee"), outNet = $("#calcNet"), outCom = $("#calcCom");
  function num(v) { var n = parseFloat(String(v).replace(/[^0-9.]/g, "")); return isFinite(n) ? n : 0; }
  function calc() {
    var a = num(amt.value), f = Math.min(num(fee.value), 100);
    var net = a * (1 - f / 100), com = net * 0.2;
    outNet.textContent = "€" + fmt(Math.round(net));
    outCom.textContent = "€" + fmt(Math.round(com));
  }
  amt.addEventListener("input", calc);
  fee.addEventListener("input", calc);

  /* ---------- background videos ---------- */
  $$("video").forEach(function (v) {
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  });

  renderChips();
  renderBoard();
  renderFunnel();
  calc();
})();
