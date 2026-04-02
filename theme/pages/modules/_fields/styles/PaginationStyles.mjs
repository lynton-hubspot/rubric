import Field from "../Field.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import Font from "./Font.mjs";
import BoxStyles from "./BoxStyles.mjs";

const defaultPaginationStyles = {
  arrow_size: null,
  arrow_color: null,
  arrow_color_hover: null,
  arrow_box_styles: {},
  number_font: {},
  number_spacing: null,
  pagination_box_styles: {}
}

const PaginationStyles = (options = {}, content = {}) => {
  const {
    name = 'pagination',
    label = 'Pagination',
    exclude = [],
    path = ['styles'],
    visibility = {},
    flat = false
  } = options

  const {
    arrow_size,
    arrow_color,
    arrow_color_hover,
    arrow_box_styles,
    number_font,
    number_spacing,
    pagination_box_styles
  } = {
    ...defaultPaginationStyles,
    ...content
  }

  const childPath = flat ? path : [...path, name];

  const children = [
    Field({
      name: 'arrows',
      label: 'Arrows',
      type: 'group',
      path: childPath,
      children: [
        {
          name: 'size',
          label: 'Size',
          type: 'number',
          min: 0,
          default: arrow_size
        },
        {
          name: 'color',
          label: 'Color',
          type: 'color',
          default: arrow_color
        },
        {
          name: 'color_hover',
          label: 'Color (Hover)',
          type: 'color',
          default: arrow_color_hover
        },
        ...BoxStyles({
          flat: true,
          box_type: 'hover',
          exclude: ['box_shadow'],
          path: ['arrows']
        }, arrow_box_styles)
      ]
    }),
    Field({
      name: 'numbers',
      label: 'Numbers',
      type: 'group',
      path: childPath,
      children: [
        Font({
          name: 'default',
          label: 'Default',
          exclude: ['dark_mode','margin','text_transform'],
          hover: true,
          path: ['numbers']
        }, number_font),
        Font({
          name: 'current',
          label: 'Current Page',
          exclude: ['dark_mode','margin','text_transform'],
          path: ['numbers']
        }, number_font),
        {
          name: 'spacing',
          label: 'Spacing',
          type: 'number',
          min: 0,
          suffix: 'px',
          default: number_spacing
        }
      ]
    }),
    ...BoxStyles({
      flat: true,
      exclude: ['box_shadow'],
      path: childPath
    }, pagination_box_styles)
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

export default PaginationStyles;