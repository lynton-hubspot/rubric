import Field from "../Field.mjs";

const visuallyHiddenText = "This element does not display visually.";
const globalStrings = {
  NoResults: {
    name: "no_results_message",
    label: "No Results Message",
    type: "richtext",
    default: "<p>No results found.</p>",
  },
  ViewAll: {
    name: "view_all_label",
    label: "View All Label",
    default: "View All",
  },
  ClearSingleFilter: {
    name: 'clear_single_filter_label',
    label: 'Clear Filter Label',
    default: "Clear Filter"
  },
  ClearFilters: {
    name: 'clear_filters_label',
    label: 'Clear All Filters Label',
    default: "Clear All Filters"
  },
  SearchLabel: {
    name: "search_label",
    label: "Search Label",
    inline_help_text: visuallyHiddenText,
    default: "Search",
  },
  SearchPlaceholder: {
    name: "search_placeholder",
    label: "Search Placeholder",
    required: false,
    default: "Search"
  },
  SearchToggle: {
    name: 'search_toggle',
    label: 'Search Toggle',
    inline_help_text: visuallyHiddenText + " Only used for the <strong>Toggle</strong> type search.",
    default: 'Toggle search'
  },
  SearchSubmit: {
    name: 'search_submit',
    label: 'Search Submit',
    inline_help_text: visuallyHiddenText,
    default: 'Submit Search'
  },
  NextPage: {
    name: "next_page_label",
    label: "Next Page Label",
    default: "Next Page",
    inline_help_text: visuallyHiddenText,
  },
  PreviousPage: {
    name: "previous_page_label",
    label: "Previous Page Label",
    default: "Previous Page",
    inline_help_text: visuallyHiddenText,
  },
  LoadMore: {
    name: "load_more_label",
    label: "Load More Label",
    default: "Load More",
  },
  Slider: {
    name: 'slider_label',
    label: 'Slider Label',
    inline_help_text: visuallyHiddenText,
    default: 'Slider'
  },
  PreviousSlide: {
    name: "slide_previous",
    label: "Previous Arrow Label",
    inline_help_text: visuallyHiddenText,
    default: 'Previous slide'
  },
  NextSlide: {
    name: "slide_next",
    label: "Next Arrow Label",
    inline_help_text: visuallyHiddenText,
    default: 'Next slide'
  },
  FirstSlide: {
    name: "slide_first",
    label: "First Arrow Label",
    inline_help_text: "Aria label for the prev/next button when navigating to the first slide. " + visuallyHiddenText,
    default: "Go to first slide"
  },
  LastSlide: {
    name: "slide_last",
    label: "Last Arrow Label",
    inline_help_text: "Aria label for the prev/next button when navigating to the last slide. " + visuallyHiddenText,
    default: "Go to last slide"
  },
  PaginationLabel: {
    name: 'slide_pagination',
    label: 'Slide Pagination Label',
    inline_help_text: visuallyHiddenText,
    default: "Select a slide to show"
  },
  SlideNum: {
    name: "slide_num",
    label: "Slide Pagination Dot Label",
    inline_help_text: "Use %s to dictate where to input the slide number. " + visuallyHiddenText,
    default: "Go to slide %s"
  },
  PageNum: {
    name: "slide_page",
    label: "Slide Page Pagination Dot Label",
    inline_help_text: "Use %s to dictate where to input the page number. Dots are set as pages when a slider is set to show more than one item at a time. " + visuallyHiddenText,
    default: "Go to page %s"
  },
  CurrencyLocale: {
    name: 'currency_locale',
    label: 'Currency Locale',
    inline_help_text: 'Use a <a href="https://www.techonthenet.com/js/language_tags.php">BCP-47 language tag</a>.',
    default: 'en-US'
  },
  CurrencyCode: {
    name: 'currency_code',
    label: 'Currency Code',
    inline_help_text: 'Use an <a href="https://en.wikipedia.org/wiki/ISO_4217#List_of_ISO_4217_currency_codes">ISO 4217 currency code</a>.',
    default: 'USD'
  },
  ReadTime: {
    name: 'read_time_text',
    label: 'Read Time Text',
    inline_help_text: 'Use % to indicate where the dynamically generated number should be placed within the text.',
    default: '% min read',
  },
  DateFormat: {
    name: 'date_format',
    label: 'Date Format',
    inline_help_text: 'Must be a pattern following <a href="https://unicode.org/reports/tr35/tr35-dates.html#Date_Format_Patterns">Unicode LDML</a>.',
    default: 'yyyy-MM-dd'
  },
  MonthFormat: {
    name: 'month_format',
    label: 'Month Format',
    inline_help_text: 'Must be a pattern following <a href="https://unicode.org/reports/tr35/tr35-dates.html#Date_Format_Patterns">Unicode LDML</a>.',
    default: 'MMM'
  },
  DayFormat: {
    name: 'day_format',
    label: 'Day Format',
    inline_help_text: 'Must be a pattern following <a href="https://unicode.org/reports/tr35/tr35-dates.html#Date_Format_Patterns">Unicode LDML</a>.',
    default: 'd'
  },
  Pagination: {
    name: 'pagination',
    label: 'Pagination Label',
    inline_help_text: visuallyHiddenText,
    default: 'Listing Pagination'
  },
  PaginationPrevious: {
    name: 'page_previous',
    label: 'Pagination Previous Label',
    inline_help_text: visuallyHiddenText,
    default: 'Go to previous page'
  },
  PaginationNext: {
    name: 'page_next',
    label: 'Pagination Next Label',
    inline_help_text: visuallyHiddenText,
    default: 'Go to next page'
  },
  PaginationX: {
    name: 'pagex',
    label: 'Pagination Numbers Label',
    inline_help_text: "%s is the variable used to input the number of the page. " + visuallyHiddenText,
    default: 'Go to page %s'
  },
  PaginationCurrent: {
    name: 'page_current',
    label: 'Pagination Current Page Number Label',
    inline_help_text: "%s is the variable used to input the number of the page. " + visuallyHiddenText,
    default: 'Current Page, Page %s'
  },
  StatusLoading: {
    name: 'status_loading',
    label: 'Loading Message',
    inline_help_text: 'This text is what screen readers will hear while posts are loading. Visually a dot loader will display.',
    default: 'Loading...'
  },
  StatusEnd: {
    name: 'status_end',
    label: 'End of Content Message',
    inline_help_text: 'Message that appears when user has reached the end of the content.',
    default: 'End of Content'
  },
  StatusError: {
    name: 'status_error',
    label: 'Error Message',
    default: 'An error has occurred.'
  },
  StatusNoResults: {
    name: 'status_no_results',
    label: 'No Results Message',
    inline_help_text: 'Message that appears if the selected filters or search returns 0 matches.',
    default: 'There are no items matching the selected filters.'
  }
};

const Strings = (strings = [], name = 'strings', label = 'Strings', path = [], visibility = {}) => {
  const children = strings.map(string => {
    if (typeof string === 'string') {
      return globalStrings[string];
    }
    return string;
  }).map(string => {
    return {
      type: 'text',
      required: true,
      ...string,
    };
  });
  return Field(
    {
      name,
      path,
      label,
      type: 'group',
      children,
      visibility
    },
  );
};

export default Strings;
export {
  globalStrings,
};
