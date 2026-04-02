<template>
  <div class="search-results" :data-loading="loading">
    <ul class="search-results__list" v-if="visibleResults.length > 0">
      <li v-for="result in visibleResults" class="search-result" :key="result.id" ref="results">
        <div v-if="layout.show_featured_image && result.featuredImageUrl" class="search-result__featured-image">
          <img :src="result.featuredImageUrl" alt="" loading="lazy">
        </div>

        <div class="search-result__body">
          <h3 class="search-result__title">
            <a :href="result.url" v-html="result.title"></a>
          </h3>

          <p v-html="result.description" class="search-result__description"></p>

          <a :href="result.url" class="search-result__link link">
            {{ result.url }}
          </a>

          <ul class="search-result__tags lwt-horizontal-list lwt-horizontal-list--none lwt-tags lwt-tags--pill" v-if="typeof result.tags !== 'undefined' && result.tags.length > 0">
            <li v-for="tag in result.tags">
              <span class="lwt-tags__tag">
                {{ tag }}
              </span>
            </li>
          </ul>
        </div>
      </li>
    </ul>

    <Status
      :totalPages="totalPages"
      :currentPage="currentPage"
      :perPage="layout.per_page"
      :layout="layout.navigation_type"
      :maxVisibleButtons="layout.max_pagination"
      :buttonStyle="layout.load_button_style"
      :strings="strings"
      :loading="loading"
      @triggerLoad="loadMore()"
      @pagechanged="onPageChange"
    />
  </div>
</template>

<script>
export default {
  components: {
    Status: window.Status.default
  },
  props: {
    value: {
      type: String
    },
    query: {
      type: Object,
      default() {
        return {};
      }
    },
    strings: {
      type: Object
    },
    layout: {
      type: Object
    }
  },
  data() {
    return {
      inputTerm: this.value,
      loading: false,
      currentPage: 1,
      results: []
    }
  },
  watch: {
    // Make sure currentPage never exceeds the number of pages and is never less than 1.
    currentPage(newPage) {
      if (newPage > this.totalPages && this.totalPages > 0) this.currentPage = this.totalPages;
      else if (newPage < 1) this.currentPage = 1;
    },
    totalPages(newPages) {
      if (this.currentPage > newPages) this.currentPage = newPages;
    }
  },
  computed: {
    hasMore() {
      return this.total > this.results.length;
    },
    totalPages() {
      return Math.ceil(this.results.length / this.layout.per_page);
    },
    // Gets the total number of results that should currently be shown
    resultsToShow() {
      return this.layout.per_page * this.currentPage;
    },
    resultsStart() {
      return this.layout.per_page * (this.currentPage - 1);
    },
    resultsEnd() {
      return this.layout.per_page * this.currentPage;
    },
    // Takes the sorted results, strips out some things they don't need to display
    // and cuts them down to the size specified by resultsToShow
    visibleResults() {
      if (this.layout.navigation_type == 'pagination') {
        return this.results.slice(this.resultsStart, this.resultsEnd)
      } else {
        return this.results.slice(0, this.resultsToShow);
      }
    },
    currentPagination() {
      // used to remount items when changing pages in pagination so that loading animations are consistent
      if (this.layout.navigation_type == 'pagination') {
        return this.currentPage;
      } else {
        return 1;
      }
    }
  },
  methods: {
    handleSearch() {
      this.getResults(this.inputTerm, 1);
    },
    topOfResults() {
      this.$el.scrollTop = 0;
    },
    getResults(term, page = 1) {
      if (!this.loading) {
        const queryToUse = { ...this.query };
        let url = '/_hcms/search?';
        queryToUse.term = term;
        Object.keys(queryToUse).forEach((query) => {
          url += query + '=' + queryToUse[query] + '&';
        });
        url = url.substring(0, url.length - 1);
        this.loading = true;
        this.inputTerm = term;
        this.$emit('input', term);

        fetch(url)
          .then(response => response.json())
          .then(result => {
            this.total = result.total;
            const newResults = result.results ? result.results : [];
            const existingResultCount = page === 1 ? 0 : this.results.length;
            if (page === 1) {
              this.results = newResults;
            } else {
              this.results = [...this.results, ...newResults];
            }
          })
          .finally(() => {
            this.loading = false;
          });
      }
    },
    // Increments the page count, which triggers the next page displaying
    loadMore() {
      themeUtility.announce(this.strings.status_loading, 'assertive');
      this.loading = true;

      setTimeout(() => {
        this.currentPage++;

        // Focus the first new item
        Vue.nextTick(() => {
          const nextResourceIndex = this.resultsToShow - this.layout.per_page;
          const focusable = window.themeUtility.getFocusable(this.$refs.results[nextResourceIndex]);
          focusable[0]?.focus();
        });

        this.loading = false;
        themeUtility.announce('', 'assertive');
      }, 500);
    },
    onPageChange(page) {
      this.loading = true;

      this.currentPage = page;

      this.loading = false;

      Vue.nextTick(() => {
        const focusable = window.themeUtility.getFocusable(this.$refs.results[0]);
        focusable[0]?.focus();
      });
    }
  },
  mounted() {
    if (this.value) {
      this.getResults(this.value, 1);
    }
  }
}
</script>
