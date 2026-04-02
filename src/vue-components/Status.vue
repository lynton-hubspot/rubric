<template>
  <div class="lwt-page-status">
    <div
      class="lwt-loading"
      v-if="loading"
    >
      <span class="lwt-loading__dot"></span>
    </div>

    <p class="lwt-page-status--message lwt-page-status--message-end" tabindex="0"
      v-if="totalPages == currentPage && layout == 'infinite-load'">
      {{ strings.status_end }}
    </p>
    <p class="lwt-page-status--message lwt-page-status--message-no-results" tabindex="0"
      v-if="totalPages === 0">
      {{ strings.status_no_results }}
    </p>

    <button
      :class="`lwt-page-status--more ${buttonStyle}`"
      v-if="layout == 'infinite-load' && totalPages > currentPage"
      @click="$emit('triggerLoad')"
    >
      {{ strings.load_button_text }}
    </button>

    <nav role="navigation"
        class="lwt-pagination"
        :aria-label="strings.pagination"
        v-if="layout == 'pagination' && totalPages > 1"
    >
      <ul class="lwt-pagination__wrapper">
        <li class="lwt-pagination-item" v-if="!isInFirstPage">
          <button
            class="lwt-pagination-item__arrow lwt-pagination-item__arrow-prev"
            type="button"
            @click="onClickPreviousPage"
          >
            <span class="screen-reader-text" v-html="strings.page_previous"></span>
            <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="var(--pagination-arrow-color, var(--text-alternative))" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-chevron-down"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
        </li>

        <!-- Visible Buttons Start -->

        <li class="lwt-pagination-item"
            v-for="page in pages"
            :key="page.name"
        >
          <button
            type="button"
            @click="onClickPage(page.name)"
            :aria-label="page.ariaLabel"
            :aria-current="page.isDisabled"
            :disabled="page.isDisabled"
            :class="page.class"
          >
            {{ page.name }}
          </button>
        </li>

        <!-- Visible Buttons End -->

        <li class="lwt-pagination-item" v-if="!isInLastPage">
          <button
            class="lwt-pagination-item__arrow lwt-pagination-item__arrow-next"
            type="button"
            @click="onClickNextPage"
          >
            <span class="screen-reader-text" v-html="strings.page_next"></span>
            <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="var(--pagination-arrow-color, var(--text-alternative))" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-chevron-down"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script>
  export default {
    props: {
      totalPages: {
        type: Number
      },
      perPage: {
        type: Number,
        required: true,
        default: 6
      },
      currentPage: {
        type: Number
      },
      strings: {
        type: Object
      },
      layout: {
        type: String
      },
      loading: {
        type: Boolean
      },
      observerOptions: {
        type: Object,
        default() {
          return {
            root: null,
            threshold: "0"
          }
        }
      },
      maxVisibleButtons: {
        type: Number,
        required: true
      },
      buttonStyle: {
        type: String,
        required: true
      }
    },
    data() {
      return {
        observer: null
      }
    },
    computed: {
      startPage() {
        // When on the first page
        if (this.currentPage === 1) {
          return 1;
        }

        // When on the last page
        if (this.currentPage === this.totalPages) {
          if ((this.totalPages - this.maxVisibleButtons) < 1) {
            return 1;
          } else {
            return this.totalPages - this.maxVisibleButtons + 1;
          }
        }

        // When in between
        const num = this.currentPage - Math.floor(this.maxVisibleButtons / 2);

        if (num <= 0) {
          return 1;
        } else {
          return num;
        }
      },
      pages() {
        const range = [];
        let start = this.startPage;

        if (this.totalPages <= this.maxVisibleButtons) {
          start = 1;
        }

        for (
          let i = start;
          i <= Math.min(this.startPage + this.maxVisibleButtons - 1, this.totalPages);
          i++
        ) {
          range.push({
            name: i,
            isDisabled: i === this.currentPage,
            ariaLabel: (i == this.currentPage) ? this.strings.page_current.replace('%s', i) : this.strings.pagex.replace('%s', i),
            class: this.isPageActive(i) ? 'lwt-pagination-item__number lwt-pagination-item__number--active': 'lwt-pagination-item__number'
          })
        }

        return range
      },
      isInFirstPage() {
        return this.currentPage === 1;
      },
      isInLastPage() {
        return this.currentPage === this.totalPages;
      }
    },
    methods: {
      handleIntersect(entry) {
        // Trigger infinite load using observer
        if (entry.isIntersecting) {
          this.$emit('triggerLoad');
        }
      },
      onClickPreviousPage() {
        this.$emit('pagechanged', this.currentPage - 1);
      },
      onClickPage(page) {
        this.$emit('pagechanged', page);
      },
      onClickNextPage() {
        this.$emit('pagechanged', this.currentPage + 1);
      },
      isPageActive(page) {
        return this.currentPage === page;
      }
    },
    mounted() {
      // Create intersection observing for triggering infinite load
      if (this.layout == 'infinite-scroll') {
        this.observer = new IntersectionObserver(entries => {
          this.handleIntersect(entries[0]);
        }, this.observerOptions);

        this.observer.observe(this.$el)
      };
    },
    destroyed() {
      // Clear observer if component is destroyed
      this.observer.disconnect();
    }
  }
</script>