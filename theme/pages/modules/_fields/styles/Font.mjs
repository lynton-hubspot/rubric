import filterChildren from '../utility/filterChildren.mjs';
import Field from '../Field.mjs';
import flatChildren from '../utility/flatChildren.mjs';
import inheritedValue from '../utility/inheritedValue.mjs';

const defaultFontContent = {
  font: null,
  font_visibility: null,
  line_height: null,
  letter_spacing: null,
  mobile_font_size: null,
  mobile_line_height: null,
  text_transform: null,
  font_hover: {},
  dark_mode: null,
  margin: null,
  inherit: {
    font: {},
    line_height: null,
    letter_spacing: null,
    mobile_font_size: null,
    mobile_line_height: null,
    text_transform: null,
    font_hover: null,
    dark_mode: null,
    margin: null
  }
};

const Font = (options = {}, content = {}) => {
  const {
    name = 'font',
    label = 'Font',
    exclude = [],
    path = [],
    visibility = {},
    font_visibility = {},
    expanded = false,
    flat = false,
    stylesTab = true,
    hover = false,
    minimum = false
  } = options;

  const {
    font,
    line_height,
    letter_spacing,
    mobile_font_size,
    mobile_line_height,
    text_transform,
    font_hover,
    dark_mode,
    margin,
    inherit
  } = {
    ...defaultFontContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  let children = [
    {
      name: 'font',
      label: 'Font',
      type: 'font',
      visibility: font_visibility,
      default: font,
      ...inheritedValue(inherit.font, 'props')
    },
    {
      name: 'line_height',
      label: 'Line Height',
      type: 'number',
      min: 1,
      max: 5,
      step: 0.01,
      suffix: "em",
      display_width: "half_width",
      default: line_height,
      ...inheritedValue(inherit.line_height)
    },
    {
      name: 'letter_spacing',
      label: 'Letter Spacing',
      type: 'number',
      min: null,
      max: null,
      step: 0.01,
      suffix: "em",
      display_width: "half_width",
      default: letter_spacing,
      ...inheritedValue(inherit.letter_spacing)
    },
    {
      name: 'mobile_font_size',
      label: 'Mobile Font Size',
      type: 'number',
      display: "text",
      step: 1,
      min: 12,
      max: 100,
      suffix: 'px',
      default: mobile_font_size,
      ...inheritedValue(inherit.mobile_font_size)
    },
    {
      name: 'mobile_line_height',
      label: 'Mobile Line Height',
      type: 'number',
      min: 1,
      max: 5,
      step: 0.01,
      default: mobile_line_height,
      ...inheritedValue(inherit.mobile_line_height)
    },
    {
      name: 'text_transform',
      label: 'Text Transform',
      type: 'choice',
      choices: [
        [
          'none',
          'None'
        ],
        [
          'capitalize',
          'Capitalize'
        ],
        [
          'uppercase',
          'Uppercase'
        ],
        [
          'lowercase',
          'Lowercase'
        ]
      ],
      default: text_transform,
      ...inheritedValue(inherit.text_transform)
    },
    {
      name: 'font_hover',
      label: 'Font (Hover)',
      type: 'font',
      visibility: {
        hidden_subfields: {
          font: true,
          size: true
        }
      },
      default: font_hover,
      ...inheritedValue(inherit.font_hover)
    },
    {
      name: 'dark_mode',
      label: 'Color (Dark Mode)',
      type: 'color',
      default: dark_mode,
      visibility: {
        hidden_subfields: {
          opacity: true
        }
      },
      ...inheritedValue(inherit.dark_mode)
    },
    {
      name: 'margin',
      label: 'Margin',
      type: 'spacing',
      default: margin,
      ...inheritedValue(inherit.margin, 'paths'),
      visibility: {
        hidden_subfields: {
          padding: true
        }
      }
    }
  ];

  if (!hover) {
    exclude.push('font_hover')
  }


  if (!stylesTab) {
    exclude.push('margin')
  }

  if (minimum) {
    Object.assign(font_visibility, {
      hidden_subfields: {
        font: true,
        font_set: true,
        color: true,
        styles: true
      }
    });

    exclude.push('text_transform','dark_mode');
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
      expanded,
      visibility,
      children: filterChildren(children, exclude)
    }
  );
};

export default Font;
export {
  defaultFontContent,
};
