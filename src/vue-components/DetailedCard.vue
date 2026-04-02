<template>
  <li :class="classes" tabindex="-1">
    <div class="lwt-cards-filterable__card__header" @click="toggle">
      <div class="lwt-cards-filterable__card__header-left">
        <div class="lwt-cards-filterable__card__text-tags" v-if="pill_tags.length > 0 || (date && layout.detail_list.date_position == 'pill-tags')">
          <ul :class="`lwt-horizontal-list lwt-horizontal-list--${styles[this.$parent.currentStyle].text_tags.divider}`">
            <li class="lwt-cards-filterable__card__date"
              v-if="date && layout.detail_list.date_position == 'pill-tags' && show_content.includes('date')"
              v-html="date.formatted_full" />
            <li v-for="tag in pill_tags" v-if="tag.tag && !tag.hide" v-html="tag.tag" />
          </ul>
        </div>

        <div class="lwt-cards-filterable__card__text-info" v-if="eyebrow || title">
          <p class="eyebrow" v-if="eyebrow" v-html="eyebrow" />
          <h3 class="lwt-cards-filterable__card__title" v-if="title" v-html="title" />
        </div>
      </div>

      <div class="lwt-cards-filterable__card__header-right">
        <div class="lwt-cards-filterable__card__text-tags"
          v-if="text_tags.length > 0 || (date && layout.detail_list.date_position == 'text-tags')">
          <ul :class="`lwt-horizontal-list lwt-horizontal-list--${styles[this.$parent.currentStyle].text_tags.divider}`">
            <li class="lwt-cards-filterable__card__date"
              v-if="date && layout.detail_list.date_position == 'text-tags' && show_content.includes('date')">
              <span v-html="date.formatted_full" />
            </li>

            <li v-for="tag in text_tags" v-if="tag.tag && !tag.hide">
              <span class="lwt-cards-filterable__card__text-tags__icon" v-html="tag.icon" />
              <span v-html="tag.tag" />
            </li>
          </ul>
        </div>

        <button class="lwt-cards-filterable__card__toggle" :aria-expanded="show">
          {{ strings.details_toggle }}
          <span class="screen-reader-text" v-if="strings.details_toggle_aria" v-html="strings.details_toggle_aria.replace('%', title)"></span>
          <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="var(--toggle-color, var(--h6-color))" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-chevron-down"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
      </div>
    </div>

    <transition
      name="accordion"
      @before-enter="endTransition" @enter="startTransition"
      @before-leave="startTransition" @leave="endTransition"
    >
      <div class="lwt-cards-filterable__card__details" ref="details" v-show="show" :style="`height: ${detailsHeight}`">
        <div class="lwt-cards-filterable__card__details-left">
          <div v-if="detailsText && show_content.includes('summary')"
              v-html="detailsText"
              :class="detailsClasses"
              :style="detailsAttrs.join('')" />
        </div>

        <div class="lwt-cards-filterable__card__details-right">
          <p class="lwt-cards-filterable__card__aside" v-if="aside" v-html="aside" />

          <a :class="styles.list.button_style"
            v-if="linkAttrs.href"
            v-bind="linkAttrs"
            v-html="strings.details_button_text" />
        </div>
      </div>
    </transition>
  </li>
</template>

<script>
export default {
  props: {
    currentPage: {
      type: Number,
      required: true
    },
    eyebrow: {
      type: String
    },
    title: {
      type: String,
      required: true
    },
    link: {
      type: Object
    },
    date: {
      type: Object
    },
    pill_tags: {
      type: Array,
      default() {
        return [];
      }
    },
    text_tags: {
      type: Array,
      default() {
        return [];
      }
    },
    details: {
      type: Object
    },
    summary: {
      type: String
    },
    aside: {
      type: String
    },
    styles: {
      type: Object
    },
    strings: {
      type: Object
    },
    layout: {
      type: Object
    },
    index: {
      type: Number
    },
    show_content: {
      type: Array
    }
  },
  data: () => ({
    animate: false,
    show: false,
    detailsHeight: 0
  }),
  watch: {
    currentPage: function() {
      this.show = false;
    }
  },
  computed: {
    classes() {
      const styles = this.styles[this.$parent.currentStyle];
      const layout = this.layout[this.$parent.currentStyle];

      const classes = [
        'lwt-cards-filterable__card',
        'lwt-cards-filterable__card-details',
        'lwt-animate-on-scroll',
        `lwt-${styles.animation}`
      ];

      ['desktop','tablet','mobile'].forEach(breakpoint => {
        if (layout) {
          classes.push(`lwt-cards-filterable__card-${breakpoint}--date-${layout[breakpoint].date_position}`);
        }
      });

      if (styles.card.box_shadow.animate != 'none') {
        classes.push(`lwt-shadow--${styles.card.box_shadow.animate}`)
      }

      if (this.show) {
        classes.push('lwt-cards-filterable__card-details--active');
      }

      if (this.animate) {
        classes.push('lwt-animate-on-scroll--visible');
      }

      return classes;
    },
    detailsText() {
      let details = '';

      if (typeof this.details != 'undefined') {
        if (this.details.text) {
          details = this.details.text
        }
      } else if (typeof this.summary != 'undefined') {
        details = this.summary
      }

      // Add paragraph tags if the text doesn't contain HTML
      if (details && !/<[a-z][\s\S]*>/i.test(details)) {
        details = `<p>${details}</p>`;
      }

      return details;
    },
    detailsClasses() {
      const classes = [
        'lwt-cards-filterable__card__text',
        'lwt-text'
      ]

      if (this.details) {
        if (this.details.text_size) {
          classes.push(`lwt-text--${this.details.text_size}`);
        }
      }

      if (this.styles.list.details.lists.custom_icon.src) {
        classes.push('lwt-lists--icon')
      }

      return classes
    },
    detailsAttrs() {
      const attrs = [];

      if (this.details) {
        if (this.details.lists_columns) {
          ['desktop','tablet','mobile'].forEach(breakpoint => {
            const field = `lists_column_count_${breakpoint}`;

            if (this.details[field]) {
              attrs.push(`--lists-column-${breakpoint}: ${this.details[field]};`)
            }
          })
        }
      }

      return attrs;
    },
    linkAttrs() {
      const url = this.link?.url;
      if (!url?.href) return {};
      let href = url.href;
      if (url.type === 'EMAIL_ADDRESS') href = `mailto:${href}`;
      return {
        target: this.link.open_in_new_tab ? '_blank' : false,
        rel: this.link.rel || false,
        href
      };
    },
    cardDetails() {
      return this.$refs['details'];
    }
  },
  methods: {
    toggle(event) {
      this.show = !this.show;
    },
    startTransition() {
      this.detailsHeight = this.cardDetails.scrollHeight + 'px';
    },
    endTransition() {
      this.detailsHeight = '0';
    }
  },
  mounted() {
    let offset = 0;

    if (this.currentPage > 1 && this.layout.navigation_type != 'pagination') {
      offset = (this.currentPage - 1) * this.layout.per_page;
    }

    setTimeout(() => {
      this.animate = true;
    }, (this.index - offset) * 300);

    this.$el.addEventListener('focusin', event => {
      this.animate = true;
    })

    window.addEventListener('resize', () => {
      this.detailsHeight = 'auto';

      setTimeout(() => {
        this.detailsHeight = this.cardDetails.scrollHeight + 'px';
      }, "100");
    });
  }
}
</script>