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
  var slug = function (s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); };
  var L = P.links || {};
  var now = list(P.experience)[0] || {};

  /* Basics */
  document.title = P.name + " · " + P.role;
  $("handle").textContent = slug(P.name);
  $("name").textContent = P.name;
  $("role").textContent = P.role;
  set("tagline", "// " + list(P.tagline).map(esc).join(" | "));
  set("heroTags", list(P.heroTags).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join(""));
  if (P.availability) $("avail").textContent = P.availability; else $("avail").hidden = true;

  var cta = ['<a class="btn main" href="#contact">./get-in-touch</a>'];
  if (safeUrl(L.linkedin)) cta.push('<a class="btn" href="' + esc(L.linkedin) + '"' + ext + ">linkedin ↗</a>");
  if (safeUrl(L.resume)) cta.push('<a class="btn" href="' + esc(L.resume) + '"' + ext + ">resume.pdf ↗</a>");
  set("cta", cta.join(""));

  /* Editor panel: profile summary as syntax-highlighted JSON */
  var str = function (v) { return '<span class="s">"' + esc(v) + '"</span>'; };
  var key = function (k) { return '<span class="p">"' + esc(k) + '"</span>: '; };
  var lines = [];
  var add = function (indent, html) { lines.push('<span class="l">' + "  ".repeat(indent) + html + "</span>"); };
  add(0, "{");
  add(1, key("name") + str(P.name) + ",");
  add(1, key("role") + str(P.role) + ",");
  if (now.company) add(1, key("current") + str((now.badge ? now.badge + " @ " : now.title + " @ ") + now.company) + ",");
  if (now.team) add(1, key("project") + str(String(now.team).split("·")[0].trim()) + ",");
  add(1, key("focus") + "[");
  list(P.tagline).forEach(function (t, i, a) { add(2, str(t) + (i < a.length - 1 ? "," : "")); });
  add(1, "],");
  add(1, key("stack") + "[" + list(P.heroTags).slice(0, 3).map(str).join(", ") + "],");
  add(1, key("location") + str(P.location) + ",");
  add(1, key("openToWork") + '<span class="b">' + (P.availability ? "true" : "false") + "</span>");
  add(0, "}");
  set("codeView", lines.join(""));

  /* Impact */
  set("stats", list(P.stats).map(function (s) {
    return '<div class="stat"><b>' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>";
  }).join(""));
  hideIfEmpty("impact", P.stats);

  /* Experience as git log */
  set("experience", list(P.experience).map(function (j, i) {
    var head = i === 0 ? '<span class="head">(HEAD → current)</span>' : "";
    return '<li class="job' + (i === 0 ? " now" : "") + '"><div class="meta"><span class="ref">' + esc(j.period) + "</span>" + head + "<span>" + esc(j.company) + " · " + esc(j.place) + "</span></div>" +
      "<h3>" + esc(j.title) + (j.badge ? '<span class="badge">' + esc(j.badge) + "</span>" : "") + "</h3>" +
      '<div class="team">' + esc(j.team) + "</div><ul>" + list(j.points).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></li>";
  }).join(""));
  hideIfEmpty("work", P.experience);

  /* Projects as file windows */
  set("projectList", list(P.projects).map(function (p) {
    var link = safeUrl(p.link) ? '<a class="more" href="' + esc(p.link) + '"' + ext + ">view project ↗</a>" : "";
    return '<article class="card"><div class="chrome"><i></i><i></i><i></i><span>' + esc(slug(p.name)) + "/README.md</span></div>" +
      '<div class="card-body"><div class="type">' + esc(p.type) + "</div><h3>" + esc(p.name) + "</h3><p>" + esc(p.summary) + "</p>" +
      '<ul class="stack">' + list(p.stack).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul>" +
      "<details><summary>read case study</summary><dl>" +
      "<div><dt>## problem</dt><dd>" + esc(p.problem) + "</dd></div>" +
      "<div><dt>## approach</dt><dd>" + esc(p.approach) + "</dd></div>" +
      "<div><dt>## result</dt><dd>" + esc(p.result) + "</dd></div></dl>" + link + "</details></div></article>";
  }).join(""));
  hideIfEmpty("projects", P.projects);

  /* Reviews (hidden while empty) */
  set("reviewList", list(P.reviews).map(function (r) {
    return '<figure class="review"><blockquote>' + esc(r.quote) + "</blockquote><figcaption><b>" + esc(r.name) + "</b><span>" + esc(r.role) + "</span></figcaption></figure>";
  }).join(""));
  hideIfEmpty("reviews", P.reviews);

  /* Skills */
  set("skillList", list(P.skills).map(function (g) {
    return '<div class="sk"><h3><b>skills</b>["' + esc(g.group) + '"]</h3><ul>' + list(g.items).map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div>";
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
  set("contactText", "// " + esc(C.text || ""));
  var links = [];
  if (P.email) links.push('<button class="lk" id="mailBtn" type="button"><small>$ email --copy</small><span>' + esc(P.email) + "</span></button>");
  [["linkedin", L.linkedin], ["github", L.github], ["leetcode", L.leetcode]].forEach(function (x) {
    if (safeUrl(x[1])) links.push('<a class="lk" href="' + esc(x[1]) + '"' + ext + "><small>$ open " + x[0] + "</small><span>" + esc(x[1].replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")) + "</span></a>");
  });
  set("contactLinks", links.join(""));
  $("foot").textContent = "© " + new Date().getFullYear() + " " + P.name + " · " + (P.location || "");

  var mb = $("mailBtn");
  if (mb) mb.addEventListener("click", function () {
    var sm = mb.querySelector("small");
    var done = function (t) { sm.textContent = t; setTimeout(function () { sm.textContent = "$ email --copy"; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(P.email).then(function () { done("✓ copied to clipboard"); }, function () { done("select the address to copy"); });
    } else done("select the address to copy");
  });
})();
