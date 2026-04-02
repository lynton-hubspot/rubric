import filterChildren from '../../_fields/utility/filterChildren.mjs';
import Field from '../../_fields/Field.mjs';
import flatChildren from '../../_fields/utility/flatChildren.mjs';
import inheritedValue from '../utility/inheritedValue.mjs';

const defaultBackgroundContent = {
  background_color: {},
  background_color_hover: {},
  background_color_focus: {},
  background_color_error: {},
  inherit: {
    background_color: null,
    background_color_hover: null,
    background_color_focus: null,
    background_color_error: null
  }
};

const Background = (options = {}, content = {}) => {
  const {
    name = 'background',
    label = 'Background',
    exclude = [],
    path = [],
    visibility = {},
    flat = false,
    box_type = "normal"
  } = options;

  const {
    background_color,
    background_color_hover,
    background_color_focus,
    background_color_error,
    inherit
  } = {
    ...defaultBackgroundContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  let children = [
    {
      name: 'background_color',
      label: 'Color',
      type: 'color',
      default: background_color,
      ...inheritedValue(inherit.background_color)
    }
  ];

  if (box_type == "hover") {
    children = [
      ...children,
    {
      name: 'background_color_hover',
      label: 'Color (Hover)',
      type: 'color',
      default: background_color_hover,
      ...inheritedValue(inherit.background_color_hover)
    }
    ]
  }

  if (box_type == "field") {
    children = [
      ...children,
      {
        name: 'background_color_focus',
        label: 'Color (Focus)',
        type: 'color',
        default: background_color_focus,
        ...inheritedValue(inherit.background_color_focus)
      },
      {
        name: 'background_color_error',
        label: 'Color (Error)',
        type: 'color',
        default: background_color_error,
        ...inheritedValue(inherit.background_color_error)
      }
    ]
  }

  if (box_type == "tab") {
    children = [
      ...children,
      {
        name: 'background_color_hover',
        label: 'Color (Active)',
        type: 'color',
        default: background_color_hover,
        ...inheritedValue(inherit.background_color_hover)
      }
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

export default Background;
