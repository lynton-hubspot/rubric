import Field from "../_fields/Field.mjs";
import placeholderImage from "../_fields/utility/placeholderImage.mjs";
import ThemeText from "../_fields/content/ThemeText.mjs";
import SocialMedia from "../_fields/content/SocialMedia.mjs";
import ResponsiveGrid from "../_fields/content/ResponsiveGrid.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import ImageStyles from '../_fields/styles/ImageStyles.mjs';
import ThemeTextStyles from "../_fields/styles/ThemeTextStyles.mjs";
import IconStyles from "../_fields/styles/IconStyles.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import visibilityAdvanced from "../_fields/utility/visibilityAdvanced.mjs";

export default(fieldOptions) => {
  return [
    Field({
      name: 'content_type',
      label: 'Content Type',
      type: 'choice',
      choices: ['Static Listing', 'Single Blurb'],
      required: true,
      default: 'static-listing'
    }),
    {
      name: 'blog_author',
      label: 'Use Blog Post/Listing Author',
      inline_help_text: "If used on a blog post or blog author listing page, will dynamically fill in content using blog author data.",
      type: 'boolean',
      display: 'toggle',
      default: false,
      ...visibility('content_type','EQUAL','single-blurb')
    },
    {
      name: 'blog_author_portrait_width',
      label: 'Portrait Width',
      type: 'number',
      required: true,
      min: 0,
      default: 100,
      suffix: 'px',
      ...visibilityAdvanced("AND",[
        ['content_type','EQUAL','single-blurb'],
        ['blog_author','EQUAL', true]
      ])
    },
    {
      name: 'portrait',
      label: 'Portrait',
      type: 'image',
      default: placeholderImage(200,250),
      ...visibilityAdvanced("AND",[
        ['content_type','EQUAL','single-blurb'],
        ['blog_author','EQUAL',false]
      ])
    },
    SocialMedia({
      visibility: {
        visibility_rules: "ADVANCED",
        advanced_visibility: {
          boolean_operator: "AND",
          criteria: [
            {
              controlling_field_path: 'content_type',
              controlling_value_regex: 'single-blurb',
              operator: "EQUAL"
            },
            {
              controlling_field_path: 'blog_author',
              controlling_value_regex: false,
              operator: "EQUAL"
            }
          ]
        }
      }
    }),
    ...ThemeText({
      lists: false,
      flat: true,
      ...visibilityAdvanced("AND",[
        ['content_type','EQUAL','single-blurb'],
        ['blog_author','EQUAL',false]
      ])
    },{
      elements: ['heading','body-text'],
      heading: 'About The Author',
      semantic_heading_level: 3,
      style_heading_level: 4,
      text: '<p>Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, <a href="https://themes.lyntonweb.com" target="_blank">sed diam voluptua</a>. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.</p>'
    }),
    Field({
      name: 'people',
      label: 'People',
      type: 'group',
      occurrence: {
        min: 1,
        default: 4
      },
      children: [
        {
          name: 'portrait',
          label: 'Portrait',
          type: 'image',
          default: placeholderImage(340,365)
        },
        SocialMedia({
          path: ['people']
        },[
          {
            service: 'facebook',
            aria_text: 'Follow Me on Facebook',
            link: {
              url: {
                type: "EXTERNAL",
                href: "https://www.facebook.com"
              }
            }
          },
          {
            service: 'twitter',
            aria_text: 'Follow Me on Twitter',
            link: {
              url: {
                type: "EXTERNAL",
                href: "https://www.twitter.com"
              }
            }
          },
          {
            service: 'youtube',
            aria_text: 'Subscribe to My YouTube Channel',
            link: {
              url: {
                type: "EXTERNAL",
                href: "https://www.youtube.com"
              }
            }
          },
          {
            service: 'linkedin',
            aria_text: 'Follow Me on LinkedIn',
            link: {
              url: {
                type: "EXTERNAL",
                href: "https://www.linkedin.com"
              }
            }
          }
        ]),
        ...ThemeText({
          path: ['people'],
          lists: false,
          flat: true
        },{
          elements: ['heading','body-text'],
          heading: 'Marge Simpson',
          semantic_heading_level: 3,
          style_heading_level: 3,
          add_heading_link: true,
          heading_link: {
            url: {
              href: "https://themes.lyntonweb.com"
            }
          },
          text: '<p>Professor of Lorem</p>',
          text_size: 'medium'
        })
      ],
      ...visibility('content_type','EQUAL','static-listing')
    }),
    Field({
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: [
        {
          name: 'icon_spacing',
          label: 'Space between icons',
          type: 'number',
          min: 0,
          suffix: 'px',
          placeholder: 5
        },
        ...ResponsiveGrid({
          path: ['layout'],
          flat: true,
          ...visibility('content_type','EQUAL','static-listing')
        },{
          columns: [4,2,1],
          columnSpacing: [25,25,0],
          justify: []
        })
      ]
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      ImageStyles({
        name: 'image_static',
        ...visibility('content_type','EQUAL','single-blurb')
      },{
        animation: 'fade-right'
      }),
      ImageStyles({
        name: 'image_hover',
        box_type: 'hover',
        ...visibility('content_type','EQUAL','static-listing')
      },{
        box_styles: {
          boxshadow: {
            animate: 'animate-in'
          }
        }
      }),
      ThemeTextStyles({
        exclude: ['lists'],
        repeater: true,
        path: ['styles']
      }),
      IconStyles({
        label: 'Socials',
        path: ['styles']
      })
    ])
  ];
}