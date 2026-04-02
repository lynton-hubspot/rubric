<template>
  <span class="hs-cta-wrapper" :id="wrapperId">
    <span :class="elClasses" :id="elId">
      <!--[if lte IE 8]><div id="hs-cta-ie-element"></div><![endif]-->
      <a :href="placeholderUrl">
        <img class="hs-cta-img"
          :id="placeholderId"
          style="border-width:0px;"
          :src="placeholderSrc"
          :alt="text">
      </a>
    </span>
  </span>
</template>

<script>
export default {
  props: {
    ctaId: {
      required: true,
      type: String
    },
    text: {
      type: String
    }
  },
  data() {
    return {
      portalId: window.themeVars.portalId
    }
  },
  computed: {
    wrapperId() {
      return `hs-cta-wrapper-${this.ctaId}`;
    },
    elClasses() {
      return `hs-cta-node hs-cta-${this.ctaId}`;
    },
    elId() {
      return `hs-cta-${this.ctaId}`;
    },
    placeholderUrl() {
      return `https://cta-redirect.hubspot.com/cta/redirect/${this.portalId}/${this.ctaId}`;
    },
    placeholderSrc() {
      return `https://no-cache.hubspot.com/cta/default/${this.portalId}/${this.ctaId}.png`;
    },
    placeholderId() {
      return `hs-cta-img-${this.ctaId}`;
    }
  },
  methods: {
    init() {
      hbspt.cta._relativeUrls = true;
      hbspt.cta.load(this.portalId, this.ctaId, {});
    }
  },
  mounted() {
    if (hbspt?.cta) {
      this.init();
    } else {
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.src = '/hs/cta/cta/current.js';
      script.onload = this.init;
    }
  }
}
</script>
