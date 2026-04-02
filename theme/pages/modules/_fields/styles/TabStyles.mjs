import Field from "../Field.mjs";
import BoxStyles from "./BoxStyles.mjs";
import Borders from "./Borders.mjs";
import Font from "./Font.mjs";
import visibility from "../utility/visibility.mjs";
import Background from "./Background.mjs";
import Alignment from "./Alignment.mjs";

const tabStyleChoices = [
  [
    "link",
    "Link"
  ],
  [
    "button",
    "Button"
  ]
];

const TabStyles = (options = {}) => {
  const {
    name = 'tabs',
    path = ['styles'],
  } = options;

  return Field(
    {
      name,
      path,
      type: 'group',
      label: 'Tabs',
      children: [
        {
          name: "navigation_style",
          label: "Style",
          required: true,
          type: "choice",
          default: "button",
          choices: tabStyleChoices
        },
        {
          name: "navigation_gap",
          label: "Space between tabs",
          required: false,
          type: "number",
          suffix: "px",
          min: 0
        },
        Alignment({
          label: 'Alignment',
          type: 'choice',
          path: ['tabs']
        }, "LEFT"),
        {
          name: 'links',
          label: 'Links',
          type: 'group',
          children: [
            Font({
              name: 'main_text',
              label: 'Main Text',
              path: ['links'],
              exclude: ['margin','dark_mode'],
              hover: true
            }),
            Font({
              name: 'description_text',
              label: "Description Text",
              path: ['links'],
              exclude: ['margin','dark_mode'],
              hover: true
            }),
            Background({
              path: ['links'],
              box_type: 'tab',
              ...visibility('styles.tabs.navigation_style','EQUAL','button')
            }),
            Borders({
              path: ['links'],
              box_type: 'tab'
            }),
            {
              name: 'spacing',
              label: '',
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
          name: 'arrows',
          label: 'Arrows',
          type: 'group',
          help_text: 'When there are too many tabs to fit the width of the module the navigation will become a slider.',
          inline_help_text: 'When there are too many tabs to fit the width of the module the navigation will become a slider.',
          children: [
            {
              name: 'icon_type',
              label: 'Type',
              type: 'choice',
              choices: ['Arrow','Chevron']
            },
            {
              name: 'size',
              label: 'Size',
              type: 'number',
              min: 0,
              suffix: 'px'
            },
            {
              name: 'size_mobile',
              label: 'Size (Mobile)',
              type: 'number',
              min: 0,
              suffix: 'px'
            },
            {
              name: 'color',
              label: 'Color',
              type: 'color'
            },
            {
              name: 'color_hover',
              label: 'Color (Hover)',
              type: 'color'
            },
            ...BoxStyles({
              path: ['sliders.arrows'],
              flat: true,
              box_type: 'hover',
              exclude: ['box_shadow']
            })
          ]
        },
        ...BoxStyles({
          flat: true,
          exclude: ['box_shadow'],
          margin_visibility: false
        })
      ],
    },
  );
};

export default TabStyles;
export {
  tabStyleChoices,
};
