/* Pilot client script: mobile nav + booking enquiry via the visitor's own mail client.
   No trackers, no storage, no network calls. */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
  }

  var form = document.querySelector('[data-booking-form]');
  if (form) {
    // TODO(placeholder): replace hello@example.com with the real enquiry address.
    var to = 'hello@example.com';
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var d = new FormData(form);
      var services = d.getAll('svc').join(', ') || 'none selected';
      var subject = 'Booking enquiry — China Ground Services';
      var body = [
        'Name: ' + d.get('name'),
        'Email: ' + d.get('email'),
        'Dates: ' + d.get('dates'),
        'Cities: ' + d.get('cities'),
        'Services: ' + services,
        'Group size: ' + d.get('group'),
        'Notes: ' + d.get('notes'),
      ].join('\n');
      window.location.href =
        'mailto:' +
        encodeURIComponent(to) +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body);
    });
  }
})();
