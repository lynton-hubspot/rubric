import Field from "../pages/modules/_fields/Field.mjs";
import { globals } from "./global.mjs";
import spacingValue from "../pages/modules/_fields/utility/spacingValue.mjs";
import BoxStyles from "../pages/modules/_fields/styles/BoxStyles.mjs";

const IconFields = () => {
  return [
    Field({
      name: 'icons',
      label: 'Icons',
      type: 'group',
      children: [
        {
          name: 'size',
          label: 'Size',
          type: 'number',
          min: 10,
          max: null,
          suffix: 'px',
          default: 30
        },
        {
          name: 'color',
          label: 'Color',
          type: 'color',
          inline_help_text: 'Only affects non-custom, SVG icons.',
          visibility: {
            hidden_subfields: {
              opacity: true
            }
          },
          inherited_value: {
            default_value_path: globals.body_color
          }
        },
        ...BoxStyles({
          flat: true,
          path: ['icons'],
          exclude: ['box_shadow'],
          box_type: 'hover'
        }),
        Field({
          name: 'dark_mode',
          label: 'Dark Mode',
          type: 'group',
          path: ['icons'],
          children: [
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              inline_help_text: 'Only affects non-custom, SVG icons.',
              visibility: {
                hidden_subfields: {
                  opacity: true
                }
              },
              inherited_value: {
                default_value_path: globals.body_color_dark
              }
            },
            ...BoxStyles({
              flat: true,
              path: ['icons.dark_mode'],
              exclude: ['box_shadow','spacing'],
              box_type: 'hover'
            }),
          ]
        }),
        {
          name: 'socials',
          label: 'Socials',
          expanded: true,
          type: 'group',
          children: [
            {
              name: 'size',
              label: 'Size',
              type: 'number',
              min: 10,
              max: null,
              suffix: 'px',
              default: 21
            },
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              inline_help_text: 'Only affects non-custom, SVG icons.',
              visibility: {
                hidden_subfields: {
                  opacity: true
                }
              },
              inherited_value: {
                default_value_path: globals.body_color_dark
              }
            },
            {
              name: 'color_hover',
              label: 'Color (Hover)',
              type: 'color',
              inline_help_text: 'Only affects non-custom, SVG icons.',
              visibility: {
                hidden_subfields: {
                  opacity: true
                }
              },
              inherited_value: {
                default_value_path: globals.body_color_dark
              }
            },
            ...BoxStyles({
              flat: true,
              path: ['icons.socials'],
              exclude: ['box_shadow'],
              box_type: 'hover'
            },{
              background: {
                inherit: {
                  background_color: globals.background_medium_dark,
                  background_color_hover: globals.accent_secondary
                }
              },
              borders: {
                inherit: {
                  style: {
                    top: "theme.global.borders.border_style.top",
                    right: "theme.global.borders.border_style.top",
                    bottom: "theme.global.borders.border_style.top",
                    left: "theme.global.borders.border_style.top",
                    "top.color": `${globals.background_medium_dark}.color`,
                    "right.color": `${globals.background_medium_dark}.color`,
                    "bottom.color": `${globals.background_medium_dark}.color`,
                    "left.color": `${globals.background_medium_dark}.color`
                  },
                  hover: globals.accent_secondary,
                  radius: 'theme.global.borders.radius'
                }
              },
              spacing: {
                padding: {
                  ...spacingValue(7,7,7,7)
                }
              }
            }),
            Field({
              name: 'dark_mode',
              label: 'Dark Mode',
              type: 'group',
              path: ['icons.socials'],
              children: [
                {
                  name: 'color',
                  label: 'Color',
                  type: 'color',
                  inline_help_text: 'Only affects non-custom, SVG icons.',
                  visibility: {
                    hidden_subfields: {
                      opacity: true
                    }
                  },
                  inherited_value: {
                    default_value_path: globals.body_color_dark
                  }
                },
                {
                  name: 'color_hover',
                  label: 'Color (Dark Mode Hover)',
                  type: 'color',
                  inline_help_text: 'Only affects non-custom, SVG icons.',
                  visibility: {
                    hidden_subfields: {
                      opacity: true
                    }
                  },
                  inherited_value: {
                    default_value_path: globals.accent_secondary
                  }
                },
                ...BoxStyles({
                  flat: true,
                  path: ['icons.socials.dark_mode'],
                  exclude: ['box_shadow','spacing'],
                  box_type: 'hover'
                },{
                  background: {
                    background_color: {
                      opacity: 0
                    },
                    background_color_hover: {
                      opacity: 0
                    },
                    inherit: {
                      background_color: {
                        color: `${globals.accent_secondary}.color`
                      },
                      background_color_hover: {
                        color: `${globals.body_color_dark}.color`
                      }
                    }
                  },
                  borders: {
                    style: {
                      top: {
                        "style": "none"
                      },
                      right: {
                        "style": "none"
                      },
                      bottom: {
                        "style": "none"
                      },
                      left: {
                        "style": "none"
                      }
                    }
                  }
                }),
              ]
            })
          ]
        }
      ]
    })
  ]
};

export default IconFields;