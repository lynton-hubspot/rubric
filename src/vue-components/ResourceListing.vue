<template>
  <div :class="classes">
    <div class="lwt-cards-filterable__header lwt-filters" v-if="hasFilters">
      <a :href="`#after-filters-${name}`" class="skip-link">{{ strings.skip_filters }}</a>

      <div class="lwt-cards-filterable__header-top">
        <button class="lwt-filters__toggle button button--primary" @click="showFilters = !showFilters">
          <span v-if="!showFilters">{{ strings.show_filters }}</span>
          <span v-if="showFilters">{{ strings.hide_filters }}</span>
        </button>

        <div class="lwt-filters__left" v-if="showFilters || windowWidth > 768">
          <span class="lwt-filters__item lwt-filters__item--label" :id="filtersLabelId" v-if="strings.filter_by">
            {{ strings.filter_by }}
          </span>

          <ul class="lwt-filters__list">
            <template v-for="filter in filters">
              <li>
                <SelectDate
                  v-if="filter.date"
                  class="lwt-filters__item lwt-filters__item--filter"
                  v-model="currentFilters[filter.name]"
                  v-bind="filter"
                  :key="`${filter.name}-date`"
                  :id="`${name}-${filter.name}-filter`"
                  :label-id="filtersLabelId"
                  :strings="strings"
                />

                <SelectNav
                  v-else
                  class="lwt-filters__item lwt-filters__item--filter"
                  v-model="currentFilters[filter.name]"
                  v-bind="filter"
                  :key="`${filter.name}-select`"
                  :id="`${name}-${filter.name}-filter`"
                  :label-id="filtersLabelId"
                  :strings="strings"
                />
              </li>
            </template>
          </ul>
        </div>

        <div class="lwt-filters__right">
          <div class="lwt-filters__styles" v-if="listing_styles.length > 1">
            <SelectStyle v-for="style, index in listing_styles"
              :key="style"
              :id="`style-${index}`"
              :value="style"
              :activeDefault="index == 0 ? true : false"
              :currentStyle="currentStyle"
              @change-style="handleChangeStyle"
            >
            </SelectStyle>
          </div>

          <SearchForm
            v-if="layout.show_search"
            v-model="searchInput"
            class="lwt-search lwt-filters__item lwt-filters__item--search"
            :label="strings.search_label"
            :id="`${name}-resources-search`"
            :styles="styles"
            :strings="strings"
            @submit="handleSearch()"
            @reset="currentSearch = ''"
          />
        </div>
      </div>

      <div class="lwt-cards-filterable__header-bottom"  v-if="showFilters || windowWidth > 768">
        <ul class="lwt-horizontal-list lwt-horizontal-list--none lwt-tags lwt-tags--pill">
          <template v-for="(filter, index) in currentFilters" v-if="(filter instanceof Array)">
            <li v-for="option in filter">
              <button @click="removeMultiFilterOption(index, option)" class="lwt-tags__tag" :aria-label="`Remove ${option.value} from filters`">
                {{ option.value }}

                <svg aria-hidden="true" aria-focuable="false" xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 352 512"><!--! Font Awesome Free 6.4.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license (Commercial License) Copyright 2023 Fonticons, Inc. --><path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z" fill="inherit"/></svg>
              </button>
            </li>
          </template>
        </ul>
        <button
          @click="resetFilters"
          v-if="filtersActive || searchActive"
          class="text-link lwt-filters__item lwt-filters__item--reset">
          {{ strings.clear_filters_label }}
        </button>
      </div>
    </div>

    <a :id="`after-filters-${name}`"></a>

    <ul :class="listClasses" v-if="filteredResources.length > 0">
      <template
        v-for="resource, index in visibleResources"
      >
        <DetailedCard
          v-if="currentStyle == 'list' && list_style == 'detailed'"
          v-bind="resource"
          ref="resources"
          :key="`${resource.id}-detailed`"
          :aria-setsize="filteredResources.length"
          :aria-posinset="index + 1"
          :styles="styles"
          :layout="layout"
          :strings="strings"
          :index="index"
          :currentPage="currentPage"
        ></DetailedCard>

        <LinkCard
          v-else
          v-bind="resource"
          ref="resources"
          :key="`${resource.id}-simple`"
          :aria-setsize="filteredResources.length"
          :aria-posinset="index + 1"
          :styles="styles"
          :layout="layout"
          :strings="strings"
          :index="index"
        />
      </template>
    </ul>

    <Status
      ref="status"
      :totalPages="totalPages"
      :currentPage="currentPage"
      :perPage="layout.per_page"
      :layout="layout.navigation_type"
      :maxVisibleButtons="layout.max_pagination"
      :buttonStyle="layout.load_button_style"
      :strings="strings"
      :loading="loading"
      @triggerLoad="loadMore()"
      @pagechanged="onPageChange" />
  </div>
</template>

<script>
export default {
  components: {
    LinkCard: window.LinkCard.default,
    DetailedCard: window.DetailedCard.default,
    SelectNav: window.SelectNav.default,
    SelectDate: window.SelectDate.default,
    SelectStyle: window.SelectStyle.default,
    SearchForm: window.SearchForm.default,
    Status: window.Status.default
  },
  props: {
    name: String,
    filters: Array,
    resources: Array,
    layout: Object,
    strings: Object,
    search: Object,
    styles: Object,
    listing_styles: Array,
    list_style: String
  },
  data() {
    return {
      currentPage: 1,
      currentFilters: {},
      currentSearch: '',
      searchInput: '',
      filtersLabelId: 'resources-filters-label',
      currentStyle: this.listing_styles[0],
      showFilters: false,
      windowWidth: window.innerWidth,
      loading: false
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
    },
    // Update URL params whenever the active filters and search change
    currentFilters: {
      handler(newFilters) {
        const { insertUrlParam } = window.themeUtility;

        Object.entries(newFilters).forEach(([key, value]) => {
          if (!value) {
            insertUrlParam(key, false);
          } else if (value instanceof Array) {
            insertUrlParam(key, value.map(item => item.name).join(','));
          } else {
            insertUrlParam(key, value.name || value);
          }
        });
      },
      deep: true
    },
    currentSearch(newSearch) {
      window.themeUtility.insertUrlParam('search', newSearch.trim());
      if (this.searchInput !== newSearch) this.searchInput = newSearch;
    }
  },
  computed: {
    classes() {
      return [
        'lwt-cards-filterable'
      ]
    },
    listClasses() {
      const classes = [
        `lwt-cards-filterable--${this.currentStyle}`,
        'lwt-grid'
      ]

      if (this.list_style == 'detailed') {
        classes.push('lwt-cards-filterable--list-detailed');
      }

      if (this.currentStyle == 'grid') {
        ['desktop','tablet','mobile'].forEach(breakpoint => {
          classes.push(`lwt-grid__${breakpoint}-${this.layout.grid[breakpoint].width_type}`)
        })
      }

      return classes
    },
    hasFilters() {
      return this.filters.length > 0 || this.styles.show_search || this.listing_styles.length > 0;
    },
    // Generates the default state for the filter, where all the items are just null
    defaultFilters() {
      const filters = {};
      this.filters.forEach(({ name }) => {
        filters[name] = null;
      });
      return filters;
    },
    // Tells us if the any of the filters or the search are currently active
    filtersActive() {
      return Object.values(this.currentFilters).filter(value => value !== null).length > 0;
    },
    searchActive() {
      if (this.currentSearch.trim() == "") {
        return null
      } else {
        return this.currentSearch.trim();
      }
    },
    // Takes the full list of resources and filters it down according to the user's selected filters
    filteredResources() {
      if (!this.filtersActive && !this.searchActive) return this.resources;
      let filtered = this.resources;
      if (this.filtersActive) {
        filtered = filtered.filter(resource => {
          let match = true;

          this.filters.forEach(filter => {
            const filterValue = this.currentFilters[filter.name];

            if (!filterValue || !match) return;

            if (filterValue instanceof Array) {
              let filterMatch = false;

              filterValue.forEach(option => {
                if (filterMatch) return;

                filterMatch = this.handleFilterOption(resource, option, filter);
              });

              match = filterMatch;
            } else {
              match = this.handleFilterOption(resource, filterValue, filter);
            }
          });

          return match;
        });
      }

      if (this.searchActive) {
        const options = {
          includeScore: false,
          shouldSort: false,
          ignoreLocation: true,
          threshold: 0.2,
          keys: [
            'eyebrow',
            'title',
            'summary',
            'details.text',
            ...this.filters.map(filter => `${filter.name}.name`)
          ]
        }
        const fuse = new Fuse(filtered, options);
        filtered = fuse.search(this.currentSearch.trim()).map(item => item.item);
      }

      return filtered;
    },
    // Sorts the resources by publish date
    sortedResources() {
      if (this.order) {
        return this.filteredResources.sort((a, b) => {
          return b.publish_date - a.publish_date;
        });
      } else {
        return this.filteredResources;
      }
    },
    // Gets the total number of pages for the filtered resources
    totalPages() {
      return Math.ceil(this.filteredResources.length / this.layout.per_page);
    },
    // Gets the total number of resources that should currently be shown
    resourcesToShow() {
      return this.layout.per_page * this.currentPage;
    },
    resourcesStart() {
      return this.layout.per_page * (this.currentPage - 1);
    },
    resourcesEnd() {
      return this.layout.per_page * this.currentPage;
    },
    // Takes the sorted resources, strips out some things they don't need to display
    // and cuts them down to the size specified by resourcesToShow
    visibleResources() {
      if (this.layout.navigation_type == 'pagination') {
        return this.sortedResources.slice(this.resourcesStart, this.resourcesEnd)
      } else {
        return this.sortedResources.slice(0, this.resourcesToShow);
      }
    },
    currentPagination() {
      // used to remount items when changing pages in pagination so that loading animations are consistent
      if (this.layout.navigation_type == 'pagination') {
        return this.currentPage;
      } else {
        return 1;
      }
    },
    dateFilters() {
      return this.filters.filter(filter => filter.date).map(filter => filter.name);
    }
  },
  methods: {
    // Increments the page count, which triggers the next page displaying
    loadMore() {
      themeUtility.announce(this.strings.status_loading, 'assertive');
      this.loading = true;

      setTimeout(() => {
        this.currentPage++;

        // Focus the first new item
        Vue.nextTick(() => {
          const nextResourceIndex = this.resourcesToShow - this.layout.per_page;
          const focusable = window.themeUtility.getFocusable(this.$refs.resources[nextResourceIndex].$el);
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
        const focusable = window.themeUtility.getFocusable(this.$refs.resources[0].$el);
        focusable[0]?.focus();
      });
    },
    handleSearch() {
      this.currentSearch = this.searchInput;

      Vue.nextTick(() => {
        if (this.visibleResources < 1) {
          const focusable = window.themeUtility.getFocusable(this.$refs.status.$el);
          focusable[0]?.focus();
        } else {
          const focusable = window.themeUtility.getFocusable(this.$refs.resources[0].$el);
          focusable[0]?.focus();
        }
      });
    },
    // Check if the provided resource matches a specific option in a filter
    handleFilterOption(resource, option, filter) {
      const allTags = [
        ...resource.text_tags,
        ...resource.pill_tags
      ];

      if (resource.date) {
        allTags.push({
          'filter': this.dateFilters,
          'full': resource.date.full,
          'month': resource.date.month,
          'year': resource.date.year
        })
      };

      let value = option;
      let match = false;

      if (typeof option === 'object') {
        value = option.value
      }

      allTags.forEach(tag => {
        if ((Array.isArray(tag.filter) && tag.filter.includes(filter.name)) || tag.filter == filter.name) {
          if (filter.date) {
            if (tag.full == value || tag.month == value) {
              match = true
            }
          } else if (tag.tag == value) {
            match = true
          }
        }
      })

      return match;
    },
    // Clear option clicked from active multi filter list
    removeMultiFilterOption(filter, option) {
      if (this.currentFilters[filter].length > 1) {
        this.currentFilters[filter].splice(option, 1)
      } else {
        this.currentFilters[filter] = null;
      }
    },
    // Clear the currently-selected filters and search
    resetFilters() {
      this.currentFilters = { ...this.defaultFilters };
      this.currentSearch = '';
    },
    handleStyleFilterClasses(style) {
      const classes = [
        'lwt-filters__item',
        'lwt-filters__item--style'
      ]

      if (this.$parent.currentStyle == style) {
        classes.push('lwt-filters__item--style-active');
      }

      return classes
    },
    handleChangeStyle(value) {
      this.currentStyle = value;
    }
  },
  mounted() {
    // Get the initial filters from the query string
    const initialFilters = { ...this.defaultFilters };

    this.filters.forEach(filter => {
      // Get all query parameters for this filter name
      const queryParams = new URLSearchParams(window.location.search).getAll(filter.name);
      let filterValue = null;

      if (queryParams.length > 0) {
        // Combine multiple parameters into a single comma-separated string
        const queryFilter = queryParams.join(',');

        if (filter.multiselect) {
          filterValue = queryFilter.split(',').map(item => {
            return filter.options.find(option => option.name === item)
          }).filter(item => !!item);
        } else if (filter.date) {
          filterValue = queryFilter;
        } else {
          filterValue = {
            'name': queryFilter,
            'value': queryFilter
          }
        }

        if (filterValue) initialFilters[filter.name] = filterValue;
      }
    });

    this.currentFilters = initialFilters;
    this.currentSearch = window.themeUtility.getUrlParam('search', '').toString().trim();

    window.addEventListener('resize', () => {
      this.windowWidth = window.innerWidth
    });
  }
}
</script>
