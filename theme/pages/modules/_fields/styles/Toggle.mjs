import filterChildren from '../utility/filterChildren.mjs';
import Field from '../Field.mjs';
import flatChildren from '../utility/flatChildren.mjs';
import Font from './Font.mjs';
import Borders from './Borders.mjs';

const defaultToggleContent = {
  hide_icon: false,
  width: null,
  height: null,
  thickness: null,
  color: {},
  color_hover: {},
  font: {},
  background_color: {},
  background_color_hover: {},
  borders: {},
  spacing: {},
  inherit: {
    color: null,
    color_hover: null,
    font: {},
    background_color: null,
    background_color_hover: null,
    borders: {},
    spacing: {}
  }
};

const Toggle = (options = {}, content = {}) => {
  const {
    name = 'toggle',
    label = 'Toggle',
    exclude = [],
    path = [],
    visibility = {},
    flat = false
  } = options;

  const {
    hide_icon,
    width,
    height,
    thickness,
    color,
    color_hover,
    font,
    background_color,
    background_color_hover,
    borders,
    spacing,
    inherit
  } = {
    ...defaultToggleContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  const children = [
    {
      name: 'hide_icon',
      label: 'Show Only Label',
      type: 'boolean',
      default: hide_icon
    },
    {
      name: 'icon',
      label: 'Icon',
      type: 'group',
      children: [
        {
          name: 'width',
          label: 'Width',
          type: 'number',
          suffix: 'px',
          display_width: 'half_width',
          default: width
        },
        {
          name: 'height',
          label: 'Height',
          type: 'number',
          suffix: 'px',
          display_width: 'half_width',
          default: height
        },
        {
          name: 'thickness',
          label: 'Thickness',
          type: 'number',
          suffix: 'px',
          help_text: 'The width of the lines in the icon.',
          default: thickness
        },
        {
          name: 'color',
          label: 'Color',
          type: 'color',
          default: null,
          visibility: {
            hidden_subfields: {
              opacity: true
            }
          },
          default: color,
          inerhited: {
            default_value_path: inherit.color
          }
        },
        {
          name: 'color_hover',
          label: 'Color (Hover)',
          type: 'color',
          default: null,
          visibility: {
            hidden_subfields: {
              opacity: true
            }
          },
          default: color_hover,
          inerhited: {
            default_value_path: inherit.color_hover
          }
        }
      ],
      visibility: {
        controlling_field_path: childPath + '.hide_icon',
        controlling_value_regex: false,
        operator: "EQUAL"
      }
    },
    Font({
      label: 'Label',
      exclude: ['semantic_heading_level','text_alignment','dark_mode'],
      path: [childPath]
    }, font),
    {
      name: 'background',
      label: 'Background',
      type: 'group',
      children: [
        {
          name: 'color',
          label: 'Color',
          type: 'color',
          default: background_color,
          inerhited: {
            default_value_path: inherit.background_color
          }
        },
        {
          name: 'color_hover',
          label: 'Color (Hover)',
          type: 'color',
          default: background_color_hover,
          inerhited: {
            default_value_path: inherit.background_color_hover
          }
        }
      ]
    },
    Borders({
      path: [childPath]
    }, borders),
    {
      name: 'spacing',
      label: 'Spacing',
      type: 'spacing',
      default: spacing
    }
  ];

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

export default Toggle;
export {
  defaultToggleContent,
};
