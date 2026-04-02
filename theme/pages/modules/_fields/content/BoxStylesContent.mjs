import filterChildren from '../../_fields/utility/filterChildren.mjs';
import Field from '../../_fields/Field.mjs';
import flatChildren from '../../_fields/utility/flatChildren.mjs';
import BoxShadow from '../styles/BoxShadow.mjs';
import visibilityAdvanced from '../utility/visibilityAdvanced.mjs';

const defaultBoxStylesContent = {
  borders: {
    style: null,
    color: {},
    width: null,
    custom_sides: false,
    sides: ['top','bottom','left','right'],
    radius: null
  },
  background: {},
  boxshadow: {},
  margin_top: null,
  margin_bottom: null,
  padding_top: null,
  padding_bottom: null,
  padding_left: null,
  padding_right: null,
  inherit: {
    borders_style: null,
    borders_color: {},
    borders_width: null,
    borders_radius: null,
    background: {},
    boxshadow: {},
    margin_top: null,
    margin_bottom: null,
    padding_top: null,
    padding_bottom: null,
    padding_left: null,
    padding_right: null
  }
};

const BoxStylesContent = (options = {}, content = {}) => {
  const {
    name = 'box_styles',
    label = 'Box Styles',
    exclude = [],
    path = [],
    visibility = {},
    prefix = '',
    flat = false
  } = options;

  const {
    borders,
    background,
    boxshadow,
    margin_top,
    margin_bottom,
    padding_top,
    padding_bottom,
    padding_left,
    padding_right,
    inherit
  } = {
    ...defaultBoxStylesContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  const childVisibilityElement = (element) => {
    return [...childPath, element].join('.')
  }

  const children = [
    Field({
      name: 'background',
      label: prefix + 'Background',
      type: 'group',
      visibility: visibility,
      path: childPath,
      children: [
        {
          name: 'color',
          label: 'Color',
          type: 'color',
          default: background,
          inherited_value: {
            property_value_paths: inherit.background
          }
        }
      ]
    }),
    Field({
      name: 'borders',
      label: prefix + 'Borders',
      type: 'group',
      visibility: visibility,
      path: childPath,
      children: [
        {
          name: 'style',
          label: 'Style',
          type: 'choice',
          choices: [
            ["none","None"],
            ["solid","Solid"],
            ["dotted","Dotted"],
            ["dashed","Dashed"],
            ["double","Double"]
          ],
          default: borders.style,
          inherit_values: {
            default_value_path: inherit.borders_style
          }
        },
        {
          name: 'color',
          label: 'Color',
          type: 'color',
          visibility: {
            visibility_rules: "ADVANCED",
            advanced_visibility: {
              boolean_operator: "AND",
              criteria: [
                {
                  controlling_field_path: 'style',
                  controlling_value_regex: 'none',
                  operator: "NOT_EQUAL"
                },
                {
                  controlling_field_path: 'style',
                  controlling_value_regex: true,
                  operator: "NOT_EMPTY"
                }
              ]
            }
          },
          default: borders.color,
          inherited_value_paths: {
            property_value_paths: inherit.borders_color
          }
        },
        {
          name: 'width',
          label: 'Width',
          type: 'number',
          suffix: 'px',
          visibility: {
            visibility_rules: "ADVANCED",
            advanced_visibility: {
              boolean_operator: "AND",
              criteria: [
                {
                  controlling_field_path: 'style',
                  controlling_value_regex: 'none',
                  operator: "NOT_EQUAL"
                },
                {
                  controlling_field_path: 'style',
                  controlling_value_regex: true,
                  operator: "NOT_EMPTY"
                }
              ]
            }
          },
          default: borders.width,
          inherit_values: {
            default_value_path: inherit.borders_width
          }
        },
        {
          name: 'custom_sides',
          label: 'Custom sides',
          type: 'boolean',
          visibility: {
            visibility_rules: "ADVANCED",
            advanced_visibility: {
              boolean_operator: "AND",
              criteria: [
                {
                  controlling_field_path: 'style',
                  controlling_value_regex: 'none',
                  operator: "NOT_EQUAL"
                },
                {
                  controlling_field_path: 'style',
                  controlling_value_regex: true,
                  operator: "NOT_EMPTY"
                }
              ]
            }
          },
          default: borders.custom_sides
        },
        {
          name: 'sides',
          label: 'Sides',
          type: 'choice',
          multiple: true,
          choices: ['Top','Bottom','Left','Right'],
          visibility: {
            controlling_field: 'custom_sides',
            controlling_value_regex: true,
            operator: "EQUAL"
          },
          default: borders.sides
        },
        {
          name: 'radius',
          label: 'Radius',
          type: 'number',
          suffix: 'px',
          min: 0,
          default: borders.radius,
          inherited_value: {
            default_value_path: inherit.borders_radius
          }
        }
      ]
    }),
    Field({
      name: 'spacing',
      label: prefix + 'Spacing',
      type: 'group',
      visibility: visibility,
      path: childPath,
      children: [
        {
          name: 'margin_top',
          label: 'Margin Top',
          type: 'number',
          display_width: 'half_width',
          suffix: 'px',
          min: 0,
          defualt: margin_top
        },
        {
          name: 'margin_bottom',
          label: 'Margin Bottom',
          type: 'number',
          display_width: 'half_width',
          suffix: 'px',
          min: 0,
          defualt: margin_bottom
        },
        {
          name: 'padding_top',
          label: 'Padding Top',
          type: 'number',
          display_width: 'half_width',
          suffix: 'px',
          min: 0,
          defualt: padding_top
        },
        {
          name: 'padding_bottom',
          label: 'Padding Bottom',
          type: 'number',
          display_width: 'half_width',
          suffix: 'px',
          min: 0,
          defualt: padding_bottom
        },
        {
          name: 'padding_right',
          label: 'Padding Right',
          type: 'number',
          display_width: 'half_width',
          suffix: 'px',
          min: 0,
          defualt: padding_right
        },
        {
          name: 'padding_left',
          label: 'Padding Left',
          type: 'number',
          display_width: 'half_width',
          suffix: 'px',
          min: 0,
          defualt: padding_left
        }
      ]
    })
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

export default BoxStylesContent;
export {
  defaultBoxStylesContent
};
