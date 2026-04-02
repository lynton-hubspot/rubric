<template>
  <div :class="classes">
    <label class="lwt-select-nav__toggle" @click="handleOnClick($event)" v-on:keyup.enter="handleOnClick($event)" tabindex="0">
      <span class="lwt-select-nav__label">
        <span v-html="icon" v-if="icon"></span> {{ label }}
      </span>
      <span class="lwt-select-nav__selected-option">
        {{ value || placeholder }}

        <input
          :value="value"
          :type="date_type == 'month' ? 'month' : 'date'"
          :min="date_min"
          :max="date_max"
          pattern="\d{4}-\d{2}-\d{2}"
          tabindex="-1"
          @change="handleOnChange($event)"
        />
      </span>

      <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="var(--filter-label-color, var(--h6-color))" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-chevron-down">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </label>
  </div>
</template>

<script>
export default {
  props: {
    id: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    icon: {
      type: String
    },
    label: {
      type: String,
      required: true
    },
    placeholder: {
      type: String
    },
    date_type: {
      type: String
    },
    date_min: {
      type: String
    },
    date_max: {
      type: String
    },
    labelId: {
      type: String
    },
    value: {
      type: [String, null]
    }
  },
  data() {
    return {
      active: false
    }
  },
  computed: {
    classes() {
      return {
        'lwt-select-nav': true,
        'lwt-select-nav--date': true,
        'lwt-select-nav--active': this.active
      }
    }
  },
  methods: {
    handleOnChange(event) {
      this.$emit('input', event.target.value);
    },
    handleOnClick(event) {
      const dateInput = event.target.parentElement.querySelector('input[type="date"],input[type="month"]');

      if (dateInput) {
        dateInput.showPicker();
      }
    }
  }
}
</script>
