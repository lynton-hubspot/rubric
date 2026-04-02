<template>
  <div :class="classes"
    @focusout="handleFocusOut"
    @keydown="handleKeydown"
  >
    <button class="lwt-select-nav__toggle"
      @click="handleToggleClick"
      :aria-controls="id"
      :aria-expanded="active"
      aria-haspopup="listbox"
      :aria-describedby="labelId"
      ref="toggle"
    >
      <span class="lwt-select-nav__label"><span v-html="icon" v-if="icon"></span> {{ label }}</span>

      <template v-if="!multiselect">
        <span class="lwt-select-nav__selected-option" v-if="selectedValueLabel">{{ selectedValueLabel }}</span>
        <span class="lwt-select-nav__selected-option" v-else>{{ placeholder }}</span>
      </template>

      <svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="var(--filter-label-color, var(--h6-color))" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-chevron-down">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>

    <div class="lwt-select-nav__options" ref="options">
      <ul role="listbox" :id="id">
        <li v-if="value && multiselect" class="lwt-select-nav__option" role="option">
          <button @click="handleViewAll" class="lwt-filters__item--reset">
            {{ strings.clear_single_filter_label }}
          </button>
        </li>

        <li v-if="value && !multiselect" class="lwt-select-nav__option">
          <button @click="handleViewAll">
            {{ placeholder }}
          </button>
        </li>

        <li
          v-for="option, index in mappedOptions"
          :key="index"
          :class="option.checked ? 'lwt-select-nav__option lwt-select-nav__option--active' : 'lwt-select-nav__option'"
          role="option"
          :aria-selected="option.checked || selectedValueLabel == option.value"
        >
          <label v-if="multiselect" :for="option.id">
            <input
              :id="option.id"
              type="checkbox"
              v-model="multiselectValue"
              :value="option.option"
              :checked="option.checked"
              :name="name" />
            <span>
              {{ option.value }}
            </span>
          </label>
          <button @click="handleOptionClick(option.option)" v-else>
            {{ option.value }}
          </button>
        </li>
      </ul>
    </div>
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
    labelId: {
      type: String
    },
    options: {
      type: Array
    },
    value: {
      type: [Object, Array, null]
    },
    multiselect: {
      type: Boolean,
      default: false
    },
    strings: {
      type: Object,
      default() {
        return {
          view_all: 'View All'
        }
      }
    }
  },
  data() {
    return {
      active: false,
      multiselectValue: []
    }
  },
  watch: {
    active(newActive) {
      if (newActive) {
        Vue.nextTick(() => {
          const focusable = window.themeUtility.getFocusable(this.$refs.options);
          focusable[0]?.focus();
        });
      }
    },
    multiselectValue(newValue) {
      if (!this.valuesEqual(newValue, this.value)) {
        this.$emit('input', newValue.length === 0 ? null : newValue);
      }
    },
    value(newValue) {
      if (this.multiselect && !this.valuesEqual(newValue, this.multiselectValue)) {
        if (newValue) {
          this.multiselectValue = [...newValue];
        } else {
          this.multiselectValue = [];
        }
      }
    }
  },
  computed: {
    mappedOptions() {
      return this.options.map((option, index) => {
        return {
          ...option,
          option,
          id: `${this.id}-${index}`,
          checked: this.multiselect && this.value && this.value.length > 0 ? !!this.value.find(value => value.value === option.value) : false
        }
      });
    },
    selectedValueLabel() {
      if (!this.value) return '';
      const value = this.multiselect ? [...this.value] : [this.value];
      return value.map(item => item.name).join(', ');
    },
    classes() {
      return {
        'lwt-select-nav': true,
        'lwt-select-nav--active': this.active
      }
    }
  },
  methods: {
    valuesEqual(a, b) {
      if (a === b) return true;
      if ((a === null && b !== null) || (a !== null && b === null)) return false;
      if (a.length !== b.length) return false;
      return a.filter(aItem => {
        return b.find(bItem => aItem.id === bItem.id);
      }).length === a.length;
    },
    handleToggleClick() {
      this.active = !this.active;
    },
    handleFocusOut() {
      requestAnimationFrame(() => {
        if (document.activeElement && this.$el !== document.activeElement && !this.$el.contains(document.activeElement) && !document.activeElement.contains(this.$el)) this.active = false;
      });
    },
    handleClickOutside($event) {
      if (!this.$el.contains($event.target)) this.active = false;
    },
    handleOptionClick(option) {
      this.$emit('input', option);
      this.active = false;
      this.$refs.toggle.focus();
    },
    handleViewAll() {
      this.$emit('input', null);
      this.active = false;
      this.$refs.toggle.focus();
    },
    handleKeydown($event) {
      if (!this.active) return;
      switch ($event.code) {
        case 'ArrowDown':
        case 'ArrowUp':
          $event.preventDefault();
          const buttons = this.$refs.options.querySelectorAll('button, input');
          const currentFocusedIndex = [...buttons].indexOf(document.activeElement);
          const direction = $event.code === 'ArrowUp' ? -1 : 1;
          let newIndex = currentFocusedIndex + direction;
          if (newIndex < 0) newIndex = buttons.length - 1;
          if (newIndex > buttons.length - 1) newIndex = 0;
          buttons[newIndex].focus();
          return;
        case 'Escape':
          this.active = false;
          this.$refs.toggle.focus();
          return;
      }
    }
  },
  mounted() {
    if (this.multiselect && this.value) {
      this.multiselectValue = [...this.value];
    }
    window.addEventListener('click', this.handleClickOutside);
  },
  destroyed() {
    window.removeEventListener('click', this.handleClickOutside);
  }
}
</script>
