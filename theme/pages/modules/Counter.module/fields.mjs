import Field from "../_fields/Field.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import Icon from "../_fields/content/Icon.mjs";
import ResponsiveGrid from "../_fields/content/ResponsiveGrid.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import ResponsiveAlignment from "../_fields/styles/ResponsiveAlignment.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";
import Font from "../_fields/styles/Font.mjs";

export default (fieldOptions) => {
  return [
    Field({
      name: 'column',
      label: 'Column',
      type: 'group',
      occurrence: {
        min: 1,
        default: 4,
        sorting_label_field: 'column.description'
      },
      children: [
        Icon({
          path: ['column']
        },{
          type: 'none'
        }),
        {
          name: 'description',
          label: 'Description',
          type: 'richtext',
          default: '<p>Lorem Ipsum</p>'
        },
        {
          name: 'start',
          label: 'Start Number',
          inline_help_text: 'This is the number the counter will start counting up from.',
          type: 'number',
          min: 0,
          step: 1,
          default: 0
        },
        {
          name: 'end',
          label: 'End Number',
          inline_help_text: 'This is the number the counter will end on.',
          type: 'number',
          min: 0,
          step: 1,
          default: 1400
        },
        {
          name: 'thousands',
          label: 'Include comma and decimal separators',
          type: 'boolean',
          default: false
        },
        {
          name: 'decimals',
          label: 'Number of decimal places to show',
          inline_help_text: 'Set to 0 to remove decimals',
          type: 'number',
          default: 0,
          visibility: {
            controlling_field_path: 'column.thousands',
            operator: 'EQUAL',
            controlling_value_regex: true
          }
        },
        {
          name: 'prefix',
          label: 'Prefix',
          type: 'text',
          display_width: "half_width",
          inline_help_text: 'ex. $,  £, JP¥'
        },
        {
          name: 'suffix',
          label: 'Suffix',
          type: 'text',
          display_width: "half_width",
          inline_help_text: 'ex. %, k'
        },
        {
          name: 'speed',
          label: 'Animation Speed',
          type: 'number',
          suffix: " seconds",
          default: 3
        }
      ]
    }),
    ResponsiveGrid({},{
      columns: [4,2,2],
      columnSpacing: [25,25,0]
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      ResponsiveAlignment({
        label: "Text Alignment",
        type: "textalignment"
      },{
        align_desktop: "center"
      }),
      BoxStyles({
        name: 'icon',
        label: 'Icon',
        exclude: ['box_shadow']
      }),
      Font({
        name: 'number',
        label: 'Number',
        exclude: ['dark_mode']
      }),
      Field({
        name: 'prefix',
        label: 'Prefix',
        type: 'group',
        children: [
          {
            name: 'alignment',
            label: 'Alignment',
            type: 'choice',
            choices: [
              'Default',
              'Subscript',
              'Superscript'
            ],
            default: 'default'
          },
          ...Font({
            flat: true,
            path: ['prefix'],
            exclude: ['dark_mode','margin']
          }),
          {
            name: 'margin_right',
            label: 'Margin Right',
            type: 'number',
            suffix: 'px',
            default: null
          }
        ]
      }),
      Field({
        name: 'suffix',
        label: 'Suffix',
        type: 'group',
        children: [
          {
            name: 'alignment',
            label: 'Alignment',
            type: 'choice',
            choices: [
              'Default',
              'Subscript',
              'Superscript'
            ],
            default: 'default'
          },
          ...Font({
            flat: true,
            path: ['suffix'],
            exclude: ['dark_mode','margin']
          }),
          {
            name: 'margin_left',
            label: 'Margin Left',
            type: 'number',
            suffix: 'px',
            default: null
          }
        ]
      }),
      Font({
        name: 'description',
        label: 'Description',
        exclude: ['dark_mode']
      })
    ])
  ];
};
