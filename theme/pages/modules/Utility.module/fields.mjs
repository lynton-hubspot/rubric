import Field from "../_fields/Field.mjs";
import Buttons from "../_fields/content/Buttons.mjs";
import Search from "../_fields/content/Search.mjs";
import Icon from "../_fields/content/Icon.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import Font from "../_fields/styles/Font.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import visibilityAdvanced from "../_fields/utility/visibilityAdvanced.mjs";
import SearchStyles from "../_fields/styles/SearchStyles.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";
import ImageStyles from "../_fields/styles/ImageStyles.mjs";
import Alignment from "../_fields/styles/Alignment.mjs";
import Strings, { globalStrings } from "../_fields/global/Strings.mjs";
import ListingSearch from "../_fields/content/ListingSearch.mjs";
import Scrollbar from "../_fields/styles/Scrollbar.mjs";

export default (fieldOptions) => {
  return [
    Field({
      name: 'utility_items',
      label: 'Utility Items',
      type: 'group',
      occurrence: {
        min: 1,
        default: 1,
        sorting_label_field: 'utility_type'
      },
      children: [
        {
          name: 'utility_type',
          label: 'Type',
          type: 'choice',
          required: true,
          choices: ['Button','Site Search','Listing Search','Language Switcher','Link List','Skip Link'],
          default: 'button'
        },
        Buttons({
          path: ['utility_items'],
          occurrence: {
            default: 1
          },
          ...visibility('utility_items.utility_type','EQUAL','button')
        },{
          buttons: [
            {
              button_type: 'content',
              link: {
                url: {
                  href: "https://themes.lyntonweb.com"
                }
              },
              text: 'Learn More',
              style: 'button button--primary'
            }
          ]
        }),
        ...Search({
          path: ['utility_items'],
          flat: true,
          ...visibility('utility_items.utility_type','EQUAL','site-search')
        }),
        ...ListingSearch({
          path: ['utility_items'],
          flat: true,
          ...visibility('utility_items.utility_type','EQUAL','listing-search')
        }),
        Field({
          name: 'label_display',
          label: 'Label Display Mode',
          type: 'choice',
          required: true,
          choices: [
            [
              'icon',
              'Icon'
            ],
            [
              'locale',
              'Current Locale'
            ],
            [
              'display-name',
              'Current Locale Display Name'
            ],
          ],
          default: 'display-name',
          ...visibility('utility_items.utility_type','EQUAL','language-switcher')
        }),
        Icon({
          name: 'switcher_icon',
          path: ['utility_items'],
          expanded: true,
          visibility: visibilityAdvanced("AND",[
            ['utility_items.utility_type','EQUAL','language-switcher'],
            ['utility_items.label_display','EQUAL','icon']
          ])
        },{
          type: 'image',
          icon_image: {
            'src': '{{ get_asset_url("../../assets/images/globe.svg") }}',
            'width': 22,
            'height': 22
          }
        }),
        Field({
          name: 'display_mode',
          label: 'Dropdown Display Mode',
          inline_help_text: 'The language of the text in the language switcher. PageLang means the names of languages will display in the language of the page the switcher is on. Localized means the name of each language will display in that language. Hybrid is a combination of the two.',
          type: 'choice',
          required: true,
          choices: ['Localized','PageLang','Hybrid'],
          default: 'localized',
          ...visibility('utility_items.utility_type','EQUAL','language-switcher')
        }),
        {
          name: 'button_label',
          label: 'Button Label',
          type: 'text',
          inline_help_text: 'This element does not display visually, it is for screen readers to identify the function of the language switcher button.',
          default: 'Switch language',
          ...visibility('utility_items.utility_type','EQUAL','language-switcher')
        },
        {
          name: 'links',
          label: 'Links',
          type: 'group',
          occurrence: {
            min: 1,
            max: null,
            default: 3,
            sorting_label_field: 'utility_items.links.text'
          },
          children: [
            Icon({
              path: ['utility_items.links']
            }),
            {
              name: 'text',
              label: 'Text',
              type: 'text',
              default: 'Text Link'
            },
            {
              name: 'link',
              label: 'Link',
              type: 'link',
              default: {
                url: {
                  href: 'https://themes.lyntonweb.com'
                }
              }
            }
          ],
          ...visibility('utility_items.utility_type','EQUAL','link-list')
        },
        {
          name: 'skip_link',
          label: 'Skip Link',
          type: 'group',
          inline_help_text: 'Creates a visually hidden link (will be visible in editor for easy click-to-edit access) that keyboard users can use to skip certain content (ex: site header, page navigation, etc). Module must be placed <i>before</i> the content you want to be skippable.',
          expanded: true,
          children: [
            {
              name: 'link_text',
              label: 'Link Text',
              type: 'text',
              default: 'Skip to content'
            },
            {
              name: 'anchor',
              label: 'Anchor',
              type: 'text',
              inline_help_text: 'The ID of the element that the link should skip focus to.',
              default: '#body'
            }
          ],
          ...visibility('utility_items.utility_type','EQUAL','skip-link')
        },
        {
          name: 'layout',
          label: 'Layout',
          type: 'group',
          children: [
            Field({
              name: 'divider',
              label: "Divider symbol between links",
              type: 'choice',
              required: true,
              choices: ['None','Slash','Vertical Bar','Bullet','Caret'],
              default: 'none'
            }),
            {
              name: 'spacing',
              label: 'Space between links',
              type: 'number',
              min: 0,
              suffix: 'px'
            }
          ],
          ...visibility('utility_items.utility_type','EQUAL','link-list')
        }
      ],
      default: [
        {
          utility_type: "button",
          buttons: [
            {
              button_type: 'content',
              link: {
                url: {
                  href: "https://themes.lyntonweb.com"
                }
              },
              text: 'Learn More',
              style: 'button button--primary'
            }
          ]
        }
      ],
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      SearchStyles({},{
        type: 'toggle'
      }),
      SearchStyles({
        name: 'listing_search',
        label: 'Listing Search',
        searchType: 'listing'
      },
      {
        type: 'box'
      }),
      Field({
        name: 'predictive_results',
        label: 'Predictive Results',
        type: 'group',
        children: [
          Alignment({
            path: 'styles.predictive_results',
            type: "textalignment"
          }, "LEFT"),
          {
            name: 'predictive_results_image',
            label: 'Image',
            type: 'group',
            children: [
              ...ImageStyles({
                path: 'styles.predictive_results_image',
                exclude: ['animation', 'background', 'box_shadow', 'spacing'],
                flat: true
              }),
              {
                name: 'image_width',
                label: 'Width',
                type: 'number',
                min: 0,
                suffix: 'px',
                display_width: 'half_width'
              },
              {
                name: 'image_height',
                label: 'Height',
                type: 'number',
                min: 0,
                suffix: 'px',
                display_width: 'half_width'
              }
            ]
          },
          Font({
            name: 'predictive_results_title',
            label: 'Title',
            exclude: ['dark_mode']
          }),
          Font({
            name: 'predictive_results_description',
            label: 'Description',
            exclude: ['dark_mode']
          }),
          Font({
            name: 'predictive_results_tags',
            label: 'Tags',
            exclude: ['dark_mode']
          }),
          Scrollbar({
            name: 'predictive_results_scrollbar',
            path: ['styles.predictive_results'],
            label: 'Scrollbar'
          }),
          ...BoxStyles({
            path: ['styles.predictive_results'],
            flat: true
          }),
        ]
      }),
      Font({
        name: 'links',
        label: 'Links List',
        exclude: ['dark_mode','margin'],
        hover: true
      }),
      Field({
        name: 'language_switcher',
        label: 'Language Switcher',
        type: 'group',
        children: [
          {
            name: 'lang_label',
            label: 'Label',
            type: 'group',
            children: [
              ...Font({
                flat: true,
                exclude: ['dark_mode'],
                hover: true,
                path: ['language_switcher.lang_label']
              }),
              ...BoxStyles({
                flat: true,
                box_type: 'hover',
                exclude: ['box_shadow'],
                path: ['language_switcher.lang_label']
              })
            ]
          },
          {
            name: 'lang_dropdown',
            label: 'Dropdown',
            type: 'group',
            children: [
              ...Font({
                flat: true,
                exclude: ['dark_mode','margin'],
                hover: true,
                path: ['language_switcher.lang_dropdown']
              }),
              ...BoxStyles({
                flat: true,
                box_type: 'hover',
                exclude: ['animate'],
                path: ['language_switcher.lang_dropdown']
              })
            ]
          }
        ]
      })
    ])
  ];
};
