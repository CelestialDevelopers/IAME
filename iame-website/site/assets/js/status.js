/* Application status check (reference number + mobile). */
(function () {
  'use strict';
  var U = window.IAMEUI, $ = U.$, esc = U.esc;
  var ICON = {
    done: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    now: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    todo: '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><circle cx="12" cy="12" r="10"/></svg>',
  };
  document.addEventListener('DOMContentLoaded', function () {
    var form = $('[data-status]'); if (!form) return;
    var out = $('[data-status-out]', form);
    var q = new URLSearchParams(location.search).get('ref'); if (q) form.ref.value = q;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!U.validate(form)) return;
      U.track('status_check');
      var ref = form.ref.value.trim().toUpperCase(), mob = form.mobile.value.replace(/\D/g, '').slice(-10);
      var app = U.store.get('iame_applications', []).filter(function (a) { return a.ref === ref && a.mobile === mob; })[0];
      if (!app) {
        out.innerHTML = '<div class="result result--warn">' + ICON.now + '<div><b>We couldn’t find that application</b><p>Check the reference number and mobile number. If you applied offline or very recently, our team can confirm your status: call <a class="link" href="tel:+919606130777">+91 96061 30777</a> or WhatsApp us with your reference number.</p></div></div>';
        return;
      }
      var steps = [
        ['Application submitted', new Date(app.at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }), 'done'],
        ['Payment & document verification', 'Usually within 2 working days', 'now'],
        ['Test, GD & interview slot', 'Sent to you on email and WhatsApp', 'todo'],
        ['Selection decision', 'Within 7 working days of your interview', 'todo'],
        ['Registration & fee payment', 'Within 15 days of your offer', 'todo'],
      ];
      out.innerHTML = '<div class="card card--paper"><p class="wsub">' + esc(app.ref) + '</p><h2 class="h3 mt-8">' + esc(app.name) + ' · ' + esc(app.programmeName) + '</h2>' +
        '<ol class="status__steps">' + steps.map(function (s) { return '<li class="is-' + s[2] + '">' + ICON[s[2]] + '<div><b>' + s[0] + '</b><p>' + s[1] + '</p></div></li>'; }).join('') + '</ol></div>';
    });
  });
})();
