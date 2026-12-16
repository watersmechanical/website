// Kim: paste the OneDrive "Request files" link between the quotes below.
var UPLOAD_URL = "";

document.querySelectorAll('[data-upload]').forEach(function (el) {
  if (UPLOAD_URL) {
    el.innerHTML = '<a class="btn solid" href="' + UPLOAD_URL + '" target="_blank" rel="noopener">Upload my forms</a>' +
      '<p style="margin:8px 0 0;color:#475569">This upload link is private. Only the office can see what you upload, and you won\'t see anyone else\'s files.</p>';
  } else {
    el.innerHTML = '<div class="note">Online upload is coming soon. For now, print your forms and hand them to the office.</div>';
  }
});
