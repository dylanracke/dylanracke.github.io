// The timeline on the home page.
// Builds a time axis above the project list, slides a cursor along it as you scroll,
// and highlights the project that is in view. Without JavaScript the list still works
// as a plain list grouped by year, so nothing is lost if this file does not load.
(function () {
  var root = document.querySelector('[data-timeline]');
  if (!root) return;
  var axis = root.querySelector('[data-axis]');
  var items = Array.prototype.slice.call(root.querySelectorAll('.tl-item'));
  if (!axis || items.length < 2) return;

  function parse(text) {
    var p = String(text).split('-');
    return Date.UTC(+p[0], +p[1] - 1, +p[2]);
  }
  function make(tag, cls) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    return el;
  }

  // each project's date, in the same order as the list (the list is sorted oldest first)
  var times = items.map(function (item) { return parse(item.getAttribute('data-date')); });
  for (var n = 0; n < times.length; n++) {
    if (isNaN(times[n])) return;
  }
  var first = Math.min.apply(null, times);
  var last = Math.max.apply(null, times);
  var firstYear = new Date(first).getUTCFullYear();
  var lastYear = new Date(last).getUTCFullYear();

  // the axis covers whole years, from January of the first to January after the last
  var t0 = Date.UTC(firstYear, 0, 1);
  var t1 = Date.UTC(lastYear + 1, 0, 1);
  function pct(t) { return (t - t0) / (t1 - t0) * 100; }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The "focus line" is how far down the screen a project has to reach to count as in view.
  // Near the very bottom of the page the last projects cannot be scrolled up that far, so over
  // the last half screen of scrolling the line slides down to meet the last project.
  var FOCUS = 0.4;
  function ramp(vh, axisH, lastMid, scrollMax) {
    var base = axisH + (vh - axisH) * FOCUS;
    var run = Math.min(vh * 0.5, scrollMax);
    return { base: base, run: run, start: scrollMax - run, max: scrollMax, shift: Math.max(0, lastMid - scrollMax - base) };
  }
  function focusAt(r, scroll) {
    var s = Math.min(Math.max(scroll, 0), r.max);
    if (!r.run || s <= r.start) return r.base;
    return r.base + r.shift * (s - r.start) / r.run;
  }
  // the scroll position that puts the middle of a project (in page coordinates) on the focus line
  function scrollFor(r, mid) {
    var plain = mid - r.base;
    if (!r.run || plain <= r.start) return Math.min(Math.max(plain, 0), r.max);
    var s = (mid - r.base + r.shift * r.start / r.run) / (1 + r.shift / r.run);
    return Math.min(Math.max(s, r.start), r.max);
  }
  function metrics() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var scroll = window.pageYOffset;
    var end = items[items.length - 1].getBoundingClientRect();
    return {
      vh: vh,
      scroll: scroll,
      ramp: ramp(vh, axis.offsetHeight, (end.top + end.bottom) / 2 + scroll, Math.max(0, document.documentElement.scrollHeight - vh))
    };
  }
  function go(k) {
    var m = metrics();
    var box = items[k].getBoundingClientRect();
    window.scrollTo({ top: scrollFor(m.ramp, (box.top + box.bottom) / 2 + m.scroll), behavior: reduce ? 'auto' : 'smooth' });
  }
  function firstOfYear(year) {
    for (var k = 0; k < items.length; k++) {
      if (new Date(times[k]).getUTCFullYear() === year) return k;
    }
    return -1;
  }

  // draw the axis: a baseline, a tick for every year and quarter, and a label for every year
  var track = make('div', 'tl-track');
  track.appendChild(make('span', 'tl-base'));
  var yearLabels = {};
  for (var y = firstYear; y <= lastYear + 1; y++) {
    var tick = make('span', 'tl-tick');
    tick.style.left = pct(Date.UTC(y, 0, 1)) + '%';
    track.appendChild(tick);
    if (y > lastYear) break;
    for (var q = 1; q < 4; q++) {
      var minor = make('span', 'tl-tick is-minor');
      minor.style.left = pct(Date.UTC(y, q * 3, 1)) + '%';
      track.appendChild(minor);
    }
    var label = make('span', 'tl-yr');
    label.textContent = y;
    label.style.left = pct(Date.UTC(y, 0, 1)) + '%';
    (function (year) {
      label.addEventListener('click', function () {
        var k = firstOfYear(year);
        if (k > -1) go(k);
      });
    })(y);
    yearLabels[y] = label;
    track.appendChild(label);
  }

  // one mark per project, at its date; hollow for the "other" projects
  var marks = items.map(function (item, k) {
    var mark = make('span', item.className.indexOf('is-other') > -1 ? 'tl-mark is-other' : 'tl-mark');
    var link = item.querySelector('.tl-title a');
    mark.style.left = pct(times[k]) + '%';
    mark.title = (link ? link.textContent : '') + ', ' + new Date(times[k]).getUTCFullYear();
    mark.addEventListener('click', function () { go(k); });
    track.appendChild(mark);
    return mark;
  });

  var cursor = make('span', 'tl-cursor');
  track.appendChild(cursor);
  axis.appendChild(track);
  axis.hidden = false;

  var active = -1;
  var currentYear = null;
  var queued = false;

  function update() {
    queued = false;
    var m = metrics();
    var focus = focusAt(m.ramp, m.scroll);

    var tops = [];
    var bottoms = [];
    var mids = [];
    var k;
    for (k = 0; k < items.length; k++) {
      var r = items[k].getBoundingClientRect();
      tops.push(r.top);
      bottoms.push(r.bottom);
      mids.push((r.top + r.bottom) / 2);
    }
    var end = items.length - 1;

    // the project nearest that line, or none while the timeline is well off screen
    var best = -1;
    var bestGap = Infinity;
    if (focus > tops[0] - 120 && focus < bottoms[end] + 120) {
      for (k = 0; k <= end; k++) {
        var gap = focus < tops[k] ? tops[k] - focus : (focus > bottoms[k] ? focus - bottoms[k] : 0);
        if (gap < bestGap) { bestGap = gap; best = k; }
      }
    }

    // the date under the cursor: it slides from one project's date to the next as you scroll between them
    var t = times[0];
    if (focus >= mids[end]) {
      t = times[end];
    } else if (focus > mids[0]) {
      for (k = 0; k < end; k++) {
        if (focus >= mids[k] && focus < mids[k + 1]) {
          t = times[k] + (focus - mids[k]) / (mids[k + 1] - mids[k]) * (times[k + 1] - times[k]);
          break;
        }
      }
    }
    cursor.style.left = pct(t) + '%';

    if (best !== active) {
      if (active > -1) {
        items[active].classList.remove('is-active');
        marks[active].classList.remove('is-active');
      }
      if (best > -1) {
        items[best].classList.add('is-active');
        marks[best].classList.add('is-active');
      }
      active = best;
    }

    var year = new Date(t).getUTCFullYear();
    if (year !== currentYear) {
      if (yearLabels[currentYear]) yearLabels[currentYear].classList.remove('is-current');
      if (yearLabels[year]) yearLabels[year].classList.add('is-current');
      currentYear = year;
    }
  }

  function request() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  window.addEventListener('load', request);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(request);
  request();
})();
