import Field from "../_fields/Field.mjs";
import ThemeText from "../_fields/content/ThemeText.mjs";
import Buttons from "../_fields/content/Buttons.mjs";
import Strings, { globalStrings } from "../_fields/global/Strings.mjs";
import ResponsiveGrid from "../_fields/content/ResponsiveGrid.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import DarkMode from "../_fields/styles/DarkMode.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";
import Font from "../_fields/styles/Font.mjs";
import Alignment from "../_fields/styles/Alignment.mjs";
import ThemeTextStyles from "../_fields/styles/ThemeTextStyles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import Borders from "../_fields/styles/Borders.mjs";

export default (fieldOptions) => {
  return [
    Field({
      name: 'boxes',
      label: 'Pricing Boxes',
      type: 'group',
      occurrence: {
        min: 1,
        default: 3,
        sorting_label_field: 'boxes.title'
      },
      children: [
        {
          name: 'featured',
          label: 'Make this a featured product?',
          type: 'boolean',
          display: 'toggle'
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          default: 'Day Pass'
        },
        {
          name: 'featured_label',
          label: 'Featured Label',
          type: 'text',
          default: 'Best Value',
          ...visibility('boxes.featured','EQUAL',true)
        },
        {
          name: 'price',
          label: 'Price',
          type: 'text',
          display_width: 'half_width',
          default: "24"
        },
        {
          name: 'price_superscript',
          label: 'Price Superscript',
          type: 'text',
          display_width: 'half_width',
          default: '99'
        },
        {
          name: 'price_aria',
          label: 'Price Aria',
          type: 'text',
          inline_help_text: 'This text does not visually display. It is what screen readers will read off instead of the separated Price and Price Superscript so that it is understandable to unsighted users.',
          default: '$24.99'
        },
        {
          name: 'price_descriptor',
          label: 'Price Descriptor',
          type: 'text',
          default: '/ per user'
        },
        ThemeText({
          name: 'additional_info',
          label: 'Additional Information',
          path: ['boxes']
        },{
          elements: ['body-text'],
          eyebrow: '',
          heading: '',
          semantic_heading_level: 4,
          style_heading_level: 5,
          text: '<p>What You\'ll Get</p><ul><li>Lorem ipsum dolor sit</li><li>Lorem ipsum dolor sit</li><li>Lorem ipsum dolor sit</li></ul>',
          text_size: 'medium',
          lists_icon: true
        }),
        Buttons({
          path: ['boxes'],
          occurrence: {
            default: 1,
            sorting_label_field: 'text'
          }
        },{
          buttons: [
            {
              "button_type": "content",
              "link": {
                "url": {
                  "href": "https://themes.lyntonweb.com"
                }
              },
              "text": "Learn More",
              "style": "button button--primary"
            }
          ]
        })
      ],
      default: [
        {
          featured: false,
          title: 'Day Pass',
          featured_label: '',
          price: "24",
          price_superscript: "99",
          price_aria: "$24.99",
          price_descriptor: '/ per user',
          additional_info: {
            visible_elements: ['body-text'],
            text: '<p>What You\'ll Get</p><ul><li>Lorem ipsum dolor sit</li><li>Lorem ipsum dolor sit</li></ul>',
            text_size: 'medium',
            lists_icon: true
          },
          buttons: [
            {
              "button_type": "content",
              "link": {
                "url": {
                  "href": "https://themes.lyntonweb.com"
                }
              },
              "text": "Learn More",
              "style": "button button--primary"
            }
          ]
        },
        {
          featured: false,
          title: 'Monthly Pass',
          featured_label: '',
          price: "49",
          price_superscript: "99",
          price_aria: "$49.99",
          price_descriptor: '/ per user',
          additional_info: {
            visible_elements: ['body-text'],
            text: '<p>What You\'ll Get</p><ul><li>Lorem ipsum dolor sit</li><li>Lorem ipsum dolor sit</li><li>Lorem ipsum dolor sit</li></ul>',
            text_size: 'medium',
            lists_icon: true
          },
          buttons: [
            {
              "button_type": "content",
              "link": {
                "url": {
                  "href": "https://themes.lyntonweb.com"
                }
              },
              "text": "Learn More",
              "style": "button button--primary"
            }
          ]
        },
        {
          featured: true,
          title: 'Yearly Pass',
          featured_label: 'Best Value',
          price: "199",
          price_superscript: "99",
          price_aria: "$199.99",
          price_descriptor: '/ per user',
          additional_info: {
            visible_elements: ['body-text'],
            text: '<p>What You\'ll Get</p><ul><li>Lorem ipsum dolor sit</li><li>Lorem ipsum dolor sit</li><li>Lorem ipsum dolor sit</li><li>Lorem ipsum dolor sit</li></ul>',
            text_size: 'medium',
            lists_icon: true
          },
          buttons: [
            {
              "button_type": "content",
              "link": {
                "url": {
                  "href": "https://themes.lyntonweb.com"
                }
              },
              "text": "Learn More",
              "style": "button button--tertiary"
            }
          ]
        }
      ]
    }),
    ResponsiveGrid({},{
      columns: [3,2,1],
      columnSpacing: [32,32,0],
      width_type: ['even','even','even']
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      Field({
        name: 'default_box',
        label: 'Default Box',
        type: 'group',
        children: [
          DarkMode(false, ['styles.default_box']),
          Field({
            name: 'title',
            label: 'Title',
            path: ['styles.default_box'],
            type: 'group',
            children: [
              {
                name: "semantic_heading_level",
                label: "Semantic Heading Level",
                required: true,
                type: "number",
                inline_help_text: "HTML element to use for this heading.",
                help_text: "Headings should form a hierarchy on the page without skipping levels. For example, an h3 should not appear without an h2 preceding it somewhere.",
                min: 1,
                max: 6,
                prefix: "h",
                default: 3
              },
              ...Font({
                flat: true,
                path: ['styles.default_box.title'],
                exclude: ['dark_mode']
              }),
              ...Borders({
                path: ['styles.default_box.title'],
                exclude: ['radius'],
                flat: true
              })
            ]
          }),
          Field({
            name: 'price',
            label: 'Price',
            type: 'group',
            path: ['styles.default_box'],
            children: [
              ...Font({
                flat: true,
                path: ['styles.default_box.price'],
                exclude: ['dark_mode']
              }),
              Font({
                name: 'cents',
                label: 'Cents',
                path: ['styles.default_box.price'],
                exclude: ['dark_mode','margin']
              }),
              Font({
                name: 'description',
                label: 'Description',
                path: ['styles.default_box.price'],
                exclude: ['dark_mode','margin']
              })
            ]
          }),
          ThemeTextStyles({
            name: 'additional_info',
            label: 'Additional Info',
            path: ['styles.default_box']
          }),
          {
            name: 'buttons',
            label: 'Buttons',
            type: 'group',
            children: [
              Alignment({
                path: ['styles.default_box']
              }, "CENTER")
            ]
          },
          ...BoxStyles({
            path: ['styles.default_box'],
            flat: true
          })
        ]
      }),
      Field({
        name: 'featured_box',
        label: 'Featured Box',
        type: 'group',
        children: [
          DarkMode(true, ['styles.featured_box']),
          Field({
            name: 'title',
            label: 'Title',
            path: ['styles.featured_box'],
            type: 'group',
            children: [
              {
                name: "semantic_heading_level",
                label: "Semantic Heading Level",
                required: true,
                type: "number",
                inline_help_text: "HTML element to use for this heading.",
                help_text: "Headings should form a hierarchy on the page without skipping levels. For example, an h3 should not appear without an h2 preceding it somewhere.",
                min: 1,
                max: 6,
                prefix: "h",
                default: 3
              },
              ...Font({
                flat: true,
                path: ['styles.featured_box.title'],
                exclude: ['dark_mode']
              }),
              ...Borders({
                path: ['styles.featured_box.title'],
                exclude: ['radius'],
                flat: true
              })
            ]
          }),
          Field({
            name: 'feature_label',
            label: 'Feature Label',
            type: 'group',
            children: [
              ...Font({
                flat: true,
                path: ['styles.featured_box.feature_label'],
                exclude: ['dark_mode','margin']
              }),
              ...BoxStyles({
                flat: true,
                path: ['styles.featured_box.feature_label'],
                exclude: ['box_shadow']
              })
            ]
          }),
          Field({
            name: 'price',
            label: 'Price',
            type: 'group',
            path: ['styles.featured_box'],
            children: [
              ...Font({
                flat: true,
                path: ['styles.featured_box.price'],
                exclude: ['dark_mode']
              }),
              Font({
                name: 'cents',
                label: 'Cents',
                path: ['styles.featured_box.price'],
                exclude: ['dark_mode','margin']
              }),
              Font({
                name: 'description',
                label: 'Description',
                path: ['styles.featured_box.price'],
                exclude: ['dark_mode','margin']
              })
            ]
          }),
          ThemeTextStyles({
            name: 'additional_info',
            label: 'Additional Info',
            path: ['styles.featured_box']
          }),
          {
            name: 'buttons',
            label: 'Buttons',
            type: 'group',
            children: [
              Alignment({
                path: ['styles.featured_box.buttons']
              }, "CENTER")
            ]
          },
          ...BoxStyles({
            path: ['styles.featured_box'],
            flat: true
          },{
            background: {
              inherit: {
                background_color: 'theme.global.colors.backgrounds.dark'
              }
            }
          })
        ]
      })
    ], true)
  ];
};
