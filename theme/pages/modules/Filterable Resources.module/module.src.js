document.querySelectorAll('.resource-listing').forEach(el => {
  new Vue({
    el,
    mixins: [
      window.resourceListingMixins[el.dataset.name]
    ],
    components: {
      ResourceListing: window.ResourceListing.default
    },
    data: {
      name: el.dataset.name
    },
    template: `
      <ResourceListing
        :name="name"
        :resources="resources"
        :filters="filters"
        :styles="styles"
        :strings="strings"
        :layout="layout"
        :search="search"
        :listing_styles="listing_styles"
        :list_style="list_style"
      />
    `
  });
});