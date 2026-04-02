import Field from "../Field.mjs";
import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import ImageStyles, {defaultImageStylesContent} from "./ImageStyles.mjs";
import VideoStyles, {defaultVideoStylesContent} from "./VideoStyles.mjs";
import FormStyles, { defaultFormStylesContent } from "./FormStyles.mjs";
import ThemeTextStyles from "./ThemeTextStyles.mjs";

const defaultMediaStylesContent = {
  image: {
    ...defaultImageStylesContent
  },
  video: {
    ...defaultVideoStylesContent
  },
  form: {
    ...defaultFormStylesContent
  }
};

const MediaStyles = (options = {}, content = {}) => {
  const {
    name = 'media',
    label = 'Media',
    exclude = [],
    path = ['styles'],
    visibility = {},
    mediaField = 'media',
    stylesTab = true,
    flat = false,
  } = options;

  const {
    image,
    video,
    form
  } = {
    ...defaultMediaStylesContent,
    ...content,
  };

  const childPath = flat ? path : [...path, name];

  const children = [
    ImageStyles({
      visibility: {
        external: true,
        controlling_field: mediaField ? `${mediaField}.media_type` : 'media_type',
        controlling_value_regex: "image|video",
        operator: "EQUAL",
      },
      path: childPath
    }),
    VideoStyles({
      visibility: {
        external: true,
        controlling_field: mediaField ? `${mediaField}.media_type` : 'media_type',
        controlling_value_regex: "video",
        operator: "EQUAL",
      },
      path: childPath
    }),
    FormStyles({
      visibility: {
        external: true,
        controlling_field: mediaField ? `${mediaField}.media_type` : 'media_type',
        controlling_value_regex: "form",
        operator: "EQUAL",
      },
      stylesTab,
      path: childPath,
    }, form),
    {
      name: 'caption',
      label: 'Caption',
      type: 'group',
      children: [
        ...ThemeTextStyles({
          flat: true,
          path: [...childPath, 'caption'],
          text_path: 'caption'
        }),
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
      ],
      visibility: {
        external: true,
        controlling_field: mediaField ? `${mediaField}.media_type` : 'media_type',
        controlling_value_regex: "image|video",
        operator: "EQUAL",
      }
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
      children: filterChildren(children, exclude),
    },
  );
}

export default MediaStyles;
