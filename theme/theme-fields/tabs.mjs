import Field from "../pages/modules/_fields/Field.mjs";
import { globals } from "./global.mjs";
import { THEME_TYPOGRAPHY_DEFAULTS } from "./typography.mjs";
import buttonSettings from "./utility/buttonSettings.mjs";
import Font from "../pages/modules/_fields/styles/Font.mjs";
import BoxStyles from "../pages/modules/_fields/styles/BoxStyles.mjs";
import Button from "../pages/modules/_fields/styles/ButtonStyles.mjs";
import spacingValue from "../pages/modules/_fields/utility/spacingValue.mjs";
import marginValue from "../pages/modules/_fields/utility/marginValue.mjs";

const TabFields = () => {
  return [
    Field({
      name: 'tabs',
      label: 'Tabs',
      type: 'group',
      children: [
        {
          name: 'link_style',
          label: 'Link Style',
          type: 'group',
          expand: true,
          children: [
            {
              name: 'buttons',
              label: 'Buttons',
              type: 'group',
              children: [
                {
                  name: 'text',
                  label: 'Text',
                  type: 'group',
                  children: [
                    ...Font({
                      path: ['tabs.link_style.text'],
                      exclude: ['dark_mode', 'margin'],
                      hover: true,
                      flat: true
                    },{
                      ...THEME_TYPOGRAPHY_DEFAULTS.body_text,
                      font_hover: {
                        styles: {
                          "font-weight": "bold"
                        }
                      },
                      inherit: {
                        ...THEME_TYPOGRAPHY_DEFAULTS.body_text.inherit,
                        font: {
                          ...THEME_TYPOGRAPHY_DEFAULTS.body_text.inherit.font,
                          color: `${globals.accent_primary}.color`
                        },
                        font_hover: {
                          color: `${globals.accent_primary}.color`
                        }
                      }
                    })
                  ]
                },
                ...BoxStyles({
                  path: ['tabs.link_style.buttons'],
                  box_type: 'tab',
                  exclude: ['background','radius'],
                  flat: true
                },{
                  spacing: {
                    padding: spacingValue(0,0,30,0)
                  },
                  borders: {
                    style: {
                      bottom: {
                        style: 'solid',
                        width: {
                          value: 4,
                          units: 'px'
                        },
                        opacity: 0,
                        color: "#000"
                      }
                    },
                    inherit: {
                      style: {
                        'bottom.color': `${globals.accent_primary}.color`
                      },
                      border_hover: globals.accent_primary,
                      hover: globals.accent_primary
                    }
                  }
                })
              ]
            },
            ...BoxStyles({
              path: ['tabs.link_style'],
              exclude: ['box_shadow','radius'],
              flat: true,
              margin_visibility: false
            },{
              spacing: {
                margin: marginValue(0,60)
              },
              borders: {
                style: {
                  bottom: {
                    style: 'solid',
                    width: {
                      value: 1,
                      units: 'px'
                    },
                    opacity: 100,
                    color: "#8CA4AB"
                  }
                },
                inherit: {
                  style: {
                    'bottom.color': `${globals.accent_tertiary}.color`
                  }
                }
              }
            })
          ]
        },
        {
          name: 'button_style',
          label: 'Button Style',
          type: 'group',
          children: [
            Button({
              name: 'buttons',
              label: 'Buttons',
              path: ['tabs.button_style'],
              tab: true
            },{
              ...buttonSettings(
                {
                  tab: true
                },
                {
                  background: globals.background_light,
                  background_hover: globals.background_base,
                  border: `${globals.background_light}.color`,
                  border_hover: globals.background_base,
                  radius: 100,
                  text: `${globals.accent_tertiary}.color`,
                  text_hover: `${globals.alt_color}.color`,
                  description: `${globals.accent_tertiary}.color`,
                  description_hover: `${globals.body_color}.color`,
                  padding: spacingValue(14,40,14,40)
                }
              )
            }),
            ...BoxStyles({
              path: ['tabs.button_style'],
              exclude: ['box_shadow'],
              flat: true,
              margin_visibility: false
            },{
              spacing: {
                margin: marginValue(0,60),
                padding: spacingValue(20,20,20,20)
              },
              background: {
                inherit: {
                  background_color: globals.background_light
                }
              },
              borders: {
                radius: 100
              }
            })
          ]
        }
      ]
    })
  ]
};

export default TabFields;