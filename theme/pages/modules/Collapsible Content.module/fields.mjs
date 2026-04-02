import Field from "../_fields/Field.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ThemeText from "../_fields/content/ThemeText.mjs";
import ThemeTextStyles from "../_fields/styles/ThemeTextStyles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Font from "../_fields/styles/Font.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import Borders from "../_fields/styles/Borders.mjs";
import responsiveFields from "../_fields/utility/responsiveFields.mjs";

const responsiveColumns = (name, index) => {
  return [
    {
      name: 'columns',
      label: 'Columns',
      type: 'number',
      min: 1,
      default: 1
    },
    {
      name: 'column_spacing',
      label: 'Column Spacing',
      type: 'number',
      min: 0,
      suffix: 'px',
      default: null
    }
  ]
};

export default (fieldOptions) => {
  const childPath = ['items'];

  return [
    {
      name: 'dropdown_label',
      label: 'Dropdown Label',
      inline_help_text: 'Add a label to the dropdown arrow of each item',
      type: 'text',
      default: null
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
      inline_help_text: "HTML element to use for the title of each item.",
      default: 3
    },
    ,
    {
      name: "style_heading_level",
      label: "Style Heading Level",
      required: true,
      type: "number",
      min: 1,
      max: 6,
      prefix: "h",
      inline_help_text: "Match the styles of another heading level, regardless of the semantic element level.",
      default: 4
    },
    Field({
      name: "items",
      label: "Items",
      type: "group",
      occurrence: {
        min: 0,
        max: null,
        sorting_label_field: "items.item_title",
        default: 3
      },
      children: [
        {
          name: 'open',
          label: 'Open by default',
          type: 'boolean',
          default: false
        },
        {
          name: "item_title",
          label: "Title",
          required: true,
          type: "text",
          default: "Lorem Ipsum Dolor Sit Amet"
        },
        {
          name: "item_tags",
          label: "Tags",
          type: "text",
          show_emoji_picker: true,
          occurrence: {
            default: 0
          }
        },
        ...ThemeText({
          path: childPath,
          flat: true,
        },{
          elements: ['body-text'],
          text_size: 'medium'
        })
      ]
    }),
    Field({
      name: "include_schema",
      label: "Include FAQ schema?",
      help_text: "If checked, this module will be used for schema.org FAQ markup. This should only be checked on one FAQ module per page.",
      type: "boolean",
      default: true
    }),
    {
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: [
        Field({
          name: 'divider',
          label: "Divider symbol between tags",
          type: 'choice',
          required: true,
          choices: ['None','Slash','Vertical Bar','Bullet','Caret'],
          default: 'bullet'
        }),
        ...responsiveFields(responsiveColumns)
      ]
    },
    Advanced(),
    Styles([
      ModuleStyles(),
      Field({
        name: 'summary',
        label: 'Summary',
        type: 'group',
        children: [
          {
            name: 'borders',
            label: 'Border',
            type: 'group',
            children: [
              {
                name: 'remove_top_border',
                label: 'Remove top most border',
                type: 'boolean',
                default: true
              },
              {
                name: 'remove_bottom_border',
                label: 'Remove bottom most border',
                type: 'boolean',
                default: false
              },
              ...Borders({
                path: ['styles.summary.borders'],
                exclude: ['radius'],
                flat: true
              })
            ]
          },
          Font({
            name: 'title',
            label: 'Title',
            path: ['styles.summary'],
            exclude: ['dark_mode'],
            hover: true
          }),
          Field({
            name: 'dropdown',
            label: 'Dropdown',
            type: 'group',
            children: [
              {
                name: 'size',
                label: 'Arrow Size',
                type: 'number',
                min: 0,
                suffix: "px"
              },
              {
                name: 'color',
                label: 'Arrow Color',
                type: 'color'
              },
              Font({
                name: 'dropdown_label',
                label: 'Label',
                path: ['styles.summary.dropdown'],
                exclude: ['dark_mode','margin'],
                hover: true
              },{
                font_hover: {
                  styles: {
                    "text-decoration": "underline"
                  }
                }
              })
            ]
          }),
          Font({
            name: 'tags',
            label: 'Tags',
            exclude: ['dark_mode','margin'],
            path: ['styles.summary']
          })
        ]
      }),
      {
        name: 'content',
        label: 'Content',
        type: 'group',
        children: [
          ...ThemeTextStyles({
            path: ['styles.content'],
            text_path: 'items',
            repeater: true,
            flat: true
          })
        ]
      }
    ]),
  ];
};
