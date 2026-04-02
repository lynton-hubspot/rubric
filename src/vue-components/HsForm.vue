<template>
  <div class="hs-form"
    :id="htmlId"></div>
</template>

<script>
export default {
  props: {
    hsId: {
      type: String,
      required: true
    },
    pageId: Number,
    instanceId: {
      type: String,
      required: true
    }
  },
  computed: {
    htmlId() {
      return `hs-form-${this.hsId}`;
    }
  },
  methods: {
    handleFormEvents(event) {
      if (event.data.type === 'hsFormCallback' && event.data.id === this.hsId) {
        // Via https://stackoverflow.com/a/63116134
        const kebabize = str => {
          return str.split('').map((letter, idx) => {
            return letter.toUpperCase() === letter
              ? `${idx !== 0 ? '-' : ''}${letter.toLowerCase()}`
              : letter;
          }).join('');
        }
        const eventName = kebabize(event.data.eventName.replace('on', ''));
        this.$emit(eventName, event.data.data);
      }
    }
  },
  mounted() {
    const args = {
      portalId: window.themeVars.portalId,
      formId: this.hsId,
      pageId: this.pageId,
      target: '#' + this.htmlId,
      formInstanceId: this.instanceId,
      css: ''
    };

    if (typeof hbspt === 'undefined' || typeof hbspt.forms === 'undefined') {
      window.addEventListener('DOMContentLoaded', () => {
        hbspt.forms.create(args);
      });
    } else {
      hbspt.forms.create(args);
    }

    window.addEventListener('message', this.handleFormEvents);
  },
  destroyed() {
    window.removeEventListener('message', this.handleFormEvents);
  }
}
</script>
