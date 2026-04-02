const sharing = document.querySelector('.lwt-social--share');

if (sharing) {
  const setShareHeight = () => {
    const height = sharing.clientHeight;
    document.documentElement.style.setProperty('--share-height', `${height}px`);
  };

  setShareHeight();
  document.addEventListener('DOMContentLoaded', setShareHeight, { passive: true });
  window.addEventListener('load', setShareHeight, { passive: true });
  window.addEventListener('resize', window.themeUtility.throttle(20, false, setShareHeight), { passive: true });

  // Social Sharing init
  const socials = document.querySelectorAll('.lwt-social--share .lwt-icon');
  if (socials.length > 0) {
    socials.forEach(link => {
      if (link.href.indexOf('mailto:') === 0 || link.classList.contains('lwt-icon--download')) return;
      link.addEventListener('click', event => {
        event.preventDefault();
        window.themeUtility.popup(link.href, 500, 500);
      });
    });
  }
}