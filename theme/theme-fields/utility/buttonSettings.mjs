import { globals } from "../global.mjs";
import { GLOBAL_TYPOGRAPHY_DEFAULTS } from "../typography.mjs";

const defaultButtonSettings = {
  background: null,
  background_hover: null,
  border: null,
  border_hover: null,
  text: null,
  text_hover: null,
  text_hover_styles: null,
  radius: null,
  padding: null
}

const buttonSettings = (options = {}, content = {}) => {
  const {
    primary = false,
    narrow = false,
    textLink = false,
    tab = false
  } = options

  const {
    background,
    background_hover,
    border,
    border_hover,
    text,
    text_hover,
    text_hover_styles,
    description,
    description_hover,
    radius,
    padding
  } = {
    ...defaultButtonSettings,
    ...content
  }

  let buttonFont = primary ? 'theme.typography.body_text' : 'theme.buttons.primary.text';
  let buttonBorder = primary ? 'theme.global.borders' : 'theme.buttons.primary.borders';
  let buttonPadding = primary ? 'theme.global.spacing.button_padding.padding' : 'theme.buttons.primary.spacing.padding'
  let radius_inherited = `${buttonBorder}.radius`;

  if (narrow) {
    buttonPadding = 'theme.global.spacing.button_padding_narrow.padding'
  }

  if (padding) {
    buttonPadding = null
  }

  if (tab) {
    buttonFont = 'theme.typography.heading_five'
  }

  if (radius) {
    radius_inherited = null;
  }

  let settings = {
    font: {
      font_hover: {
        styles: text_hover_styles
      },
      inherit: {
        font: {
          font: `${buttonFont}.font.font`,
          font_set: `${buttonFont}.font.font_set`,
          size: `${buttonFont}.font.size`,
          variant: primary ? `${globals.secondary_font}.variant` : `${buttonFont}.font.variant`,
          color: text
        },
        line_height: `${buttonFont}.line_height`,
        letter_spacing: `${buttonFont}.letter_spacing`,
        mobile_font_size: `${buttonFont}.mobile_font_size`,
        mobile_line_height: `${buttonFont}.mobile_line_height`,
        text_transform: `${buttonFont}.text_transform`,
        font_hover: {
          color: text_hover
        }
      }
    },
    description: {
      inherit: {
        font: {
          font: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.font`,
          font_set: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.font_set`,
          size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_medium}.font.size`,
          variant: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.font.variant`,
          color: description
        },
        line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.line_height`,
        letter_spacing: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.letter_spacing`,
        mobile_font_size: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.mobile_font_size`,
        mobile_line_height: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.mobile_line_height`,
        text_transform: `${GLOBAL_TYPOGRAPHY_DEFAULTS.body_text}.text_transform`,
        font_hover: {
          color: description_hover
        }
      }
    },
    box_styles: {
      spacing: {
        'padding': padding
      },
      spacing_mobile: {
        'padding': padding
      },
      inherit: {
        spacing: {
          'padding': buttonPadding
        },
        spacing_mobile: {
          'padding': buttonPadding
        }
      },
      background: {
        inherit: {
          background_color: background,
          background_color_hover: background_hover
        }
      },
      borders: {
        inherit: {
          style: {
            'top': `${buttonBorder}.border_style.top`,
            'top.color': border,
            'bottom': `${buttonBorder}.border_style.bottom`,
            'bottom.color': border,
            'right': `${buttonBorder}.border_style.right`,
            'right.color': border,
            'left': `${buttonBorder}.border_style.left`,
            'left.color': border
          },
          hover: border_hover,
          radius: radius_inherited
        },
        radius: radius
      }
    }
  }

  if (textLink) {
    settings = {
      ...settings,
      box_styles: {
        ...settings.box_styles,
        inherit: {
          spacing: null
        },
        background: null,
        borders: null
      }
    }
  }

  return settings
}

export default buttonSettings;