import Field from "../_fields/Field.mjs";
import Icon from "../_fields/content/Icon.mjs";
import ThemeText from "../_fields/content/ThemeText.mjs";
import Buttons from "../_fields/content/Buttons.mjs";
import ResponsiveGrid from "../_fields/content/ResponsiveGrid.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";
import ThemeTextStyles from "../_fields/styles/ThemeTextStyles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import ButtonStyles from "../_fields/styles/ButtonStyles.mjs";
import visibility from "../_fields/utility/visibility.mjs";

export default (fieldOptions) => {
  return [
    Field({
      name: 'items',
      label: 'Items',
      type: 'group',
      occurrence: {
        default: 3
      },
      children: [
        {
          name: 'icon',
          label: 'Icon',
          type: 'group',
          expanded: true,
          children: [
            ...Icon({
              path: ['items.icon'],
              flat: true
            },{
              icon_size: 96
            })
          ]
        },
        ...ThemeText({
          path: ['items'],
          flat: true
        }, {
          elements: ['heading','body-text'],
          heading: 'Lorem Benefit One',
          semantic_heading_level: 3,
          style_heading_level: 3,
          text: '<p>Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr</p>'
        }),
        Buttons({
          path: ['items'],
          occurrence: {
            default: 0
          }
        })
      ]
    }),
    {
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: [
        Field({
          name: 'icon_position',
          label: 'Icon Position',
          type: 'choice',
          required: true,
          choices: ['Top','Right','Bottom','Left'],
          default: 'top'
        }),
        Field({
          name: 'icon_alignment',
          label: 'Icon Alignment',
          type: 'choice',
          choices: [
            ['flex-start','Top'],
            ['center','Middle'],
            ['flex-end','Bottom']
          ],
          default: 'center',
          ...visibility('layout.icon_position','MATCHES_REGEX','right|left')
        }),
        {
          name: 'icon_spacing',
          label: 'Space between icon and text',
          type: 'number',
          min: 0,
          suffix: 'px'
        },
        ...ResponsiveGrid({
          flat: true,
          path: ['layout']
        },{
          columns: [3,2,1],
          columnSpacing: [160,60],
          rowSpacing: [60]
        })
      ]
    },
    Advanced(),
    Styles([
      ModuleStyles(),
      BoxStyles({
        name: 'icon',
        label: 'Icon',
        exclude: ['box_shadow']
      }),
      ...ThemeTextStyles({
        path: ['styles'],
        text_path: 'items',
        repeater: true,
        flat: true
      },{
        alignment: {
          align_desktop: "CENTER"
        }
      }),
      {
        name: 'buttons',
        label: 'Buttons',
        type: 'group',
        children: [
          {
            name: 'spacing',
            label: 'Spacing',
            type: 'spacing',
            visibility: {
              hidden_subfields: {
                padding: true
              }
            }
          },
          {
            name: 'spacing_mobile',
            label: 'Spacing (Mobile)',
            type: 'spacing',
            visibility: {
              hidden_subfields: {
                padding: true
              }
            }
          }
        ]
      }
    ])
  ];
};
