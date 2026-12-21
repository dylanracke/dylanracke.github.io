// The timeline on the home page.
// Builds a panel above the project list: the project in focus, and a ruler with a bar for every project.
// A bar starts in the month the project started and ends with the month it ended, so its length shows how
// long the project ran. The panel stays at the top of the screen while the timeline is in view. A cursor
// slides along the ruler as you scroll, and the project in view is highlighted. Without JavaScript the
// list still works as a plain list grouped by year, so nothing is lost if this file does not load.
(function () {
  var root = document.querySelector('[data-timeline]');
  if (!root) return;
  var axis = root.querySelector('[data-axis]');
  var items = Array.prototype.slice.call(root.querySelectorAll('.tl-item'));
  if (!axis || items.length < 2) return;

  function parse(text) {
    var p = String(text).split('-');
    return Date.UTC(+p[0], +p[1] - 1, p[2] ? +p[2] : 1);
  }
  function make(tag, cls) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    return el;
  }

  // each project's first day, in the same order as the list (the list is sorted oldest first)
  var times = items.map(function (item) { return parse(item.getAttribute('data-date')); });
  for (var n = 0; n < times.length; n++) {
    if (isNaN(times[n])) return;
  }

  // The day each project ended: the first day of the month after its last month.
  // A project still going ("present") runs up to today. A missing or odd end counts as one month.
  var today = Date.now();
  var ongoing = [];
  var ends = items.map(function (item, k) {
    var text = String(item.getAttribute('data-end') || '').trim().toLowerCase();
    var s = new Date(times[k]);
    var oneMonth = Date.UTC(s.getUTCFullYear(), s.getUTCMonth() + 1, 1);
    if (text === 'present') {
      ongoing[k] = true;
      return Math.max(today, times[k]);
    }
    ongoing[k] = false;
    var p = text.split('-');
    var e = Date.UTC(+p[0], +p[1], 1);
    return (isNaN(e) || e <= times[k]) ? oneMonth : e;
  });

  var firstYear = new Date(Math.min.apply(null, times)).getUTCFullYear();
  var lastYear = firstYear;
  for (n = 0; n < times.length; n++) {
    var lastDay = ongoing[n] ? times[n] : Math.max(ends[n] - 1, times[n]);
    lastYear = Math.max(lastYear, new Date(lastDay).getUTCFullYear());
  }

  // the ruler covers whole years, from January of the first to January after the last
  var t0 = Date.UTC(firstYear, 0, 1);
  var t1 = Date.UTC(lastYear + 1, 0, 1);
  for (n = 0; n < ends.length; n++) ends[n] = Math.min(ends[n], t1);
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
  // the first project that started in that year, or the next one after it if none did
  function firstOfYear(year) {
    for (var k = 0; k < items.length; k++) {
      if (new Date(times[k]).getUTCFullYear() >= year) return k;
    }
    return items.length - 1;
  }

  // the words for the readout at the top of the panel, one entry per project
  function words(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  var info = items.map(function (item, k) {
    return {
      title: words(item.querySelector('.tl-title a')),
      dates: words(item.querySelector('.tl-dates')) || String(new Date(times[k]).getUTCFullYear()),
      status: words(item.querySelector('.tl-status'))
    };
  });
  var readout = make('div', 'tl-readout');
  var nowTitle = make('p', 'tl-now');
  var nowMeta = make('p', 'tl-meta');
  var nowDates = make('span', 'tl-meta-dates');
  var nowStatus = make('span', 'tl-meta-status');
  nowMeta.appendChild(nowDates);
  nowMeta.appendChild(nowStatus);
  readout.appendChild(nowTitle);
  readout.appendChild(nowMeta);
  axis.appendChild(readout);

  var shown = -1;
  function showNow(k) {
    if (k === shown) return;
    shown = k;
    nowTitle.textContent = info[k].title;
    nowDates.textContent = info[k].dates;
    nowStatus.textContent = info[k].status;
    nowStatus.hidden = !info[k].status;
  }
  showNow(0);

  // draw the ruler: a baseline, a tick for every year and quarter, and a label for every year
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

  // One bar per project, from its first month to its last; outlined for the "other" projects.
  // A project that is still going ends in an arrow. A bar hangs from a short stem at its start,
  // so that bars that overlap in time can sit on a second row.
  var stems = [];
  var marks = items.map(function (item, k) {
    var cls = 'tl-mark' + (item.className.indexOf('is-other') > -1 ? ' is-other' : '') + (ongoing[k] ? ' is-ongoing' : '');
    var mark = make('span', cls);
    var stem = make('span', 'tl-stem');
    mark.style.left = pct(times[k]) + '%';
    stem.style.left = pct(times[k]) + '%';
    mark.title = info[k].title + ', ' + info[k].dates;
    mark.addEventListener('click', function () { go(k); });
    track.appendChild(stem);
    track.appendChild(mark);
    stems.push(stem);
    return mark;
  });

  var cursor = make('span', 'tl-cursor');
  track.appendChild(cursor);
  axis.appendChild(track);
  axis.hidden = false;

  // Give each bar its length, then put it on the first row where it does not touch the bar before it.
  // A one-month project would be a sliver, so no bar is shorter than it is tall. Bars that touch are
  // drawn 2px apart. This depends on the width of the ruler, so it is redone when the window changes size.
  function layoutMarks() {
    var width = track.clientWidth;
    if (!width) return;
    var least = marks[0].offsetHeight;
    var head = Math.round(least / 2);
    var rowEnd = [-1000, -1000];
    for (var k = 0; k < marks.length; k++) {
      var x0 = pct(times[k]) / 100 * width;
      var x1 = pct(ends[k]) / 100 * width;
      var arrow = ongoing[k] ? head : 0;
      var body = Math.max(x1 - x0 - 2 - arrow, least);
      var row = 0;
      if (x0 < rowEnd[0] + 1 && (x0 >= rowEnd[1] + 1 || rowEnd[1] < rowEnd[0])) row = 1;
      rowEnd[row] = x0 + body + arrow;
      marks[k].style.width = body + 'px';
      marks[k].style.setProperty('--lane', row);
      stems[k].style.setProperty('--lane', row);
    }
  }
  layoutMarks();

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

    // At the very bottom of the page the last project stays lit while a good part of it still shows below the panel.
    // (On a small phone the footer can leave it too far from the focus line to count.)
    if (best === -1 && m.scroll >= m.ramp.max - 2 && bottoms[end] > axis.getBoundingClientRect().bottom + 40 && tops[end] < m.vh) best = end;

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

    // the readout names the project in focus; before the first or after the last it keeps the nearest one
    showNow(best > -1 ? best : (focus < tops[0] ? 0 : end));

    // the year label that is lit follows the cursor's date to the nearest day, so a cursor resting on
    // 1 January reads as the new year even if it is a hair short of it
    var year = new Date(Math.round(t / 864e5) * 864e5).getUTCFullYear();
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
  window.addEventListener('resize', function () { layoutMarks(); request(); });
  window.addEventListener('load', function () { layoutMarks(); request(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(request);
  request();
})();
