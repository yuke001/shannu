// QR image: place your real image at assets/qr-code/my-qr.png.
// The decorative placeholder is shown automatically until that file exists.
document.addEventListener('DOMContentLoaded', () => {
  const image = document.getElementById('qr-image');
  const placeholder = document.getElementById('qr-placeholder');
  const note = document.getElementById('qr-note');
  if (!image || !placeholder) return;

  image.addEventListener('load', () => {
    image.hidden = false;
    placeholder.hidden = true;
    if (note) note.textContent = 'A little moment, ready to be discovered.';
  });
  image.addEventListener('error', () => {
    image.hidden = true;
    placeholder.hidden = false;
  });
});