const people = document.querySelectorAll('.lwt-people__person');

people.forEach(person => {
  const headingLink = person.querySelector('.lwt-text__heading a');
  const portrait = person.querySelector('.lwt-people__person__portrait-image');

  if (headingLink && portrait) {
    portrait.addEventListener('click', () => {
      headingLink.click();
    })
  }
});