import Field from "../_fields/Field.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import visibilityAdvanced from "../_fields/utility/visibilityAdvanced.mjs";
import placeholderImage from "../_fields/utility/placeholderImage.mjs";
import ResponsiveGrid from "../_fields/content/ResponsiveGrid.mjs";
import ResponsiveSlider from "../_fields/content/ResponsiveSlider.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import SliderStyles from "../_fields/styles/SliderStyles.mjs";

export default (fieldOptions) => {
  return [
    Field({
      name: 'content_type',
      label: 'Content Type',
      type: 'choice',
      required: true,
      choices: ['Company Logo','Logo Grid','Logo Slider'],
      default: 'company-logo'
    }),
    {
      name: 'add_sticky',
      label: "Is header logo?",
      type: 'boolean',
      inline_help_text: "If using this module in the theme sticky header, will allow you to use an alternate logo for when the header becomes sticky on scroll.",
      default: false,
      ...visibility('content_type','EQUAL','company-logo')
    },
    {
      name: 'logo_default',
      label: 'Logo',
      type: 'logo',
      ...visibility('content_type','EQUAL','company-logo')
    },
    {
      name: 'logo_link',
      label: 'Link',
      inline_help_text: 'By default logo link is pulled from the Logo link field in Settings > Logo > Branding.',
      type: 'text',
      ...visibility('content_type','EQUAL','company-logo')
    },
    {
      name: 'logo_sticky',
      label: 'Sticky Logo',
      inline_help_text: "Alt text of the rendered logo will always be that of the default logo.",
      responsive: false,
      resizable: true,
      show_loading: false,
      type: 'image',
      ...visibilityAdvanced('AND',[
        ['content_type','EQUAL','company-logo'],
        ['add_sticky','EQUAL',true]
      ])
    },
    Field({
      name: 'logos',
      label: 'Logos',
      type: 'group',
      occurrence: {
        min: 1,
        default: 6
      },
      children: [
        {
          name: 'logo',
          label: 'Logo',
          type: 'image',
          default: placeholderImage(155,60)
        },
        {
          name: 'link',
          label: 'Link',
          type: 'link'
        }
      ],
      ...visibility('content_type','NOT_EQUAL','company-logo')
    }),
    ResponsiveGrid({
      ...visibility('content_type','EQUAL','logo-grid')
    },{
      columns: [6,4,3],
      columnSpacing: [80,40,40],
      align: ['center','center','center'],
    }),
    ResponsiveSlider({
      name: 'layout_slider',
      ...visibility('content_type','EQUAL','logo-slider')
    },{
      slider_label: 'Logos',
      per_page: [4,3,2],
      per_move: [1,1,1],
      show_pagination: [false,false,false]
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      SliderStyles({
        ...visibility('content_type','EQUAL','logo-slider')
      })
    ])
  ];
};
