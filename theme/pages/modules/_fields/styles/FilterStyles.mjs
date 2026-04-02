import Field from "../Field.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import Font from "./Font.mjs";
import IconStyles from "./IconStyles.mjs";
import BoxStyles from "./BoxStyles.mjs";
import Scrollbar from "./Scrollbar.mjs";

const defaultFilterStyles = {
  filter_icon: {},
  filter_label: {},
  filter_placeholder: {},
  style_toggles: {}
}

const FilterStyles = (options = {}, content = {}) => {
  const {
    name = 'filters',
    label = 'Filters',
    exclude = [],
    path = ['styles'],
    visibility = {},
    flat = false
  } = options

  const {
    filter_icon,
    filter_label,
    filter_placeholder,
    style_toggles
  } = {
    ...defaultFilterStyles,
    ...content
  }

  const childPath = flat ? path : [...path, name];

  const children = [
    IconStyles({
      name: 'filter_icon',
      label: 'Filter Icon',
      path: [...childPath],
      box_type: 'normal'
    }, filter_icon),
    Font({
      name: 'filter_label',
      label: 'Filter Label',
      path: [...childPath],
      exclude: ['dark_mode','margin']
    }, filter_label),
    Font({
      name: 'filter_placeholder',
      label: 'Filter Placeholder',
      path: [...childPath],
      exclude: ['dark_mode','margin']
    }, filter_placeholder),
    {
      name: 'filter_dropdown',
      label: 'Filter Dropdown',
      path: [...childPath],
      type: 'group',
      children: [
        ...Font({
          name: 'filter_dropdown_label',
          flat: true,
          exclude: ['dark_mode','margin'],
          path: [...childPath]
        }),
        {
          name: 'filter_option_active',
          label: 'Option Active Background Color',
          type: 'color',
          path: [...childPath]
        },
        {
          name: 'filter_option_focus',
          label: 'Option Focus Background Color',
          type: 'color',
          path: [...childPath]
        },
        Scrollbar({
          name: 'filter_dropdown_scrollbar',
          path: [...childPath, 'filter_dropdown']
        }),
        ...BoxStyles({
          name: 'filter_dropdown_box',
          flat: true
        })
      ]
    }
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

export default FilterStyles;