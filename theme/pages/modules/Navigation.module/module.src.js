// NAVIGATION
const root = document.getElementsByTagName( 'html' )[0];
const menus = document.querySelectorAll('.navigation-lynton');
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

// Use on click to open menus instead of focus so keyboard users don't have to tab through all of the submenu to get to the next main nav item
function accessibleMenu(menu, no_outside = false) {
  const itemsWithChildren = menu.querySelectorAll('.navigation-lynton__item-has-children');

  const toggleDropdown = (menuItem, open = 'toggle', focus = false) => {
    const isOpen = open === 'toggle' ? !menuItem.classList.contains('open') : open;
    const toggle = menuItem.querySelector('.navigation-lynton__toggle');

    if (toggle) {
      if (isOpen) {
        menuItem.classList.add('open');
        menuItem.classList.remove('close');
      } else {
        menuItem.classList.add('close');
        menuItem.classList.remove('open');
      }

      menuItem.querySelector('.navigation-lynton__toggle').setAttribute('aria-expanded', isOpen);
      menuItem.classList.remove('has-open-sibling');

      [...menuItem.parentNode.children].forEach(sibling => {
        if (sibling === menuItem) return;
        sibling.classList.toggle('has-open-sibling', isOpen);
      });

      menuItem.parentNode.closest('.navigation-lynton__item')?.classList.toggle('has-open-descendant', isOpen);

      if (focus) {
        if (isOpen) {
          const childList = menuItem.querySelector('.navigation-lynton__children-wrapper');
          const link = childList.querySelector('.navigation-lynton__link');

          requestAnimationFrame(() => link?.focus());

          if (!prefersReducedMotion.matches) {
            childList.addEventListener('transitionend', () => {
              link?.focus();
            }, {
              once: true
            });
          }
        } else {
          menuItem.querySelector('.navigation-lynton__link')?.focus();
        }
      }
    }
  };

  itemsWithChildren.forEach(menuItem => {
    const link = menuItem.querySelector('.navigation-lynton__link');
    const toggle = menuItem.querySelector('.navigation-lynton__toggle');
    const pageReturn = menuItem.querySelector('.navigation-lynton__return');

    /* If a toggle exists; on click of toggle, run toggleDropdown */
    if (toggle) {
      toggle.addEventListener('click', () => toggleDropdown(menuItem, 'toggle', true));
    }

    // If menu item is not a link; on click run toggleDropdown
    if (link.tagName === 'SPAN') {
      link.addEventListener('click', () => toggleDropdown(menuItem, 'toggle', true));
    }

    // If page return exists; on click of return, return to previous navigation page
    if(pageReturn) {
      pageReturn.addEventListener('click', () => toggleDropdown(menuItem, false, true));
    }
  });

  // Close menu on outside click if navigation type isn't set to no_outside
  if (!no_outside) {
    const handleClickOutside = event => {
      itemsWithChildren.forEach(menuItem => {
        if ((event.type === 'keyup' && menuItem.contains(document.activeElement) && event.key === 'Escape') || (!menuItem.contains(event.target))) {
          toggleDropdown(menuItem, false, menuItem.contains(document.activeElement));
        }
      });
    };

    ['click', 'focusin', 'keyup'].forEach(evt => document.addEventListener(evt, handleClickOutside));
  }
}

// Loop through menus on the page and run scripts based on the type of menu
menus.forEach((menu, index) => {
  menu.closest('.dnd-section').classList.add('navigation-lynton__section');
  menu.closest('.dnd-section').style.setProperty('z-index', 300 - index);

  switch (true) {
    case menu.classList.contains('navigation-lynton__hamburger'):
      // Hamburger Menu
      const toggles = menu.querySelectorAll('.navigation-lynton__hamburger__toggle');
      const nav = menu.querySelector('.navigation-lynton__hamburger__menu');

      let clearMobileMenuTrap = () => {};

      // On click of open/close toggles--toggle the open state of the burger, add/remove page popover class, and set focus inside burger
      toggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
          menu.classList.toggle('navigation-lynton__hamburger--active');
          if (!menu.classList.contains('navigation-lynton__dropdown-align--dropdown')) {
            root.classList.toggle('global-popover');
            root.classList.toggle('global-popover--active');
          }
          clearMobileMenuTrap = window.themeUtility.trapFocus(nav);
        });
      });

      const closeMenu = () => {
        menu.classList.remove('navigation-lynton__hamburger--active');
        root.classList.remove('global-popover','global-popover--active');
        clearMobileMenuTrap();
      }

      // Close burger on resize of window
      window.addEventListener('resize', closeMenu());

      // Close burger when escape key is clicked
      document.addEventListener('keyup', (event) => {
        if (event.key === 'Escape') {
          closeMenu();
        }
      });

      // Close if click outside of menu
      document.addEventListener("click", event => {
        if (!menu.contains(event.target) && menu.classList.contains('navigation-lynton__hamburger--active')) {
          closeMenu();
        }
      });

      accessibleMenu(menu);

      break;
    case menu.classList.contains('navigation-lynton__paged'):
      // Paged Navigation */
      accessibleMenu(menu, true);
    case menu.classList.contains('navigation-lynton__flyout'):
      accessibleMenu(menu);
    default:
      break;
  }
});