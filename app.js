(function () {
  "use strict";

  /* ---------- Reference card ----------
     Illustrative SPADNS-style ramp: deeper magenta at 0 mg/L, paler as fluoride rises.
     These colours are not calibrated. */
  var DEEP = [155, 27, 75];   // 0 mg/L
  var PALE = [243, 199, 213]; // 2 mg/L
  var LIMIT = 1.0;            // BIS IS 10500 acceptable limit, mg/L

  function mix(t) {
    t = Math.max(0, Math.min(1, t));
    var c = DEEP.map(function (d, i) { return Math.round(d + (PALE[i] - d) * t); });
    return "rgb(" + c.join(",") + ")";
  }

  var swatchVals = [0, 0.5, 1.0, 1.5, 2.0];
  var sw = document.getElementById("swatches");
  swatchVals.forEach(function (v) {
    var li = document.createElement("li");
    if (v === LIMIT) li.className = "limit";
    li.dataset.v = v;
    li.innerHTML = '<span class="chip" style="background:' + mix(v / 2) + '"></span>' +
      '<span class="val">' + v.toFixed(1) + "</span>";
    sw.appendChild(li);
  });

  var slider = document.getElementById("fl");
  var out = document.getElementById("fl-out");
  var vial = document.getElementById("vial");
  var verdict = document.getElementById("verdict");

  function updateCard() {
    var v = parseFloat(slider.value);
    out.textContent = v.toFixed(1);
    vial.style.backgroundColor = mix(v / 2);
    var nearest = swatchVals.reduce(function (a, b) { return Math.abs(b - v) < Math.abs(a - v) ? b : a; });
    Array.prototype.forEach.call(sw.children, function (li) {
      li.classList.toggle("match", parseFloat(li.dataset.v) === nearest);
    });
    if (v > LIMIT) {
      verdict.textContent = "Above India’s 1.0 mg/L limit. Treat before drinking and send a sample to a lab.";
      verdict.className = "verdict unsafe";
    } else {
      verdict.textContent = "Within India’s 1.0 mg/L limit. Retest on the usual schedule.";
      verdict.className = "verdict";
    }
  }
  slider.addEventListener("input", updateCard);
  updateCard();

  /* ---------- Capacity tracker ---------- */
  var $ = function (id) { return document.getElementById(id); };
  function num(id) { var n = parseFloat($(id).value); return isFinite(n) && n >= 0 ? n : 0; }

  function updateCap() {
    var people = num("c-people"), lpd = num("c-lpd"), f = num("c-f"),
        done = num("c-done"), cap = num("c-cap");
    var litresPerDay = people * lpd;
    var loadPerDay = litresPerDay * f;        // mg fluoride per day
    var used = done * f;                      // mg already loaded
    var left = Math.max(0, cap - used);
    var pct = cap > 0 ? Math.min(100, (used / cap) * 100) : 0;
    $("c-bar").style.width = pct + "%";

    if (!cap || !litresPerDay) {
      $("c-days").textContent = "Enter the number of people, litres and filter capacity.";
      $("c-detail").textContent = "";
      return;
    }
    if (f === 0) {
      $("c-days").textContent = "No fluoride load, so no recharge needed for fluoride.";
      $("c-detail").textContent = "";
      return;
    }
    if (left === 0) {
      $("c-days").textContent = "Recharge now. The filter has reached its capacity.";
      $("c-detail").textContent = "Switch the outlet to waste and test the treated water before anyone drinks it.";
      return;
    }
    var days = Math.floor(left / loadPerDay);
    var when = new Date(Date.now() + days * 864e5);
    var dateStr = when.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
    $("c-days").textContent = days <= 0
      ? "Recharge today."
      : "Recharge in about " + days + (days === 1 ? " day" : " days") + ", around " + dateStr + ".";
    $("c-detail").textContent = Math.round(pct) + "% of capacity used. The filter takes on about " +
      Math.round(loadPerDay).toLocaleString() + " mg of fluoride a day from " +
      Math.round(litresPerDay).toLocaleString() + " L of water.";
  }
  ["c-people", "c-lpd", "c-f", "c-done", "c-cap"].forEach(function (id) { $(id).addEventListener("input", updateCap); });
  updateCap();

  /* ---------- Risk score (example weights) ---------- */
  var FACTORS = [
    { id: "near", pts: 30, label: "A well within 2 km tested above 1.5 mg/L", checked: true },
    { id: "district", pts: 20, label: "The district is on the government’s fluoride-affected list", checked: true },
    { id: "deep", pts: 15, label: "It’s a hand pump or tube well drawing deep groundwater", checked: false },
    { id: "stale", pts: 20, label: "Not tested in the last 12 months, or never tested", checked: true },
    { id: "many", pts: 15, label: "A school or many families drink from it", checked: false }
  ];
  var box = $("risk-factors");
  FACTORS.forEach(function (f) {
    var lab = document.createElement("label");
    lab.className = "factor";
    lab.innerHTML = '<input type="checkbox" id="rf-' + f.id + '"' + (f.checked ? " checked" : "") + '>' +
      "<span>" + f.label + '</span><span class="pts">+' + f.pts + "</span>";
    box.appendChild(lab);
  });

  function updateRisk() {
    var on = FACTORS.filter(function (f) { return $("rf-" + f.id).checked; });
    var score = on.reduce(function (s, f) { return s + f.pts; }, 0);
    var band = score >= 60 ? "Test this source first" : score >= 30 ? "Test soon" : "Routine testing";
    $("r-score").textContent = score + " / 100: " + band + ".";
    $("r-bar").style.width = score + "%";
    var why = $("r-why");
    why.innerHTML = "";
    if (!on.length) {
      var li0 = document.createElement("li");
      li0.textContent = "No risk factors ticked. Tick what you know about the source.";
      why.appendChild(li0);
    }
    on.forEach(function (f) {
      var li = document.createElement("li");
      li.textContent = "+" + f.pts + ": " + f.label.charAt(0).toLowerCase() + f.label.slice(1);
      why.appendChild(li);
    });
    var note = document.createElement("li");
    note.textContent = "Weights here are examples. The real score is fitted to public test data.";
    why.appendChild(note);
  }
  box.addEventListener("change", updateRisk);
  updateRisk();

  /* ---------- Progress ---------- */
  var P = window.PROGRESS || { timeline: [], next: [], competitions: [] };
  var tl = $("timeline");
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmt(d) {
    var p = d.split("-");
    return (p[2] ? parseInt(p[2], 10) + " " : "") + MONTHS[parseInt(p[1], 10) - 1] + " " + p[0];
  }
  function esc(s) { var d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

  var nextHead = document.createElement("li");
  nextHead.className = "divider";
  nextHead.textContent = "Next";
  tl.appendChild(nextHead);
  P.next.forEach(function (n) {
    var li = document.createElement("li");
    li.className = "next";
    li.innerHTML = '<span class="when">Planned</span><h3>' + esc(n.title) + "</h3><p>" + esc(n.body) + "</p>";
    tl.appendChild(li);
  });
  var doneHead = document.createElement("li");
  doneHead.className = "divider";
  doneHead.textContent = "Done";
  tl.appendChild(doneHead);
  P.timeline.forEach(function (e) {
    var li = document.createElement("li");
    li.innerHTML = '<time datetime="' + esc(e.date) + '">' + esc(e.label || fmt(e.date)) + "</time><h3>" +
      esc(e.title) + "</h3><p>" + esc(e.body) + "</p>";
    tl.appendChild(li);
  });

  var rows = $("comp-rows");
  P.competitions.forEach(function (c) {
    var tr = document.createElement("tr");
    tr.innerHTML = "<td>" + esc(c.name) + "</td><td>" + esc(c.focus) + '</td><td class="status' +
      (c.status === "Submitted" ? " submitted" : "") + '">' + esc(c.status) + "</td>";
    rows.appendChild(tr);
  });
})();
