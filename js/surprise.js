// CUSTOMIZE THIS MESSAGE. Keep the backticks; you can write multiple lines.
const PERSONAL_MESSAGE = `This is where your own words go.

Thank you for being a lovely part of the little moments.
I hope this brings a smile to your day.`;

document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('open-envelope');
  const message = document.getElementById('surprise-message');
  const label = document.getElementById('envelope-label');
  const body = document.getElementById('personal-message');
  const footnote = document.getElementById('page-footnote');

  if (!button || !message || !body) return;
  body.textContent = PERSONAL_MESSAGE;

  button.addEventListener('click', () => {
    if (button.classList.contains('opened')) return;
    button.classList.add('opened');
    button.setAttribute('aria-expanded', 'true');
    if (label) label.textContent = 'OPENED';
    window.setTimeout(() => {
      message.hidden = false;
      if (footnote) footnote.textContent = 'A little memory to keep.';
    }, 520);
  });
});