document.addEventListener("DOMContentLoaded", () => {
  //menu
  let menuIcon = document.querySelector('.menu');
  let menu = document.querySelector('.menu-nav')

  menuIcon.addEventListener('focusin', () => {
    menu.style.display = 'flex'
  });
  menuIcon.addEventListener('blur', () => {
    setTimeout(() => {
      menu.style.display = 'none'
    }, 150);
  });
});
