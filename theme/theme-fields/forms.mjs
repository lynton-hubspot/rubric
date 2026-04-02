import Field from "../pages/modules/_fields/Field.mjs";
import FontFields from "./utility/fontFields.mjs";
import { globals } from './global.mjs';
import { THEME_TYPOGRAPHY_DEFAULTS, GLOBAL_TYPOGRAPHY_DEFAULTS } from "./typography.mjs";
import marginValue from "../pages/modules/_fields/utility/marginValue.mjs";
import spacingValue from '../pages/modules/_fields/utility/spacingValue.mjs';
import BoxStyles from "../pages/modules/_fields/styles/BoxStyles.mjs";
import Button from "../pages/modules/_fields/styles/ButtonStyles.mjs";
import buttonSettings from "./utility/buttonSettings.mjs";
import Font from "../pages/modules/_fields/styles/Font.mjs";

const formFonts = {
  field_label: {
    inherit: {
      text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.text_transform`,
      font: {
        ...THEME_TYPOGRAPHY_DEFAULTS.body_text.inherit.font,
        size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.font.size`
      },
      line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.line_height`,
      mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.mobile_font_size`,
      letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.letter_spacing`,
      mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.mobile_line_height`,
      dark_mode: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.dark_mode`
    },
    margin: {
      margin: marginValue(0,5)
    }
  },
  help_text: {
    inherit: {
      text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.text_transform`,
      font: {
        ...THEME_TYPOGRAPHY_DEFAULTS.body_text.inherit.font,
        size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.font.size`
      },
      line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.line_height`,
      mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.mobile_font_size`,
      letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.letter_spacing`,
      mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.mobile_line_height`,
      dark_mode: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.dark_mode`
    },
    margin: {
      margin: marginValue(0,5)
    }
  },
  input_text: {
    inherit: {
      text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.text_transform`,
      font: {
        ...THEME_TYPOGRAPHY_DEFAULTS.body_text.inherit.font,
        size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.font.size`
      },
      line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.line_height`,
      mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.mobile_font_size`,
      letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.letter_spacing`,
      mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.mobile_line_height`,
      dark_mode: {
        color: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.color`
      }
    },
    dark_mode: {
      opacity: 100
    },
    margin: {
      margin: marginValue(0,5)
    }
  },
  input_placeholder: {
    inherit: {
      text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.text_transform`,
      font: {
        ...THEME_TYPOGRAPHY_DEFAULTS.body_text.inherit.font,
        color: `${globals.alt_color}.color`,
        size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.font.size`
      },
      line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.line_height`,
      mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.mobile_font_size`,
      letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.letter_spacing`,
      mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.mobile_line_height`,
      dark_mode: `${globals.alt_color}`
    }
  }
}

const FormFields = () => {
  return [
    Field({
      name: 'forms',
      label: 'Forms',
      type: 'group',
      children: [
        {
          name: 'fields',
          label: 'Fields',
          type: 'group',
          children: [
            {
              name: 'global',
              label: 'Global',
              type: 'group',
              children: [
                ...FontFields(formFonts),
                ...BoxStyles({
                  path: ['forms.fields'],
                  flat: true,
                  box_type: 'field'
                },{
                  background: {
                    inherit: {
                      background_color: globals.background_base,
                      background_color_focus: globals.background_base,
                      background_color_error: globals.background_base
                    }
                  },
                  borders: {
                    inherit: {
                      style: {
                        top: `${globals.border_style}.top`,
                        right: `${globals.border_style}.right`,
                        bottom: `${globals.border_style}.bottom`,
                        left: `${globals.border_style}.left`
                      },
                      focus: globals.accent_secondary,
                      error: globals.error_color,
                      radius: globals.border_radius
                    }
                  },
                  spacing: {
                    padding: spacingValue(5,15,5,15)
                  }
                })
              ]
            },
            {
              name: 'single',
              label: 'Single-line Fields',
              help_text: 'Text, number, dropdown, file upload, and date fields.',
              type: 'group',
              children: [
                {
                  name: 'height',
                  label: 'Height',
                  type: 'number',
                  suffix: 'px',
                  step: 1,
                  min: 24,
                  default: 50
                }
              ]
            },
            {
              name: 'multiline',
              label: 'Multi-line Fields',
              type: 'group',
              children: [
                {
                  name: 'height',
                  label: 'Height',
                  type: 'number',
                  suffix: 'px',
                  step: 1,
                  min: 24,
                  default: 150
                }
              ]
            },
            {
              name: 'choice',
              label: 'Choice Fields',
              help_text: 'Checkboxes and radio inputs.',
              type: 'group',
              children: [
                {
                  name: 'height',
                  label: 'Height',
                  type: 'number',
                  suffix: 'px',
                  step: 1,
                  min: 17,
                  default: 18
                },
                ...BoxStyles({
                  path: ['forms.fields.choice'],
                  exclude: ['spacing','background_color_error','border_color_error'],
                  box_type: 'field',
                  flat: true
                },{
                  borders: {
                    inherit: {
                      style: {
                        top: `${globals.border_style}.top`,
                        right: `${globals.border_style}.right`,
                        bottom: `${globals.border_style}.bottom`,
                        left: `${globals.border_style}.left`
                      }
                    }
                  },
                  background: {
                    inherit: {
                      background_color: globals.background_base,
                      background_color_focus: globals.accent_primary
                    }
                  }
                })
              ]
            },
            {
              name: 'select_arrow',
              label: 'Select Arrow',
              type: 'group',
              children: [
                {
                  name: 'color',
                  label: 'Color',
                  type: 'color',
                  default: {
                    opacity: 100
                  },
                  inherited_value: {
                    property_value_paths: {
                      color: 'theme.forms.fields.global.input_text.font.color'
                    }
                  }
                },
                {
                  name: 'size',
                  label: 'Size',
                  type: 'number',
                  suffix: 'px',
                  step: 1,
                  default: 10
                }
              ]
            },
            Button({
              name: 'file_upload',
              label: 'File Upload Button',
              path: ['forms.fields'],
              exclude: ['arrow','arrow_color','arrow_color_hover']
            },{
              ...buttonSettings({
                narrow: true
              },{
                background: 'theme.buttons.tertiary.background.background_color',
                background_hover: 'theme.buttons.tertiary.background.background_color_hover',
                border: 'theme.buttons.tertiary.borders.border_style.top.color',
                border_hover: 'theme.buttons.tertiary.borders.border_color_hover',
                text: 'theme.buttons.tertiary.text.font.color',
                text_hover: 'theme.buttons.tertiary.text.font_hover.color'
              })
            })
          ]
        },
        {
          name: 'legal',
          label: 'Legal Text',
          type: 'group',
          children: [
            ...Font({
              exclude: ['font_hover','margin'],
              path: ['forms.legal'],
              flat: true
            },{
              font: {
                size: 12
              },
              inherit: {
                ...THEME_TYPOGRAPHY_DEFAULTS.body_text.inherit
              }
            }),
            {
              name: 'choice_height',
              label: 'Checkbox/Radio Size',
              type: 'number',
              suffix: 'px',
              step: 1,
              min: 17,
              default: 17
            }
          ]
        },
        {
          name: 'errors',
          label: 'Errors',
          type: 'group',
          children: [
            ...Font({
              exclude: ['font_hover'],
              path: ['forms.errors'],
              flat: true
            },{
              ...THEME_TYPOGRAPHY_DEFAULTS.body_text_small,
              inherit: {
                ...THEME_TYPOGRAPHY_DEFAULTS.body_text_small.inherit,
                font: {
                  ...THEME_TYPOGRAPHY_DEFAULTS.body_text_small.inherit.font,
                  color: `${globals.error_color}.color`
                },
                dark_mode: globals.error_color_dark
              },
              margin: {
                margin: marginValue(5,0)
              }
            })
          ]
        },
        {
          name: 'submit_button',
          label: 'Submit Button',
          type: 'group',
          children: [
            {
              name: 'alignment',
              label: 'Default Alignment',
              type: 'choice',
              choices: ['Left','Center','Right','Full Width'],
              default: 'left'
            },
            ...Button({
              path: ['forms.submit_button'],
              flat: true
            },{
              arrow: true,
              inherit: {
                arrow_color: globals.accent_primary,
                arrow_color_hover: globals.accent_secondary
              },
              ...buttonSettings({},{
                background: 'theme.buttons.tertiary.background.background_color',
                background_hover: 'theme.buttons.tertiary.background.background_color_hover',
                border: 'theme.buttons.tertiary.borders.border_style.top.color',
                border_hover: 'theme.buttons.tertiary.borders.border_color_hover',
                text: 'theme.buttons.tertiary.text.font.color',
                text_hover: 'theme.buttons.tertiary.text.font_hover.color'
              })
            })
          ]
        },
        ...BoxStyles({
          flat: true
        })
      ]
    })
  ]
};

export default FormFields;