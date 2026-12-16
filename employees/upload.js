// Online e-signed forms live in the time clock app.
var FORMS_URL = "https://clock.watersmechanical.net/forms.html";
document.querySelectorAll('[data-upload]').forEach(function (el) {
  el.innerHTML = '<a class="btn solid" href="' + FORMS_URL + '">Fill out and sign forms online</a>' +
    '<p style="margin:8px 0 0;color:#475569">Sign in with the last 4 of your SSN and your time clock PIN. Your forms go straight to the office. Nobody else can see them.</p>';
});
