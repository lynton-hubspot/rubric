<template>
  <div :class="`lwt-search lwt-search--${ styles.search.search_type || 'bar'}`">
    <form class="lwt-search__form"
          @submit.prevent="handleSubmit"
          @keydown.esc="handleReset">
      <label
        :for="`search-toggle-${id}`"
        class="lwt-search__toggle"
        v-if="styles.search.search_type == 'toggle'"
      >
        <span class="screen-reader-text">
          {{ strings.search_toggle }}
        </span>
      </label>

      <input
        v-if="styles.search.search_type == 'toggle'"
        :id="`search-toggle-${id}`"
        type="checkbox"
        class="lwt-search__toggle-input screen-reader-text"
      />

      <span
        v-if="styles.search.search_type == 'toggle'"
        class="lwt-search__toggle-icon lwt-search__icon"
      >
        <svg class="lwt-search__icon-search" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="15.914" height="15.914" viewBox="0 0 15.914 15.914">
          <g transform="translate(-3.5 -3.5)">
            <path data-name="Path 63" d="M16.5,10.5a6,6,0,1,1-6-6A6,6,0,0,1,16.5,10.5Z" fill="none" stroke="var(--icon-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
            <path data-name="Path 64" d="M28.237,28.237l-3.262-3.262" transform="translate(-10.238 -10.238)" fill="none" stroke="var(--icon-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
          </g>
        </svg>

        <svg class="lwt-search__icon-close" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="15.049" height="15.049" viewBox="0 0 15.049 15.049">
          <path d="M22.572,9.028l-1.5-1.5-6.02,6.02-6.02-6.02-1.5,1.5,6.02,6.02-6.02,6.02,1.5,1.5,6.02-6.02,6.02,6.02,1.5-1.5-6.02-6.02Z" transform="translate(-7.523 -7.523)" fill="var(--icon-color)"/>
        </svg>
      </span>

      <label class="lwt-search__form-inner">
        <span class="screen-reader-text">{{ strings.search_label }}</span>

        <input
          type="search"
          class="lwt-search__form-input"
          name="term"
          :id="id"
          :value="value"
          :placeholder="strings.search_placeholder"
          @input="handleInput"
        />
      </label>

      <button class="lwt-search__form-submit" type="submit">
        <span class="screen-reader-text">{{ strings.search_submit }}</span>
        <span class="lwt-search__icon">
          <svg class="lwt-search__icon-search" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="15.914" height="15.914" viewBox="0 0 15.914 15.914">
            <g transform="translate(-3.5 -3.5)">
              <path data-name="Path 63" d="M16.5,10.5a6,6,0,1,1-6-6A6,6,0,0,1,16.5,10.5Z" fill="none" stroke="var(--icon-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
              <path data-name="Path 64" d="M28.237,28.237l-3.262-3.262" transform="translate(-10.238 -10.238)" fill="none" stroke="var(--icon-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/>
            </g>
          </svg>
        </span>
      </button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'SearchForm',
  props: {
    value: {
      type: String
    },
    id: {
      type: String,
      required: true
    },
    styles: {
      type: Object
    },
    strings: {
      type: Object
    }
  },
  methods: {
    handleInput($event) {
      this.$emit('input', $event.target.value);
    },
    handleSubmit($event) {
      this.$emit('submit', this.value);
    },
    handleReset($event) {
      this.$emit('reset');
    }
  }
};
</script>
