const systemContent = document.querySelectorAll('.lwt-system');

systemContent.forEach(system => {
  const pageClasses = system.classList;

  switch(true) {
    case pageClasses.contains('lwt-system--subscription-unknown-contact'):
      const unsubscribeForm = document.querySelector('#email-prefs-form');
      const content = unsubscribeForm.querySelector('#content');
      const heading = unsubscribeForm.querySelector('h3');
      const field = heading.nextElementSibling;
      const input = unsubscribeForm.querySelector('.email-edit');
      const label = document.createElement('label');
      const inputWrapper = document.createElement('div');

      label.innerText = heading.innerText;
      input.setAttribute('id', 'email-edit');
      label.setAttribute('for', 'email-edit');
      heading.remove();
      inputWrapper.classList.add('input');
      inputWrapper.appendChild(input);
      input.removeAttribute('style');
      field.classList.add('hs-form-field');
      content.classList.add('hs-form');
      field.insertAdjacentElement('afterbegin', label);
      label.insertAdjacentElement('afterend', inputWrapper);
      break;
    case pageClasses.contains('lwt-system--subscription-preferences'):
      // Fix the label elements
      const fakeLabels = document.querySelectorAll('.fakelabel');

      if (fakeLabels.length > 0) {
        document.querySelectorAll('.checkbox-row').forEach(item => {
          const fakeLabel = item.querySelector('.fakelabel');
          const input = item.querySelector('input');
          const label = document.createElement('label');
          label.setAttribute('for', input.getAttribute('id'));
          label.innerHTML = fakeLabel.innerHTML;
          item.append(label);
          fakeLabel.insertAdjacentElement('afterend', label);
          fakeLabel.remove();
          label.classList.add('fakelabel');
        });
      }
      break;
    case pageClasses.contains('lwt-system--password-prompt'):
      document.getElementById('hs-pwd-widget-password').removeAttribute('style');
      break;
    case pageClasses.contains('lwt-system--membership-login'):
      // Update remember checkbox to match HubSpot other checkboxes
      const checkboxWrapper = document.getElementById('hs-login-widget-remember').parentElement
      const checkboxInput = checkboxWrapper.querySelector('input');
      const checkboxLabel = checkboxWrapper.querySelector('label');
      const checkboxSpan = '<span>' + checkboxLabel.innerHTML + '</span>'
      checkboxWrapper.classList.add('hs-fieldtype-checkbox');
      checkboxWrapper.classList.add('inputs-list');
      checkboxLabel.innerHTML = checkboxSpan;
      checkboxLabel.prepend(checkboxInput);

      // Add legal-consent-container class to remember/forgot/request-consent simply for styling purposes
      const resetWrapper = document.getElementById('hs_login_reset').parentElement;
      resetWrapper.classList.add('legal-consent-container');
      checkboxWrapper.classList.add('legal-consent-container');

      // Social logins
      var appId;
      var loginData = document.querySelectorAll('.hs-facebook-login');
      if (loginData.length > 0) {
        appId = loginData[0].dataset.appid;
      }

      window.fbAsyncInit = function() {
        FB.init({
          appId: appId,
          autoLogAppEvents: true,
          xfbml: true,
          version: 'v7.0',
        });
        FB.Event.subscribe('xfbml.render', function() {
          var spinners = document.querySelectorAll('.hs-facebook-spinner');
          spinners.forEach(function(spinner) {
            spinner.classList.remove('hs-facebook-spinner');
            spinner.removeChild(spinner.childNodes[0]);
          });
        });
      };
    case pageClasses.contains('lwt-system--membership-registration'):
      const explicitConsent = document.getElementById('hs-register-widget-explicit-consent').parentElement;
      const explicitLabel = explicitConsent.querySelector('label');
      const explicitInput = explicitConsent.querySelector('input');

      if (explicitLabel) {
        const explicitSpan = "<span>" + explicitLabel.innerHTML + "</span>";
        explicitConsent.classList.add('legal-consent-container');
        explicitConsent.classList.add('checkbox-row');
        explicitLabel.innerHTML = explicitSpan;
        explicitLabel.prepend(explicitInput);
      }
    case pageClasses.contains('lwt-system--site-search-results'):
      const searchParam = 'term';
      const searchTerm = window.themeUtility.getUrlParam(searchParam, '');

      document.querySelectorAll('.lwt-site-search-results').forEach(el => {
        new Vue({
          el,
          mixins: [
            window.searchResultsMixins[el.dataset.name]
          ],
          components: {
            SearchResults: window.SearchResults.default
          },
          data: {
            searchActive: !!searchTerm,
            query: {},
            searchTerm,
            name: el.dataset.name
          },
          template: `
            <SearchResults
              v-model="searchTerm"
              :name="name"
              :query="query"
              :strings="strings"
              :layout="layout"
            />
          `
        });
      })

      break;
  }
})