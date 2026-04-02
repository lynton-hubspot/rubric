import Field from "../Field.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import DarkMode from "./DarkMode.mjs";
import BoxStyles from "./BoxStyles.mjs";

const defaultSliderStylesContent = {
  remove_disabled: false,
  arrow_position: 'outside',
  arrow_size: null,
  arrow_size_mobile: null,
  arrow_color: {},
  arrow_color_hover: {},
  arrow_box_styles: {},
  pagination_spacing: null,
  pagination_height: null,
  pagination_width: null,
  pagination_height_active: null,
  pagination_width_active: null,
  pagination_box_styles: {},
  slides_max_width: null,
  slides_box_styles: {}
};

const SliderStyles = (options = {}, content = {}) => {
  const {
    name = 'slider',
    label = 'Slider',
    exclude = [],
    path = ['styles'],
    visibility = {},
    flat = false,
    stylesTab = true,
  } = options;

  const {
    slides_max_width,
    slides_box_styles,
    remove_disabled,
    arrow_position,
    arrow_size,
    arrow_size_mobile,
    arrow_color,
    arrow_color_hover,
    arrow_box_styles,
    pagination_spacing,
    pagination_height,
    pagination_width,
    pagination_height_active,
    pagination_width_active,
    pagination_box_styles
  } = {
    ...defaultSliderStylesContent,
    ...content,
  };

  const childPath = flat ? path : [...path, name];

  const children = [
    Field({
      name: 'arrows',
      label: 'Arrows',
      type: 'group',
      children: [
        {
          name: 'remove_disabled_arrows',
          label: 'Remove Disabled Arrows',
          type: 'boolean',
          help_text: 'Arrows become disabled when there is no previous/next slide to navigate to.',
          default: remove_disabled
        },
        {
          name: 'position',
          label: 'Position',
          type: 'choice',
          required: true,
          choices: ['Outside', 'Inside'],
          default: arrow_position
        },
        {
          name: 'size',
          label: 'Size',
          type: 'number',
          min: 0,
          suffix: 'px',
          display_width: 'half_width',
          default: arrow_size
        },
        {
          name: 'size_mobile',
          label: 'Size (Mobile)',
          type: 'number',
          min: 0,
          suffix: 'px',
          display_width: 'half_width',
          default: arrow_size_mobile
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
          path: [...childPath, 'arrows'],
          exclude: ['box_shadow'],
          box_type: 'hover',
          flat: true
        }, arrow_box_styles)
      ]
    }),
    Field({
      name: 'pagination',
      label: 'Pagination',
      type: 'group',
      children: [
        {
          name: 'spacing',
          label: 'Space between dots',
          type: 'number',
          min: 0,
          suffix: 'px',
          default: pagination_spacing
        },
        {
          name: 'size',
          label: 'Dot Size',
          type: 'group',
          expanded: true,
          children: [
            {
              name: 'height',
              label: 'Height',
              type: 'number',
              min: 0,
              suffix: 'px',
              display_width: 'half_width',
              default: pagination_height
            },
            {
              name: 'width',
              label: 'Width',
              type: 'number',
              min: 0,
              suffix: 'px',
              display_width: 'half_width',
              default: pagination_width
            }
          ]
        },
        {
          name: 'size_active',
          label: 'Dot Size (Active)',
          type: 'group',
          expanded: true,
          children: [
            {
              name: 'height',
              label: 'Height',
              type: 'number',
              min: 0,
              suffix: 'px',
              display_width: 'half_width',
              default: pagination_height_active
            },
            {
              name: 'width',
              label: 'Width',
              type: 'number',
              min: 0,
              suffix: 'px',
              display_width: 'half_width',
              default: pagination_width_active
            }
          ]
        },
        ...BoxStyles({
          path: ['pagination'],
          exclude: ['spacing','box_shadow'],
          flat: true,
          box_type: 'tab'
        }, pagination_box_styles)
      ]
    }),
    Field({
      name: 'slides',
      label: 'Slides',
      type: 'group',
      children: [
        DarkMode(false, ['styles.slides']),
        {
          name: 'max_width',
          label: 'Max Width',
          type: 'number',
          min: 0,
          suffix: 'px',
          default: slides_max_width
        },
        ...BoxStyles({
          exclude: ['animate'],
          path: ['slides'],
          box_type: 'normal',
          flat: true
        }, slides_box_styles)
      ]
    })
  ];

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field({
    name,
    path,
    label,
    type: "group",
    visibility,
    children: filterChildren(children, exclude),
  });
};

export default SliderStyles;

export {
  defaultSliderStylesContent,
};
