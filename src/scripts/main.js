document.addEventListener('DOMContentLoaded', function () {
    const menuButton = document.querySelector('.header__menu-icon');
    const navMenu = document.querySelector('.header__nav');

    if (menuButton && navMenu) {
        menuButton.addEventListener('click', function () {
            navMenu.classList.toggle('header__nav--is-active');
        });
    }
});