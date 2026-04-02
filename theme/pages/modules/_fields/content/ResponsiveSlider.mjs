import Field from "../Field.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import responsiveFields from "../utility/responsiveFields.mjs";
import fieldVisibility from "../utility/visibility.mjs";

const defaultSliderSettings = {
  slider_label: 'Slider',
  carousel_type: 'loop',
  carousel_rewind: false,
  arrow_style: 'chevron',
  spacing: [100,60,30],
  per_page: [1,1,1],
  per_move: [1,1,1],
  show_arrows: [true,true,true],
  show_pagination: [true,true,true],
  show_overflow: [false,false,false],
  list_padding_left: null,
  list_padding_right: null
}

const ResponsiveSlider = (options = {}, content = {}) => {
  const {
    name = 'layout',
    label = 'Layout',
    exclude = [],
    path = [],
    visibility = {},
    occurrence = null,
    flat = false,
    expanded = true
  } = options

  const {
    slider_label,
    carousel_type,
    carousel_rewind,
    arrow_style,
    spacing,
    per_page,
    per_move,
    show_arrows,
    show_pagination,
    show_overflow,
    list_padding_left,
    list_padding_right
  } = {
    ...defaultSliderSettings,
    ...content
  }

  const childPath = flat ? path : [...path, name];

  const responsiveChildFields = (name, index) => {
    return [
      {
        name: 'per_page',
        label: 'Slides Per Page',
        type: 'number',
        inline_help_text: 'Set how many slides to show at a time.',
        min: 1,
        default: per_page[index]
      },
      {
        name: 'per_move',
        label: 'Slides Per Move',
        type: 'number',
        inline_help_text: 'Set how many slides to navigate at a time.',
        min: 1,
        default: per_move[index]
      },
      {
        name: 'spacing',
        label: 'Space between slides',
        type: 'number',
        inline_help_text: 'If showing more than one slide per page, set how much space should be between each slide.',
        min: 0,
        suffix: "px",
        default: spacing[index]
      },
      {
        name: 'show_arrows',
        label: 'Show Arrows?',
        type: 'boolean',
        default: show_arrows[index]
      },
      {
        name: 'show_pagination',
        label: 'Show Pagination Dots?',
        type: 'boolean',
        default: show_pagination[index]
      },
      {
        name: 'show_overflow',
        label: 'Show Overflow?',
        type: 'boolean',
        inline_help_text: 'If checked, the previous and next page will be visible on the outside edge of the slider.',
        default: show_overflow[index]
      },
      {
        name: 'list_padding',
        label: 'List Padding',
        type: 'group',
        inline_help_text: 'Used to partially show previous/next slides.',
        children: [
          {
            name: 'left',
            label: 'Left',
            type: 'number',
            suffix: 'px',
            display_width: 'half_width',
            default: list_padding_left
          },
          {
            name: 'right',
            label: 'Right',
            type: 'number',
            suffix: 'px',
            display_width: 'half_width',
            default: list_padding_right
          }
        ]
      }
    ]
  }

  const children = [
    {
      name: 'slider_label',
      label: 'Slider Label',
      type: 'text',
      inline_help_text: 'A label to for screen readers to describe the content of the slider. This element does not display visually.',
      default: slider_label
    },
    Field({
      name: 'carousel_type',
      label: 'Carousel Type',
      type: 'choice',
      choices: ['Loop','Slide','Fade'],
      default: carousel_type
    }),
    {
      name: 'carousel_rewind',
      label: 'Rewind?',
      type: 'boolean',
      inline_help_text: 'Determines whether to rewind the carousel when navigating past the last slide.',
      default: carousel_rewind,
      ...fieldVisibility(childPath ? [...childPath, 'carousel_type'].join('.') : 'carousel_type','NOT_EQUAL','loop')
    },
    Field({
      name: 'arrow_style',
      label: 'Arrow Style',
      type: 'choice',
      choices: ['Arrow','Chevron'],
      default: arrow_style
    }),
    ...responsiveFields(responsiveChildFields, visibility)
  ]

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field({
    name,
    path,
    label,
    type: "group",
    visibility,
    occurrence,
    expanded,
    children: filterChildren(children, exclude)
  })
};

export default ResponsiveSlider;