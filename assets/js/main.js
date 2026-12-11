/* Renders the page from data/profile.js. You should not need to edit this file. */
(function () {
  "use strict";
  var P = window.PROFILE;
  if (!P) return;

  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var safeUrl = function (u) { return /^https:\/\//.test(u || "") ? u : ""; };
  var $ = function (id) { return document.getElementById(id); };
  var set = function (id, html) { var el = $(id); if (el) el.innerHTML = html; };
  var list = function (a) { return Array.isArray(a) ? a : []; };
  var ext = ' target="_blank" rel="noopener"';
  var hideIfEmpty = function (sectionId, arr) { var s = $(sectionId); if (s) s.hidden = list(arr).length === 0; };

  /* Basics */
  document.title = P.name + " · " + P.role;
  $("logo").textContent = P.name;
  $("name").textContent = P.name;
  $("role").textContent = P.role;
  $("avail").textContent = P.availability || "";
  if (!P.availability) $("avail").hidden = true;
  set("tagline", list(P.tagline).map(esc).join('<span class="sep">|</span>'));
  set("heroTags", list(P.heroTags).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join(""));

  var L = P.links || {};
  var cta = ['<a class="btn main" href="#contact">Get in touch</a>'];
  if (safeUrl(L.linkedin)) cta.push('<a class="btn" href="' + esc(L.linkedin) + '"' + ext + ">LinkedIn</a>");
  if (safeUrl(L.resume)) cta.push('<a class="btn" href="' + esc(L.resume) + '"' + ext + ">Resume</a>");
  set("cta", cta.join(""));

  /* Hero pipeline illustration */
  var pl = P.pipeline || { steps: [] };
  var st = list(pl.steps);
  var lab = function (x, t) {
    return '<text x="' + x + '" y="306" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-size="22" font-weight="600" fill="#eef1fb">' + esc(t) + "</text>";
  };
  set("pipeline",
    '<svg viewBox="0 50 640 280" role="img" aria-label="' + esc(st.join(" to ")) + '">' +
    '<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#8fb3ff"/></marker>' +
    '<linearGradient id="sheet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16245a"/><stop offset="1" stop-color="#0d1638"/></linearGradient></defs>' +
    // drawing sheet
    '<rect x="18" y="58" width="180" height="210" rx="12" fill="url(#sheet)" stroke="#8fb3ff" stroke-width="1.5"/>' +
    '<g stroke="#8fb3ff" stroke-width="3" fill="none" stroke-linecap="round"><path d="M34 128H182M34 198H182M70 128L110 198M130 128L160 198"/></g>' +
    '<g fill="#8fb3ff"><circle cx="58" cy="112" r="6"/><circle cx="150" cy="112" r="6"/><circle cx="92" cy="214" r="6"/></g>' +
    '<g fill="#ff5c8a"><rect x="52" y="146" width="10" height="10" rx="2"/><rect x="118" y="166" width="10" height="10" rx="2"/><rect x="164" y="146" width="10" height="10" rx="2"/></g>' +
    '<path d="M34 244H120" stroke="rgba(143,179,255,.45)" stroke-width="4" stroke-linecap="round"/>' +
    // arrows with flowing data
    '<path class="flow" d="M206 163H252" stroke="#8fb3ff" stroke-width="2.5" marker-end="url(#ar)"/>' +
    '<circle class="pkt" cx="208" cy="163" r="4" fill="#ff5c8a"/><circle class="pkt b" cx="208" cy="163" r="4" fill="#ff5c8a"/>' +
    // structured data block
    '<rect x="262" y="72" width="160" height="182" rx="12" fill="#2f5bff"/>' +
    '<rect x="262" y="72" width="160" height="182" rx="12" fill="none" stroke="#8fb3ff" stroke-opacity=".6"/>' +
    '<g font-family="ui-monospace,Menlo,monospace" font-size="15" fill="#fff"><text x="278" y="104">{ station:</text><text x="292" y="128">signals: 14,</text><text x="292" y="152">tags: 38,</text><text x="292" y="176">routes: 9,</text><text x="292" y="200">valid: true</text><text x="278" y="226">}</text></g>' +
    '<path class="flow" d="M430 163H476" stroke="#8fb3ff" stroke-width="2.5" marker-end="url(#ar)"/>' +
    '<circle class="pkt" cx="432" cy="163" r="4" fill="#ff5c8a"/><circle class="pkt b" cx="432" cy="163" r="4" fill="#ff5c8a"/>' +
    // output document
    '<rect x="486" y="66" width="136" height="196" rx="12" fill="url(#sheet)" stroke="#8fb3ff" stroke-width="1.5"/>' +
    '<g stroke="rgba(143,179,255,.55)" stroke-width="5" stroke-linecap="round"><path d="M504 100H604M504 122H590M504 144H600M504 166H580M504 188H596"/></g>' +
    '<circle cx="590" cy="230" r="17" fill="#3ddc97"/><path d="M582 230l6 6 11-12" stroke="#07131a" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
    lab(108, st[0] || "") + lab(342, st[1] || "") + lab(554, st[2] || "") +
    "</svg><figcaption><b>" + esc(pl.caption || "") + "</b>Illustration of the module's flow; values shown are for illustration only.</figcaption>");

  /* Impact */
  set("stats", list(P.stats).map(function (s) {
    return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>";
  }).join(""));
  hideIfEmpty("impact", P.stats);

  /* Experience */
  set("experience", list(P.experience).map(function (j, i) {
    return '<li class="job' + (i === 0 ? " now" : "") + '"><div class="when"><b>' + esc(j.company) + "</b>" + esc(j.period) + "<br>" + esc(j.place) + "</div><div>" +
      "<h3>" + esc(j.title) + (j.badge ? '<span class="badge">' + esc(j.badge) + "</span>" : "") + "</h3>" +
      '<div class="team">' + esc(j.team) + "</div><ul>" + list(j.points).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div></li>";
  }).join(""));
  hideIfEmpty("work", P.experience);

  /* Projects */
  set("projectList", list(P.projects).map(function (p) {
    var link = safeUrl(p.link) ? '<a class="more" href="' + esc(p.link) + '"' + ext + ">View project →</a>" : "";
    return '<article class="card"><div class="type">' + esc(p.type) + "</div><h3>" + esc(p.name) + "</h3><p>" + esc(p.summary) + "</p>" +
      '<ul class="stack">' + list(p.stack).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
      "<details><summary>Read the case study</summary><dl>" +
      "<div><dt>Problem</dt><dd>" + esc(p.problem) + "</dd></div>" +
      "<div><dt>Approach</dt><dd>" + esc(p.approach) + "</dd></div>" +
      "<div><dt>Result</dt><dd>" + esc(p.result) + "</dd></div></dl>" + link + "</details></article>";
  }).join(""));
  hideIfEmpty("projects", P.projects);

  /* Reviews (hidden while empty) */
  set("reviewList", list(P.reviews).map(function (r) {
    return '<figure class="review"><blockquote>' + esc(r.quote) + "</blockquote><figcaption><b>" + esc(r.name) + "</b><span>" + esc(r.role) + "</span></figcaption></figure>";
  }).join(""));
  hideIfEmpty("reviews", P.reviews);

  /* Skills */
  set("skillList", list(P.skills).map(function (g) {
    return '<div class="sk"><h3>' + esc(g.group) + "</h3><ul>" + list(g.items).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>";
  }).join(""));
  hideIfEmpty("skills", P.skills);

  /* Education & achievements */
  var row = function (a, b, c) { return '<div class="row"><div><b>' + esc(a) + "</b><span>" + esc(b) + '</span></div><div class="score">' + esc(c) + "</div></div>"; };
  set("education", list(P.education).map(function (e) { return row(e.school, e.detail, e.score); }).join(""));
  set("achievements", list(P.achievements).map(function (a) { return row(a.title, a.detail, a.mark); }).join(""));
  $("eduPanel").hidden = list(P.education).length === 0;
  $("achPanel").hidden = list(P.achievements).length === 0;

  /* Contact */
  var C = P.contact || {};
  $("contactHeading").textContent = C.heading || "Contact";
  $("contactText").textContent = C.text || "";
  var links = [];
  if (P.email) links.push('<button class="lk" id="mailBtn" type="button"><small>Email · click to copy</small><span>' + esc(P.email) + "</span></button>");
  [["LinkedIn", L.linkedin], ["GitHub", L.github], ["LeetCode", L.leetcode]].forEach(function (x) {
    if (safeUrl(x[1])) links.push('<a class="lk" href="' + esc(x[1]) + '"' + ext + "><small>" + x[0] + "</small><span>" + esc(x[1].replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")) + "</span></a>");
  });
  set("contactLinks", links.join(""));
  $("foot").textContent = P.name + " · " + (P.location || "");

  var mb = $("mailBtn");
  if (mb) mb.addEventListener("click", function () {
    var sm = mb.querySelector("small");
    var done = function (t) { sm.textContent = t; setTimeout(function () { sm.textContent = "Email · click to copy"; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(P.email).then(function () { done("Copied to clipboard"); }, function () { done("Select the address to copy"); });
    } else done("Select the address to copy");
  });
})();
