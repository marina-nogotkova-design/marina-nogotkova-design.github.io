/* Supplied preview tiles are 401 × 241 px. Full exports replace them in place. */
document.querySelectorAll('img.artwork').forEach(img => {
 const display = () => {
  const ready = img.naturalWidth > 0 && !(img.naturalWidth === 401 && img.naturalHeight === 241);
  img.parentElement.classList.toggle('has-artwork', ready);
  img.setAttribute('aria-hidden', String(!ready));
 };
 img.addEventListener('load',display);
 img.addEventListener('error',display);
 if (img.complete) display();
});
