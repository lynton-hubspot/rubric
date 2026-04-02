// Init Tabs
window.addEventListener('tabs.ready', (event) => {
  const { TabbedSection } = event.detail;
  if (!TabbedSection) {
    console.error('TabbedSection not initialized! Did you include it in the module script?');
    return;
  }
  document.querySelectorAll('.lwt-tabs').forEach(tabs => {
    new TabbedSection(tabs, tabs.dataset.direction);
  });
});

// Check if tabs overflow the screen
function tabOverflow() {
  document.querySelectorAll('.lwt-tabs__navigation').forEach(tabNav => {
    const tabsWrapper = tabNav.querySelector('.lwt-tabs__navigation-tabs');
    const nextButton = tabNav.querySelector('.lwt-tabs__navigation-next');
    const prevButton = tabNav.querySelector('.lwt-tabs__navigation-prev');

    if (tabsWrapper.clientWidth < tabsWrapper.scrollWidth) {
      tabNav.classList.add('lwt-tabs__navigation--scroller');
    } else {
      tabNav.classList.remove('lwt-tabs__navigation--scroller');
      tabsWrapper.scrollLeft = 0;
    }
  });
}

function toggleButtons(element) {
  const maxScroll = (element.scrollWidth - element.parentElement.clientWidth);
  const prevButton = element.parentElement.querySelector('.lwt-tabs__navigation-prev');
  const nextButton = element.parentElement.querySelector('.lwt-tabs__navigation-next');

  if (element.scrollLeft >= maxScroll) {
    nextButton.disabled = true;
  } else {
    nextButton.disabled = false;
  }

  if (element.scrollLeft <= 0) {
    prevButton.disabled = true;
  } else {
    prevButton.disabled = false;
  }
}

function sideScroll(element,direction,speed,distance,step){
  let scrollAmount = 0;

  let slideTimer = setInterval(function(){
    if(direction == 'left'){
      element.scrollLeft -= step;
    } else {
      element.scrollLeft += step;
    }
    scrollAmount += step;

    if(scrollAmount >= distance){
      window.clearInterval(slideTimer);
    }

    toggleButtons(element);
  }, speed);
}

window.addEventListener('load', tabOverflow);
window.addEventListener('resize', tabOverflow);

// Tabular functionality
const TabbedSection = window.TabbedSection.default;

document.querySelectorAll('.lwt-tabs').forEach(tabs => {
  new TabbedSection(tabs, "horizontal");
});

// Add scrolling functionality if tabs overflow
document.querySelectorAll('.lwt-tabs').forEach(tabNav => {
  const tabWrapper = tabNav.querySelector('.lwt-tabs__navigation-wrapper');

  let mouseDown = false;
  let startX, scrollLeft;

  let startDragging = function (e) {
    mouseDown = true;
    startX = e.pageX - tabWrapper.offsetLeft;
    scrollLeft = tabWrapper.scrollLeft;
    tabWrapper.style.cursor = 'grabbing';
    tabWrapper.style.userSelect = 'none';
  };
  let stopDragging = function (event) {
    mouseDown = false;
    tabWrapper.style.cursor = 'grab';
    tabWrapper.style.removeProperty('user-select');
  };

  tabWrapper.addEventListener('mousemove', (e) => {
    e.preventDefault();
    if(!mouseDown) { return; }
    const x = e.pageX - tabWrapper.offsetLeft;
    const scroll = x - startX;
    tabWrapper.scrollLeft = scrollLeft - scroll;

    toggleButtons(tabWrapper);
  });

  tabWrapper.addEventListener('mousedown', startDragging);
  tabWrapper.addEventListener('mouseup', stopDragging, false);
  tabWrapper.addEventListener('mouseleave', stopDragging, false);

  const nextButton = tabNav.querySelector('.lwt-tabs__navigation-next');
  const prevButton = tabNav.querySelector('.lwt-tabs__navigation-prev');

  let distance = tabWrapper.clientWidth / 2;

  nextButton.addEventListener('click', () => {
    sideScroll(tabWrapper, 'right', 10, distance, 10);
  });

  prevButton.addEventListener('click', () => {
    sideScroll(tabWrapper, 'left', 10, distance, 10);
  });
});

// Animate timeline events
const events = document.querySelectorAll('.lwt-timeline');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  rootMargin: '0px',
  threshold: 0.33
});

events.forEach(event => {
  observer.observe(event);
});