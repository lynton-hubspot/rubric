import Field from "../Field.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import BoxStyles from "./BoxStyles.mjs";
import Animation from "./Animation.mjs";

const defaultImageStylesContent = {
  animation: 'none',
  box_styles: {}
}

const ImageStyles = (options = {}, content = {}) => {
  const {
    name = 'image',
    label = 'Image',
    exclude = [],
    path = ['styles'],
    visibility = {},
    box_type = 'normal',
    flat = false
  } = options;

  const {
    animation,
    box_styles
  } = {
    ...defaultImageStylesContent,
    ...content
  };

  const childPath = flat ? path : [...path, name];

  const children = [
    Animation('animation', 'Animation', animation, childPath),
    ...BoxStyles({
      path: childPath,
      box_type: box_type,
      flat: true
    }, box_styles)
  ];

  if (flat) {
    return flatChildren(children, exclude, path);
  }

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

export default ImageStyles;
export {
  defaultImageStylesContent,
};
