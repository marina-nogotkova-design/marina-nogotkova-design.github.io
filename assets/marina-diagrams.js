(() => {
 if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const obs = new IntersectionObserver(items=>items.forEach(item=>{
   if(item.isIntersecting){item.target.classList.add('mn-seen');obs.unobserve(item.target)}
  }),{threshold:.12});
  document.querySelectorAll('.mn-viz').forEach(el=>obs.observe(el));
 }
})();
