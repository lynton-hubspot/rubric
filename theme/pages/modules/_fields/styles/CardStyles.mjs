import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import Field from "../Field.mjs";
import DarkMode from "./DarkMode.mjs";
import BoxStyles from "./BoxStyles.mjs";
import Borders from "./Borders.mjs";
import AspectRatio from "./AspectRatio.mjs";
import Font from "./Font.mjs";
import { buttonStyles } from "../content/Buttons.mjs";
import ThemeTextStyles from "./ThemeTextStyles.mjs"
import Animation from "./Animation.mjs";

const defaultCardStyles = {
  dark_mode: false,
  animation: 'fade-in',
  box_styles: {
    boxshadow: {
      animate: 'animate-in'
    }
  },
  thumbnail: {
    width: null,
    aspect_ratio: '16/9',
    hover_animation: 'zoom-in',
    borders: {}
  },
  date: {
    width: null,
    month: {},
    day: {},
    box_styles: {}
  },
  eyebrow: {},
  title: {
    font_hover: {
      styles: {
        "text-decoration": "underline"
      }
    }
  },
  summary: {},
  details: {},
  aside: {},
  pill_tags: {
    width: null,
    font: {},
    spacing: {}
  },
  text_tags: {
    divider: 'slash',
    font: {}
  }
}

const CardStyles = (options = {}, content = {}) => {
  const {
    name = 'grid',
    label = 'Grid',
    exclude = [],
    path = [],
    visibility = {},
    flat = false
  } = options;

  const {
    dark_mode,
    animation,
    box_styles,
    thumbnail,
    date,
    eyebrow,
    title,
    summary,
    details,
    aside,
    pill_tags,
    text_tags
  } = {
    ...defaultCardStyles,
    ...content
  }

  const childPath = flat ? path : [...path, name]

  let children = [
    DarkMode(dark_mode, childPath, 'grid'),
    Animation('animation', 'Load In Animation', animation, childPath),
    BoxStyles({
      name: 'card',
      label: 'Card',
      box_type: 'hover',
      path: childPath
    }, box_styles),
    {
      name: 'thumbnail',
      label: 'Thumbnail',
      type: 'group',
      children: [
        {
          name: 'width',
          label: 'Width',
          type: 'number',
          default: thumbnail.width
        },
        AspectRatio(
          'aspect_ratio',
          'Aspect Ratio',
          thumbnail.aspect_ratio,
          [...childPath, 'thumbnail']
        ),
        {
          name: 'image_hover_animation',
          label: 'Hover Animation',
          type: 'choice',
          choices: [
            'None',
            'Zoom In',
            'Zoom Out',
            'Grayscale',
            'Colorize'
          ],
          default: thumbnail.hover_animation
        },
        Borders({
          path: [...childPath, 'thumbnail']
        }, thumbnail.borders)
      ]
    },
    {
      name: 'date',
      label: 'Date',
      type: 'group',
      children: [
        {
          name: 'width',
          label: 'Minimum Width',
          type: 'number',
          default: date.width
        },
        Font({
          name: 'month',
          label: 'Month',
          hover: true,
          path: [...childPath, 'date'],
          exclude: ['dark_mode']
        }, date.month),
        Font({
          name: 'day',
          label: 'Day',
          hover: true,
          path: [...childPath, 'date'],
          exclude: ['dark_mode']
        }, date.day),
        ...BoxStyles({
          path: ['styles.date'],
          box_type: 'hover',
          path: [...childPath, 'date'],
          exclude: ['box_shadow'],
          flat: true
        }, date.body_styles)
      ]
    },
    Font({
      name: 'eyebrow',
      exclude: ['dark_mode'],
      label: 'Eyebrow',
      path: childPath
    }, eyebrow),
    Font({
      name: 'title',
      label: 'Title',
      path: childPath,
      exclude: ['dark_mode'],
      hover: true
    }, title),
    Font({
      name: 'summary',
      path: childPath,
      exclude: ['dark_mode'],
      label: 'Summary'
    }, summary),
    ThemeTextStyles({
      name: 'details',
      label: 'Details',
      path: ['styles', ...childPath],
      exclude: ['eyebrow','heading','subheading','alignment','bullet_font']
    }, details),
    Font({
      name: 'aside',
      path: childPath,
      exclude: ['dark_mode'],
      label: 'Aside'
    }, aside),
    {
      name: 'pill_tags',
      label: 'Pill Tags',
      type: 'group',
      children: [
        {
          name: 'width',
          label: 'Minimum Width',
          type: 'number',
          min: 0,
          suffix: 'px',
          placeholder: 85,
          default: pill_tags.width
        },
        ...Font({
          flat: true,
          exclude: ['dark_mode'],
          path: [...childPath, 'pill_tags']
        }, pill_tags.font),
        {
          name: 'gap',
          label: 'Space between tags',
          type: 'number',
          min: 0,
          suffix: 'px',
          placeholder: 5,
          default: pill_tags.gap
        },
        {
          name: 'spacing',
          label: '',
          type: 'spacing',
          visibility: {
            hidden_subfields: {
              margin: true
            }
          },
          default: pill_tags.spacing
        }
      ]
    },
    {
      name: 'text_tags',
      label: 'Text Tags',
      type: 'group',
      children: [
        {
          name: 'divider',
          label: "Divider symbol between links",
          type: 'choice',
          required: true,
          choices: ['None','Slash','Vertical Bar','Bullet','Caret'],
          default: text_tags.divider
        },
        ...Font({
          name: 'text_tags',
          label: 'Text Tags',
          path: [...childPath, 'text_tags'],
          exclude: ['dark_mode'],
          flat: true
        }, text_tags.font)
      ]
    },
    {
      name: 'button_style',
      label: 'Button Style',
      inline_help_text: 'For detailed style of list.',
      type: 'choice',
      choices: buttonStyles,
      default: 'button button--tertiary'
    }
  ]

  if (flat) {
    return flatChildren(children, exclude, path)
  }

  return Field(
    {
      name,
      path,
      label,
      type: 'group',
      visibility,
      children: filterChildren(children, exclude)
    }
  )
};

export default CardStyles;