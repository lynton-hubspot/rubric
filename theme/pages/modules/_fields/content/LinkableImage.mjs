import filterChildren from "../utility/filterChildren.mjs";
import placeholderImage from "../utility/placeholderImage.mjs";
import Field from "../Field.mjs";
import flatChildren from "../utility/flatChildren.mjs";

const defaultImageOptions = {
  image: placeholderImage(675, 475),
  image_link: null
};

const LinkableImage = (options = {}, content = {}) => {
  const {
    name = 'image',
    label = 'Image',
    exclude = [],
    path = [],
    visibility = {},
    occurrence = null,
    flat = false,
  } = options;

  const {
    image,
    image_link
  } = {
    ...defaultImageOptions,
    ...content,
  };

  const childPath = flat ? path : [...path, name];

  const children = [
    {
      name: "image",
      label: "Image",
      required: true,
      type: "image",
      show_loading: false,
      responsive: false,
      resizable: true,
      inline_help_text: "Ensure that image alt text contains an adequate description of the image content or, if used as a link, a description of what the user should expect when they click.",
      default: image,
      visibility
    },
    {
      name: "image_link",
      label: "Image Link",
      type: "link",
      default: image_link,
      visibility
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
      default: media,
      children: filterChildren(children, exclude),
    },
  )
};

export default LinkableImage;
export {
  defaultImageOptions,
};
