import filterChildren from "../utility/filterChildren.mjs";
import Field from "../Field.mjs";
import BoxStyles from "./BoxStyles.mjs";
import inheritedValue from "../utility/inheritedValue.mjs";

const defaultIcon = {
  size: null,
  color: {},
  color_hover: {},
  box_styles: null,
  inherit: {
    size: null,
    color: null,
    color_hover: null,
    box_styles: null
  }
};

const IconStyles = (options = {}, content = {}) => {
  const {
    name = 'icons',
    label = 'Icons',
    exclude = [],
    path = [],
    visibility = {},
    box_type = 'hover'
  } = options;

  const {
    size,
    color,
    color_hover,
    box_styles,
    inherit
  } = {
    ...defaultIcon,
    ...content
  };

  const childPath = [...path, name];

  let children = [
    {
      name: 'size',
      label: 'Size',
      type: 'number',
      min: 10,
      max: null,
      suffix: 'px',
      default: size,
      ...inheritedValue(inherit.size)
    },
    {
      name: 'color',
      label: 'Color',
      type: 'color',
      inline_help_text: 'Only affects non-custom, SVG icons.',
      default: color,
      ...inheritedValue(inherit.color)
    },
    {
      name: 'color_hover',
      label: 'Color (Hover)',
      type: 'color',
      inline_help_text: 'Only affects non-custom, SVG icons.',
      default: color_hover,
      ...inheritedValue(inherit.color_hover)
    },
    ...BoxStyles({
      path: childPath,
      exclude: ['box_shadow'],
      box_type: box_type,
      flat: true,
    }, box_styles)
  ];

  if (box_type != "hover") {
    children = children.slice(0, 3).concat(children.slice(3+1));
  }

  return Field(
    {
      name,
      path,
      label,
      type: "group",
      visibility,
      children: filterChildren(children, exclude),
    },
  )
};

export default IconStyles;
export {
  defaultIcon
};
