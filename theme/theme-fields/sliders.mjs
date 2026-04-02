import Field from "../pages/modules/_fields/Field.mjs";
import { globals } from "./global.mjs";
import spacingValue from "../pages/modules/_fields/utility/spacingValue.mjs";
import BoxStyles from "../pages/modules/_fields/styles/BoxStyles.mjs";

const SliderFields = () => {
  return [
    Field({
      name: 'sliders',
      label: 'Sliders',
      type: 'group',
      children: [
        {
          name: 'arrows',
          label: 'Arrows',
          type: 'group',
          expanded: true,
          children: [
            {
              name: 'icon_type',
              label: 'Type',
              type: 'choice',
              choices: ['Arrow','Chevron'],
              default: 'chevron'
            },
            {
              name: 'size',
              label: 'Size',
              type: 'number',
              min: 0,
              suffix: 'px',
              default: 18
            },
            {
              name: 'size_mobile',
              label: 'Size (Mobile)',
              type: 'number',
              min: 0,
              suffix: 'px',
              default: 18
            },
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              inherited_value: {
                default_value_path: globals.body_color
              }
            },
            {
              name: 'color_hover',
              label: 'Color (Hover)',
              type: 'color',
              inherited_value: {
                default_value_path: globals.body_color_dark
              }
            },
            ...BoxStyles({
              path: ['sliders.arrows'],
              flat: true,
              box_type: 'hover'
            },{
              background: {
                inherit: {
                  background_color_hover: globals.accent_primary
                }
              },
              borders: {
                radius: 100
              },
              spacing: {
                padding: spacingValue(15,15,15,15)
              }
            }),
            {
              name: 'dark_mode',
              label: 'Dark Mode',
              type: 'group',
              children: [
                {
                  name: 'color',
                  label: 'Color',
                  type: 'color',
                  inherited_value: {
                    default_value_path: globals.body_color_dark
                  }
                },
                {
                  name: 'color_hover',
                  label: 'Color (Hover)',
                  type: 'color',
                  inherited_value: {
                    default_value_path: globals.body_color
                  }
                },
                ...BoxStyles({
                  path: ['sliders.arrows.dark_mode'],
                  exclude: ['box_shadow'],
                  flat: true,
                  box_type: 'hover'
                },{
                  background: {
                    background_color: {
                      opacity: 0
                    },
                    inherit: {
                      background_color: {
                        color: `${globals.background_base}.color`
                      },
                      background_color_hover: globals.background_base
                    }
                  },
                  borders: {
                    radius: 100
                  },
                  spacing: {
                    padding: spacingValue(15,15,15,15)
                  }
                })
              ]
            }
          ]
        },
        {
          name: 'pagination',
          label: 'Pagination',
          type: 'group',
          expanded: true,
          children: [
            {
              name: 'spacing',
              label: 'Space between dots',
              type: 'number',
              min: 0,
              suffix: 'px',
              default: 10
            },
            {
              name: 'size',
              label: 'Dot Size',
              type: 'group',
              expanded: true,
              children: [
                {
                  name: 'height',
                  label: 'Height',
                  type: 'number',
                  min: 0,
                  suffix: 'px',
                  display_width: 'half_width',
                  default: 10
                },
                {
                  name: 'width',
                  label: 'Width',
                  type: 'number',
                  min: 0,
                  suffix: 'px',
                  display_width: 'half_width',
                  default: 10
                }
              ]
            },
            {
              name: 'size_active',
              label: 'Dot Size (Active)',
              type: 'group',
              expanded: true,
              children: [
                {
                  name: 'height',
                  label: 'Height',
                  type: 'number',
                  min: 0,
                  suffix: 'px',
                  display_width: 'half_width',
                  default: 10
                },
                {
                  name: 'width',
                  label: 'Width',
                  type: 'number',
                  min: 0,
                  suffix: 'px',
                  display_width: 'half_width',
                  default: 30
                }
              ]
            },
            ...BoxStyles({
              path: ['sliders.pagination'],
              exclude: ['spacing','box_shadow'],
              flat: true,
              box_type: 'tab'
            },{
              background: {
                inherit: {
                  background_color: globals.accent_tertiary,
                  background_color_hover: globals.accent_tertiary
                }
              },
              borders: {
                radius: 100
              }
            }),
            {
              name: 'dark_mode',
              label: 'Dark Mode',
              type: 'group',
              children: [
                ...BoxStyles({
                  path: ['sliders.pagination.dark_mode'],
                  exclude: ['spacing'],
                  flat: true,
                  box_type: 'tab'
                },{
                  background: {
                    background_color: {
                      opacity: 20
                    },
                    inherit: {
                      background_color: {
                        color: `${globals.background_base}.color`
                      },
                      background_color_hover: globals.accent_tertiary
                    }
                  },
                  borders: {
                    radius: 100
                  }
                })
              ]
            }
          ]
        }
      ]
    })
  ]
};

export default SliderFields;