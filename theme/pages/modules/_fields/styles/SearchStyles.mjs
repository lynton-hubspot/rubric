import Field from "../Field.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import Font from "./Font.mjs";
import IconStyles from "./IconStyles.mjs";
import BoxStyles from "./BoxStyles.mjs";
import fieldVisibility from '../utility/visibility.mjs';
import FilterStyles from './FilterStyles.mjs';

const defaultSearchStyles = {
  type: 'bar',
  submit_icon: {},
  toggle_icon: {},
  close_icon: {},
  placeholder: {},
  input: {},
  box_styles: {}
}

const SearchStyles = (options = {}, content = {}) => {
  const {
    name = 'search',
    label = 'Search',
    exclude = [],
    path = ['styles'],
    visibility = {},
    flat = false,
    searchType = 'normal'
  } = options

  const {
    type,
    submit_icon,
    toggle_icon,
    close_icon,
    placeholder,
    input,
    box_styles
  } = {
    ...defaultSearchStyles,
    ...content
  }

  let choices = ['Bar','Toggle','Toggle Overlay','Box'];
  let filterStyles = [];

  const childPath = flat ? path : [...path, name];

  if (searchType === 'listing') {
    choices = ['Bar','Toggle Overlay','Box'];
    filterStyles = [
      ...FilterStyles({
        path: childPath,
        exclude: ['filter_icon', 'filter_label', 'filter_placeholder'],
        flat: true,
        ...fieldVisibility('styles.search.search_type','EQUAL','toggle-overlay')
      })
    ]
  }

  const children = [
    {
      name: 'search_type',
      label: 'Type',
      type: 'choice',
      choices: choices,
      default: type
    },
    IconStyles({
      name: 'submit_icon',
      label: 'Submit Icon',
      path: childPath,
    }, submit_icon),
    IconStyles({
      name: 'toggle_icon',
      label: 'Toggle Icon',
      path: childPath,
      ...fieldVisibility('styles.search.search_type','MATCHES_REGEX','toggle|toggle-overlay')
    }, toggle_icon),
    IconStyles({
      name: 'close_icon',
      label: 'Close Icon',
      path: childPath,
      ...fieldVisibility('styles.search.search_type','EQUAL','toggle-overlay')
    }, close_icon),
    Font({
      name: 'placeholder',
      label: 'Placeholder Text',
      exclude: ['dark_mode','margin'],
      path: childPath
    }, placeholder),
    Font({
      name: 'input',
      label: 'Input Text',
      exclude: ['dark_mode','margin'],
      path: childPath
    }, input),
    ...filterStyles,
    ...BoxStyles({
      flat: true,
      path: childPath,
      exclude: ['box_shadow','border_color_error','background_color_error'],
      box_type: "field"
    }, box_styles)
  ]

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field(
    {
      name,
      path,
      label,
      type: 'group',
      visibility,
      children: filterChildren(children, exclude)
    }
  )
}

export default SearchStyles;