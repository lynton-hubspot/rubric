import Field from "../pages/modules/_fields/Field.mjs";
import buttonSettings from "./utility/buttonSettings.mjs";
import { globals } from "./global.mjs";
import Button from "../pages/modules/_fields/styles/ButtonStyles.mjs";

const toTitleCase = s => s.replace(/^_*(.)|_+(.)/g, (s, c, d) => c ? c.toUpperCase() : ' ' + d.toUpperCase());

const ButtonFields = () => {
  const THEME_BUTTON_DEFAULTS = {
    primary: {
      inherit: {
        arrow_color: `${globals.accent_primary}`,
        arrow_color_hover: `${globals.body_color_dark}`
      },
      ...buttonSettings(
        {primary: true},
        {
          background_hover: globals.accent_primary,
          border: `${globals.accent_primary}.color`,
          border_hover: globals.accent_primary,
          text: `${globals.accent_primary}.color`,
          text_hover: `${globals.body_color_dark}.color`
        }
      )
    },
    secondary: {
      inherit: {
        arrow_color: `${globals.body_color_dark}`,
        arrow_color_hover: `${globals.body_color_dark}`
      },
      ...buttonSettings(
        {},
        {
          background: globals.background_dark,
          background_hover: globals.accent_primary,
          border: `${globals.background_dark}.color`,
          border_hover: globals.accent_primary,
          text: `${globals.body_color_dark}.color`,
          text_hover: `${globals.body_color_dark}.color`
        }
      )
    },
    tertiary: {
      inherit: {
        arrow_color: `${globals.accent_primary}`,
        arrow_color_hover: `${globals.accent_secondary}`
      },
      ...buttonSettings(
        {},
        {
          background: globals.accent_secondary,
          border: `${globals.accent_secondary}.color`,
          border_hover: globals.accent_secondary,
          text: `${globals.accent_primary}.color`,
          text_hover: `${globals.accent_secondary}.color`
        }
      )
    },
    quaternary: {
      inherit: {
        arrow_color: `${globals.body_color_dark}`,
        arrow_color_hover: `${globals.body_color_dark}`
      },
      ...buttonSettings(
        {},
        {
          background_hover: globals.accent_secondary,
          border: `${globals.accent_secondary}.color`,
          border_hover: globals.accent_secondary,
          text: `${globals.body_color_dark}.color`,
          text_hover: `${globals.body_color_dark}.color`
        }
      )
    },
    text_link: {
      inherit: {
        arrow_color: globals.heading_color,
        arrow_color_hover: globals.heading_color
      },
      ...buttonSettings(
        {textLink: true},
        {
          text: `${globals.heading_color}.color`,
          text_hover: `${globals.heading_color}.color`,
          text_hover_styles: {
            "text-decoration": "underline"
          }
        }
      )
    },
    text_link_dark: {
      inherit: {
        arrow_color: globals.accent_secondary,
        arrow_color_hover: globals.accent_secondary
      },
      ...buttonSettings(
        {textLink: true},
        {
          text: `${globals.heading_color_dark}.color`,
          text_hover: `${globals.accent_secondary}.color`
        }
      )
    }
  }

  const buttonGroups = () => {
    return Object.entries(THEME_BUTTON_DEFAULTS).map(([buttonKey, buttonValue]) => {
      return Button({
        name: buttonKey,
        label: toTitleCase(buttonKey),
        path: ['buttons'],
        exclude: ['arrow'],
        mobile_spacing: true
      }, buttonValue)
    });
  }

  return [
    Field({
      name: 'buttons',
      label: 'Buttons',
      type: 'group',
      inline_help_text: 'Changing Text settings of the Primary button will also change any untouched Text settings in all other buttons (except for colors).',
      children: [
        ...buttonGroups()
      ]
    })
  ];
}

export default ButtonFields;