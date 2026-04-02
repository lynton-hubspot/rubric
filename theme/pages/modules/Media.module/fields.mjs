import Field from "../_fields/Field.mjs";
import LinkableImage from "../_fields/content/LinkableImage.mjs";
import placeholderImage from "../_fields/utility/placeholderImage.mjs";
import Form from "../_fields/content/Form.mjs";
import Video from "../_fields/content/Video.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import VideoStyles from "../_fields/styles/VideoStyles.mjs";
import FormStyles from "../_fields/styles/FormStyles.mjs";
import ImageStyles from "../_fields/styles/ImageStyles.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import visibilityAdvanced from "../_fields/utility/visibilityAdvanced.mjs";
import responsiveFields from "../_fields/utility/responsiveFields.mjs";

const columns = [20,12,6]
const gap = [20,20,10]

const responsiveLayoutFields = (name, index) => {
  return [
    {
      name: 'columns',
      label: 'Number of Columns',
      inline_help_text: 'The number of columns to display images in.',
      type: 'number',
      required: true,
      min: 1,
      max: null,
      default: columns[index]
    },
    {
      name: 'gap',
      label: 'Space between images',
      type: 'number',
      min: 0,
      max: null,
      suffix: 'px',
      default: gap[index]
    }
  ]
}

const responsiveImageGridFields = (name, index) => {
  return [
    {
      name: 'column_span',
      label: 'Column Span',
      inline_help_text: 'The number of columns the image should span across.',
      type: 'number',
      min: 1,
      max: null,
      default: 1
    },
    {
      name: 'row_span',
      label: 'Row Span',
      inline_help_text: 'The number of rows the image should span across; leave blank if only spanning one row. Spanning images across multiple rows will reorder the images so as to leave the least amount of white space.',
      type: 'number',
      min: 1,
      max: null,
      default: null
    }
  ]
}

export default (fieldOptions) => {
  return [
    Field({
      name: "media_type",
      label: "Type",
      required: true,
      type: "choice",
      default: "image",
      choices: ["Image","Form","Video"],
    }),
    Field({
      name: 'image_content_type',
      label: 'Content Type',
      type: 'choice',
      choices: ['Single Image','Featured Image','Image Grid'],
      inline_help_text: 'Featured Image displays the current page\'s set featured image.',
      default: 'single-image',
      required: true,
      ...visibility('media_type','EQUAL','image')
    }),
    ...Form({
      flat: true,
      ...visibility('media_type','EQUAL','form')
    }),
    ...Video({
      flat: true,
      ...visibility('media_type','EQUAL','video')
    }),
    ...LinkableImage({
      flat: true,
      visibility: {
        ...visibilityAdvanced("AND",[
          ['media_type','EQUAL','image'],
          ['image_content_type','EQUAL','single-image']
        ])
      }
    }),
    Field({
      name: 'displace',
      label: 'Displace from Row',
      type: 'group',
      inline_help_text: 'In a centered content section, this will move the image out of the row container and stretch to the edge of the section. <strong>Can only be used in the first and last column of a section.</strong>',
      children: [
        {
          name: 'stretch',
          label: 'Image is in:',
          type: 'choice',
          choices: [
            [
              'left',
              'Far Left Column'
            ],
            [
              'right',
              'Far Right Column'
            ]
          ]
        },
        {
          name: 'section_width',
          label: 'Section Width',
          inline_help_text: 'The maximum content width set on the section so as to know how far to stretch the image.',
          type: 'number',
          inherited_value: {
            default_value_path: 'theme.global.max_width'
          }
        }
      ],
      ...visibilityAdvanced("AND",[
        ['media_type','EQUAL','image'],
        ['image_content_type','MATCHES_REGEX','single-image|featured-image']
      ])
    }),
    Field({
      name: 'images',
      label: 'Images',
      type: 'group',
      occurrence: {
        min: 1,
        max: null,
        default: 10
      },
      children: [
        ...LinkableImage({
          flat: true,
          path: ['images']
        }),
        ...responsiveFields(responsiveImageGridFields)
      ],
      default: [
        {
          image: placeholderImage(430,258),
          desktop: {
            column_span: 5
          },
          tablet: {
            column_span: 5
          },
          mobile: {
            column_span: 6
          }
        },
        {
          image: placeholderImage(258,258),
          desktop: {
            column_span: 3
          },
          tablet: {
            column_span: 3
          },
          mobile: {
            column_span: 3
          }
        },
        {
          image: placeholderImage(369,258),
          desktop: {
            column_span: 4
          },
          tablet: {
            column_span: 4
          },
          mobile: {
            column_span: 3
          }
        },
        {
          image: placeholderImage(258,258),
          desktop: {
            column_span: 3
          },
          tablet: {
            column_span: 3
          },
          mobile: {
            column_span: 3
          }
        },
        {
          image: placeholderImage(430,258),
          desktop: {
            column_span: 5
          },
          tablet: {
            column_span: 5
          },
          mobile: {
            column_span: 3
          }
        },
        {
          image: placeholderImage(369,258),
          desktop: {
            column_span: 4
          },
          tablet: {
            column_span: 4
          },
          mobile: {
            column_span: 6
          }
        },
        {
          image: placeholderImage(430,258),
          desktop: {
            column_span: 5
          },
          tablet: {
            column_span: 7
          },
          mobile: {
            column_span: 3
          }
        },
        {
          image: placeholderImage(258,258),
          desktop: {
            column_span: 3
          },
          tablet: {
            column_span: 5
          },
          mobile: {
            column_span: 3
          }
        },
        {
          image: placeholderImage(430,258),
          desktop: {
            column_span: 5
          },
          tablet: {
            column_span: 7
          },
          mobile: {
            column_span: 3
          }
        },
        {
          image: placeholderImage(258,258),
          desktop: {
            column_span: 3
          },
          tablet: {
            column_span: 5
          },
          mobile: {
            column_span: 3
          }
        }
      ],
      ...visibilityAdvanced("AND",[
        ['media_type','EQUAL','image'],
        ['image_content_type','EQUAL','image-grid']
      ])
    }),
    Field({
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: responsiveFields(responsiveLayoutFields),
      ...visibilityAdvanced("AND",[
        ['media_type','EQUAL','image'],
        ['image_content_type','EQUAL','image-grid']
      ])
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      VideoStyles({
        ...visibility('media_type','EQUAL','video')
      }),
      FormStyles({
        exclude: ['dark_mode'],
        ...visibility('media_type','EQUAL','form')
      }),
      ImageStyles({
        exclude: ['dark_mode'],
        ...visibility('media_type','EQUAL','image')
      })
    ])
  ];
};
