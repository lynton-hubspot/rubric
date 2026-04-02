import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from '../utility/flatChildren.mjs';
import Field from "../Field.mjs";
import ResponsiveAlignment from "./ResponsiveAlignment.mjs";
import Font from "./Font.mjs";

const defaultThemeTextStylesContent = {
  alignment: {},
  eyebrow: {},
  heading: {},
  subheading: {},
  text: {},
  lists_font: {}
};

const ThemeTextStyles = (options = {}, content = {}) => {
  const {
    name = 'text',
    label = 'Text',
    expanded = false,
    exclude = [],
    path = ['styles'],
    visibility = {},
    flat = false,
    repeater = false,
    stylesTab = true,
    inline_help_text = ""
  } = options;

  const {
    alignment,
    eyebrow,
    heading,
    subheading,
    text,
    lists_font
  } = {
    ...defaultThemeTextStylesContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  const childVisibilityElement = (element) => {
    return [...childPath, element].join('.')
  }

  let children = [
    ResponsiveAlignment({
      label: 'Text Alignment',
      type: stylesTab ? "textalignment" : "choice",
      required: true,
      path: childPath,
    }, alignment),
    Font({
      name: 'eyebrow',
      label: 'Eyebrow',
      exclude: ['dark_mode','font_hover'],
      path: childPath,
      stylesTab
    }, eyebrow),
    Font({
      name: 'heading',
      label: 'Heading',
      exclude: ['dark_mode','font_hover'],
      path: childPath,
      stylesTab
    }, heading),
    Font({
      name: 'subheading',
      label: 'Subheading',
      exclude: ['dark_mode','font_hover'],
      path: childPath,
      stylesTab
    }, subheading),
    Font({
      name: 'text',
      label: 'Text',
      exclude: ['dark_mode','font_hover'],
      path: childPath,
      stylesTab
    }, text),
    {
      name: 'lists',
      label: 'Lists',
      type: 'group',
      children: [
        ...Font({
          exclude: ['dark_mode','font_hover'],
          flat: true,
          path: childPath,
          stylesTab
        }, lists_font),
        {
          name: 'custom_icon',
          label: 'Custom Bullet Icon',
          inline_help_text: 'Replace the default checklist icon.',
          type: 'image'
        },
        {
          name: 'bullet_size',
          label: 'Bullet Size',
          type: 'number',
          min: 0,
          max: null,
          suffix: 'px',
          step: 1,
          visibility_rules: "ADVANCED",
          advanced_visibility: {
            boolean_operator: "OR",
            criteria: [
              {
                controlling_field_path: childVisibilityElement('lists.custom_icon'),
                operator: 'EMPTY',
                property: 'src'
              }
            ]
          }
        },
        {
          name: 'bullet_offset',
          label: 'Bullet Offset',
          inline_help_text: 'Bullets not the same size as the text often won\'t be center with the first line, use this offset to adjust the alignment of the bullets.',
          type: 'number',
          min: null,
          max: null,
          suffix: 'em'
        },
        {
          name: 'bullet_color',
          label: 'Bullet Color',
          type: 'color',
          visibility_rules: "ADVANCED",
          advanced_visibility: {
            boolean_operator: "OR",
            criteria: [
              {
                controlling_field_path: childVisibilityElement('lists.custom_icon'),
                operator: 'EMPTY',
                property: 'src'
              }
            ]
          },
          visibility: {
            hidden_subfields: {
              opacity: true
            }
          }
        },
        {
          name: 'bullet_font',
          label: 'Bullet Number Font',
          type: 'font',
          visibility: {
            hidden_subfields: {
              italic: true,
              underline: true,
              size: true,
              color: true
            }
          }
        }
      ]
    }
  ];

  if (repeater) {
    children = children.map(({
      visibility,
      visibility_rules,
      advanced_visibility,
      ...rest
    }) => {
      return rest;
    });
  }

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field(
    {
      name,
      path,
      label,
      type: "group",
      expanded,
      visibility,
      inline_help_text,
      children: filterChildren(children, exclude),
    },
  )
};

export default ThemeTextStyles;
export {
  defaultThemeTextStylesContent,
};
