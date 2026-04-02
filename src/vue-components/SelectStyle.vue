<template>
  <button @click="handleToggleClick()" :class="classes">
    <span class="screen-reader-text">View as a {{ value }}</span>
    <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18.601 18.601" v-if="value == 'grid'">
      <g transform="translate(0 0)">
        <path d="M4.5,4.5h7.234v7.234H4.5Z" transform="translate(-4.5 -4.5)" fill="var(--filter-style-color-hover, var(--filter-style-color))"/>
        <path d="M21,4.5h7.234v7.234H21Z" transform="translate(-9.633 -4.5)" fill="var(--filter-style-color-hover, var(--filter-style-color))"/>
        <path d="M21,21h7.234v7.234H21Z" transform="translate(-9.633 -9.633)" fill="var(--filter-style-color-hover, var(--filter-style-color))"/>
        <path d="M4.5,21h7.234v7.234H4.5Z" transform="translate(-4.5 -9.633)" fill="var(--filter-style-color-hover, var(--filter-style-color))"/>
      </g>
    </svg>

    <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24.801 20.151" v-if="value == 'list'">
      <path d="M2.325,3.375A2.325,2.325,0,1,0,4.65,5.7,2.325,2.325,0,0,0,2.325,3.375Zm0,7.75A2.325,2.325,0,1,0,4.65,13.45,2.325,2.325,0,0,0,2.325,11.125Zm0,7.75A2.325,2.325,0,1,0,4.65,21.2,2.325,2.325,0,0,0,2.325,18.876Zm21.7.775H8.525a.775.775,0,0,0-.775.775v1.55a.775.775,0,0,0,.775.775h15.5a.775.775,0,0,0,.775-.775v-1.55A.775.775,0,0,0,24.026,19.651Zm0-15.5H8.525a.775.775,0,0,0-.775.775v1.55a.775.775,0,0,0,.775.775h15.5a.775.775,0,0,0,.775-.775V4.925A.775.775,0,0,0,24.026,4.15Zm0,7.75H8.525a.775.775,0,0,0-.775.775v1.55A.775.775,0,0,0,8.525,15h15.5a.775.775,0,0,0,.775-.775v-1.55A.775.775,0,0,0,24.026,11.9Z" transform="translate(0 -3.375)" fill="var(--filter-style-color-hover, var(--filter-style-color))"/>
    </svg>
  </button>
</template>

<script>
  export default {
    props: {
      id: {
        type: String,
        required: true
      },
      value: {
        type: String,
        required: true
      },
      currentStyle: {
        type: String,
        required: true
      }
    },
    computed: {
      classes() {
        return {
          'lwt-filters__item': true,
          'lwt-filters__item--style': true,
          'lwt-filters__item--active': this.currentStyle == this.value
        }
      }
    },
    methods: {
      handleToggleClick() {
        this.$emit('change-style', this.value);
      }
    }
  }
</script>
