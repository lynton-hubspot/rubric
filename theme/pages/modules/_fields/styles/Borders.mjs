import filterChildren from '../../_fields/utility/filterChildren.mjs';
import Field from '../../_fields/Field.mjs';
import flatChildren from '../../_fields/utility/flatChildren.mjs';
import inheritedValue from '../utility/inheritedValue.mjs';

const defaultBordersContent = {
  style: {},
  hover: {},
  focus: {},
  error: {},
  radius: null,
  custom_sides: false,
  inherit: {
    style: null,
    hover: null,
    focus: null,
    radius: null
  }
};

const Borders = (options = {}, content = {}) => {
  const {
    name = 'borders',
    label = 'Border',
    exclude = [],
    path = [],
    visibility = {},
    flat = false,
    box_type = "normal"
  } = options;

  const {
    style,
    hover,
    focus,
    error,
    radius,
    custom_sides,
    inherit
  } = {
    ...defaultBordersContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  let children = [
    {
      name: 'border_style',
      label: 'Border',
      type: 'border',
      allow_custom_border_sides: custom_sides,
      default: style,
      ...inheritedValue(inherit.style, 'props')
    },
    {
      name: 'radius',
      label: 'Radius',
      type: 'number',
      min: 0,
      max: null,
      suffix: 'px',
      step: 1,
      default: radius,
      ...inheritedValue(inherit.radius)
    }
  ];

  if (box_type == "hover") {
    children = [
      {
        name: 'border_style',
        label: 'Border',
        type: 'border',
        allow_custom_border_sides: custom_sides,
        default: style,
        ...inheritedValue(inherit.style, 'props')
      },
      {
        name: 'border_color_hover',
        label: 'Color (Hover)',
        type: 'color',
        default: hover,
        ...inheritedValue(inherit.hover)
      },
      {
        name: 'radius',
        label: 'Radius',
        type: 'number',
        min: 0,
        max: null,
        suffix: 'px',
        step: 1,
        default: radius,
        ...inheritedValue(inherit.radius)
      }
    ];
  }

  if (box_type == "field") {
    children = [
      {
        name: 'border_style',
        label: 'Border',
        type: 'border',
        allow_custom_border_sides: custom_sides,
        default: style,
        ...inheritedValue(inherit.style, 'props')
      },
      {
        name: 'border_color_focus',
        label: 'Color (Focus)',
        type: 'color',
        default: focus,
        ...inheritedValue(inherit.focus)
      },
      {
        name: 'border_color_error',
        label: 'Color (Error)',
        type: 'color',
        default: error,
        ...inheritedValue(inherit.error)
      },
      {
        name: 'radius',
        label: 'Radius',
        type: 'number',
        min: 0,
        max: null,
        suffix: 'px',
        step: 1,
        default: radius,
        ...inheritedValue(inherit.radius)
      }
    ];
  }

  if (box_type == "tab") {
    children = [
      {
        name: 'border_style',
        label: 'Border',
        type: 'border',
        allow_custom_border_sides: custom_sides,
        default: style,
        ...inheritedValue(inherit.style, 'props')
      },
      {
        name: 'border_color_hover',
        label: 'Color (Active)',
        type: 'color',
        default: hover,
        ...inheritedValue(inherit.hover)
      },
      {
        name: 'radius',
        label: 'Radius',
        type: 'number',
        min: 0,
        max: null,
        suffix: 'px',
        step: 1,
        default: radius,
        ...inheritedValue(inherit.radius)
      }
    ];
  }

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
  );
};

export default Borders;
