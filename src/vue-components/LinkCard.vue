<template>
  <li :class="classes" @click="handleCardClick">
    <div :class="imageClasses">
      <img
        v-if="hasImage"
        v-bind="mappedImage"
        loading="lazy"
      >
    </div>

    <div class="lwt-cards-filterable__card__bottom">
      <div class="lwt-cards-filterable__card__date lwt-cards-filterable__card__date-box" v-if="date && show_content.includes('date')">
        <span class="lwt-cards-filterable__card__date-month" v-if="date.formatted_month">
          {{ date.formatted_month }}
        </span>
        <span class="lwt-cards-filterable__card__date-day" v-if="date.formatted_day">
          {{ date.formatted_day }}
        </span>
      </div>

      <div :class="`lwt-cards-filterable__card__text lwt-cards-filterable__card__text--tags-${layout[this.$parent.currentStyle].text_tags_position}`">
        <div class="lwt-cards-filterable__card__text-info" v-if="eyebrow || title || summary">
          <p class="eyebrow" v-if="eyebrow">{{ eyebrow }}</p>

          <h3 class="lwt-cards-filterable__card__title" v-if="title">
            <a v-bind="linkAttrs" v-if="linkAttrs.href" v-html="title" ref="card-link"></a>
            <span v-else v-html="title"></span>
          </h3>

          <p
            v-if="summary && show_content.includes('summary')"
            v-html="truncateString(summary, layout[this.$parent.currentStyle].truncate_summary)"
            class="lwt-text lwt-cards-filterable__card__summary">
          </p>
        </div>

        <div class="lwt-cards-filterable__card__text-tags" v-if="text_tags.length > 0">
          <div class="lwt-cards-filterable__card__date lwt-cards-filterable__card__date-box" v-if="date && show_content.includes('date')">
            <span class="lwt-cards-filterable__card__date-month" v-if="date.formatted_month">
              {{ date.formatted_month }}
            </span>
            <span class="lwt-cards-filterable__card__date-day" v-if="date.formatted_day">
              {{ date.formatted_day }}
            </span>
          </div>

          <ul :class="`lwt-horizontal-list lwt-horizontal-list--${styles[this.$parent.currentStyle].text_tags.divider}`">
            <li class="lwt-cards-filterable__card__date" v-if="date && show_content.includes('date')">
              {{ date.formatted_full }}
            </li>
            <li v-for="tag in text_tags" v-if="tag.tag && !tag.hide">
              <span class="lwt-cards-filterable__card__text-tags__icon" v-html="tag.icon"></span>
              <span>{{ tag.tag }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="lwt-cards-filterable__card__pill-tags" v-if="pill_tags.length > 0">
        <span v-for="tag in pill_tags"  v-if="tag.tag && !tag.hide" :style="tag.color ? `--pill-background-color: ${tag.color.css};` : ''">{{ tag.tag }}</span>
      </div>
    </div>
  </li>
</template>

<script>
export default {
  props: {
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
    thumbnail: {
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
    summary: {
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
    animate: false
  }),
  computed: {
    classes() {
      const styles = this.styles[this.$parent.currentStyle];
      const layout = this.layout[this.$parent.currentStyle];

      const classes = [
        'lwt-cards-filterable__card',
        'lwt-animate-on-scroll',
        'lwt-fade-up'
      ];

      if (this.$parent.currentStyle == 'grid') {
        classes.push('lwt-grid__column')
      }

      ['desktop','tablet','mobile'].forEach(breakpoint => {
        if (layout) {
          classes.push(`lwt-cards-filterable__card-${breakpoint}--thumbnail-${layout[breakpoint].thumbnail_position}`);
          classes.push(`lwt-cards-filterable__card-${breakpoint}--date-${layout[breakpoint].date_position}`);
        }
      });

      if (this.link) {
        if (this.link.url.href) {
          classes.push('lwt-cards-filterable__card--linked')
        }
      }

      if (styles.card.box_shadow.animate != 'none') {
        classes.push(`lwt-shadow--${styles.card.box_shadow.animate}`)
      }

      if (styles.thumbnail.image_hover_animation != 'none') {
        classes.push(`lwt-image-hover--${styles.thumbnail.image_hover_animation}`)
      }

      if (this.animate) {
        classes.push('lwt-animate-on-scroll--visible');
      }

      if(styles.dark_mode) {
        classes.push('lwt-mode--dark')
      } else {
        classes.push('lwt-mode--base')
      }

      return classes;
    },
    imageClasses() {
      const classes = [
        'lwt-cards-filterable__card__thumbnail'
      ]

      if (this.styles[this.$parent.currentStyle].thumbnail.aspect_ratio != "unset") {
        classes.push('lwt-cards-filterable__card__thumbnail-fit')
      }

      return classes;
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
    hasImage() {
      return (this.thumbnail?.src || this.thumbnail?.url) && this.show_content.includes('thumbnail');
    },
    mappedImage() {
      if (!this.thumbnail) return null;
      return {
        width: this.thumbnail.width,
        height: this.thumbnail.height,
        alt: '',
        src: this.thumbnail.src || this.thumbnail.url,
        class: 'lwt-image-hover__image'
      };
    },
    titleClasses() {
      const classes = [
        'link-card__title'
      ];
      switch (this.$parent.currentStyle) {
        case 'feature':
          classes.push('h2');
          break;
        case 'simple':
          classes.push('h6');
          break;
        default:
          classes.push('h4');
      }
      return classes;
    }
  },
  methods: {
    truncateString(str, num) {
      if (num && str.length > num) {
        return str.substring(0, num) + '...';
      } else {
        return str;
      }
    },
    handleCardClick() {
      this.$refs['card-link'].click();
    }
  },
  mounted() {
    let offset = 0;

    if (this.$parent.currentPage > 1) {
      offset = (this.$parent.currentPage - 1) * this.layout.per_page;
    }

    setTimeout(() => {
      this.animate = true;
    }, (this.index - offset) * 300);

    this.$el.addEventListener('focusin', event => {
      this.animate = true;
    })
  }
}
</script>
