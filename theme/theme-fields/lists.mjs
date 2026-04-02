import Field from "../pages/modules/_fields/Field.mjs";
import { globals } from "./global.mjs";
import { THEME_TYPOGRAPHY_DEFAULTS } from "./typography.mjs";
import spacingValue from "../pages/modules/_fields/utility/spacingValue.mjs";
import Font from "../pages/modules/_fields/styles/Font.mjs";

const ListFields = () => {
  return [
    {
      name: 'lists',
      label: 'Lists',
      type: 'group',
      children: [
        ...Font({
          path: ['lists'],
          exclude: ['text_alignment','font_hover','margin'],
          flat: true
        },{
          ...THEME_TYPOGRAPHY_DEFAULTS.body_text
        }),
        {
          name: 'bullets',
          label: 'Bullets',
          type: 'group',
          children: [
            {
              name: 'size',
              label: 'Size',
              type: 'number',
              min: 1,
              max: null,
              suffix: 'px',
              step: 1,
              default: 7
            },
            {
              name: 'offset',
              label: 'Offset',
              inline_help_text: 'Bullets not the same size as the text often won\'t be center with the first line, use this offset to adjust the alignment of the bullets.',
              type: 'number',
              min: null,
              max: null,
              suffix: 'em',
              default: 0.65
            },
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              visibility: {
                hidden_subfields: {
                  opacity: true
                }
              },
              inherited_value: {
                default_value_path: globals.accent_tertiary
              }
            },
            {
              name: 'color_dark',
              label: 'Color (Dark Mode)',
              type: 'color',
              visibility: {
                hidden_subfields: {
                  opacity: true
                }
              },
              inherited_value: {
                default_value_path: 'theme.lists.dark_mode'
              }
            }
          ]
        },
        {
          name: 'numbers',
          label: 'Numbers',
          type: 'group',
          children: [
            {
              name: 'font',
              label: 'Font',
              type: 'font',
              visibility: {
                hidden_subfields: {
                  italic: true,
                  underline: true
                }
              },
              inherited_value: {
                property_value_paths: {
                  font: 'theme.lists.font.font',
                  font_set: 'theme.lists.font.font_set',
                  size: 'theme.lists.font.size',
                  color: 'theme.lists.font.color',
                  variant: 'theme.lists.font.variant'
                }
              }
            },
            {
              name: 'color_dark',
              label: 'Color (Dark Mode)',
              type: 'color',
              visibility: {
                hidden_subfields: {
                  opacity: true
                }
              },
              inherited_value: {
                default_value_path: 'theme.lists.dark_mode'
              }
            }
          ]
        },
        {
          name: 'icon',
          label: 'Icon',
          type: 'group',
          help_text: 'Settings specific to a list that has been set as an icon (a setting available in some modules).',
          inline_help_text: 'Settings specific to a list that has been set as an icon (a setting available in some modules).',
          children: [
            {
              name: 'size',
              label: 'Size',
              type: 'number',
              min: 0,
              max: null,
              suffix: 'px',
              step: 1,
              default: 20,
              visibility: {
                controlling_field_path: 'lists.icon.custom_icon',
                operator: 'EMPTY',
                property: 'src'
              },
            },
            {
              name: 'offset',
              label: 'Offset',
              inline_help_text: 'Bullets not the same size as the text often won\'t be center with the first line, use this offset to adjust the alignment of the bullets.',
              type: 'number',
              min: null,
              max: null,
              suffix: 'em',
              default: 0.2
            },
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              visibility: {
                controlling_field_path: 'lists.icon.custom_icon',
                operator: 'EMPTY',
                property: 'src',
                hidden_subfields: {
                  opacity: true
                }
              },
              inherited_value: {
                default_value_path: globals.accent_secondary
              }
            },
            {
              name: 'color_dark',
              label: 'Color (Dark Mode)',
              type: 'color',
              visibility: {
                controlling_field_path: 'lists.icon.custom_icon',
                operator: 'EMPTY',
                property: 'src',
                hidden_subfields: {
                  opacity: true
                }
              },
              inherited_value: {
                default_value_path: globals.accent_secondary
              }
            },
            {
              name: 'custom_icon',
              label: 'Custom Icon',
              inline_help_text: 'Replace the default checklist icon. The above color field will not apply to the uploaded image.',
              type: 'image'
            }
          ]
        },
        {
          name: 'spacing',
          label: 'Spacing',
          type: 'group',
          children: [
            {
              name: 'items',
              label: 'List Items',
              type: 'number',
              inline_help_text: 'Space between each list item',
              min: 0,
              max: null,
              suffix: 'em',
              step: 0.5,
              default: 1
            },
            {
              name: 'list',
              label: 'List',
              type: 'spacing',
              inline_help_text: 'Padding around the entire list.',
              visibility: {
                hidden_subfields: {
                  margin: true
                }
              },
              default: {
                padding: spacingValue(0,0,0,0)
              }
            },
            {
              name: 'child_list',
              label: 'Child List',
              type: 'spacing',
              inline_help_text: "Padding around lists within a list.",
              visibility: {
                hidden_subfields: {
                  margin: true
                }
              },
              default: {
                padding: spacingValue(15,0,0,15)
              }
            }
          ]
        }
      ]
    }
  ]
};

export default ListFields;