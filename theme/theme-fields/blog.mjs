import Field from "../pages/modules/_fields/Field.mjs";
import { globals } from "./global.mjs";
import { THEME_TYPOGRAPHY_DEFAULTS, GLOBAL_TYPOGRAPHY_DEFAULTS } from "./typography.mjs";
import Font from "../pages/modules/_fields/styles/Font.mjs";
import BoxStyles from "../pages/modules/_fields/styles/BoxStyles.mjs";
import BoxShadow from "../pages/modules/_fields/styles/BoxShadow.mjs";
import IconStyles from "../pages/modules/_fields/styles/IconStyles.mjs";
import Button from "../pages/modules/_fields/styles/ButtonStyles.mjs";
import buttonSettings from "./utility/buttonSettings.mjs";
import spacingValue from "../pages/modules/_fields/utility/spacingValue.mjs";
import marginValue from "../pages/modules/_fields/utility/marginValue.mjs";

const Blog = () => {
  return [
    Field({
      name: 'blog',
      label: 'Blog',
      type: 'group',
      children: [
        {
          name: 'audio',
          label: 'Audio Narration Player',
          type: 'group',
          children: [
            {
              name: 'height',
              label: 'Height',
              type: 'number',
              default: 45
            },
            {
              name: 'slider',
              label: 'Slider',
              type: 'group',
              children: [
                {
                  name: 'height',
                  label: 'Height',
                  type: 'number',
                  default: 6
                },
                {
                  name: 'color',
                  label: 'Color',
                  type: 'color',
                  inherited_value: {
                    property_value_paths: {
                      color: `${globals.accent_primary}.color`
                    }
                  },
                  default: {
                    opacity: 25
                  }
                },
                {
                  name: 'control_size',
                  label: 'Control Size',
                  type: 'number',
                  default: 15
                },
                {
                  name: 'control_color',
                  label: 'Control Color',
                  type: 'color',
                  inherited_value: {
                    default_value_path: globals.accent_primary
                  }
                }
              ]
            },
            Font({
              path: ['blog.audio'],
              name: 'font',
              label: 'Font',
              exclude: ['margin','dark_mode']
            },{
              ...THEME_TYPOGRAPHY_DEFAULTS.body_text,
              font: {
                size: THEME_TYPOGRAPHY_DEFAULTS.body_text_small.font.size
              },
              mobile_font_size: THEME_TYPOGRAPHY_DEFAULTS.body_text_small.mobile_font_size
            }),
            IconStyles({
              name: 'icons',
              label: 'Icons',
              path: ['blog.audio'],
              exclude: ['box_shadow']
            },{
              size: 20,
              box_styles: {
                spacing: {
                  padding: spacingValue(5,5,5,5)
                }
              },
              inherit: {
                color: globals.accent_primary,
                color_hover: globals.accent_secondary
              }
            }),
            {
              name: 'control_wrapper',
              label: 'Control Wrapper',
              type: 'group',
              inline_help_text: 'The wrapper around the Mute and Playback Rate controls when opened.',
              children: [
                ...BoxStyles({
                  path: ['blog.audio.control_wrapper'],
                  exclude: ['box_shadow'],
                  flat: true
                },{
                  borders: {
                    inherit: {
                      style: {
                        top: `${globals.border_style}.top`,
                        right: `${globals.border_style}.right`,
                        bottom: `${globals.border_style}.bottom`,
                        left: `${globals.border_style}.left`
                      },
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
              name: 'tooltips',
              label: 'Tooltips',
              type: 'group',
              children: [
                ...Font({
                  path: ['blog.audio.tooltips'],
                  name: 'font',
                  label: 'Font',
                  exclude: ['margin','dark_mode'],
                  flat: true
                },{
                  inherit: {
                    ...THEME_TYPOGRAPHY_DEFAULTS.body_text.inherit,
                    font: {
                      ...THEME_TYPOGRAPHY_DEFAULTS.body_text.inherit.font,
                      color: `${globals.body_color_dark}.color`
                    }
                  },
                  font: {
                    size: THEME_TYPOGRAPHY_DEFAULTS.body_text_small.font.size
                  },
                  line_height: 1,
                  mobile_font_size: THEME_TYPOGRAPHY_DEFAULTS.body_text_small.mobile_font_size
                }),
                ...BoxStyles({
                  path: ['blog.audio.tooltips'],
                  flat: true
                },{
                  background: {
                    inherit: {
                      background_color: globals.background_dark
                    }
                  },
                  borders: {
                    inherit: {
                      radius: globals.border_radius
                    }
                  },
                  spacing: {
                    padding: spacingValue(10,10,10,10)
                  }
                })
              ]
            },
            ...BoxStyles({
              path: ['blog.audio'],
              exclude: ['box_shadow'],
              box_type: 'hover',
              margin_visibility: false,
              flat: true
            },{
              background: {
                inherit: {
                  background_color: globals.background_light,
                  background_color_hover: {
                    color: `${globals.accent_primary}.color`
                  }
                },
                background_color_hover: {
                  opacity: 20
                }
              },
              borders: {
                inherit: {
                  radius: globals.border_radius
                }
              },
              spacing: {
                padding: spacingValue(10,15,10,15),
                margin: marginValue(0, 24)
              }
            })
          ]
        },
        {
          name: 'comments',
          label: 'Comments',
          type: 'group',
          children: [
            Button({
              name: 'form_submit',
              label: 'Form Submit Button',
              path: ['blog.comments']
            },{
              arrow: false,
              ...buttonSettings(
                {
                  narrow: true
                },
                {
                  background: globals.background_dark,
                  background_hover: globals.accent_primary,
                  border: `${globals.background_dark}.color`,
                  border_hover: globals.accent_primary,
                  text: `${globals.body_color_dark}.color`,
                  text_hover: `${globals.body_color_dark}.color`
                }
              )
            }),
            Font({
              name: 'heading',
              label: 'Heading',
              help_text: 'Font styling for the comments list heading.',
              exclude: ['margin']
            },{
              inherit: {
                font: {
                  font: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.font.font`,
                  font_set: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.font.font_set`,
                  variant: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.font.variant`,
                  color: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.font.color`,
                  size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.font.size`,
                  size_unit: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.font.size_unit`,
                  styles: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.font.styles`,
                },
                mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.mobile_font_size`,
                line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.line_height`,
                mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.mobile_line_height`,
                letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.letter_spacing`,
                text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.text_transform`,
                dark_mode: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_four}.dark_mode`
              }
            }),
            Font({
              name: 'commenter',
              label: 'Commenter',
              help_text: 'Font styling for the commenter\'s name',
              exclude: ['margin']
            },{
              inherit: {
                font: {
                  font: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_six}.font.font`,
                  font_set: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_six}.font.font_set`,
                  variant: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_six}.font.variant`,
                  color: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.color`,
                  size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.font.size`,
                  size_unit: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.font.size_unit`,
                  styles: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_six}.font.styles`,
                },
                mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.mobile_font_size`,
                line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.line_height`,
                mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.mobile_line_height`,
                letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_six}.letter_spacing`,
                text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_six}.text_transform`,
                dark_mode: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_six}.dark_mode`
              }
            }),
            Font({
              name: 'comment',
              label: 'Comment',
            },{
              margin: {
                margin: marginValue(17,17)
              },
              inherit: {
                font: {
                  font: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.font`,
                  font_set: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.font_set`,
                  variant: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.variant`,
                  color: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.color`,
                  size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.font.size`,
                  size_unit: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.font.size_unit`,
                  styles: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.styles`,
                },
                mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.mobile_font_size`,
                line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.line_height`,
                mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_small}.mobile_line_height`,
                letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.letter_spacing`,
                text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.text_transform`,
                dark_mode: `${GLOBAL_TYPOGRAPHY_DEFAULTS.heading_six}.dark_mode`
              }
            }),
            Font({
              name: 'date',
              label: 'Date',
              exclude: ['margin']
            },{
              inherit: {
                font: {
                  font: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.font`,
                  font_set: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.font_set`,
                  variant: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.variant`,
                  color: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.color`,
                  size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.font.size`,
                  size_unit: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.font.size_unit`,
                  styles: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.styles`,
                },
                mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.mobile_font_size`,
                line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.line_height`,
                mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.mobile_line_height`,
                letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.letter_spacing`,
                text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.text_transform`,
                dark_mode: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.dark_mode`
              }
            }),
            Font({
              name: 'reply_link',
              label: 'Reply Link',
              hover: true,
              exclude: ['margin']
            },{
              inherit: {
                font: {
                  font: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.font`,
                  font_set: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.font_set`,
                  variant: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.variant`,
                  color: `${globals.accent_primary}.color`,
                  size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.font.size`,
                  size_unit: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.font.size_unit`,
                  styles: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.styles`,
                },
                mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.mobile_font_size`,
                line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.line_height`,
                mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_tiny}.mobile_line_height`,
                letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.letter_spacing`,
                text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.text_transform`,
                dark_mode: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.dark_mode`,
                font_hover: `${GLOBAL_TYPOGRAPHY_DEFAULTS.links}.font_hover`
              }
            }),
            BoxStyles({
              name: 'replies',
              label: 'Replies',
              path: ['blog.comments'],
              exclude: ['box_shadow', 'background'],
            },{
              spacing: {
                padding: spacingValue(0,0,0,20)
              },
              borders: {
                inherit: {
                  style: {
                    top: `${globals.border_style}.top`,
                    right: `${globals.border_style}.right`,
                    bottom: `${globals.border_style}.bottom`,
                    left: `${globals.border_style}.left`
                  }
                }
              }
            }),
            ...BoxStyles({
              path: ['blog.comments'],
              exclude: ['box_shadow','background'],
              flat: true
            },{
              spacing: {
                padding: spacingValue(30,0,30,0)
              },
              borders: {
                inherit: {
                  style: {
                    top: `${globals.border_style}.top`,
                    right: `${globals.border_style}.right`,
                    bottom: `${globals.border_style}.bottom`,
                    left: `${globals.border_style}.left`
                  }
                }
              }
            })
          ]
        }
      ]
    })
  ]
}

export default Blog;