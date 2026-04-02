import Field from "../pages/modules/_fields/Field.mjs";
import { globals } from './global.mjs';
import marginValue from "../pages/modules/_fields/utility/marginValue.mjs";
import FontFields from "./utility/fontFields.mjs";

const GLOBAL_TYPOGRAPHY_DEFAULTS = {
  body: {
    font: {
      font: `${globals.primary_font}.font`,
      fallback: `${globals.primary_font}.fallback`,
      font_set: `${globals.primary_font}.font_set`,
      variant: `${globals.primary_font}.variant`,
      color: `${globals.primary_font}.color`
    },
    dark_mode: globals.body_color_dark
  },
  headings: {
    font: {
      font: `${globals.secondary_font}.font`,
      fallback: `${globals.secondary_font}.fallback`,
      font_set: `${globals.secondary_font}.font_set`,
      variant: `${globals.secondary_font}.variant`,
      color: `${globals.secondary_font}.color`
    },
    dark_mode: globals.heading_color_dark
  },
  heading_one: 'theme.typography.heading_one',
  heading_two: 'theme.typography.heading_two',
  heading_three: 'theme.typography.heading_three',
  heading_four: 'theme.typography.heading_four',
  heading_five: 'theme.typography.heading_five',
  heading_six: 'theme.typography.heading_six',
  body_text: 'theme.typography.body_text',
  body_medium: 'theme.typography.body_text_medium',
  body_small: 'theme.typography.body_text_small',
  body_tiny: 'theme.typography.body_text_tiny',
  blockquote: 'theme.typography.blockquote',
  links: 'theme.typography.links'
}

const THEME_TYPOGRAPHY_DEFAULTS = {
  eyebrow: {
    text_transform: 'none',
    font: {
      size: 14
    },
    line_height: 1.375,
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.body,
      font: {
        ...GLOBAL_TYPOGRAPHY_DEFAULTS.body.font,
        color: `${globals.accent_primary}.color`
      },
      dark_mode: `${globals.accent_secondary}`
    },
    margin: {
      margin: marginValue(0,25)
    }
  },
  heading_one: {
    text_transform: 'none',
    font: {
      size: 56,
      variant: "400"
    },
    line_height: 1.27,
    mobile_font_size: 50,
    mobile_line_height: 1.18,
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings
    },
    margin: {
      margin: marginValue(0,25)
    }
  },
  heading_two: {
    text_transform: 'none',
    font: {
      size: 38
    },
    line_height: 1.26,
    mobile_font_size: 30,
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings
    },
    margin: {
      margin: marginValue(0,17)
    }
  },
  heading_three: {
    text_transform: 'none',
    font: {
      size: 24
    },
    line_height: 1.42,
    mobile_font_size: 24,
    margin: {
      margin: marginValue(0,10)
    },
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings
    }
  },
  heading_four: {
    text_transform: 'none',
    font: {
      size: 22
    },
    mobile_font_size: 18,
    line_height: 1.45,
    margin: {
      margin: marginValue(0,20)
    },
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings,
      font: {
        ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings.font,
        font: `${globals.primary_font}.font`,
        fallback: `${globals.primary_font}.fallback`
      }
    }
  },
  heading_five: {
    text_transform: 'none',
    font: {
      size: 18
    },
    line_height: 1.67,
    mobile_font_size: 16,
    margin: {
      margin: marginValue(0,15)
    },
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings,
      font: {
        ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings.font,
        font: `${globals.primary_font}.font`,
        fallback: `${globals.primary_font}.fallback`
      }
    }
  },
  heading_six: {
    text_transform: 'none',
    font: {
      size: 16,
      variant: "700"
    },
    line_height: 1.67,
    mobile_font_size: 16,
    margin: {
      margin: marginValue(0,30)
    },
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings,
      font: {
        ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings.font,
        font: `${globals.primary_font}.font`,
        fallback: `${globals.primary_font}.fallback`
      }
    }
  },
  subheading: {
    text_transform: 'none',
    font: {
      size: 21
    },
    line_height: 1.67,
    mobile_font_size: 18,
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.body
    }
  },
  body_text: {
    text_transform: 'none',
    font: {
      size: 18
    },
    line_height: 1.67,
    mobile_font_size: 16,
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.body
    },
    margin: {
      margin: marginValue(17,30)
    }
  },
  body_text_medium: {
    minimum: true,
    font: {
      size: 16
    },
    line_height: 1.625,
    mobile_font_size: 16,
    inherit: {
      font: {}
    },
    margin: {
      margin: marginValue(17,20)
    }
  },
  body_text_small: {
    minimum: true,
    font: {
      size: 14
    },
    line_height: 1.625,
    mobile_font_size: 14,
    inherit: {
      font: {}
    },
    margin: {
      margin: marginValue(17,20)
    }
  },
  body_text_tiny: {
    minimum: true,
    font: {
      size: 12
    },
    line_height: 1.625,
    mobile_font_size: 14,
    inherit: {
      font: {}
    },
    margin: {
      margin: marginValue(17,10)
    }
  },
  blockquote: {
    text_transform: 'none',
    font: {
      size: 24
    },
    line_height: 1.8,
    mobile_font_size: 20,
    margin: {
      margin: marginValue(0,10)
    },
    inherit: {
      ...GLOBAL_TYPOGRAPHY_DEFAULTS.headings
    }
  }
};

const TypographyFields = () => {
  return [
    Field({
      name: 'typography',
      label: 'Typography',
      type: 'group',
      help_text: 'Body text, headings, eyebrows, and subheadings.',
      children: [
        ...FontFields(THEME_TYPOGRAPHY_DEFAULTS),
        {
          name: 'links',
          label: 'Links',
          type: 'group',
          children: [
            {
              name: 'font',
              label: 'Font',
              type: 'font',
              visibility: {
                hidden_subfields: {
                  font: true,
                  size: true
                }
              },
              default: {
                styles: {
                  "text-decoration": "underline"
                }
              },
              inherited_value: {
                property_value_paths: {
                  color: `${globals.accent_primary}.color`
                }
              }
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
              default: {
                styles: {
                  "text-decoration": "underline"
                }
              },
              inherited_value: {
                property_value_paths: {
                  color: `${globals.accent_tertiary}.color`
                }
              }
            },
            {
              name: 'font_dark',
              label: 'Font (Dark Mode)',
              type: 'font',
              visibility: {
                hidden_subfields: {
                  font: true,
                  size: true
                }
              },
              default: {
                styles: {
                  "text-decoration": "underline"
                }
              },
              inherited_value: {
                property_value_paths: {
                  color: `${globals.accent_secondary}.color`
                }
              }
            },
            {
              name: 'font_hover_dark',
              label: 'Font (Dark Mode Hover)',
              type: 'font',
              visibility: {
                hidden_subfields: {
                  font: true,
                  size: true
                }
              },
              default: {
                styles: {
                  "text-decoration": "underline"
                }
              },
              inherited_value: {
                property_value_paths: {
                  color: `${globals.accent_tertiary}.color`
                }
              }
            }
          ]
        }
      ]
    })
  ]
};

export default TypographyFields;

export {
  GLOBAL_TYPOGRAPHY_DEFAULTS,
  THEME_TYPOGRAPHY_DEFAULTS
}