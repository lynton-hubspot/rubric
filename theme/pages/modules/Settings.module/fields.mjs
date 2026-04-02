import Field from '../_fields/Field.mjs';
import visibility from '../_fields/utility/visibility.mjs';
import Styles from '../_fields/styles/Styles.mjs';
import BoxStyles from '../_fields/styles/BoxStyles.mjs';
import responsiveFields from "../_fields/utility/responsiveFields.mjs";

const responsiveMarginFields = (name, index) => {
  return [
    {
      name: 'top',
      label: 'Top',
      type: 'number',
      display_width: "half_width",
      min: 0,
      suffix: 'px',
      default: null
    },
    {
      name: 'bottom',
      label: 'Bottom',
      type: 'number',
      display_width: "half_width",
      min: 0,
      suffix: 'px',
      default: null
    },
    {
      name: 'left',
      label: 'Left',
      type: 'number',
      display_width: "half_width",
      min: 0,
      suffix: 'px',
      default: null
    },
    {
      name: 'right',
      label: 'Right',
      type: 'number',
      display_width: "half_width",
      min: 0,
      suffix: 'px',
      default: null
    }
  ]
}

const responsiveWidthFields = (name, index) => {
  return [
    {
      name: 'fit_content',
      label: 'Fit To Content',
      inline_help_text: 'Width stretches to fit the content inside within the available space.',
      type: 'boolean',
      display: 'toggle',
      default: false
    },
    {
      name: 'unit',
      label: 'Unit',
      type: 'choice',
      required: true,
      inline_help_text: 'The unit to use for the width. Percents will act responsively with size of the screen, pixels will keep the column at a static width.',
      choices: ['px','%'],
      default: '%',
      ...visibility(`custom_columns.width.${name}.fit_content`,'EQUAL',false)
    },
    {
      name: 'width',
      label: 'Width',
      type: 'number',
      ...visibility(`custom_columns.width.${name}.fit_content`,'EQUAL',false)
    }
  ]
}

export default (fieldOptions) => {
  return [
    {
      name: 'section_options',
      label: 'Toggle Options',
      type: 'choice',
      multiple: true,
      reordering_enabled: false,
      inline_help_text: 'Go to the Styles tab to edit Overlay and Two Tone Background options.',
      display: "checkbox",
      choices: [
        [
          'overlay',
          'Add Overlay'
        ],
        [
          'two-tone-background',
          'Add Two Tone Background'
        ],
        [
          'border-shapes',
          'Add Clipped Border Shapes'
        ],
        [
          'overlap',
          'Add Overlap'
        ],
        [
          'custom-columns',
          'Customize Columns'
        ]
      ],
      default: []
    },
    Field({
      name: 'overlap',
      label: 'Overlap',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'section',
          label: 'Overlap Section:',
          type: 'choice',
          required: true,
          display: 'radio',
          choices: ['None','Above','Below'],
          default: 'none'
        },
        {
          name: 'distance',
          label: 'Distance',
          type: 'number',
          inline_help_text: 'A percentage of the height of the current section that should overlap the adjacent section.',
          min: 0,
          max: 100,
          suffix: '%',
          default: 50
        },
        {
          name: 'max_width',
          label: 'Max Width of Section',
          type: 'number',
          min: 0,
          max: 1980
        }
      ],
      ...visibility('section_options','MATCHES_REGEX','\\boverlap')
    }),
    Field({
      name: 'custom_columns',
      label: 'Custom Columns',
      type: 'group',
      expanded: true,
      occurrence: {
        min: null,
        max: 12,
        default: 0
      },
      children: [
        {
          name: 'number',
          label: 'Number Order',
          inline_help_text: 'This is the order of which the column has been added to the section and is required to be able to target the specific column.',
          type: 'number',
          prefix: 'Column ',
          required: true,
          min: 1,
          max: 12,
          default: 1
        },
        Field({
          name: 'margin',
          label: 'Margin',
          type: 'group',
          children: responsiveFields(responsiveMarginFields)
        }),
        Field({
          name: 'width',
          label: 'Width',
          type: 'group',
          children: responsiveFields(responsiveWidthFields)
        }),
        {
          name: 'order',
          label: 'Order',
          type: 'group',
          expanded: true,
          inline_help_text: 'Change the order in which the columns appear.',
          children: [
            {
              name: 'desktop',
              label: 'Desktop',
              type: 'number'
            },
            {
              name: 'tablet',
              label: 'Tablet',
              type: 'number'
            },
            {
              name: 'mobile',
              label: 'Mobile',
              type: 'number'
            }
          ]
        }
      ],
      ...visibility('section_options','MATCHES_REGEX','\\bcustom-columns')
    }),
    Styles([
      {
        name: 'max_width',
        label: 'Max Width',
        type: 'number',
        inline_help_text: 'Changes the max width of the entire section, not just the contents within.',
        min: 0,
        suffix: 'px',
        default: null
      },
      {
        name: 'overlay',
        label: 'Overlay',
        inline_help_text: 'Adds an overlay over the section\'s background.',
        type: 'color',
        default: {
          color: "#000000",
          opacity: 70
        },
        ...visibility('section_options','MATCHES_REGEX','\\boverlay')
      },
      {
        name: 'two_tone_bg',
        label: 'Two Tone Background',
        inline_help_text: 'Add a two tone background to the section.',
        type: 'group',
        children: [
          {
            name: 'left_color',
            label: 'Left Color',
            type: 'color',
            default: {
              color: "#FFFFFF",
              opacity: 100
            }
          },
          {
            name: 'right_color',
            label: 'Right Color',
            type: 'color',
            inherited_value: {
              default_value_path: 'theme.global.colors.backgrounds.light'
            }
          },
          {
            name: 'percent_split',
            label: 'Percent Split',
            inline_help_text: 'The percentage at where you want the background to split the colors.',
            type: 'number',
            suffix: '%',
            default: 50
          },
          {
            name: 'mobile_top_color',
            label: 'Top Color (Mobile)',
            type: 'color',
            inline_help_text: 'Will use the desktop right color if left unset.'
          },
          {
            name: 'mobile_bottom_color',
            label: 'Bottom Color (Mobile)',
            type: 'color',
            inline_help_text: 'Will use the desktop right color if left unset.'
          },
          {
            name: 'mobile_percent_split',
            label: 'Percent Split (Mobile)',
            inline_help_text: 'The percentage at where you want the background to split the colors on mobile. <strong>Note:</strong> Due to variations in content height during responsiveness, the split may not be completely accurate at all device sizes.',
            type: 'number',
            suffix: '%',
            default: 100
          }
        ],
        ...visibility('section_options','MATCHES_REGEX','\\btwo-tone')
      },
      ...BoxStyles({
        exclude: ['background','spacing'],
        path: 'styles',
        flat: true
      })
    ], true)
  ];
};
