const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('join-form').addEventListener('submit', function(event) {
  event.preventDefault();
  const data = new FormData(this);
  const subject = encodeURIComponent('פנייה להצטרפות ל-Nitai Stars');
  const body = encodeURIComponent(
    'שלום Nitai Stars,\n\n' +
    'שם: ' + (data.get('name') || '') + '\n' +
    'תחום פעילות: ' + (data.get('field') || '') + '\n' +
    'קישור: ' + (data.get('link') || '') + '\n\n' +
    'קצת עליי:\n' + (data.get('message') || '') + '\n\n' +
    'נשלח דרך אתר Nitai Stars.'
  );
  window.location.href = 'mailto:officenitaistars@gmail.com?subject=' + subject + '&body=' + body;
});
