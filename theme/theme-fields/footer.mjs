import Field from "../pages/modules/_fields/Field.mjs";
import { globals } from './global.mjs';

const FooterFields = () => {
  return [
    Field({
      name: 'footer',
      label: 'Website Footer',
      type: 'group',
      help_text: 'Select the layout for your website footer. To further customize the layout and styling of the footer you will need to create a page and click into the footer to open and edit the footer\'s global content.',
      children: [
        {
          name: 'max_width',
          label: 'Maximum Content Width',
          help_text: 'This sets the default width of your header content.',
          type: 'number',
          min: 600,
          max: 1920,
          suffix: 'px',
          step: 20,
          inherited_value: {
            default_value_path: 'theme.global.max_width_wide'
          }
        },
        {
          name: 'layout',
          label: 'Pre-Defined Layout',
          type: 'choice',
          choices: [
            ['footer-1','Simple'],
            ['footer-2','Informative']
          ],
          default: 'footer-1'
        },
        {
          name: 'dark_mode',
          label: 'Dark Mode?',
          type: "boolean",
          inline_help_text: 'If your footer appears on a dark background, check this to use dark mode colors.'
        },
        {
          name: 'background_color',
          label: 'Background Color',
          type: 'color',
          inherited_value: {
            default_value_path: globals.background_base
          }
        },
        {
          name: 'spacing',
          label: 'Spacing between columns',
          type: 'group',
          expanded: true,
          children: [
            {
              name: 'desktop',
              label: 'Desktop',
              type: 'number',
              min: 0,
              default: 80
            },
            {
              name: 'tablet',
              label: 'Tablet',
              type: 'number',
              min: 0,
              inherited_value: {
                default_value_path: 'theme.global.spacing.columns.tablet'
              }
            }
          ]
        }
      ]
    })
  ]
};

export default FooterFields;