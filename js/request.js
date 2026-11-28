"use strict";
// Forwarder / backup matching js/requests.js
document.addEventListener("DOMContentLoaded", function () {
  // If requests.js was already loaded, do nothing
  if (window.__skillmesh_requests_loaded) return;
  window.__skillmesh_requests_loaded = true;
});
