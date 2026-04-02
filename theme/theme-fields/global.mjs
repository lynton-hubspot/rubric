import Field from "../pages/modules/_fields/Field.mjs";
import Borders from "../pages/modules/_fields/styles/Borders.mjs";
import spacingValue from '../pages/modules/_fields/utility/spacingValue.mjs';
import borderValue from '../pages/modules/_fields/utility/borderValue.mjs';

const accentColors = 'theme.global.colors.accents';
const backgroundColors = 'theme.global.colors.backgrounds';
const textColors = 'theme.global.colors.text';

const globals = {
  primary_font: 'theme.global.fonts.primary',
  secondary_font: 'theme.global.fonts.secondary',
  accent_primary: `${accentColors}.primary`,
  accent_secondary: `${accentColors}.secondary`,
  accent_tertiary: `${accentColors}.tertiary`,
  accent_quaternary: `${accentColors}.quaternary`,
  background_base: `${backgroundColors}.base`,
  background_light: `${backgroundColors}.light`,
  background_medium: `${backgroundColors}.backgrounds_medium`,
  background_medium_dark: `${backgroundColors}.medium_dark`,
  background_dark: `${backgroundColors}.dark`,
  body_color: `${textColors}.body_text`,
  heading_color: `${textColors}.headings`,
  alt_color: `${textColors}.alternative`,
  body_color_dark: `${textColors}.dark_mode.body_text`,
  heading_color_dark: `${textColors}.dark_mode.headings`,
  alt_color_dark: `${textColors}.dark_mode.alternative`,
  error_color: 'theme.global.colors.alerts.error',
  error_color_dark: 'theme.global.colors.alerts.dark_mode.error',
  success_color: 'theme.global.colors.alerts.success',
  success_color_dark: 'theme.global.colors.alerts.dark_mode.success',
  border_style: 'theme.global.borders.border_style',
  border_radius: 'theme.global.borders.radius'
}

const globalColorDefaults = {
  accents: {
    help_text: "The main color scheme of your website used on elements such as buttons, icons, borders, etc.",
    dark: false,
    colors: {
      primary: {
        alias: ['primary_color'],
        default: "#073B4C",
        brand: 0
      },
      secondary: {
        alias: ['secondary_color'],
        default: "#FFAEA4",
        brand: 1
      },
      tertiary: {
        default: "#8CA4AB",
        brand: 2
      },
      quaternary: {
        default: "#DCDCDC",
        brand: 3
      }
    }
  },
  backgrounds: {
    help_text: "",
    dark: false,
    colors: {
      base: {
        default: "#ffffff",
      },
      light: {
        default: "#EEF2F3",
        brand: 4
      },
      medium: {
        default: "#FFF2E0",
        brand: 5
      },
      medium_dark: {
        default: "#073B4C",
        brand: 0
      },
      dark: {
        default: "#082C38",
        brand: 6
      }
    }
  },
  text: {
    help_text: "",
    dark: true,
    colors: {
      body_text: {
        default: "#0C090D",
        brand: 7,
        dark: "#ffffff"
      },
      headings: {
        default: "#073B4C",
        brand: 0,
        dark: "#ffffff"
      },
      alternative: {
        default: "#073B4C",
        brand: 0,
        dark: "#FFAEA4"
      }
    }
  },
  alerts: {
    help_text: "",
    dark: true,
    colors: {
      error: {
        default: "#F15946",
        brand: 8,
        dark: "#FFCDCD"
      },
      success: {
        default: "#57CC99",
        brand: 9,
        darK: "#57CC99"
      },
      keyboard_focus: {
        default: "#FFAEA4",
        brand: 2
      }
    }
  }
}

const GlobalFields = () => {
  const toTitleCase = s => s.replace(/^_*(.)|_+(.)/g, (s, c, d) => c ? c.toUpperCase() : ' ' + d.toUpperCase());

  const colorField = (key, value) => {
    return {
      name: key,
      label: toTitleCase(key),
      type: 'color',
      visibility: {
        hidden_subfields: {
          opacity: true
        }
      },
      default: {
        color: value,
        opacity: 100
      }
    }
  }

  const globalColors = (data) => {
    return Object.entries(data).map(([groupKey, groupValue]) => {
      const fields = Object.entries(groupValue.colors).map(([colorKey, colorValue]) => {
        let field = colorField(colorKey, colorValue.default)

        if (colorValue.alias) {
          field.alternate_names = colorValue.alias
        }

        if (colorValue.brand) {
          field.inherited_value = {
            property_value_paths: {
              color: `brand_settings.colors[${colorValue.brand}]`
            }
          }
        }

        return field
      });

      const darkGroup = () => {
        if (groupValue.dark) {
          const darkFields = Object.entries(groupValue.colors).map(([darkKey, darkValue]) => {
            return colorField(darkKey, darkValue.dark);
          });

          return {
            name: 'dark_mode',
            label: 'Dark Mode',
            type: 'group',
            children: darkFields
          }
        }

        return undefined;
      };

      return {
        name: groupKey,
        label: toTitleCase(groupKey),
        type: 'group',
        inline_help_text: groupValue.help_text,
        children: [
          ...fields,
          darkGroup()
        ].filter(Boolean)
      }
    });
  }

  return [
    Field({
      name: 'global',
      label: 'Global',
      type: 'group',
      help_text: 'Main settings that globally effect the theme and are used to populate the defaults of other fields in the Theme Settings. Includes colors, fonts, spacing, borders, and box shadows.',
      inline_help_text: 'Main settings that globally effect the theme and are used to populate the defaults of other fields in the Theme Settings.',
      children: [
        {
          name: 'max_width',
          label: 'Maximum Content Width',
          help_text: 'This sets the default width of your content. You will still be able to change the content width of sections within their Alignment and spacing settings.',
          type: 'number',
          min: 600,
          max: 1920,
          suffix: 'px',
          step: 20,
          default: 1200
        },
        {
          name: 'max_width_narrow',
          label: 'Maximum Content Width (Narrow)',
          help_text: 'This sets the default width of more compact content (such as full width text). You will still be able to change the content width of sections within their Alignment and spacing settings.',
          type: 'number',
          min: 600,
          max: 1920,
          suffix: 'px',
          step: 20,
          default: 1040
        },
        {
          name: 'max_width_wide',
          label: 'Maximum Content Width (Wide)',
          help_text: 'This sets the default width of wider content such as headers, footers, and heroes. You will still be able to change the content width of sections within their Alignment and spacing settings.',
          type: 'number',
          min: 600,
          max: 1920,
          suffix: 'px',
          step: 20,
          default: 1440
        },
        {
          name: 'colors',
          label: 'Colors',
          type: 'group',
          children: [
            ...globalColors(globalColorDefaults)
          ]
        },
        {
          name: 'fonts',
          label: 'Fonts',
          type: 'group',
          children: [
            {
              name: 'primary',
              label: 'Body',
              alternate_names: ['body_font'],
              type: 'font',
              load_external_fonts: true,
              visibility: {
                hidden_subfields: {
                  size: true
                }
              },
              default: {
                fallback: 'serif',
                font: 'Inter',
                font_set: 'GOOGLE',
                variant: '400'
              },
              inherited_value: {
                property_value_paths: {
                  color: 'theme.global.colors.text.body_text.color'
                }
              }
            },
            {
              name: 'secondary',
              label: 'Heading',
              alternate_names: ['heading_font'],
              type: 'font',
              load_external_fonts: true,
              visibility: {
                hidden_subfields: {
                  size: true
                }
              },
              default: {
                fallback: 'serif',
                font: 'Libre Baskerville',
                font_set: 'GOOGLE',
                variant: '700'
              },
              inherited_value: {
                property_value_paths: {
                  color: 'theme.global.colors.text.headings.color'
                }
              }
            }
          ]
        },
        {
          name: 'spacing',
          label: 'Spacing',
          type: 'group',
          children: [
            {
              name: 'sections',
              label: 'Sections',
              type: 'number',
              inline_help_text: 'Space between sections. You can still change this spacing on individual sections by editing the section\'s Alignment and Spacing styles in the page editor.',
              min: 0,
              max: 300,
              suffix: 'px',
              step: 5,
              default: 100
            },
            {
              name: 'rows',
              label: 'Rows',
              type: 'number',
              inline_help_text: 'The space between rows of columns in a module. Also applies to the space between modules/columns on mobile.',
              min: 0,
              max: 100,
              suffix: 'px',
              step: 1,
              default: 25
            },
            {
              name: 'columns',
              label: 'Columns',
              type: 'group',
              expanded: true,
              inline_help_text: 'The space between each column in a section.',
              children: [
                {
                  name: 'desktop',
                  label: 'Desktop',
                  type: 'number',
                  min: 0,
                  suffix: 'px',
                  step: 1,
                  default: 50
                },
                {
                  name: 'tablet',
                  label: 'Tablet',
                  type: 'number',
                  min: 0,
                  suffix: 'px',
                  step: 1,
                  default: 50
                }
              ]
            },
            {
              name: 'button_padding',
              label: 'Button Padding',
              type: 'spacing',
              visibility: {
                hidden_subfields: {
                  margin: true
                }
              },
              default: {
                padding: spacingValue(19,36,19,36)
              }
            },
            {
              name: 'button_padding_narrow',
              label: 'Button Padding (Narrow)',
              inline_help_text: 'An optionable padding setting in modules with buttons. Can be used when using buttons in smaller spaces like the header and footer.',
              type: 'spacing',
              visibility: {
                hidden_subfields: {
                  margin: true
                }
              },
              default: {
                padding: spacingValue(15,35,15,35)
              }
            }
          ]
        },
        {
          name: 'borders',
          label: 'Borders',
          type: 'group',
          inline_help_text: 'Default settings for borders, horizontal rules, and other design-centric lines.',
          children: [
            ...Borders({
              path: ['global'],
              flat: true
            },{
              style: {
                ...borderValue('solid',1,'px',100,"#000000")
              },
              radius: 6,
              inherit: {
                style: {
                  'top.color': `${globals.accent_quaternary}.color`,
                  'bottom.color': `${globals.accent_quaternary}.color`,
                  'right.color': `${globals.accent_quaternary}.color`,
                  'left.color': `${globals.accent_quaternary}.color`
                }
              }
            }),
            {
              name: 'dark_mode',
              label: 'Dark Mode Color',
              type: 'color',
              inherited_value: {
                default_value_path: globals.accent_tertiary
              }
            }
          ]
        },
        {
          name: 'box_shadows',
          label: 'Box Shadows',
          type: 'group',
          inline_help_text: 'Default settings for any box-shadows in the theme. Leave "Color" empty to remove box shadows.',
          children: [
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              default: {
                opacity: 15
              },
              inherited_value: {
                property_value_paths: {
                  color: `${globals.accent_tertiary}.color`
                }
              }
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
              default: 0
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
              default: 15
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
              default: 25
            },
            {
              name: 'spread',
              label: 'Spread',
              type: 'number',
              display_width: 'half_width',
              min: null,
              max: null,
              suffix: 'px',
              step: 1,
              default: 0
            }
          ]
        }
      ]
    })
  ]
}

export default GlobalFields;

export {
  globals
}