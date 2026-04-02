import Field from "../pages/modules/_fields/Field.mjs";
import visibility from '../pages/modules/_fields/utility/visibility.mjs';
import { globals } from './global.mjs';
import { buttonStyles } from '../pages/modules/_fields/content/Buttons.mjs';

const menuColors = {
  main: {
    main_link: globals.body_color_dark,
    main_link_hover: globals.body_color_dark,
    child_link: globals.body_color,
    child_link_hover: globals.body_color
  },
  sticky: {
    main_link: globals.body_color_dark,
    main_link_hover: globals.body_color_dark,
    child_link: globals.body_color,
    child_link_hover: globals.body_color
  },
  transparent: {
    main_link: globals.body_color_dark,
    main_link_hover: globals.body_color_dark,
    child_link: globals.body_color,
    child_link_hover: globals.body_color
  },
  hamburger: {
    main_link: globals.body_color_dark,
    main_link_hover: globals.accent_tertiary,
    child_link: globals.accent_tertiary,
    child_link_hover: globals.body_color_dark
  }
}

const menuColorFields = (type) => {
  return [
    {
      name: 'main_links_color',
      label: 'Main Links Color',
      type: 'color',
      inherited_value: {
        default_value_path: type.main_link
      }
    },
    {
      name: 'main_links_color_hover',
      label: 'Main Links Color (Hover)',
      type: 'color',
      inherited_value: {
        default_value_path: type.main_link_hover
      }
    },
    {
      name: 'child_links_color',
      label: 'Child Links Color',
      type: 'color',
      inherited_value: {
        default_value_path: type.child_link
      }
    },
    {
      name: 'child_links_color_hover',
      label: 'Child Links Color (Hover)',
      type: 'color',
      inherited_value: {
        default_value_path: type.child_link_hover
      }
    }
  ]
}

const HeaderFields = () => {
  return [
    Field({
      name: 'header',
      label: 'Website Header',
      type: 'group',
      help_text: 'Settings explicitly for the website header. Width, height, and colors for default, scrolled, and transparent header. To further customize modules like the Navigation, Buttons, Logo, etc you will need to create a page and click into the header to edit the header\'s global content.',
      children: [
        {
          name: 'layout',
          label: 'Pre-Defined Layout',
          type: 'choice',
          choices: [
            ['header-1','Flyout'],
            ['header-2','Hamburger']
          ],
          default: 'header-1'
        },
        {
          name: 'full_width',
          label: 'Full Width',
          type: 'boolean',
          default: false
        },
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
          },
          ...visibility('header.full_width','EQUAL',false)
        },
        {
          name: 'menu_break',
          label: 'Menu Break',
          inline_help_text: 'The screen size at which to switch to the mobile menu.',
          type: 'number',
          min: 600,
          max: 1920,
          step: 1,
          default: 1200
        },
        {
          name: 'sticky',
          label: 'Sticky',
          help_text: 'Sticks header to top of window when scrolling.',
          type: 'boolean',
          default: true
        },
        {
          name: 'height',
          label: 'Height',
          type: 'number',
          default: 128
        },
        {
          name: 'navigation',
          label: 'Navigation',
          type: 'group',
          children: menuColorFields(menuColors.main)
        },
        {
          name: 'hamburger',
          label: 'Hamburger/Mega Menu Dropdown',
          type: 'group',
          children: [
            {
              name: 'open_button',
              label: 'Open Button Style',
              type: 'choice',
              choices: buttonStyles,
              default: 'button button--secondary'
            },
            {
              name: 'close_button',
              label: 'Close Button Style',
              type: 'choice',
              choices: buttonStyles,
              default: 'button button--quaternary'
            },
            ...menuColorFields(menuColors.hamburger)
          ]
        },
        {
          name: 'sticky_header',
          label: 'Sticky Header',
          inline_help_text: "Settings used when scrolling down a page if header is set to stick to the top of the window.",
          type: 'group',
          visibility: {
            controlling_field_path: "header.sticky",
            operator: "EQUAL",
            controlling_value_regex: true
          },
          children: [
            {
              name: 'height',
              label: 'Height',
              type: 'number',
              visibility: {
                controlling_field_path: "header.sticky",
                operator: "EQUAL",
                controlling_value_regex: true
              },
              default: 90
            },
            ...menuColorFields(menuColors.sticky)
          ]
        },
        {
          name: 'transparent_header',
          label: 'Transparent Header',
          inline_help_text: "Colors used when header is set to be transparent in a template (from the built-in Transparent Header module).",
          type: 'group',
          children: menuColorFields(menuColors.transparent)
        }
      ]
    })
  ]
};

export default HeaderFields;