import Field from "../_fields/Field.mjs";
import ThemeText from "../_fields/content/ThemeText.mjs";
import Buttons from "../_fields/content/Buttons.mjs";
import LinkableImage from "../_fields/content/LinkableImage.mjs";
import Video from "../_fields/content/Video.mjs";
import Form from "../_fields/content/Form.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import TabStyles from "../_fields/styles/TabStyles.mjs";
import ThemeTextStyles from "../_fields/styles/ThemeTextStyles.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";
import ImageStyles from "../_fields/styles/ImageStyles.mjs";
import FormStyles from "../_fields/styles/FormStyles.mjs";
import VideoStyles from "../_fields/styles/VideoStyles.mjs";
import visibility from "../_fields/utility/visibility.mjs";

export default (fieldOptions) => {
  return [
    Field({
      name: 'tabs',
      label: 'Tabs',
      type: 'group',
      occurrence: {
        min: 1,
        sorting_label_field: 'tabs.title',
        default: 3
      },
      children: [
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          default: 'Day 01'
        },
        {
          name: 'description',
          label: 'Description',
          type: 'text',
          default: 'Month 0, 20XX'
        },
        {
          name: 'vertical_alignment',
          label: 'Vertical Alignment of Columns',
          type: 'choice',
          choices: [
            ['top','Top'],
            ['center','Center'],
            ['bottom','Bottom']
          ],
          default: 'center'
        },
        {
          name: 'columns',
          label: 'Columns',
          type: 'group',
          occurrence: {
            min: 1,
            default: 1,
            sorting_label_field: 'tabs.columns.column_name'
          },
          children: [
            {
              name: 'column_label',
              label: 'Label',
              type: 'text',
              inline_help_text: 'This field is just used as a label in the module editor repeater list.',
              default: 'Column Label'
            },
            {
              name: 'width',
              label: 'Width',
              type: 'number',
              inline_help_text: 'Columns align on a 12 column grid, so the sum of all columns should be no more than 12.',
              min: 0,
              max: 12,
              prefix: 'span',
              default: 12
            },
            {
              name: 'rows',
              label: 'Rows',
              type: 'group',
              occurrence: {
                min: 1,
                default: 1,
                sorting_label_field: 'tabs.columns.rows.row_label'
              },
              children: [
                {
                  name: 'row_label',
                  label: 'Label',
                  type: 'text',
                  inline_help_text: 'This field is just used as a label in the module editor repeater list.',
                  default: 'Row Label'
                },
                {
                  name: 'content_type',
                  label: 'Content Type',
                  type: 'choice',
                  choices: ['Text','Button','Image','Form','Video','Agenda'],
                  default: 'agenda'
                },
                {
                  name: 'events',
                  label: 'Events',
                  type: 'group',
                  occurrence: {
                    min: 1,
                    sorting_label_field: 'tabs.columns.rows.events.heading',
                    default: 5
                  },
                  children: [
                    ...ThemeText({
                      flat: true,
                      path: ['tabs.columns.rows.events']
                    },{
                      elements: ['eyebrow','heading','body-text'],
                      eyebrow: '9:00am - 10:30am',
                      semantic_heading_level: 4,
                      style_heading_level: 4,
                      heading: 'Lorem Ipsum Heading',
                      text: '<p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut</p>',
                      text_size: 'medium',
                    })
                  ],
                  ...visibility('tabs.columns.rows.content_type','EQUAL','agenda')
                },
                ...ThemeText({
                  path: ['tabs.columns.rows'],
                  flat: true,
                  ...visibility('tabs.columns.rows.content_type','EQUAL','text')
                }),
                ...LinkableImage({
                  path: ['tabs.columns.rows'],
                  flat: true,
                  ...visibility('tabs.columns.rows.content_type','EQUAL','image')
                }),
                ...Video({
                  path: ['tabs.columns.rows'],
                  flat: true,
                  ...visibility('tabs.columns.rows.content_type','EQUAL','video')
                }),
                ...Form({
                  path: ['tabs.columns.rows'],
                  flat: true,
                  ...visibility('tabs.columns.rows.content_type','EQUAL','form')
                }),
                Buttons({
                  path: ['tabs.columns.rows'],
                  occurrence: {
                    default: 1
                  },
                  ...visibility('tabs.columns.rows.content_type','EQUAL','button')
                })
              ]
            }
          ]
        }
      ]
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      TabStyles(),
      {
        name: 'timeline',
        label: 'Timeline',
        type: 'group',
        children: [
          {
            name: 'line',
            label: 'Line',
            type: 'group',
            children: [
              {
                name: 'width',
                label: 'Width',
                type: 'number',
                suffix: 'px',
                min: 1,
                placeholder: 2
              },
              {
                name: 'color',
                label: 'Color',
                type: 'color'
              }
            ]
          },
          {
            name: 'connector',
            label: 'Connector',
            type: 'group',
            children: [
              {
                name: 'size',
                label: 'Size',
                type: 'number',
                min: 1,
                suffix: 'px',
                placeholder: 20
              },
              {
                name: 'offset',
                label: 'Offset',
                type: 'number',
                suffix: 'px',
                inline_help_text: 'Used to move the connectors up (negative offset) or down (positive offset).'
              },
              ...BoxStyles({
                path: ['styles.timeline.connector'],
                flat: true,
                exclude: ['spacing','box_shadow']
              })
            ]
          },
          ...ThemeTextStyles({
            flat: true,
            repeater: true,
            path: ['styles.timeline'],
            exclude: ['alignment']
          })
        ]
      },
      ThemeTextStyles({
        path: ['styles']
      }),
      ImageStyles({label: 'Images'}),
      FormStyles({label: 'Forms'}),
      VideoStyles({label: 'Videos'})
    ])
  ];
};