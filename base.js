
window.addEventListener('DOMContentLoaded', (event) => {

  document.querySelector('header nav').innerHTML =
  `<a href="index.html" id="logo">Potluck</a>
  <a href="live-projects.html" class="live-projects">Live Projects</a>
  <a href="archive.html" class="archive">Archive</a>
  <a href="shop.html" class="shop">Shop</a>
  <a href="search.html" class="search"></a>
  <a href="cart.html" class="cart"></a>
  <a href="account.html" class="account"></a>`;

  document.querySelector('footer').innerHTML =
  `<a href="" id="logo">Potluck</a>
  <a href="">22 Aragon Avenue, King’s Cross, London N1 N4A</a>
  <a href="">+44 (0) 20 1009 1996</a>
  <a href="mailto:info@potluck.coop">info@potluck.coop</a>
  <a href="https://www.instagram.com/potluck.coop/">Instagram</a>`

})
