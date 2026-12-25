const links = document.querySelectorAll('nav a');
function highlight(){const hash=location.hash||'#home';links.forEach(a=>{const active=a.getAttribute('href')===hash;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
window.addEventListener('hashchange',highlight);highlight();
