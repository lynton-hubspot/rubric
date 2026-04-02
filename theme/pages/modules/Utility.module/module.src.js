const langSwitchers = document.querySelectorAll('.lwt-language-switcher');

langSwitchers.forEach(switcher => {
  switcher.addEventListener('click', () => {
    switcher.classList.toggle('lwt-language-switcher--active');
  })
})

// Add search toggle functionality
const searchToggles = document.querySelectorAll('.lwt-search__toggle-input');
searchToggles.forEach(toggle => {
  toggle.addEventListener('change', () => {
    const searchForm = toggle.closest('.lwt-search');
    const searchInput = searchForm.querySelector('.lwt-search__form-input');
    const predictiveResults = searchForm.querySelector('.lwt-search__predictive-results');
    const containsExample = predictiveResults?.classList.contains('lwt-search__predictive-results--example');

    if (toggle.checked) {
      searchInput.focus();

      if (searchForm.classList.contains('lwt-search--toggle-overlay')) {
        document.documentElement.classList.add('global-popover','global-popover--active','global-popover--search-active');
      }

      // Add click outside listener if form has toggle classes
      if (searchForm.classList.contains('lwt-search--toggle') || 
          searchForm.classList.contains('lwt-search--toggle-overlay')) {
        const closeOnClickOutside = (event) => {
          if (!searchForm.contains(event.target)) {
            toggle.checked = false;
            toggle.dispatchEvent(new Event('change'));
            document.removeEventListener('click', closeOnClickOutside);
          }
        };
        // Delay adding the listener to prevent immediate triggering
        setTimeout(() => {
          document.addEventListener('click', closeOnClickOutside);
        }, 0);
      }
    } else {
      searchInput.value = '';
      if (predictiveResults) {
        if (!containsExample) {
          predictiveResults.innerHTML = '';
        }
        searchForm.classList.remove('lwt-search--open');
      }

      if (searchForm.classList.contains('lwt-search--toggle-overlay')) {
        document.documentElement.classList.remove('global-popover','global-popover--active','global-popover--search-active');
      }
    }

    const closeButton = searchForm.querySelector('.lwt-search__form-close');
    if (closeButton) {
      closeButton.addEventListener('click', (e) => {
        e.preventDefault();
        toggle.checked = false;
        toggle.dispatchEvent(new Event('change'));
      });
    }
  });
});

const hsSearch = (searchContainer) => {
  let searchTerm = "";
  let cachedResults = {};
  let currentXHR = null;
  const searchInput = searchContainer.querySelector(".lwt-search__form-input");
  const suggestionsList = searchContainer.querySelector(".lwt-search__predictive-results");
  const containsExample = suggestionsList?.classList.contains('lwt-search__predictive-results--example');

  // Add a flag to track if this search container is active
  let isActive = false;

  const calculateMaxHeight = (element) => {
    const rect = element.getBoundingClientRect();
    const topPosition = rect.top;
    const viewportHeight = window.innerHeight;
    const padding = 20; // Add some padding from bottom of viewport
    const maxHeight = viewportHeight - topPosition - padding;

    // Find the list element within the predictive results
    const listElement = element.querySelector('.lwt-search__predictive-results__list');
    if (listElement) {
      listElement.style.maxHeight = `${maxHeight}px`;
      listElement.style.overflowY = 'auto';
    }
  };

  if (containsExample) {
    calculateMaxHeight(suggestionsList);
    window.addEventListener('resize', () => calculateMaxHeight(suggestionsList));
    return;
  }

  const clearResults = () => {
    suggestionsList.innerHTML = "";
    if (isActive) {
      searchInput.focus();
    }
    searchContainer.classList.remove("lwt-search--open");
  };

  // Update click outside handler to be container-specific
  const handleClickOutside = (event) => {
    if (!searchContainer.contains(event.target)) {
      clearResults();
      document.removeEventListener('click', handleClickOutside);
    }
  };

  // Track when this search becomes active
  searchInput.addEventListener('focus', () => {
    isActive = true;
    document.addEventListener('click', handleClickOutside);
  });

  searchInput.addEventListener('blur', () => {
    isActive = false;
  });

  const fetchResults = () => {
    // Check cache first
    if (cachedResults[searchTerm]) {
      displayResults(cachedResults[searchTerm]);
      return;
    }

    // Cancel any pending XHR request
    if (currentXHR) {
      currentXHR.abort();
    }

    const xhr = new XMLHttpRequest();
    currentXHR = xhr;

    const getHiddenInputParams = () => {
      const params = [];
      const form = searchContainer.querySelector("form");
      const hiddenInputs = form.querySelectorAll("input[type=hidden]");

      // Cache the params string
      if (!searchContainer.hiddenParams) {
        for (const input of hiddenInputs) {
          if (input.name !== "limit") {
            params.push(encodeURIComponent(input.name) + "=" + encodeURIComponent(input.value));
          }
        }
        searchContainer.hiddenParams = params.join("&");
      }
      return searchContainer.hiddenParams;
    };

    const resultsLimit = suggestionsList.dataset.resultsLimit;
    const url = `/_hcms/search?&term=${encodeURIComponent(searchTerm)}&limit=${encodeURIComponent(resultsLimit)}&autocomplete=true&analytics=true&${getHiddenInputParams()}`;

    xhr.open("GET", url, true);

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 400) {
        const response = JSON.parse(xhr.responseText);
        // Cache the results
        cachedResults[searchTerm] = response;
        displayResults(response);
      } else {
        console.error("Server reached, error retrieving results.");
      }
      currentXHR = null;
    };

    xhr.onerror = () => {
      console.error("Could not reach the server.");
      currentXHR = null;
    };
    xhr.send();
  };

  const displayResults = (response) => {
    if (response.total > 0) {
      const resultItems = [];

      resultItems.push('<ul class="lwt-search__predictive-results__list">');
      response.results.forEach((result, index) => {
        resultItems.push(createResultItem(result, index));
      });
      resultItems.push('</ul>');

      clearResults();
      suggestionsList.innerHTML = resultItems.join("");
      searchContainer.classList.add("lwt-search--open");

      calculateMaxHeight(suggestionsList);
      window.addEventListener('resize', () => calculateMaxHeight(suggestionsList));

      setupKeyboardNavigation();
    } else {
      clearResults();
    }
  };

  const stripHtml = (html) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const createResultItem = (result, index) => {
    const resultElements = suggestionsList.dataset.resultsElements?.split(',') || [];
    const truncateLength = parseInt(suggestionsList.dataset.resultsDescriptionTruncate, 10);
    let description = stripHtml(result.description || '');

    if (truncateLength && description.length > truncateLength) {
      description = description.substring(0, truncateLength) + '...';
    }

    // Get type tags from dataset
    let typeTag = '';
    if (resultElements.includes('page-type-tag')) {
      const typeTags = JSON.parse(suggestionsList.dataset.resultsTypeTags || '{}');

      let type = result.type;
      if (typeTags[type]) {
        typeTag = `<li><span class='lwt-tags__tag'>${typeTags[type]}</span></li>`;
      }
    }

    return `
      <li id='result${index}'>
        ${result.featuredImageUrl && resultElements.includes('featured-image') 
          ? `<a href='${result.url}' class='lwt-search__predictive-results__image'><img src='${result.featuredImageUrl}' alt=''></a>` 
          : ''}
        <span>
          ${(result.tags?.length || typeTag) && (resultElements.includes('blog-tags') || resultElements.includes('page-type-tag'))
            ? `<ul class="lwt-search__predictive-results__tags lwt-horizontal-list lwt-horizontal-list--${suggestionsList.dataset.resultsDivider}">
                ${typeTag}
                ${result.tags?.map(tag => `<li><span class='lwt-tags__tag'>${tag}</span></li>`).join('') || ''}
              </ul>` 
            : ''}
          <a href='${result.url}' class="lwt-search__predictive-results__title">${result.title}</a>
          ${result.description && resultElements.includes('meta-description') 
            ? `<p class='lwt-search__predictive-results__description'>${description}</p>` 
            : ''}
        </span>
      </li>
    `;
  };

  const setupKeyboardNavigation = () => {
    const focusableElements = [searchInput, ...Array.from(suggestionsList.getElementsByTagName("A"))];
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    // Remove global click outside handler and make it container-specific
    document.addEventListener('click', handleClickOutside);

    // Scope keyboard events to this search container
    searchContainer.addEventListener("keydown", (event) => {
      switch (event.which) {
        case 9: // Tab
          if (event.target !== lastElement || event.shiftKey) {
            if (event.target === firstElement && event.shiftKey) {
              event.preventDefault();
              lastElement.focus();
            }
          } else {
            event.preventDefault();
            firstElement.focus();
          }
          break;
        case 27: // Escape
          clearResults();
          break;
        case 38: // Up Arrow
          event.preventDefault();
          if (event.target === firstElement) {
            lastElement.focus();
          } else {
            const currentIndex = focusableElements.indexOf(event.target);
            focusableElements[currentIndex - 1].focus();
          }
          break;
        case 40: // Down Arrow
          event.preventDefault();
          if (event.target === lastElement) {
            firstElement.focus();
          } else {
            const currentIndex = focusableElements.indexOf(event.target);
            focusableElements[currentIndex + 1].focus();
          }
          break;
      }
    });
  };

  // Debounce function
  let timeoutId = null;
  let immediate = false;
  const debounceWait = 150;

  const debounceSearch = (() => {
    const searchHandler = () => {
      searchTerm = searchInput.value;
      if (searchTerm.length > 3) {
        fetchResults();
      } else if (searchTerm.length === 0) {
        clearResults();
      }
    };

    return function() {
      const callNow = immediate && !timeoutId;
      clearTimeout(timeoutId);

      timeoutId = setTimeout(() => {
        timeoutId = null;
        if (!immediate) {
          searchHandler();
        }
      }, debounceWait);

      if (callNow) {
        searchHandler();
      }
    };
  })();

  searchInput.addEventListener("input", (event) => {
    if (![9, 40, 38, 27].includes(event.which) && searchTerm !== searchInput.value) {
      debounceSearch();
    }
  });
};

// Initialize date pickers
const initDatePickers = () => {
  const listingSearches = document.querySelectorAll('.lwt-search--listing');
  listingSearches.forEach(container => {
    const dateInputs = container.querySelectorAll('.lwt-date-input');
    dateInputs.forEach(input => {
      input.addEventListener('click', () => {
        input.focus();
      });

      input.addEventListener('focus', () => {
        // Add small timeout to ensure input type has changed
        setTimeout(() => {
          input.showPicker?.();
        }, 50);
      });
    });
  });
};

// Add select nav toggle functionality
const selectNavToggles = document.querySelectorAll('.lwt-select-nav__toggle');
if (selectNavToggles) {
  selectNavToggles.forEach(toggle => {
    const options = toggle.querySelector('.lwt-select-nav__options');
    const labelTextSpan = toggle.querySelector('.lwt-select-nav__label-text span');
    const defaultText = labelTextSpan.textContent;
    const isMultiSelect = toggle.classList.contains('lwt-select-nav__toggle--multiple');

    // Make inputs tabbable and add keyboard support
    const inputs = toggle.querySelectorAll('input[type="checkbox"], input[type="radio"]');
    const inputsArray = Array.from(inputs);

    inputs.forEach(input => {
      // Handle arrow key navigation
      input.addEventListener('keydown', (e) => {
        const currentIndex = inputsArray.indexOf(input);
        let nextInput;

        switch (e.key) {
          case 'ArrowDown':
          case 'ArrowRight':
            e.preventDefault();
            nextInput = inputsArray[currentIndex + 1] || inputsArray[0];
            nextInput.focus();
            break;
          case 'ArrowUp':
          case 'ArrowLeft':
            e.preventDefault();
            nextInput = inputsArray[currentIndex - 1] || inputsArray[inputsArray.length - 1];
            nextInput.focus();
            break;
          case 'Enter':
          case ' ':
            e.stopPropagation();
            e.preventDefault();
            input.checked = !input.checked;
            input.dispatchEvent(new Event('change'));
            break;
          case 'Tab':
            // Close options on tab out
            if (!e.shiftKey && currentIndex === inputsArray.length - 1) {
              toggle.setAttribute('aria-expanded', 'false');
              options.setAttribute('aria-hidden', 'true');
            } else if (e.shiftKey && currentIndex === 0) {
              toggle.setAttribute('aria-expanded', 'false');
              options.setAttribute('aria-hidden', 'true');
            }
            break;
        }
      });

      input.addEventListener('change', () => {
        const selectedInputs = Array.from(toggle.querySelectorAll('input:checked'));

        if (selectedInputs.length === 0) {
          labelTextSpan.textContent = defaultText;
          toggle.classList.remove('lwt-select-nav__toggle--selected');
        } else {
          const selectedLabels = selectedInputs.map(input => {
            return input.nextElementSibling.textContent.trim();
          });
          labelTextSpan.textContent = selectedLabels.join(', ');
          toggle.classList.add('lwt-select-nav__toggle--selected');
        }

        // Add active class for multiselect options
        if (isMultiSelect) {
          const option = input.closest('.lwt-select-nav__option');
          if (option) {
            option.classList.toggle('lwt-select-nav__option--active', input.checked);
          }
        }

        // Close options after selection for non-multiple toggles
        if (!isMultiSelect) {
          toggle.setAttribute('aria-expanded', 'false');
          options.setAttribute('aria-hidden', 'true');
        }
      });
    });

    // Update keyboard navigation for the toggle
    toggle.addEventListener('keydown', (e) => {
      const options = toggle.querySelector('.lwt-select-nav__options');
      const firstInput = options.querySelector('input');

      switch (e.key) {
        case 'Escape':
          if (toggle.getAttribute('aria-expanded') === 'true') {
            toggle.setAttribute('aria-expanded', 'false');
            options.setAttribute('aria-hidden', 'true');
            toggle.focus();
          }
          break;
        case 'Enter':// Space
          e.preventDefault();
          const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
          toggle.setAttribute('aria-expanded', (!isExpanded).toString());
          options.setAttribute('aria-hidden', isExpanded.toString());

          // Focus first input when opening
          if (!isExpanded && firstInput) {
            firstInput.focus();
          }
          break;
        case 'ArrowDown':
          // If closed, open and focus first option
          if (toggle.getAttribute('aria-expanded') === 'false') {
            e.preventDefault();
            toggle.setAttribute('aria-expanded', 'true');
            options.setAttribute('aria-hidden', 'false');
            firstInput.focus();
          }
          break;
      }
    });

    toggle.addEventListener('click', (e) => {
      const options = toggle.querySelector('.lwt-select-nav__options');

      // Toggle the options for this toggle
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', (!isExpanded).toString());
      options.setAttribute('aria-hidden', isExpanded.toString());

      // Add click outside listener to close options
      const closeOnClickOutside = (event) => {
        if (!toggle.contains(event.target)) {
          toggle.setAttribute('aria-expanded', 'false');
          options.setAttribute('aria-hidden', 'true');
          document.removeEventListener('click', closeOnClickOutside);
        }
      };

      // Only add the listener if we're opening the options
      if (!isExpanded) {
        // Delay adding the listener to prevent immediate triggering
        setTimeout(() => {
          document.addEventListener('click', closeOnClickOutside);
        }, 0);
      }
    });
  });
}

// Initialize both search and date picker functionality
if (document.attachEvent ? document.readyState === "complete" : document.readyState !== "loading") {
  initDatePickers();
} else {
  document.addEventListener("DOMContentLoaded", () => {
    initDatePickers();
  });
}