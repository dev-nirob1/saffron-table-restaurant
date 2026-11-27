/* The only custom script: starts the scroll animations (AOS).
   Sliders and the mobile menu are handled by Preline, which starts itself. */
(function () {
  'use strict';
  if (window.AOS) {
    window.AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 70 });
  } else {
    /* AOS failed to load: show everything instead of leaving it hidden */
    var els = document.querySelectorAll('[data-aos]');
    for (var i = 0; i < els.length; i++) els[i].removeAttribute('data-aos');
  }
})();
