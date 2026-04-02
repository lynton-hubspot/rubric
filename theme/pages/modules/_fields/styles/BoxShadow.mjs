import filterChildren from '../../_fields/utility/filterChildren.mjs';
import Field from '../../_fields/Field.mjs';
import flatChildren from '../../_fields/utility/flatChildren.mjs';
import inheritedValue from '../utility/inheritedValue.mjs';

const defaultBoxShadowContent = {
  animate: 'none',
  color: {},
  offset_x: null,
  offset_y: null,
  blur: null,
  spread: null,
  inherit: {
    color: null,
    offset_x: null,
    offset_y: null,
    blur: null,
    spread: null
  }
};

const BoxShadow = (options = {}, content = {}) => {
  const {
    name = 'box_shadow',
    label = 'Box Shadow',
    exclude = [],
    path = [],
    visibility = {},
    flat = false,
    box_type = "normal"
  } = options;

  const {
    animate,
    color,
    offset_x,
    offset_y,
    blur,
    spread,
    inherit
  } = {
    ...defaultBoxShadowContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  let children = [
    {
      name: 'color',
      label: 'Color',
      type: 'color',
      default: {
        opacity: 10
      },
      default: color,
      ...inheritedValue(inherit.color)
    },
    {
      name: 'offset_x',
      label: 'Offset X',
      type: 'number',
      display_width: 'half_width',
      min: null,
      max: null,
      suffix: 'px',
      step: 1,
      default: offset_x,
      ...inheritedValue(inherit.offset_x)
    },
    {
      name: 'offset_y',
      label: 'Offset Y',
      type: 'number',
      display_width: 'half_width',
      min: null,
      max: null,
      suffix: 'px',
      step: 1,
      default: offset_y,
      ...inheritedValue(inherit.offset_y)
    },
    {
      name: 'blur',
      label: 'Blur',
      type: 'number',
      display_width: 'half_width',
      min: 0,
      max: null,
      suffix: 'px',
      step: 1,
      default: blur,
      ...inheritedValue(inherit.blur)
    },
    {
      name: 'spread',
      label: 'Spread',
      type: 'number',
      display_width: 'half_width',
      min: 0,
      max: null,
      suffix: 'px',
      step: 1,
      default: spread,
      ...inheritedValue(inherit.spread)
    }
  ];

  if (box_type == "hover") {
    children = [
      {
        name: 'animate',
        label: 'Animate',
        type: 'choice',
        choices: ['None','Animate In','Animate Out'],
        display: 'radio',
        default: animate
      },
      ...children
    ]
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

export default BoxShadow;
