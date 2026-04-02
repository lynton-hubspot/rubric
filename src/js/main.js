(function () {
  "use strict";

  // This defines global utility functions you could use in modules. Access them outside this file as window.themeUtility.
  const utility = {
    /**
     * Announce something using the theme's aria-live regions.
     * @param {string} message - The message to announce
     * @param {string} type - Either "polite" or "assertive".
     */
    announce: (message = '', type = 'polite') => {
      const el = document.getElementById(`aria-live-${type}`);
      if (el) el.innerText = message;
    },

    /**
     * Check if a string is a numeric.
     * @param {string} value
     * @returns {boolean}
     */
    isNumeric: value => !isNaN(parseFloat(value)) && isFinite(value),

    /**
     * Add, replace, or remove a query param in the current page URL.
     * @param {string} key
     * @param {*} value - If falsy, the query param will be removed.
     */
    insertUrlParam: (key, value) => {
      if (history.pushState) {
        let searchParams = new URLSearchParams(window.location.search);
        if (value) {
          searchParams.set(key, value);
        } else {
          searchParams.delete(key);
        }
        let newUrl = `${window.location.protocol}//${window.location.host + window.location.pathname + window.location.hash}`;
        if (searchParams.toString().length > 0) {
          newUrl += '?' + searchParams.toString();
        }
        window.history.replaceState({path: newUrl}, '', newUrl);
      }
    },

    /**
     * Get a query param value from the current page URL. This function will
     * parse numbers and "true" to the appropriate type. Returns false
     * if the query param doesn't exist.
     * @param {string} key
     * @param {*} defaultValue - The fallback value, if the query doesn't exist.
     * @returns {number|string|boolean}
     */
    getUrlParam: (key, defaultValue) => {
      const query = window.location.search.substring(1);
      const vars = query.split("&");
      for (let i = 0; i < vars.length; i++) {
        const pair = vars[i].split("=");
        if (pair[0] === key) {
          const value = decodeURIComponent(pair[1].replace(/\+/g, '%20'));
          if (value === 'true') return true;
          if (utility.isNumeric(value)) return parseFloat(value);
          return value;
        }
      }
      return typeof defaultValue !== 'undefined' ? defaultValue : false;
    },

    /**
     * A matchMedia query that corresponds to the theme's tablet-portrait
     * breakpoint.
     */
    isMobile: matchMedia('(max-width: 767px)'),

    /**
     * Throttle a function call to execute no more than once every
     * *delay* milliseconds.
     * From {@link http://benalman.com/projects/jquery-throttle-debounce-plugin/}
     * @param {number} delay - A number of milliseconds
     * @param {boolean} no_trailing
     * @param {function} callback
     * @param {boolean} debounce_mode
     * @returns {function}
     */
    throttle: (delay, no_trailing, callback, debounce_mode) => {
      // After wrapper has stopped being called, this timeout ensures that
      // `callback` is executed at the proper times in `throttle` and `end`
      // debounce modes.
      var timeout_id,

        // Keep track of the last time `callback` was executed.
        last_exec = 0;

      // `no_trailing` defaults to false.
      if ( typeof no_trailing !== 'boolean' ) {
        debounce_mode = callback;
        callback = no_trailing;
        no_trailing = undefined;
      }

      // The `wrapper` function encapsulates all of the throttling / debouncing
      // functionality and when executed will limit the rate at which `callback`
      // is executed.
      var wrapper = function() {
        var that = this,
          elapsed = +new Date() - last_exec,
          args = arguments;

        // Execute `callback` and update the `last_exec` timestamp.
        function exec() {
          last_exec = +new Date();
          callback.apply( that, args );
        }

        // If `debounce_mode` is true (at_begin) this is used to clear the flag
        // to allow future `callback` executions.
        function clear() {
          timeout_id = undefined;
        }

        if ( debounce_mode && !timeout_id ) {
          // Since `wrapper` is being called for the first time and
          // `debounce_mode` is true (at_begin), execute `callback`.
          exec();
        }

        // Clear any existing timeout.
        if (timeout_id) clearTimeout( timeout_id );

        if ( debounce_mode === undefined && elapsed > delay ) {
          // In throttle mode, if `delay` time has been exceeded, execute
          // `callback`.
          exec();

        } else if ( no_trailing !== true ) {
          // In trailing throttle mode, since `delay` time has not been
          // exceeded, schedule `callback` to execute `delay` ms after most
          // recent execution.
          //
          // If `debounce_mode` is true (at_begin), schedule `clear` to execute
          // after `delay` ms.
          //
          // If `debounce_mode` is false (at end), schedule `callback` to
          // execute after `delay` ms.
          timeout_id = setTimeout( debounce_mode ? clear : exec, debounce_mode === undefined ? delay - elapsed : delay );
        }
      };

      // Return the wrapper function.
      return wrapper;
    },

    /**
     * Debounce a function call to prevent it from being repeatedly called within
     * a short timespan.
     * From {@link http://benalman.com/projects/jquery-throttle-debounce-plugin/}
     * @param {number} delay - A number of milliseconds.
     * @param {boolean} at_begin
     * @param {function} callback
     * @returns {function}
     */
    debounce: (delay, at_begin, callback) => {
      return callback === undefined ? utility.throttle( delay, at_begin, false ) : utility.throttle( delay, callback, at_begin !== false );
    },

    /**
     * See {@link https://legacydocs.hubspot.com/docs/methods/forms/submit_form HubSpot's offical documentation} for more details on these arguments.
     * @param {string} id - The HubSpot form ID.
     * @param {object} fields - The form fields to submit. If a plain object is passed, it will be reformatted to the kind of array HS expects.
     * @param {object} [context] - The form context. pageUri and pageName will be filled in if they're missing, and hutk is always filled in.
     * @param {boolean} [skipValidation]
     * @returns {Promise} The response from HubSpot.
     */
    submitHsForm: (id, fields, context = {}, skipValidation = false) => {
      // Fill in missing context vars
      const hutk = document.cookie.replace(/(?:(?:^|.*;\s*)hubspotutk\s*\=\s*([^;]*).*$)|^.*$/, '$1');
      if (hutk) context.hutk = hutk;
      if (!context.pageUri) context.pageUri = document.location.href;
      if (!context.pageName) context.pageName = document.title;

      // If the fields var is an object instead of an array, reformat it to how HubSpot wants it.
      if (!Array.isArray(fields)) {
        fields = Object.entries(fields).map(field => (
          {
            name: field[0],
            value: field[1]
          }
        ));
      }

      // Submit to HS!
      return fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${window.themeVars.portalId}/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fields,
          context,
          skipValidation
        })
      }).then(response => response.json());
    },

    /**
     * Returns an element when passed either an element OR a selector.
     * @param {string|Element} element - The element or selector to use.
     * @param {Element} scope - If element is a selector, then scope dictates where to use querySelector.
     * @returns {Element}
     */
    element: (element, scope = document) => {
      if (scope !== document) scope = utility.element(scope);
      if (typeof element === 'string') return scope.querySelector(element);
      return element;
    },

    /**
     * Gets keyboard-focusable elements within a specified element
     * @param {Element} element
     * @returns {Array}
     */
    getFocusable: (element = document) => [...element.querySelectorAll(
      'a[href], button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'
    )].filter(el => !el.hasAttribute('disabled') && !el.getAttribute("aria-hidden") && !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length)),

    /**
     * Trap focus inside a modal so user doesn't enter into the rest of the site while modal is still open.
     * @param {string|Element} modal The element that should
     * @param {(string|Element)} [firstFocus] The selector or element within the modal the user should be moved to first.
     * @returns {function} The function to clear the trap.
     */
    trapFocus: (modal, firstFocus) => {
      modal = utility.element(modal);
      const setTrap = event => {
        const isTabPressed = event.key === 'Tab' || event.keyCode === 9;
        if (!isTabPressed) return;

        // We should get the focusable elements on each keypress, because they might change.
        const focusableElements = utility.getFocusable(modal);
        const firstFocusableElement = focusableElements[0];
        const lastFocusableElement = focusableElements[focusableElements.length - 1]; 

        if (event.shiftKey) { // if shift key pressed for shift + tab combination
          if (document.activeElement === firstFocusableElement || document.activeElement === modal) {
            event.preventDefault();
            lastFocusableElement.focus(); // add focus for the last focusable element
          }
        } else { // if tab key is pressed
          if (document.activeElement === lastFocusableElement || document.activeElement === modal) { // if focused has reached to last focusable element then focus first focusable element after pressing tab
            event.preventDefault();
            firstFocusableElement.focus(); // add focus for the first focusable element
          }
        }

        document.addEventListener('focusin', () => {
          if (!modal.contains(document.activeElement)) {
            firstFocusableElement.focus();
          }
        })
      };

      document.addEventListener('keydown', setTrap);

      requestAnimationFrame(() => {
        firstFocus = utility.element(firstFocus, modal);
        if (!firstFocus) firstFocus = utility.getFocusable(modal)[0];
        firstFocus?.focus();
      });

      return () => document.removeEventListener('keydown', setTrap);
    },

    /**
     * Open a URL in a popup window without browser chrome.
     * @param {string} url The URL to open.
     * @param {int} width
     * @param {int} height
     */
    popup: (url, width, height) => {
      // This function will open a window at the specified size in the center of the user's monitor.
      const dualLeft = typeof window.screenLeft !== 'undefined' ? window.screenLeft : screen.left;
      const dualTop = typeof window.screenTop !== 'undefined' ? window.screenTop : screen.top;
      const screenWidth = window.innerWidth ? window.innerWidth : document.documentElement.clientWidth ? document.documentElement.clientWidth : screen.width;
      const screenHeight = window.innerHeight ? window.innerHeight : document.documentElement.clientHeight ? document.documentElement.clientHeight : screen.height;
      const left = (screenWidth / 2) - (width / 2) + dualLeft;
      const top = (screenHeight /2) - (height / 2) + dualTop;
      const newWindow = window.open(
        url,
        "",
        `menubar=no,toolbar=no,resizable=yes,scrollbars=yes,width=${width},height=${height},top=${top},left=${left}`
      );

      if (newWindow.focus) newWindow.focus();
    },
    hsSearch: (searchContainer) => {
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
    },
    initSearch: () => {
      const searchResults = document.querySelectorAll(".lwt-search:not(.lwt-search--listing)");
      searchResults.forEach(container => utility.hsSearch(container));
    }
  };

  window.themeUtility = utility;

  const root = document.getElementsByTagName( 'html' )[0];

  // Total Header Height
  const header = document.querySelector('.site-header');

  if (header) {
    const setHeaderHeight = () => {
      const headerHeight = header.offsetHeight;

      root.style.setProperty('--total-header-height', headerHeight + "px");
    }

    const attrObserver = new MutationObserver((mutations) => {
      mutations.forEach(mu => {
        if (mu.type !== "attributes" && mu.attributeName !== "class") return;
        setTimeout(() => {
          setHeaderHeight();
        }, 300);
      });
    });

    attrObserver.observe(header, {attributes: true})

    setHeaderHeight();
  }

  // Header Scroll
  const headerWrapper = document.querySelector('.site-header:not(.site-header--landing)');

  function headerScroll() {
    const isScrolled = window.scrollY > 40;

    if (headerWrapper) {
      headerWrapper.classList.toggle('site-header--scrolled', isScrolled);
      headerWrapper.classList.toggle('site-header--not-scrolled', !isScrolled);
    }
  }

  if (root.classList.contains('site-header--sticky') && !root.classList.contains('hs-inline-edit') && !document.body.classList.contains('style-guide')) {
    headerScroll();
    document.addEventListener('scroll', window.themeUtility.throttle(10, headerScroll));
    document.addEventListener('resize', window.themeUtility.debounce(50, headerScroll));
  }

  // Handle disabled and aria-disabled on link elements
  document.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', event => {
      if (link.hasAttribute('disabled') || link.getAttribute('aria-disabled') === 'true') {
        event.preventDefault();
      }
    });
  });

  // Handle animate on scroll
  const aosElements = document.querySelectorAll('.lwt-animate-on-scroll');
  if (aosElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      [...entries].forEach(entry => {
        if(entry.isIntersecting) {
          entry.target.classList.add('lwt-animate-on-scroll--visible');
        }
      });
    }, {
      rootMargin: `${window.themeVars.headerHeight}px 0px 0px 0px`,
      threshold: 0.33
    });
    aosElements.forEach(element => {
      observer.observe(element);
    });
  }

  // Init modals
  window.addEventListener('dialog.ready', (event) => {
    const { ModalDialog } = event.detail;
    document.querySelectorAll('.lwt-video__modal-control').forEach(video => {
      if (!ModalDialog) {
        console.error('ModalDialog not initialized! Did you include it in the module script?');
        return;
      }
      const dialog = new ModalDialog(video);
      const embed = dialog.document.querySelector('.lwt-video-embed__embed').innerHTML;
      const screen = dialog.document.querySelector('.lwt-video-embed__screen');

      video.addEventListener('dialog.open', () => {
        screen.innerHTML = embed;
      });

      video.addEventListener('dialog.close', () => {
        screen.innerHTML = '';
      });
    });
  });

  // Init accordions
  window.addEventListener('accordion.ready', (event) => {
    const { Accordion } = event.detail;
    if (!Accordion) {
      console.error('Accordion not initialized! Did you include it in the module script?');
      return;
    }
    document.querySelectorAll('.lwt-collapsible-columns__column').forEach(wrapper => {
      const content = wrapper.querySelectorAll('.lwt-collapsible__content');
      const accordions = [];
      content.forEach(item => {
        const accordion = new Accordion(item, () => {
          if (!accordion.el.open) return;
          accordions.filter(otherAccordion => otherAccordion !== accordion && otherAccordion.el.open).forEach(otherAccordion => otherAccordion.startAnimation());
        });
        accordions.push(accordion);
      });
    });
  });

  // Init sliders
  const arrowPaths = {
    arrow: 'M2.5,22.5h29L18.23,35.73a2.5,2.5,0,0,0,3.54,3.54l17.49-17.5a2.42,2.42,0,0,0,.55-.82s0,0,0,0a2.39,2.39,0,0,0,0-1.82s0,0,0,0a2.42,2.42,0,0,0-.55-.82L21.77.73a2.51,2.51,0,0,0-3.54,0,2.52,2.52,0,0,0,0,3.54L31.46,17.5H2.5a2.5,2.5,0,0,0,0,5Z',
    chevron: 'M10.8,40c-.57,0-1.14-.22-1.57-.65-.87-.87-.87-2.27,0-3.14L25.44,20,9.23,3.79c-.87-.87-.87-2.28,0-3.14,.87-.87,2.27-.87,3.14,0L30.15,18.43c.87,.87,.87,2.28,0,3.14L12.37,39.35c-.43,.43-1,.65-1.57,.65Z'
  };
  const sliderLabels = {};
  document.querySelectorAll('.lwt-slider:not(.lwt-slider--style)').forEach(slider => {
    if (sliderLabels[slider.dataset.label]) {
      sliderLabels[slider.dataset.label]++;
    } else {
      sliderLabels[slider.dataset.label] = 1;
    }
    const labelCount = sliderLabels[slider.dataset.label];
    const args = {
      lazyLoad: true,
      perPage: Number(slider.dataset.perPage),
      perMove: Number(slider.dataset.perMove),
      gap: Number(slider.dataset.gap),
      label: `${slider.dataset.label} ${labelCount}`,
      type: slider.dataset.type,
      rewind: JSON.parse(slider.dataset.rewind),
      pagination: slider.dataset.pagination === 'true',
      arrows: slider.dataset.arrows !== 'false',
      arrowPath: arrowPaths[slider.dataset.arrowStyle],
      padding: JSON.parse(slider.dataset.padding),
      updateOnMove: true,
      i18n: {
        prev: slider.dataset.prev,
        next: slider.dataset.next,
        first: slider.dataset.first,
        last: slider.dataset.last,
        slideX: slider.dataset.slidex,
        pageX: slider.dataset.pagex,
        select: slider.dataset.select
      },
      breakpoints: {
        1024: {
          perPage: Number(slider.dataset.perPageTablet),
          perMove: Number(slider.dataset.perMoveTablet),
          gap: Number(slider.dataset.gapTablet),
          pagination: slider.dataset.paginationTablet === 'true',
          arrows: slider.dataset.arrowsTablet !== 'false',
          padding: JSON.parse(slider.dataset.paddingTablet)
        },
        768: {
          perPage: Number(slider.dataset.perPageMobile),
          perMove: Number(slider.dataset.perMoveMobile),
          gap: Number(slider.dataset.gapMobile),
          pagination: slider.dataset.paginationMobile === 'true',
          arrows: slider.dataset.arrowsMobile !== 'false',
          padding: JSON.parse(slider.dataset.paddingMobile)
        }
      }
    };

    const splide = new Splide(slider, args);

    splide.mount();

    if (slider.classList.contains('lwt-slider--show-overflow')) {
      slider.closest('.dnd-section')?.classList.add('lwt-slider-overflow-wrapper');
    }
  });

  utility.initSearch();
  window.dispatchEvent(new CustomEvent('theme.ready'));
})();
