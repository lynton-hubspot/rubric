import Field from "../_fields/Field.mjs";
import Button from "../_fields/content/Buttons.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import Font from "../_fields/styles/Font.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";
import Borders from "../_fields/styles/Borders.mjs";

export default (fieldOptions) => {
  return [
    {
      name: "heading",
      label: "Heading",
      type: "text",
      allow_new_line: true,
      default: 'Course Overview'
    },
    {
      name: "semantic_heading_level",
      label: "Semantic Heading Level",
      required: true,
      type: "number",
      min: 1,
      max: 6,
      prefix: "h",
      help_text: "Headings should form a hierarchy on the page without skipping levels. For example, an h3 should not appear without an h2 preceding it somewhere.",
      inline_help_text: "HTML element to use for this heading.",
      ...visibility('heading','NOT_EMPTY'),
      default: 3
    },
    {
      name: "style_heading_level",
      label: "Style Heading Level",
      required: true,
      type: "number",
      min: 1,
      max: 6,
      prefix: "h",
      inline_help_text: "Match the styles of another heading level, regardless of the semantic element level.",
      ...visibility('heading','NOT_EMPTY'),
      default: 3
    },
    {
      name: 'tags',
      label: 'Tags',
      type: 'text',
      show_emoji_picker: true,
      occurrence: {
        default: 2
      },
      default: [
        '4.5 ⭐',
        '4 Lesson Series'
      ]
    },
    Field({
      name: 'items',
      label: 'Info Items',
      type: 'group',
      occurrence: {
        default: 3
      },
      children: [
        {
          name: "heading",
          label: "Heading",
          type: "text",
          allow_new_line: true,
          default: 'Beginner Level'
        },
        {
          name: 'tooltip',
          label: 'Tooltip',
          type: 'text',
          allow_new_line: true,
          ...visibility('items.heading','NOT_EMPTY')
        },
        {
          name: 'text',
          label: 'Text',
          type: 'richtext',
          default: '<p>No Pre-requisites required</p>'
        }
      ],
      default: [
        {
          heading: "Beginner Level",
          tooltip: "A tooltip to provide more context",
          text: "<p>No Pre-requisites required</p>"
        },
        {
          heading: "37 Total Hours (Approximately)"
        },
        {
          heading: "Flexible Schedule",
          text: "<p>Learn At Your Own Pace"
        }
      ]
    }),
    Button({
      occurrence: {
        default: 1
      }
    },{
      buttons: [
        {
          button_type: 'content',
          link: {
            url: {
              href: "https://themes.lyntonweb.com"
            }
          },
          text: 'View Course Schedule',
          style: 'button button--text',
          narrow: false,
          arrow: true
        }
      ]
    }),
    Field({
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: [
        {
          name: 'divider',
          label: "Divider symbol between tags",
          type: 'choice',
          required: true,
          choices: ['None','Slash','Vertical Bar','Bullet','Caret'],
          default: 'vertical-bar'
        }
      ]
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      Field({
        name: 'heading',
        label: 'Heading',
        type: 'group',
        path: ['styles'],
        children: [
          ...Font({
            exclude: ['dark_mode'],
            path: ['styles.heading'],
            flat: true
          }),
          ...Borders({
            path: ['styles.heading'],
            exclude: ['radius'],
            box_type: 'normal',
            flat: true
          })
        ]
      }),
      Font({
        name: 'tags',
        label: "Tags",
        exclude: ['dark_mode'],
        path: ['styles']
      }),
      Field({
        name: 'info',
        label: 'Info',
        type: 'group',
        children: [
          Font({
            name: 'heading',
            label: "Heading",
            exclude: ['dark_mode'],
            path: ['styles.info']
          }),
          Field({
            name: 'tooltip',
            label: 'Tooltip',
            type: 'group',
            children: [
              ...Font({
                exclude: ['dark_mode','margin'],
                path: ['styles.info.tooltip'],
                flat: true
              }),
              ...BoxStyles({
                path: ['styles.info.tooltip'],
                box_type: 'normal',
                flat: true
              })
            ]
          }),
          Font({
            name: 'text',
            label: "Text",
            exclude: ['dark_mode','margin'],
            path: ['styles.info']
          }),
          {
            name: 'margin',
            label: '',
            type: 'spacing',
            visibility: {
              hidden_subfields: {
                padding: true
              }
            }
          }
        ]
      }),
      Field({
        name: 'buttons',
        label: 'Buttons',
        type: 'group',
        path: ['styles'],
        children: [
          {
            name: 'margin',
            label: '',
            type: 'spacing',
            visibility: {
              hidden_subfields: {
                padding: true
              }
            }
          }
        ]
      })
    ])
  ];
};
