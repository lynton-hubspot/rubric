import Field from "../_fields/Field.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import visibilityAdvanced from "../_fields/utility/visibilityAdvanced.mjs";
import BoxStylesContent from "../_fields/content/BoxStylesContent.mjs";
import Buttons, { buttonStyles } from "../_fields/content/Buttons.mjs";
import Icon from "../_fields/content/Icon.mjs";
import ThemeText from "../_fields/content/ThemeText.mjs";
import Search from "../_fields/content/Search.mjs";
import SocialMedia from "../_fields/content/SocialMedia.mjs";
import Alignment from "../_fields/styles/Alignment.mjs";
import ImageStyles from "../_fields/styles/ImageStyles.mjs";
import Scrollbar from "../_fields/styles/Scrollbar.mjs";
import ResponsiveAlignment from "../_fields/styles/ResponsiveAlignment.mjs";
import Borders from "../_fields/styles/Borders.mjs";
import DarkMode from "../_fields/styles/DarkMode.mjs";
import Font from "../_fields/styles/Font.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";
import ThemeTextStyles from "../_fields/styles/ThemeTextStyles.mjs";
import SearchStyles from "../_fields/styles/SearchStyles.mjs";
import IconStyles from "../_fields/styles/IconStyles.mjs";
import Advanced from "../_fields/global/Advanced.mjs";

const simpleMenuDefault = [
  {
    "linkLabel": "Templates",
    "linkUrl": "https://www.example.com",
    "type": "URL_LINK",
    "children": [
      {
        "linkLabel": "Template One",
        "linkUrl": "https://www.example.com",
        "type": "URL_LINK"
      },
      {
        "linkLabel": "Template Two",
        "linkUrl": "https://www.example.com",
        "type": "URL_LINK"
      },
      {
        "linkLabel": "Template Three",
        "linkUrl": "https://www.example.com",
        "type": "URL_LINK"
      }
    ]
  },
  {
    "linkLabel": "Documentation",
    "linkUrl": "https://www.example.com",
    "type": "URL_LINK"
  },
  {
    "linkLabel": "Support",
    "linkUrl": "https://www.example.com",
    "type": "URL_LINK"
  }
]

export default (fieldOptions) => {
  return [
    Field({
      name: "nav_type",
      label: "Navigation Type",
      type: "choice",
      choices: ["Static","Flyout","Hamburger"],
      default: "static"
    }),
    Field({
      name: "menu_type",
      label: "Menu Type",
      type: "choice",
      choices: ["Simple","HubSpot Navigation","Custom"],
      default: "custom",
      ...visibilityAdvanced("AND",[
        ["nav_type","NOT_EQUAL","hamburger"]
      ])
    }),
    {
      name: "hubspot_nav",
      label: "HubSpot Navigation",
      type: "menu",
      ...visibilityAdvanced("AND",[
        ["menu_type","EQUAL","hubspot-navigation"],
        ["nav_type","NOT_EQUAL","hamburger"]
      ])
    },
    Field({
      name: "simple_menu",
      label: "Simple Menu",
      required: true,
      type: "simplemenu",
      ...visibilityAdvanced("AND",[
        ["menu_type","EQUAL","simple"],
        ["nav_type","NOT_EQUAL","hamburger"]
      ]),
      default: simpleMenuDefault
    }),
    Field({
      name: "custom_nav",
      label: "Custom Navigation",
      type: "group",
      ...visibilityAdvanced("AND",[
        ["menu_type","EQUAL","custom"],
        ["nav_type","NOT_EQUAL","hamburger"]
      ]),
      occurrence: {
        min: null,
        max: null,
        sorting_label_field: 'linkLabel',
        default: 3
      },
      children: [
        {
          name: "linkLabel",
          label: "Label",
          type: "text",
          default: "Main Link"
        },
        {
          name: "url",
          label: "Link",
          type: "link",
          default: {
            url: {
              href: "https://themes.lyntonweb.com"
            },
            open_in_new_tab: false,
            no_follow: false
          }
        },
        {
          name: "linkParams",
          label: "Link Parameters",
          type: "text",
          inline_help_text: "Add an anchor (#anchor) or url parameters (?parameter=value) to the link.",
          default: ""
        },
        {
          name: "mega_menu",
          label: "Mega Menu",
          type: "boolean",
          inline_help_text: "If enabled, each item in the child menu will be a <i>column</i> in the dropdown that let's you add multiple rows of different types of content.",
          ...visibility("nav_type","EQUAL","flyout")
        },
        {
          name: "max_width",
          label: "Max Width",
          type: "number",
          inline_help_text: "Set to 0 to have the mega menu span the full width of the page.",
          min: 0,
          max: 1920,
          step: 1,
          default: 0,
          ...visibilityAdvanced("AND",[
            ["custom_nav.mega_menu","EQUAL",true],
            ["nav_type","EQUAL","flyout"]
          ])
        },
        {
          name: "menu_children",
          label: "Child Menu",
          type: "group",
          occurrence: {
            min: null,
            max: null,
            sorting_label_field: 'linkLabel',
            default: 3
          },
          children: [
            {
              name: "column_width",
              label: "Column Width",
              type: "number",
              min: 1,
              max: 12,
              step: 1,
              inline_help_text: "Sum of the widths of all columns must not exceed 12. On mobile all columns will span 100% the width of the menu.",
              default: 3,
              ...visibilityAdvanced("AND", [
                ["nav_type","EQUAL","flyout"],
                ["custom_nav.mega_menu", "EQUAL", true]
              ])
            },
            {
              name: "linkLabel",
              label: "Label",
              type: "text",
              default: "Child Link",
              ...visibilityAdvanced("OR", [
                ["nav_type","EQUAL","static"],
                ["custom_nav.mega_menu", "EQUAL", false]
              ])
            },
            {
              name: "url",
              label: "Link",
              type: "link",
              default: {
                url: {
                  href: "https://themes.lyntonweb.com"
                },
                open_in_new_tab: false,
                no_follow: false
              },
              ...visibilityAdvanced("OR", [
                ["nav_type","EQUAL","static"],
                ["custom_nav.mega_menu", "EQUAL", false]
              ])
            },
            {
              name: "linkParams",
              label: "Link Parameters",
              type: "text",
              inline_help_text: "Add an anchor (#anchor) or url parameters (?parameter=value) to the link.",
              default: "",
              ...visibilityAdvanced("OR", [
                ["nav_type","EQUAL","static"],
                ["custom_nav.mega_menu", "EQUAL", false]
              ])
            },
            {
              name: 'row',
              label: 'Row',
              type: 'group',
              occurrence: {
                min: null,
                max: null,
                sorting_label_field: 'custom_nav.menu_children.row.content_type',
                default: 3
              },
              ...visibilityAdvanced("AND", [
                ["nav_type","EQUAL","flyout"],
                ["custom_nav.mega_menu", "EQUAL", true]
              ]),
              children: [
                {
                  name: 'content_type',
                  label: 'Content Type',
                  type: 'choice',
                  choices: ["Static Menu","Collapsible Menu","Paged Menu","Descriptive Link","Image","Text","Buttons","Socials","Search"],
                  default: "static-menu"
                },
                {
                  name: "menu_type",
                  label: "Menu Type",
                  type: "choice",
                  choices: ["Simple","HubSpot Navigation","Custom"],
                  default: "simple",
                  ...visibility("custom_nav.menu_children.row.content_type","MATCHES_REGEX","(.*static|collapsible|paged)-menu.*")
                },
                {
                  name: "simple_menu",
                  label: "Menu",
                  required: true,
                  type: "simplemenu",
                  default: simpleMenuDefault,
                  ...visibilityAdvanced("AND",[
                    ["custom_nav.menu_children.row.content_type","MATCHES_REGEX","(.*static|collapsible|paged)-menu.*"],
                    ["custom_nav.menu_children.row.menu_type","EQUAL","simple"]
                  ])
                },
                {
                  name: "hubspot_nav",
                  label: "HubSpot Navigation",
                  type: "menu",
                  ...visibilityAdvanced("AND",[
                    ["custom_nav.menu_children.row.content_type","MATCHES_REGEX","(.*static|collapsible|paged)-menu.*"],
                    ["custom_nav.menu_children.row.menu_type","EQUAL","hubspot-navigation"]
                  ])
                },
                {
                  name: "custom_nav",
                  label: "Custom Navigation",
                  type: "group",
                  occurrence: {
                    min: null,
                    max: null,
                    sorting_label_field: 'linkLabel',
                    default: 3
                  },
                  children: [
                    {
                      name: "linkLabel",
                      label: "Label",
                      type: "text",
                      default: "Main Link"
                    },
                    {
                      name: "url",
                      label: "Link",
                      type: "link",
                      default: {
                        url: {
                          href: "https://themes.lyntonweb.com"
                        },
                        open_in_new_tab: false,
                        no_follow: false
                      }
                    },
                    {
                      name: "linkParams",
                      label: "Link Parameters",
                      type: "text",
                      inline_help_text: "Add an anchor (#anchor) or url parameters (?parameter=value) to the link.",
                      default: ""
                    }
                  ],
                  ...visibilityAdvanced("AND",[
                    ["custom_nav.menu_children.row.content_type","MATCHES_REGEX","(.*static|collapsible|paged)-menu.*"],
                    ["custom_nav.menu_children.row.menu_type","EQUAL","custom"]
                  ])
                },
                {
                  name: "columns",
                  label: "Columns",
                  type: 'group',
                  inline_help_text: "Number of columns to split menu into.",
                  children: [
                    {
                      name: 'desktop',
                      label: 'Desktop',
                      type: "number",
                      default: 0
                    },
                    {
                      name: 'tablet',
                      label: 'Tablet',
                      type: "number",
                      default: 0
                    },
                    {
                      name: 'mobile',
                      label: 'Mobile',
                      type: "number",
                      default: 0
                    }
                  ],
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","static_menu")
                },
                Icon({
                  path: ['custom_nav.menu_children.row'],
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","descriptive-link")
                }),
                {
                  name: "linkLabel",
                  label: "Label",
                  type: "text",
                  default: "Link",
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","descriptive-link")
                },
                {
                  name: "url",
                  label: "Link",
                  type: "link",
                  default: {
                    url: {
                      href: "https://themes.lyntonweb.com"
                    },
                    open_in_new_tab: false,
                    no_follow: false
                  },
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","descriptive-link")
                },
                {
                  name: "linkParams",
                  label: "Link Parameters",
                  type: "text",
                  inline_help_text: "Add an anchor (#anchor) or url parameters (?parameter=value) to the link.",
                  default: "",
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","descriptive-link")
                },
                {
                  name: "linkDescription",
                  label: "Link Description",
                  type: "text",
                  default: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut cursus eros nec porttitor tempor.",
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","descriptive-link")
                },
                {
                  name: 'image',
                  label: 'Image',
                  type: 'image',
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","image")
                },
                ThemeText({
                  path: ['custom_nav.menu_children.row'],
                  exclude: ['buttons'],
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","text")
                }),
                ...Search({
                  flat: true,
                  path: ['custom_nav.menu_children.row'],
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","search")
                }),
                SocialMedia({
                  path: ['custom_nav.menu_child.row'],
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","socials")
                }),
                Buttons({
                  path: ['custom_nav.menu_children.row'],
                  exclude: ['buttons'],
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","buttons")
                }),
                {
                  name: 'buttons_row',
                  label: 'Put buttons on single row?',
                  type: 'boolean',
                  default: false,
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","buttons")
                },
                {
                  name: 'full_width',
                  label: 'Full width buttons?',
                  type: 'boolean',
                  default: false,
                  ...visibility("custom_nav.menu_children.row.content_type","EQUAL","buttons")
                },
                ...BoxStylesContent({
                  path: ['custom_nav.menu_children.row'],
                  flat: true
                })
              ]
            },
            ...BoxStylesContent({
              path: ['custom_nav.menu_children'],
              exclude: ['margin_top','margin_bottom'],
              flat: true,
              visibility: {
                visibility_rules: "ADVANCED",
                advanced_visibility: {
                  boolean_operator: "AND",
                  criteria: [
                    {
                      controlling_field: 'nav_type',
                      controlling_value_regex: 'flyout',
                      operator: "EQUAL"
                    },
                    {
                      controlling_field: 'custom_nav.mega_menu',
                      controlling_value_regex: true,
                      operator: "EQUAL"
                    }
                  ]
                }
              }
            })
          ]
        }
      ]
    }),
    Field({
      name: 'position',
      label: 'Position',
      inline_help_text: 'Position of the popover menu within the browser window. Set to <i>Dropdown</i> to have the menu drop down from the toggle instead.',
      type: 'choice',
      choices: ['Left','Center','Right','Dropdown'],
      default: 'right',
      ...visibility("nav_type","EQUAL","hamburger")
    }),
    Field({
      name: "hamburger_max_width",
      label: "Max Width",
      type: "number",
      inline_help_text: "Set to 0 to have the mega menu span the full width of the page.",
      min: 0,
      max: 1920,
      step: 1,
      ...visibility("nav_type","EQUAL","hamburger")
    }),
    Field({
      name: "mega_menu",
      label: "Menu",
      type: "group",
      inline_help_text: "On mobile all columns will be 100% width.",
      occurrence: {
        min: 1,
        max: null,
        sorting_label_field: 'linkLabel',
        default: 1
      },
      ...visibility("nav_type","EQUAL","hamburger"),
      children: [
        {
          name: "column_width",
          label: "Column Width",
          type: "number",
          min: 1,
          max: 12,
          step: 1,
          inline_help_text: "Sum of the widths of all columns must not exceed 12.  On mobile all columns will span 100% the width of the menu.",
          default: 12
        },
        {
          name: 'row',
          label: 'Row',
          type: 'group',
          occurrence: {
            min: 1,
            max: null,
            sorting_label_field: 'mega_menu.row.content_type',
            default: 1
          },
          children: [
            {
              name: 'content_type',
              label: 'Content Type',
              type: 'choice',
              choices: ["Static Menu","Collapsible Menu","Paged Menu","Descriptive Link","Image","Text","Buttons","Socials","Search"],
              default: "collapsible-menu"
            },
            {
              name: "menu_type",
              label: "Menu Type",
              type: "choice",
              choices: ["Simple","HubSpot Navigation","Custom"],
              default: "simple",
              ...visibility("mega_menu.row.content_type","MATCHES_REGEX","(.*static|collapsible|paged)-menu.*")
            },
            {
              name: "simple_menu",
              label: "Menu",
              required: true,
              type: "simplemenu",
              default: simpleMenuDefault,
              ...visibilityAdvanced("AND",[
                ["mega_menu.row.content_type","MATCHES_REGEX","(.*static|collapsible|paged)-menu.*"],
                ["mega_menu.row.menu_type","EQUAL","simple"]
              ])
            },
            {
              name: "hubspot_nav",
              label: "HubSpot Navigation",
              type: "menu",
              ...visibilityAdvanced("AND",[
                ["mega_menu.row.content_type","MATCHES_REGEX","(.*static|collapsible|paged)-menu.*"],
                ["mega_menu.row.menu_type","EQUAL","hubspot-navigation"]
              ])
            },
            {
              name: "custom_nav",
              label: "Custom Navigation",
              type: "group",
              occurrence: {
                min: null,
                max: null,
                sorting_label_field: 'linkLabel',
                default: 3
              },
              children: [
                {
                  name: "linkLabel",
                  label: "Label",
                  type: "text",
                  default: "Main Link"
                },
                {
                  name: "url",
                  label: "Link",
                  type: "link",
                  default: {
                    url: {
                      href: "https://themes.lyntonweb.com"
                    },
                    open_in_new_tab: false,
                    no_follow: false
                  }
                },
                {
                  name: "linkParams",
                  label: "Link Parameters",
                  type: "text",
                  inline_help_text: "Add an anchor (#anchor) or url parameters (?parameter=value) to the link.",
                  default: ""
                }
              ],
              ...visibilityAdvanced("AND",[
                ["mega_menu.row.content_type","MATCHES_REGEX","(.*static|collapsible|paged)-menu.*"],
                ["mega_menu.row.menu_type","EQUAL","custom"]
              ])
            },
            {
              name: "columns",
              label: "Columns",
              type: 'group',
              inline_help_text: "Number of columns to split menu into.",
              children: [
                {
                  name: 'desktop',
                  label: 'Desktop',
                  type: "number",
                  default: 0
                },
                {
                  name: 'tablet',
                  label: 'Tablet',
                  type: "number",
                  default: 0
                },
                {
                  name: 'mobile',
                  label: 'Mobile',
                  type: "number",
                  default: 0
                }
              ],
              ...visibility("mega_menu.row.content_type","EQUAL","static-menu")
            },
            Icon({
              path: ['mega_menu.row'],
              ...visibility("mega_menu.row.content_type","EQUAL","descriptive-link")
            }),
            {
              name: "linkLabel",
              label: "Label",
              type: "text",
              default: "Link",
              ...visibility("mega_menu.row.content_type","EQUAL","descriptive-link")
            },
            {
              name: "url",
              label: "Link",
              type: "link",
              default: {
                url: {
                  href: "https://themes.lyntonweb.com"
                },
                open_in_new_tab: false,
                no_follow: false
              },
              ...visibility("mega_menu.row.content_type","EQUAL","descriptive-link")
            },
            {
              name: "linkParams",
              label: "Link Parameters",
              type: "text",
              inline_help_text: "Add an anchor (#anchor) or url parameters (?parameter=value) to the link.",
              default: "",
              ...visibility("mega_menu.row.content_type","EQUAL","descriptive-link")
            },
            {
              name: "linkDescription",
              label: "Link Description",
              type: "text",
              default: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut cursus eros nec porttitor tempor.",
              ...visibility("mega_menu.row.content_type","EQUAL","descriptive-link")
            },
            {
              name: 'image',
              label: 'Image',
              type: 'image',
              ...visibility("mega_menu.row.content_type","EQUAL","image")
            },
            ThemeText({
              path: ['mega_menu.row'],
              exclude: ['buttons'],
              ...visibility("mega_menu.row.content_type","EQUAL","text")
            }),
            SocialMedia({
              path: ['mega_menu.row'],
              ...visibility("mega_menu.row.content_type","EQUAL","socials")
            }),
            Buttons({
              path: ['mega_menu.row'],
              exclude: ['buttons'],
              ...visibility("mega_menu.row.content_type","EQUAL","buttons")
            }),
            {
              name: 'buttons_row',
              label: 'Put buttons on single row?',
              type: 'boolean',
              default: false,
              ...visibility("mega_menu.row.content_type","EQUAL","buttons")
            },
            {
              name: 'full_width',
              label: 'Full width buttons?',
              type: 'boolean',
              default: false,
              ...visibility("mega_menu.row.content_type","EQUAL","buttons")
            },
            ...Search({
              flat: true,
              path: ['mega_menu.row'],
              ...visibility("mega_menu.row.content_type","EQUAL","search")
            }),
            ...BoxStylesContent({
              path: ['mega_menu.row'],
              flat: true
            })
          ]
        },
        ResponsiveAlignment({
          type: 'choice',
          label: 'Alignment',
          path: ['mega_menu']
        }),
        ...BoxStylesContent({
          path: ['mega_menu'],
          exclude: ['margin_top', 'margin_bottom'],
          flat: true
        })
      ]
    }),
    {
      name: "columns",
      label: "Columns",
      type: 'group',
      inline_help_text: "Number of columns to split menu into. Set to 0 to distribute all items evenly on one row.",
      children: [
        {
          name: 'desktop',
          label: 'Desktop',
          type: "number",
          default: 0
        },
        {
          name: 'tablet',
          label: 'Tablet',
          type: "number",
          default: 0
        },
        {
          name: 'mobile',
          label: 'Mobile',
          type: "number",
          default: 0
        }
      ],
      ...visibility("nav_type","EQUAL","static")
    },
    {
      name: "strings",
      label: "Strings",
      help_text: "Text strings used throughout the module code for accessibility, placeholders, etc.",
      type: "group",
      children: [
        {
          name: "menu_id",
          label: "Menu ID",
          type: "text",
          required: true,
          inline_help_text: "A unique ID used in aria control markup for screen readers.",
          default: "menu",
          ...visibilityAdvanced("AND",[
            ["nav_type","NOT_EQUAL","static"]
          ])
        },
        {
          name: "menu_label",
          label: "Menu Label",
          inline_help_text: "Label to display next to hamburger toggle.",
          type: "text",
          default: "Menu",
          ...visibility("nav_type","EQUAL","hamburger")
        },
        {
          name: "close_label",
          label: "Close Label",
          inline_help_text: "Label to display next to close button.",
          type: "text",
          default: "Close",
          ...visibility("nav_type","EQUAL","hamburger")
        },
        {
          name: "nav_aria_label",
          label: "Nav Aria Label",
          type: "text",
          inline_help_text: "A unique label for the nav element so screen readers can differentiate it from other nav elements on the page.",
          placeholder: "Main Navigation",
          default: ""
        },
        {
          name: "hamburger_button",
          label: "Hamburger Button Screen Reader Text",
          inline_help_text: "Use % to insert the hamburger menu label into the text if one is set.",
          type: "text",
          required: true,
          default: "Click to open %",
          ...visibility("nav_type","EQUAL","hamburger")
        },
        {
          name: "close_button",
          label: "Close Button Screen Reader Text",
          inline_help_text: "Use % to insert the hamburger menu label into the text if one is set.",
          type: "text",
          required: true,
          default: "Close %",
          ...visibility("nav_type","EQUAL","hamburger")
        },
        {
          name: "item_toggle",
          label: "Nav Item Toggle Screen Reader Text",
          type: "text",
          required: true,
          inline_help_text: "Using <i>%label%</i> will dynamically add the link's label within the text.",
          default: "Toggle children for %label%",
          ...visibility("nav_type","NOT_EQUAL","static")
        }
      ]
    },
    Advanced(),
    Styles([
      {
        name: 'module',
        label: 'Module',
        type: 'group',
        children: [
          {
            name: 'alignment',
            label: 'Alignment',
            type: 'group',
            children: [
              ...ResponsiveAlignment({
                path: ['styles.module'],
                flat: true
              }),
            ],
            ...visibilityAdvanced("AND",[
              ["nav_type","NOT_EQUAL","static"]
            ])
          },
          {
            name: 'max_width',
            label: 'Max Width',
            type: 'number',
            suffix: 'px',
            inherited_value: {
              default_value_path: 'theme.header.max_width'
            }
          },
          {
            name: 'spacing',
            label: 'Spacing',
            type: 'spacing'
          }
        ]
      },
      {
        name: 'dropdown',
        label: 'Dropdowns/Popovers',
        type: 'group',
        children: [
          DarkMode(false, ['styles.dropdown'], 'dropdown content'),
          {
            name: 'alignment',
            label: 'Alignment',
            type: 'alignment',
            inline_help_text: 'Alignment of non-mega dropdowns in relation to their parent link.',
            alignment_direction: "HORIZONTAL",
            default: {
              "horizontal_align": "LEFT"
            },
            ...visibilityAdvanced("AND",[
              ["nav_type","EQUAL","flyout"]
            ])
          },
          {
            name: 'open_button',
            label: 'Hamburger Open Button',
            type: 'choice',
            choices: buttonStyles,
            inherited_value: {
              default_value_path: 'theme.header.hamburger.open_button'
            },
            ...visibility("nav_type","EQUAL","hamburger")
          },
          {
            name: 'close_button',
            label: 'Hamburger Close Button',
            type: 'choice',
            choices: buttonStyles,
            inherited_value: {
              default_value_path: 'theme.header.hamburger.close_button'
            },
            ...visibility("nav_type","EQUAL","hamburger")
          },
          {
            name: 'spacing_columns',
            label: 'Spacing between columns',
            type: 'number',
            min: 0
          },
          {
            name: 'spacing_rows',
            label: 'Spacing between rows',
            type: 'number',
            min: 0
          },
          ...BoxStyles({
            flat: true,
            path: ['styles.dropdown']
          }),
          {
            name: 'margin',
            label: 'Margin',
            type: 'spacing',
            visibility: {
              hidden_subfields: {
                'padding': true
              }
            }
          }
        ],
        ...visibilityAdvanced("OR",[
          ["nav_type","EQUAL","hamburger"],
          ["nav_type","EQUAL","flyout"]
        ])
      },
      {
        name: 'main_links',
        label: 'Main Links',
        type: 'group',
        children: [
          {
            name: 'spacing',
            label: 'Space between links',
            type: 'number',
            step: 1,
            suffix: 'px',
            ...visibilityAdvanced("OR",[
              ["nav_type","EQUAL","flyout"],
              ["nav_type","EQUAL","static"]
            ])
          },
          {
            name: 'spacing_rows',
            label: 'Space between rows',
            type: 'number',
            step: 1,
            suffix: 'px',
            ...visibility("nav_type","EQUAL","static")
          },
          {
            name: 'min_width',
            label: 'Min Width',
            type: 'number',
            step: 1,
            suffix: 'px',
            ...visibility("nav_type","EQUAL","flyout")
          },
          {
            name: 'text',
            label: 'Text',
            type: 'group',
            children: [
              {
                name: 'text_alignment',
                label: 'Text Alignment',
                type: 'group',
                children: [
                  ...ResponsiveAlignment({
                    type: 'textalignment',
                    path: ['styles.main_links'],
                    flat: true
                  })
                ],
                ...visibility("nav_type","NOT_EQUAL","flyout")
              },
              ...Font({
                path: ['styles.main_links'],
                exclude: ['semantic_heading_level','text_alignment','dark_mode'],
                flat: true
              })
            ]
          },
          {
            name: 'background',
            label: 'Background',
            type: 'group',
            children: [
              {
                name: 'color',
                label: 'Color',
                type: 'color',
                default: {}
              },
              {
                name: 'color_hover',
                label: 'Color (Hover)',
                type: 'color',
                default: {}
              }
            ]
          },
          {
            name: 'borders',
            label: 'Borders',
            type: 'group',
            children: [
              ...Borders({
                path: ['styles.main_links'],
                exclude: ['border_style_hover'],
                flat: true
              }),
              {
                name: 'remove_ends',
                label: 'Remove Ends?',
                type: 'boolean',
                help_text: 'On Static and Flyout - removes far left and right borders. On Collapsible and Paged - removes far top and bottom borders.',
              }
            ]
          },
          {
            name: 'padding',
            label: 'Padding',
            type: 'spacing',
            visibility: {
              hidden_subfields: {
                margin: true
              },
            }
          }
        ]
      },
      {
        name: 'child_links',
        label: 'Child Links',
        type: 'group',
        children: [
          {
            name: 'spacing',
            label: 'Space between links',
            type: 'number',
            step: 1,
            suffix: 'px',
            ...visibilityAdvanced("OR",[
              ["nav_type","EQUAL","flyout"],
              ["nav_type","EQUAL","static"]
            ])
          },
          {
            name: 'text',
            label: 'Text',
            type: 'group',
            children: [
              {
                name: 'text_alignment',
                label: 'Text Alignment',
                type: 'group',
                children: [
                  ...ResponsiveAlignment({
                    type: 'textalignment',
                    path: ['styles.child_links'],
                    flat: true
                  })
                ],
                ...visibility("nav_type","NOT_EQUAL","flyout")
              },
              ...Font({
                path: ['styles.child_main_links'],
                exclude: ['semantic_heading_level','text_alignment','dark_mode'],
                flat: true
              })
            ]
          },
          {
            name: 'background',
            label: 'Background',
            type: 'group',
            children: [
              {
                name: 'color',
                label: 'Color',
                type: 'color',
                default: {}
              },
              {
                name: 'color_hover',
                label: 'Color (Hover)',
                type: 'color',
                default: {}
              }
            ]
          },
          {
            name: 'borders',
            label: 'Borders',
            type: 'group',
            children: [
              ...Borders({
                path: ['styles.child_links'],
                exclude: ['border_style_hover, radius'],
                flat: true
              }),
              {
                name: 'remove_ends',
                label: 'Remove Ends?',
                type: 'boolean',
                help_text: 'Removes far top and bottom borders.',
              }
            ]
          },
          {
            name: 'padding',
            label: 'Padding',
            type: 'spacing',
            visibility: {
              hidden_subfields: {
                margin: true
              }
            }
          }
        ]
      },
      {
        name: 'descriptive_links',
        label: 'Descriptive Links',
        type: 'group',
        help_text: 'Only applicable to mega menu style.',
        children: [
          {
            name: 'text_alignment',
            label: 'Text Alignment',
            type: 'textalignment',
            alignment_direction: "HORIZONTAL",
            default: {
              "text_align": "LEFT"
            }
          },
          Font({
            name: 'link',
            label: 'Link',
            path: ['styles.descriptive_links'],
            exclude: ['dark_mode']
          }),
          Font({
            name: 'description',
            label: 'Description',
            path: ['styles.descriptive_links'],
            exclude: ['font_hover','dark_mode']
          })
        ],
        ...visibilityAdvanced("OR",[
          ["nav_type","EQUAL","hamburger"],
          ["nav_type","EQUAL","flyout"]
        ])
      },
      {
        name: 'collapsible',
        label: 'Collapsible Menu',
        type: 'group',
        help_text: 'Only applicable to mega menu style.',
        children: [
          {
            name: 'main_links',
            label: 'Main Links',
            type: 'group',
            children: [
              {
                name: 'spacing',
                label: 'Space between links',
                type: 'number',
                step: 1,
                suffix: 'px',
              },
              {
                name: 'text',
                label: 'Text',
                type: 'group',
                children: [
                  {
                    name: 'text_alignment',
                    label: 'Text Alignment',
                    type: 'textalignment',
                    alignment_direction: "HORIZONTAL",
                    default: {
                      "text_align": "LEFT"
                    },
                    ...visibility("nav_type","NOT_EQUAL","flyout")
                  },
                  ...Font({
                    path: ['styles.collapsible.main_links'],
                    exclude: ['semantic_heading_level','text_alignment','dark_mode'],
                    flat: true
                  })
                ]
              },
              {
                name: 'background',
                label: 'Background',
                type: 'group',
                children: [
                  {
                    name: 'color',
                    label: 'Color',
                    type: 'color',
                    default: {}
                  },
                  {
                    name: 'color_hover',
                    label: 'Color (Hover)',
                    type: 'color',
                    default: {}
                  }
                ]
              },
              {
                name: 'borders',
                label: 'Borders',
                type: 'group',
                children: [
                  ...Borders({
                    path: ['styles.collapsible.main_links'],
                    exclude: ['border_style_hover'],
                    flat: true
                  }),
                  {
                    name: 'remove_ends',
                    label: 'Remove Ends?',
                    type: 'boolean',
                    help_text: 'On Static and Flyout - removes far left and right borders. On Collapsible and Paged - removes far top and bottom borders.',
                  }
                ]
              },
              {
                name: 'padding',
                label: 'Padding',
                type: 'spacing',
                visibility: {
                  hidden_subfields: {
                    margin: true
                  },
                }
              }
            ]
          },
          {
            name: 'child_links',
            label: 'Child Links',
            type: 'group',
            children: [
              {
                name: 'spacing',
                label: 'Space between links',
                type: 'number',
                step: 1,
                suffix: 'px'
              },
              {
                name: 'text',
                label: 'Text',
                type: 'group',
                children: [
                  {
                    name: 'text_alignment',
                    label: 'Text Alignment',
                    type: 'textalignment',
                    alignment_direction: "HORIZONTAL",
                    default: {
                      "text_align": "LEFT"
                    }
                  },
                  ...Font({
                    path: ['styles.collapsible.child_links'],
                    exclude: ['semantic_heading_level','text_alignment','dark_mode'],
                    flat: true
                  })
                ]
              },
              {
                name: 'background',
                label: 'Background',
                type: 'group',
                children: [
                  {
                    name: 'color',
                    label: 'Color',
                    type: 'color',
                    default: {}
                  },
                  {
                    name: 'color_hover',
                    label: 'Color (Hover)',
                    type: 'color',
                    default: {}
                  }
                ]
              },
              {
                name: 'borders',
                label: 'Borders',
                type: 'group',
                children: [
                  ...Borders({
                    path: ['styles.collapsible.child_links'],
                    exclude: ['border_style_hover, radius'],
                    flat: true
                  }),
                  {
                    name: 'remove_ends',
                    label: 'Remove Ends?',
                    type: 'boolean',
                    help_text: 'Removes far top and bottom borders.',
                  }
                ]
              },
              {
                name: 'padding',
                label: 'Padding',
                type: 'spacing',
                visibility: {
                  hidden_subfields: {
                    margin: true
                  }
                }
              }
            ]
          }
        ],
        ...visibilityAdvanced("OR",[
          ["nav_type","EQUAL","hamburger"],
          ["nav_type","EQUAL","flyout"]
        ])
      },
      {
        name: 'text',
        label: 'Text',
        type: 'group',
        children: [
          ...ThemeTextStyles({
            path: ['styles.text'],
            exclude: ['padding','padding_mobile'],
            repeater: true,
            flat: true
          })
        ],
        ...visibilityAdvanced("OR",[
          ["nav_type","EQUAL","hamburger"],
          ["nav_type","EQUAL","flyout"]
        ])
      },
      SearchStyles(),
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
      IconStyles({
        name: 'socials',
        label: 'Socials',
        path: ['styles']
      })
    ], true),
  ];
};
