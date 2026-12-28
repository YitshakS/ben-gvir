/* scales the 1280x720 slide to the window; an upright phone or tablet gets a flowing layout instead */
function fit() {
  var root = document.documentElement;
  var portrait = window.innerWidth <= 1100 && window.innerHeight > window.innerWidth;
  root.classList.toggle('portrait', portrait);
  if (portrait) {  // style.css lays the slide out; drop the scaling
    document.querySelector('.slide').removeAttribute('style');
    document.body.style.overflow = '';
    return;
  }
  var s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
  var el = document.querySelector('.slide');
  el.style.transformOrigin = 'top left';
  el.style.transform = 'scale(' + s + ')';
  el.style.margin = '0';
  el.style.position = 'absolute';
  el.style.left = Math.max(0, (window.innerWidth - 1280 * s) / 2) + 'px';
  el.style.top = Math.max(0, (window.innerHeight - 720 * s) / 2) + 'px';
  document.body.style.overflow = 'hidden';
}
fit(); window.addEventListener('resize', fit); window.addEventListener('load', fit);
window.addEventListener('orientationchange', function () { setTimeout(fit, 150); setTimeout(fit, 600); });
if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
setTimeout(fit, 250); setTimeout(fit, 1000);
