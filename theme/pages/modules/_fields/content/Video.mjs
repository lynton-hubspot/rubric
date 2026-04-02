import filterChildren from "../utility/filterChildren.mjs";
import Field from "../Field.mjs";
import ThemeText from "./ThemeText.mjs";
import placeholderImage from "../utility/placeholderImage.mjs";
import flatChildren from "../utility/flatChildren.mjs";

const defaultVideoOptions = {
  image: placeholderImage(675, 475),
  caption: {
    elements: ['body-text'],
    text: ''
  },
  video: {
    source_type: "html",
    embed_html: '<iframe width="560" height="315" src="https://www.youtube.com/embed/yQcbs5itR5M?si=dG_Nf2YR_sXrcHSC" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>'
  },
  description: "<p><a href='#' target='_blank'>Open video transcript in new window.</a></p>"
};

const Video = (options = {}, content = {}) => {
  const {
    name = 'video',
    label = 'Video',
    exclude = [],
    path = [],
    visibility = {},
    occurrence = null,
    flat = false,
  } = options;

  const {
    image,
    caption,
    video,
    description
  } = {
    ...defaultVideoOptions,
    ...content,
  };

  const childPath = flat ? path : [...path, name];

  const children = [
    {
      name: "video_image",
      label: "Video Image",
      required: true,
      type: "image",
      show_loading: false,
      responsive: false,
      resizable: true,
      inline_help_text: "Ensure that image alt text contains a description of what the user should expect when they click.",
      default: image,
      visibility
    },
    ThemeText({
      path: childPath,
      name: 'caption',
      label: 'Caption',
      lists: false,
      visibility
    }, caption),
    {
      name: "video",
      label: "Video",
      type: "group",
      visibility,
      expanded: true,
      children: [
        {
          name: "video",
          label: "Video",
          required: true,
          type: "embed",
          supported_source_types: [
            "oembed",
            "html"
          ],
          supported_oembed_types: [
            "video"
          ],
          default: video
        },
        {
          name: "description",
          label: "Description",
          type: "richtext",
          inline_help_text: "This text displays inside the popup dialog. If there's a link to a video transcript or text equivalent of the information presented, include it here.",
          default: description
        }
      ]
    }
  ];

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field(
    {
      name,
      path,
      label,
      type: "group",
      visibility,
      occurrence,
      children: filterChildren(children, exclude),
    },
  )
};

export default Video;
export {
  defaultVideoOptions,
};
