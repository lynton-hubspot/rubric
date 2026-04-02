const linkedCards = document.querySelectorAll('.lwt-cards__card--linked');

linkedCards.forEach(card => {
  const cardLink = card.querySelector('a');

  card.addEventListener('click', () => {
    cardLink.click();
  })
})

const infiniteListing = document.querySelectorAll('.lwt-cards--listing-infinite');

infiniteListing.forEach(listing => {
  const pageURL = listing.getAttribute('data-page-url');
  const postElem = '.lwt-cards--listing-infinite .lwt-cards__card'
  const totalCount = parseInt(listing.getAttribute('data-total-num'));
  const loadOnClick = JSON.parse(listing.getAttribute('data-infinite-load'));
  const status = listing.parentElement.querySelector('.lwt-page-status');
  const loadButton = status.querySelector('.lwt-page-status--more');
  const statusLoading = status.querySelector('.lwt-loading');
  const statusLoadingMessage = statusLoading.getAttribute('data-loading-message');
  const statusEnd = status.querySelector('.lwt-page-status--message-end');
  const statusError = status.querySelector('.lwt-page-status--message-error');

  // set starting load count
  let loadCount = parseInt(listing.getAttribute('data-page-num'));

  if (loadOnClick && (loadCount < totalCount)) {
    loadButton.style.display = "block";
  }

  // function to fetch and append posts
  const loadPosts = () => {
    // get next page number
    let pageNumber = loadCount + 1;
    const url = `${pageURL}/page/${pageNumber}`;

    // remove error message if it exists
    if (statusError.classList.contains('lwt-page-status--message-active')) {
      statusError.classList.remove('lwt-page-status--message-active');
    }

    if (pageNumber <= totalCount) {
      // display statusLoading and alert screen readers
      themeUtility.announce(statusLoadingMessage, 'assertive');
      statusLoading.classList.add('lwt-loading--active');

      // fetch next page
      fetch(`${url}`).then(function(response) {
        if (response.ok) {
          return response.text();
        } else {
          statusLoading.classList.remove('lwt-loading--active');
          throw new Error('Something went wrong fetching the page.');
        }
      }).then(function (html) {
        // convert the HTML string into a document object
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        // add history pushstate
        history.pushState(null, "", url);

        // get the posts
        const postArray = doc.querySelectorAll(postElem);

        // append to list
        postArray.forEach((post, index) => {
          listing.append(post);

          if (index === 0) {
            post.focus();
          }
        })

        // clear aria alert
        themeUtility.announce('', 'assertive');

        // remove statusLoading
        statusLoading.classList.remove('lwt-loading--active');

        // if last page, remove button and show end status message
        if (pageNumber == totalCount) {
          if (loadOnClick) {
            loadButton.remove();
          }

          statusEnd.classList.add('lwt-page-status--message-active');
        }

        // update load count
        loadCount++
      }).catch(function (err) {
        // show/alert error message if error occurs
        statusLoading.classList.remove('lwt-loading--active');
        statusError.classList.add('lwt-page-status--message-active');
        themeUtility.announce(statusError.innerText, 'assertive');
      });
    }
  }

  if (loadOnClick) {
    loadButton.addEventListener('click', () => {
      loadPosts();
    });
  } else {
    const observer = new IntersectionObserver(handleIntersection);

    observer.observe(status, {
      root: null,
      rootMargin: "0px",
      threshold: 1
    });

    function handleIntersection(entries, observer){
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          loadPosts();
        }
      });
    }
  }
});