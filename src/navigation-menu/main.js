const toggle = fragmentElement.querySelector('.mev-header__toggle');
const nav = fragmentElement.querySelector('.mev-header__nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}
