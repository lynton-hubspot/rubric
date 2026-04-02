// Add arrows to form buttons
window.addEventListener('message', event => {
  if(event.data.type === 'hsFormCallback' && event.data.eventName === 'onFormReady') {
    const forms = document.querySelectorAll('.lwt-media--form-button-arrow');

    if (forms.length > 0) {
      forms.forEach(form => {
        const button = form.querySelector('input.hs-button');

        if (button) {
          const buttonClasses = Array.from(button.classList);
          const buttonValue = button.value;

          const newButton = document.createElement('button');
          newButton.textContent = buttonValue;
          newButton.classList.add(...buttonClasses);

          button.parentNode.replaceChild(newButton, button);
        }

        // remove checkbox roles
        const lists = form.querySelectorAll('.inputs-list');

        if (lists.length > 0) {
          lists.forEach(list => {
            list.removeAttribute('role');

            const listItems = list.querySelectorAll('li');

            listItems.forEach(item => {
              item.removeAttribute('role');
            })
          })
        }
      })
    }
  }
});

// Build multi-step forms
// helper functions
const setAttributes = (el, attrs) => Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
const $ = (selector, parent) => (parent ? parent : document).querySelector(selector);
const $$ = (selector, parent) => Array.prototype.slice.call((parent ? parent : document).querySelectorAll(selector));

// function to grab contents between two elements
const nextUntil = (elem, selector) => {
  const siblings = [];

  // as long as a sibling exists
  while (elem) {
    // if we've reached our match, break
    if (elem.matches(selector)) break;
    // push it to the siblings array
    siblings.push(elem);
    // get the next sibling element
    elem = elem.nextElementSibling;
  }

  return siblings;
};

// get all multistep forms
const multiStepForms = $$('.lwt-media--form-multistep');

if (multiStepForms.length > 0) {
  // remove form-step param on load so that refreshing the page restarts the form
  window.addEventListener('load', function(event) {
    const url = new URL(location);
    url.searchParams.delete("form-step");
    window.history.replaceState(null, null, url);
  });

  multiStepForms.forEach(form => {
    // globals
    const strings = window.multistepFormStrings[form.getAttribute('data-set')];
    const progressStepsWrapper = $('.form-multistep-progress__wrapper');
    let hubForm = null;
    let progressButtons = null;
    let submitButtonWrapper = null;
    let submitButton = null;
    let formSteps = null;

    // function to change active step
    const progressUpdate = (nextStep) => {
      // set active section
      formSteps.forEach((step, index) => {
        const stepNum = step.getAttribute('data-step');
        const currentClass = 'form-multistep-section--current'

        if (stepNum == nextStep) {
          step.classList.add(currentClass);
          step.focus();
        } else {
          step.classList.remove(currentClass);
        }

        // enable submit button if on last step
        if ((parseFloat(nextStep) + 1) === formSteps.length) {
          submitButtonWrapper.style.display = 'block';
          submitButton.removeAttribute('disabled');
        } else {
          submitButtonWrapper.style.display = 'none';
          submitButton.setAttribute('disabled',true);
        }

        // check for errors
        const errors = $$('.invalid', step);
        const progressButton = $(`.form-multistep-progress__step[data-step="${step.getAttribute('data-step')}"]`);

        // add invalid class and aria-label if errors are present
        if (errors.length > 0) {
          progressButton.classList.add('form-multistep-progress__step--invalid');
          progressButton.setAttribute('aria-label', `Errors in Step ${stepNum + 1}`);
        } else {
          progressButton.classList.remove('form-multistep-progress__step--invalid');
          progressButton.removeAttribute('aria-label');
        }
      });

      // set active and previously active progress buttons
      progressButtons.forEach((stepButton) => {
        const stepNum = stepButton.getAttribute('data-step');
        const activeClass = 'form-multistep-progress__step--active';
        const previousClass = 'form-multistep-progress__step--previous'

        if (stepNum == nextStep) {
          stepButton.classList.add(activeClass);
          stepButton.removeAttribute('disabled');
        } else if (stepNum < nextStep) {
          stepButton.classList.remove(activeClass);
          stepButton.classList.add(previousClass);
        } else {
          stepButton.classList.remove(activeClass);
          stepButton.classList.remove(previousClass)
        }
      });
    }

    window.addEventListener('message', event => {
      if(event.data.type === 'hsFormCallback') {
        // once hubspot form is loaded build it into a multi-step form
        if(event.data.eventName === 'onFormReady') {
          hubForm = $('form', form);
          submitButtonWrapper = $('.hs_submit', hubForm);
          submitButton = $('input[type="submit"]', submitButtonWrapper);

          const formHeadings = $$(":scope > div:not([class]), :scope > .form-columns-0", hubForm);

          // add class to 'headings', by finding all divs without a class
          formHeadings.forEach((heading, index) => {
            heading.classList.add('form-multistep-section__heading', `form-multistep-section-${index}__heading`);
          });

          // create form steps
          formHeadings.forEach((heading, index) => {
            const nextHeading = `.form-multistep-section-${parseFloat(index + 1)}__heading`;

            // create a continue button and add before each heading
            if ((index + 1) !== formHeadings.length) {
              const stepButton = document.createElement('button');
              stepButton.innerText = strings.nextButtonText;
              stepButton.classList.add('button', 'form-multistep-button');

              setAttributes(stepButton, {
                'data-step': index + 1,
                'type': 'button'
              });

              const stepButtonWrapper = document.createElement('div');
              stepButtonWrapper.classList.add('actions');
              stepButtonWrapper.append(stepButton);

              hubForm.insertBefore(stepButtonWrapper, $(nextHeading, form));
            }

            // get contents between headings
            let stepContents = nextUntil(heading, nextHeading);

            // for last section we'll grab contents up to the submit button
            // this is because the submit needs to remain in the normal flow of the form
            // or else it'll cause errors when the HubSpot form script uses it to prepend the error rollup
            if(!$(nextHeading, form)) {
              stepContents = nextUntil(heading, '.hs_submit');
            }

            // create sections and append contents to them
            const stepWrapper = document.createElement('div');
            stepWrapper.classList.add('form-multistep-section');
            stepWrapper.setAttribute('tabindex', 0);
            setAttributes(stepWrapper, {
              'role': 'tabpanel',
              'id': `${strings.id}-section-${index}`,
              'data-step': index
            });

            stepContents.forEach(content => {
              stepWrapper.append(content);
            });

            // Add steps to progress bar
            const progressStep = document.createElement('button');
            progressStep.classList.add('form-multistep-progress__step');

            setAttributes(progressStep, {
              'data-step': index,
              'type': 'button',
              'role': 'tab',
              'aria-controls': `${strings.id}-section-${index}`
            });

            if ((index + 1) !== formHeadings.length) {
              progressStep.innerText = strings.stepText.replace('%', index + 1);
            } else {
              progressStep.innerText = strings.finishText
            }

            progressStepsWrapper.appendChild(progressStep);

            if (index === 0) {
              stepWrapper.classList.add('form-multistep-section--current');
              progressStep.classList.add('form-multistep-progress__step--active');
              progressStep.setAttribute("aria-selected",true);
              progressStep.removeAttribute("disabled");
            } else {
              progressStep.setAttribute('aria-selected', false);
              progressStep.setAttribute("disabled", true);
            }

            // add sections to form
            hubForm.prepend(stepWrapper);
          });

          // once form is built out we can unhide it
          form.style.opacity = 100;
          form.style.height = 'auto'

          // form navigation
          const nextButtons = $$('.form-multistep-button', hubForm);
          const progressBar = $('.form-multistep-progress__wrapper', form);
          const inputs = $$('.hs-input', form);
          let tabFocus = 0;
          formSteps = $$('.form-multistep-section', hubForm);
          progressButtons = $$('.form-multistep-progress__step', form);

          // enable tabbing left/right in progress bar
          progressBar.addEventListener("keydown", (e) => {
            // Move right
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              if (e.key === "ArrowRight") {
                tabFocus++;
                // If we're at the end, go to the start
                if (tabFocus >= progressButtons.length) {
                  tabFocus = 0;
                }
                // Move left
              } else if (e.key === "ArrowLeft") {
                tabFocus--;
                // If we're at the start, move to the end
                if (tabFocus < 0) {
                  tabFocus = progressButtons.length - 1;
                }
              }

              progressButtons[tabFocus].setAttribute("tabindex", 0);
              progressButtons[tabFocus].click();
            }
          });

          // function to add event listener to buttons
          const progressClickNavigation = (button) => {
            button.addEventListener('click', () => {
              const nextStep = button.getAttribute('data-step');

              progressUpdate(nextStep);

              // create history to enable browser back form navigation
              const url = new URL(location);
              url.searchParams.set("form-step", parseFloat(nextStep) + 1);
              history.pushState({}, "", url);
            });
          }

          // update progress on click of next buttons
          nextButtons.forEach(button => {
            progressClickNavigation(button);
          });

          // update progress on click of progress buttons
          progressButtons.forEach(button => {
            progressClickNavigation(button);
          });

          // update progress using enter on a field
          inputs.forEach(input => {
            input.addEventListener("keypress", event => {
              if (event.key === "Enter") {
                event.preventDefault();
                input.blur();

                if (!input.classList.contains('invalid') && !input.classList.contains('error')) {
                  const nextStep = parseFloat($('.form-multistep-section--current').getAttribute('data-step')) + 1;

                  progressUpdate(nextStep);

                  // create history to enable browser back form navigation
                  const url = new URL(location);
                  url.searchParams.set("form-step", parseFloat(nextStep) + 1);
                  history.pushState({}, "", url);
                }
              }
            });
          });

          $('.hs-input:not(.invalid):not(.error)').forEach

          // change steps if user navigates back through history.pushState
          window.addEventListener('popstate', function (event) {
            let urlParam = window.themeUtility.getUrlParam('form-step');
            if (!urlParam) urlParam = 1;
            progressUpdate((urlParam - 1));
          });
        }

        // on submission, if form produces errors:
        if(event.data.eventName === 'onFormError') {
          const errors = $$('.invalid', form);
          let erroredSections = [];

          if (errors.length > 0) {
            // push to array what sections have errors
            errors.forEach(error => {
              console.log(error);
              const sectionErrored = parseFloat(error.closest('.form-multistep-section').getAttribute('data-step'));

              if (!erroredSections.includes(sectionErrored)) {
                erroredSections.push(sectionErrored);
              }
            });

            // add invalid class and aria-label to buttons whose steps have errors
            progressButtons.forEach(button => {
              const stepNum = parseFloat(button.getAttribute('data-step'));

              button.removeAttribute('disabled');

              if (erroredSections.includes(stepNum)) {
                button.classList.add('form-multistep-progress__step--invalid');
                button.setAttribute('aria-label', `Errors in Step ${stepNum + 1}`);
              } else {
                button.classList.remove('form-multistep-progress__step--invalid');
                button.removeAttribute('aria-label');
              }
            });

            // change current step to first step with error in it
            progressUpdate(Math.min(...erroredSections));
          }
        }

        // remove progress bar once form is submitted
        if (event.data.eventName === 'onFormSubmitted') {
          progressStepsWrapper.parentElement.remove();
        }
      }
    });
  });
}

// Inset labels
const checkField = (field, input) => {
  const hasPlaceholder = input.classList.contains('is-placeholder') || input.getAttribute('placeholder');
  const isFocused = document.activeElement === input || hasPlaceholder || input.value;

  field.classList.toggle('hs-input-focused', isFocused);
  field.classList.toggle('hs-input-blurred', !isFocused);
};

window.addEventListener('message', ({ data: { type, eventName, id } }) => {
  if (type === 'hsFormCallback' && eventName === 'onFormReady') {
    const form = document.querySelector(`.hs-form[data-form-id="${id}"]:not(.hs-form-init)`);
    const dependents = form.querySelectorAll('.hs-dependent-field');

    const fieldListeners = () => {
      form.querySelectorAll('.hs-form-field').forEach(field => {
        if (field) {
          const input = field.querySelector('.hs-input');

          if (input) {
            checkField(field, input);

            input.addEventListener('change', () => checkField(field, input));
            input.addEventListener('focus', () => requestAnimationFrame(() => checkField(field, input)));
            input.addEventListener('blur', () => requestAnimationFrame(() => checkField(field, input)));
          }
        }
      });
    };

    // Create observer instance that will rerun field listeners on mutation
    const observer = new MutationObserver(function() {
      fieldListeners();
    });

    // Observe form to listen for addition of dependent fields
    observer.observe(form, { subtree: false, childList: true });

    fieldListeners();

    requestAnimationFrame(() => form.classList.add('hs-form-init'));
  }
});