import filterChildren from "../utility/filterChildren.mjs";
import Field from "../Field.mjs";
import Font from "./Font.mjs";
import ThemeTextStyles from "./ThemeTextStyles.mjs";
import Alignment from "./Alignment.mjs";

const defaultVideoStylesContent = {
  width: null,
  overlay_background: {},
  description_alignment: "LEFT",
  description_font: {},
  description_background: {},
  description_padding: {},
  description_links_color: {},
  description_links_color_hover: {},
  caption: {},
  close_size: null,
  close_color: {},
  close_color_hover: {}
}

const VideoStyles = (options = {}, content = {}) => {
  const {
    name = 'video',
    label = 'Video',
    exclude = [],
    path = ['styles'],
    visibility = {},
  } = options;

  const {
    width,
    overlay_background,
    description_alignment,
    description_font,
    description_background,
    description_padding,
    description_links_color,
    description_links_color_hover,
    caption,
    play_size,
    play_color,
    close_size,
    close_color,
    close_color_hover
  } = {
    ...defaultVideoStylesContent,
    ...content,
  };

  const childPath = [...path, name];

  const children = [
    {
      name: 'width',
      label: 'Video Width',
      type: 'number',
      min: 300,
      max: 1920,
      suffix: 'px',
      default: width,
      placeholder: 960
    },
    {
      name: 'overlay_background',
      label: 'Overlay Background Color',
      type: 'color',
      default: overlay_background
    },
    {
      name: 'description',
      label: 'Description',
      type: 'group',
      children: [
        Alignment({
          label: 'Text Alignment',
          type: 'textalignment'
        }, description_alignment),
        Font({
          path: [...childPath, 'description'],
          exclude: ['margin','dark_mode']
        }, description_font),
        {
          name: 'links',
          label: 'Links',
          type: 'group',
          children: [
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              default: description_links_color
            },
            {
              name: 'color_hover',
              label: 'Color (Hover)',
              type: 'color',
              default: description_links_color_hover
            }
          ]
        },
        {
          name: 'background_color',
          label: 'Background Color',
          type: 'color',
          default: description_background
        },
        {
          name: 'padding',
          label: '',
          type: 'spacing',
          visibility: {
            hidden_subfields: {
              margin: true
            }
          },
          default: description_padding
        }
      ]
    },
    {
      name: 'caption',
      label: 'Caption',
      type: 'group',
      children: [
        ...ThemeTextStyles({
          flat: true,
          path: [...childPath, 'caption'],
          exclude: ['lists'],
        }, caption),
        {
          name: 'padding',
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
      name: 'play',
      label: 'Play Button',
      type: 'group',
      children: [
        {
          name: 'size',
          label: 'Size',
          type: 'number',
          suffix: 'px',
          default: play_size
        },
        {
          name: 'color',
          label: 'Color',
          type: 'color',
          default: play_color
        }
      ]
    },
    {
      name: 'close',
      label: 'Close Button',
      type: 'group',
      children: [
        {
          name: 'size',
          label: 'Size',
          type: 'number',
          suffix: 'px',
          default: close_size
        },
        {
          name: 'color',
          label: 'Color',
          type: 'color',
          default: close_color
        },
        {
          name: 'color_hover',
          label: 'Color (Hover)',
          type: 'color',
          default: close_color_hover
        }
      ]
    }
  ];

  return Field(
    {
      name,
      path,
      label,
      type: 'group',
      visibility,
      children: filterChildren(children, exclude),
    },
  );
};

export default VideoStyles;
export {
  defaultVideoStylesContent,
};
