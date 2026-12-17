// Online e-signed forms live in the time clock app. Shows a button once that page is available.
(function () {
  var FORMS_URL = "https://clock.watersmechanical.net/forms.html";
  var spots = document.querySelectorAll('[data-upload]');
  function show(ok) {
    spots.forEach(function (el) {
      el.innerHTML = ok
        ? '<a class="btn solid" href="' + FORMS_URL + '">Fill out and sign forms online</a>' +
          '<p style="margin:10px 0 0;color:#4A5B70;font-size:15px">Sign in with the last 4 of your SSN and your time clock PIN. Only the office can see your forms.</p>'
        : '<div class="note" style="margin:0">Online forms are coming soon. For now, print your forms and hand them to the office.</div>';
    });
  }
  if (!spots.length) return;
  fetch(FORMS_URL, { method: 'HEAD', cache: 'no-store' }).then(function (r) { show(r.ok); }).catch(function () { show(true); });
})();
