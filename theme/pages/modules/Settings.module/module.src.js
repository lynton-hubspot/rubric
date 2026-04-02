// function for overlapping sections
const overlapSections = () => {
  const overlapSections = Array.from(document.querySelectorAll('.lwt-settings.lwt-settings__overlap'));

  overlapSections.forEach(el => {
    const direction = el.getAttribute('overlap-direction');
    const section = el.closest('.dnd-section.lwt-settings__overlap');
    let sibling = section.previousElementSibling;
    let initialPadding = 0;

    if (!el.getAttribute('overlap-padding')) {
      if (direction == ("above")) {
        initialPadding = parseFloat(window.getComputedStyle(sibling).getPropertyValue('padding-bottom').replace('px',''));
      } else if (direction == "below") {
        initialPadding = parseFloat(window.getComputedStyle(sibling).getPropertyValue('padding-top').replace('px',''));
      }

      el.setAttribute('overlap-padding', initialPadding);
    } else {
      initialPadding = el.getAttribute('overlap-padding');
    }

    const distance = parseInt(section.offsetHeight * (parseFloat(el.getAttribute('overlap-distance')) / 100));
    const siblingPadding = (parseInt(distance) + parseInt(initialPadding)) + "px";

    if (direction == "above") {
      sibling.style.setProperty('padding-bottom', siblingPadding, 'important');
      section.style.marginTop = `${0 - distance}px`;
    } else if (direction == "below") {
      sibling.style.setProperty('padding-top', siblingPadding, 'important');
      section.style.marginBottom = `${0 - distance}px`;
    }
  });
};

// apply settings added to the section/column
const themeSettings = document.querySelectorAll('.lwt-settings');

themeSettings.forEach(setting => {
  const section = setting.closest('.dnd-section');
  const module_id = setting.getAttribute('data-id');
  const classes = setting.classList;

  classes.forEach(className => {
    if (className != 'lwt-settings--section' && className != 'lwt-settings') {
      section.classList.add(className)
    }
  });

  section.classList.add(`lwt-settings__${module_id}`);

  switch (true) {
    case setting.classList.contains('lwt-settings__overlap'):
      window.addEventListener('load', overlapSections);
      window.addEventListener('resize', overlapSections);
      window.addEventListener('message', event => {
        if(event.data.type === 'hsFormCallback' && event.data.eventName === 'onFormReady') {
          overlapSections();
        }
      });
    default:
      break;
  }
});