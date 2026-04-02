import Field from "../_fields/Field.mjs";
import Icon from "../_fields/content/Icon.mjs";
import { buttonStyles } from "../_fields/content/Buttons.mjs";
import responsiveFields from "../_fields/utility/responsiveFields.mjs";
import Strings, { globalStrings } from "../_fields/global/Strings.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import SliderStyles from "../_fields/styles/SliderStyles.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";
import { globals } from "../../../theme-fields/global.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import visibilityAdvanced from "../_fields/utility/visibilityAdvanced.mjs";
import placeholderImage from "../_fields/utility/placeholderImage.mjs";
import Borders from "../_fields/styles/Borders.mjs";
import Font from "../_fields/styles/Font.mjs";
import AspectRatio from "../_fields/styles/AspectRatio.mjs";

const layoutOptions = (
  width_type = ['even','even','even'],
  max_width = [],
  columns = [3,3,1],
  rowSpacing = [40,40,40],
  columnSpacing = [30,30,30],
  imageSpacing = [20,20,20],
  justify = ['start','start','center'],
  align = [],
  spacing = [30,30,30],
  per_page = [4,3,1],
  per_move = [4,3,1],
  show_arrows = [true,true,true],
  show_pagination = [true,true,true],
  show_overflow = [false,false,false]
) => {
  const layoutFields = (name, index) => {
    return [
      {
        name: 'thumbnail_position_main',
        label: 'Thumbnail Position (Main)',
        type: 'choice',
        inline_help_text: 'Position of the thumbnail in the first featured item.',
        choices: ['Top','Right','Bottom','Left','Hide'],
        default: 'top',
        ...visibility('card_style','EQUAL','featured')
      },
      {
        name: 'thumbnail_position',
        label: 'Thumbnail Position',
        type: 'choice',
        choices: ['Top','Right','Bottom','Left','Hide'],
        default: 'top'
      },
      {
        name: 'width_type',
        label: 'Width Type',
        type: 'choice',
        inline_help_text: 'Fit to Content and Max Width will fit as many items into a row as will fit. Even will give the option to set the max number of columns to a row.',
        choices: ['Even','Fit to Content','Max Width'],
        default: width_type[index],
        ...visibility('card_style','EQUAL','grid')
      },
      {
        name: 'max_width',
        label: 'Max Width',
        type: 'number',
        min: 0,
        suffix: "px",
        default: max_width[index],
        ...visibilityAdvanced("AND",[
          ['card_style','EQUAL','grid'],
          [`layout.${name}.width_type`,'EQUAL','max-width']
        ])
      },
      {
        name: 'columns',
        label: `Items Per Row:`,
        type: 'number',
        min: 1,
        default: columns[index],
        ...visibilityAdvanced("AND",[
          ['card_style','EQUAL','grid'],
          [`layout.${name}.width_type`,'EQUAL','even']
        ])
      },
      {
        name: 'row_spacing',
        label: `Spacing Between Rows:`,
        type: 'number',
        min: 0,
        suffix: 'px',
        default: rowSpacing[index],
        ...visibility('card_style','NOT_EQUAL','slider')
      },
      {
        name: 'column_spacing',
        label: `Spacing Between Columns:`,
        type: 'number',
        min: 0,
        suffix: 'px',
        default: columnSpacing[index],
        ...visibility('card_style','MATCHES_REGEX','grid|featured|listing')
      },
      {
        name: 'image_spacing',
        label: `Spacing Between Image and Text:`,
        type: 'number',
        min: 0,
        suffix: 'px',
        default: imageSpacing[index]
      },
      {
        name: 'align',
        label: 'Align Content',
        type: 'choice',
        inline_help_text: 'How the items should align on with each other.',
        choices: ['stretch','center','flex-start','flex-end'],
        default: align[index],
        ...visibility('card_style','EQUAL','grid')
      },
      {
        name: 'justify',
        label: 'Justify Content',
        type: 'choice',
        inline_help_text: 'Some options will only be noticeable on non-even columns and/or in rows that do not contain the max number of columns.',
        choices: ['normal','start','center', 'end','space-between','space-around','space-evenly'],
        default: justify[index],
        ...visibility('card_style','EQUAL','grid')
      },
      {
        name: 'per_page',
        label: 'Slides Per Page',
        type: 'number',
        inline_help_text: 'Set how many slides to show at a time.',
        min: 1,
        default: per_page[index],
        ...visibility('card_style','EQUAL','slider')
      },
      {
        name: 'per_move',
        label: 'Slides Per Move',
        type: 'number',
        inline_help_text: 'Set how many slides to navigate at a time.',
        min: 1,
        default: per_move[index],
        ...visibility('card_style','EQUAL','slider')
      },
      {
        name: 'spacing',
        label: 'Space between slides',
        type: 'number',
        inline_help_text: 'If showing more than one slide per page, set how much space should be between each slide.',
        min: 0,
        suffix: "px",
        default: spacing[index],
        ...visibility('card_style','EQUAL','slider')
      },
      {
        name: 'show_arrows',
        label: 'Show Arrows?',
        type: 'boolean',
        default: show_arrows[index],
        ...visibility('card_style','EQUAL','slider')
      },
      {
        name: 'show_pagination',
        label: 'Show Pagination Dots?',
        type: 'boolean',
        default: show_pagination[index],
        ...visibility('card_style','EQUAL','slider')
      },
      {
        name: 'show_overflow',
        label: 'Show Overflow?',
        type: 'boolean',
        inline_help_text: 'If checked, the previous and next page will be visible on the outside edge of the slider.',
        default: show_overflow[index],
        ...visibility('card_style','EQUAL','slider')
      },
      {
        name: 'list_padding',
        label: 'List Padding',
        type: 'group',
        inline_help_text: 'Used to partially show previous/next slides.',
        children: [
          {
            name: 'left',
            label: 'Left',
            type: 'number',
            suffix: 'px',
            display_width: 'half_width'
          },
          {
            name: 'right',
            label: 'Right',
            type: 'number',
            suffix: 'px',
            display_width: 'half_width'
          }
        ],
        ...visibility('card_style','EQUAL','slider')
      }
    ]
  }

  return responsiveFields(layoutFields)
}

export default (fieldOptions) => {
  return [
    Field({
      name: 'card_style',
      label: 'Style',
      type: 'choice',
      required: true,
      display_width: 'half_width',
      choices: ['List', 'Grid', 'Featured', 'Slider'],
      default: 'grid'
    }),
    Field({
      name: 'data_source',
      label: 'Data Source',
      type: 'choice',
      required: true,
      display_width: 'half_width',
      choices: ['Manual','Blog','HubDB','CRM Objects'],
      default: 'manual'
    }),
    Field({
      name: 'blog_posts',
      label: 'Blog Posts',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'post_type',
          label: 'Post Type',
          type: 'choice',
          required: true,
          choices: ['Recent','Related','Popular','Listing'],
          inline_help_text: '<strong>Note:</strong> <em>Listing</em> can only be used on a Blog Listing page.',
          default: 'recent'
        },
        {
          name: 'blog',
          label: 'Blog',
          type: 'blog',
          inline_help_text: 'Leave blank to use the default blog or blog that this module appears in.',
          ...visibility('blog_posts.post_type','NOT_EQUAL','listing')
        },
        {
          name: 'navigation_type',
          label: 'Navigation Type',
          type: 'choice',
          required: true,
          inline_help_text: "To change the number of posts to show at a time, change the <strong>Number of posts per listing page</strong> in the <strong>Templates</strong> tab of your portal blog settings.",
          choices: ['None','Infinite Load','Infinite Scroll'],
          default: 'infinite-load',
          ...visibility('blog_posts.post_type','EQUAL','listing')
        },
        {
          name: 'load_button_style',
          label: 'Load Button Style',
          type: 'choice',
          required: true,
          choices: buttonStyles,
          default: 'button button--primary',
          ...visibilityAdvanced("AND",[
            ['blog_posts.post_type','EQUAL','listing'],
            ['blog_posts.navigation_type','EQUAL','infinite-load']
          ])
        },
        {
          name: 'override',
          label: 'Blog Post Override',
          type: 'text',
          inline_help_text: 'Enter the ID of a blog post that should always show, despite all other parameter values and filters.',
          occurrence: {
            default: 0
          },
          placeholder: '127883111299',
          ...visibility('blog_posts.post_type','EQUAL','related')
        },
        {
          name: 'relevant_posts',
          label: 'Relevant Blog Posts',
          type: 'text',
          inline_help_text: 'Enter the ID of a blog post to use when finding relevant blog posts. This parameter should only be used when the module is appearing on a page, as on blog posts, it will default to the post the module is appearing on.',
          occurrence: {
            default: 0
          },
          placeholder: '127883111299',
          ...visibility('blog_posts.post_type','EQUAL','related')
        },
        Field({
          name: 'include',
          label: 'Include:',
          type: 'choice',
          multiple: true,
          reordering_enabled: false,
          display: 'checkbox',
          choices: ['Thumbnail','Date','Author','Tags','Read Time','Summary'],
          default: ['thumbnail','tags','read-time','summary']
        }),
        Strings(
          [
            {
              name: 'load_button_text',
              label: 'Load Button Text',
              type: 'text',
              required: true,
              default: 'Load More',
              ...visibility('blog_posts.navigation_type','EQUAL','infinite-load')
            },
            globalStrings.StatusLoading,
            globalStrings.StatusEnd,
            {
              name: 'status_error',
              label: 'Error Message',
              type: 'text',
              required: true,
              inline_help_text: 'Message that appears if there is a problem loading the posts.',
              default: 'There was an error loading the posts.'
            }
          ],
          'strings',
          'Strings',
          ['blog_posts'],
          {...visibilityAdvanced('AND', [
            ['blog_posts.post_type','EQUAL','listing'],
            ['blog_posts.navigation_type','MATCHES_REGEX','infinite-load|infinite-scroll']
          ])}
        ),
        {
          name: 'query',
          label: 'Query',
          type: 'group',
          expanded: true,
          children: [
            {
              name: 'limit',
              label: 'Limit',
              type: 'number',
              suffix: ' posts',
              required: true,
              min: 1,
              max: 200,
              suffix: ' posts',
              default: 3,
              inline_help_text: 'Recent, Related, and Popular posts have a hard limit of 200 posts.',
              ...visibility('blog_posts.post_type','NOT_EQUAL','listing')
            },
            {
              name: 'time_frame',
              label: 'Time Frame',
              type: 'choice',
              required: true,
              inline_help_text: "Time frame of analytics.",
              choices: [
                [
                  'popular_all_time',
                  'All Time'
                ],
                [
                  'popular_past_year',
                  'Past Year'
                ],
                [
                  'popular_past_six_months',
                  'Past Six Months'
                ],
                [
                  'popular_past_month',
                  'Past Month'
                ]
              ],
              default: 'popular_all_time',
              ...visibility('blog_posts.post_type','EQUAL','popular')
            },
            {
              name: 'query_by',
              label: 'Query By:',
              type: 'choice',
              choices: ['None','Tags','Author'],
              required: true,
              default: 'none',
              ...visibility('blog_posts.post_type','EQUAL','recent')
            },
            {
              name: 'tags',
              label: 'Tags',
              type: 'tag',
              tag_value: 'SLUG',
              occurrence: {
                default: 0
              },
              default: null,
              ...visibility('blog_posts.post_type','NOT_EQUAL','recent')
            },
            {
              name: 'pull_tags',
              label: 'Pull Tags from Blog Post',
              type: 'boolean',
              inline_help_text: 'If checked and module is on a blog post, the post tag list will be pulled to query posts by.',
              default: false,
              ...visibilityAdvanced('AND',[
                ['blog_posts.post_type','NOT_EQUAL','recent'],
                ['blog_posts.post_type','NOT_EQUAL','listing']
              ])
            },
            {
              name: 'recent_pull_tags',
              label: 'Pull Tags from Blog Post',
              type: 'boolean',
              inline_help_text: 'If checked and module is on a blog post, the post tag list will be pulled to query posts by.',
              default: false,
              ...visibilityAdvanced('AND',[
                ['blog_posts.post_type','EQUAL','recent'],
                ['blog_posts.query.query_by','EQUAL','tags']
              ])
            },
            {
              name: 'recent_tags',
              label: 'Tags',
              type: 'tag',
              tag_value: 'SLUG',
              occurrence: {
                default: 0
              },
              default: null,
              ...visibilityAdvanced('AND',[
                ['blog_posts.post_type','EQUAL','recent'],
                ['blog_posts.query.query_by','EQUAL','tags']
              ])
            },
            {
              name: 'tag_logic',
              label: 'Tag Logic Operator',
              inline_help_text: 'Choose whether posts selected must contain all tags (AND) or any tag (OR).',
              type: 'choice',
              choices: [
                ['AND','AND'],
                ['OR','OR']
              ],
              default: 'OR',
              ...visibility('blog_posts.post_type','EQUAL','popular')
            },
            {
              name: 'recent_tag_logic',
              label: 'Tag Logic Operator',
              inline_help_text: 'Choose whether posts selected must contain all tags (AND) or any tag (OR).',
              type: 'choice',
              choices: [
                ['AND','AND'],
                ['OR','OR']
              ],
              default: 'OR',
              ...visibilityAdvanced('AND',[
                ['blog_posts.post_type','EQUAL','recent'],
                ['blog_posts.query.query_by','EQUAL','tags']
              ])
            },
            {
              name: 'authors',
              label: 'Authors',
              type: 'text',
              inline_help_text: 'Enter the display name of a blog author to query posts by.',
              occurrence: {
                default: 0
              },
              placeholder: 'John Doe',
              ...visibility('blog_posts.post_type','EQUAL','related')
            },
            {
              name: 'author',
              label: 'Author',
              type: 'text',
              inline_help_text: 'Enter the slug of a blog author to query posts by.',
              placeholder: 'john-doe',
              ...visibilityAdvanced('AND',[
                ['blog_posts.post_type','EQUAL','recent'],
                ['blog_posts.query.query_by','EQUAL','author']
              ])
            },
            {
              name: 'start_date',
              label: 'Start Date',
              type: 'date',
              inline_help_text: 'Query posts published <em>after</em> this date/time.',
              ...visibility('blog_posts.post_type','EQUAL','related')
            },
            {
              name: 'end_date',
              label: 'End Date',
              type: 'date',
              inline_help_text: 'Query posts published <em>before</em> this date/time.',
              ...visibility('blog_posts.post_type','EQUAL','related')
            }
          ]
        }
      ],
      ...visibility('data_source','EQUAL','blog')
    }),
    {
      name: 'manual_resources',
      label: 'Manual',
      type: 'group',
      occurrence: {
        sorting_label_field: 'manual_resources.title',
        default: 3
      },
      children: [
        {
          name: 'thumbnail',
          label: 'Thumbnail',
          type: 'image',
          show_loading: true,
          default: placeholderImage(768,384),
          ...visibility('card_style','NOT_EQUAL','text-list')
        },
        {
          name: 'date',
          label: 'Date',
          type: 'date',
          default: 1682661600000
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          default: null
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          default: "Education For Our Future Generation"
        },
        {
          name: 'summary',
          label: 'Summary',
          type: 'text',
          default: "Lorem ipsum dolor sit amet, sadipsci consetetur elitr sed"
        },
        {
          name: 'pill_tags',
          label: 'Pill Tags',
          type: 'group',
          occurrence: {
            default: 1,
            sorting_label_field: 'manual_resources.pill_tags.tag'
          },
          ...visibility('card_style','MATCHES_REGEX','grid|slider'),
          children: [
            {
              name: 'tag',
              label: 'Tag',
              type: 'text',
              default: "$50"
            },
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              inherited_value: {
                default_value_path: globals.accent_secondary
              }
            }
          ]
        },
        {
          name: 'text_tags',
          label: 'Text Tags',
          type: 'group',
          occurrence: {
            default: 1,
            sorting_label_field: 'manual_resources.text_tags.tag'
          },
          children: [
            ...Icon({
              exclude: ['icon_color','icon_size'],
              path: ['manual_resources.text_tags'],
              flat: true
            }),
            {
              name: 'tag',
              label: 'Tag',
              type: 'text',
              default: 'Virtual'
            }
          ]
        },
        {
          name: 'link',
          label: 'Link',
          type: 'link',
          default: {
            url: {
              href: 'https://themes.lyntonweb.com'
            }
          }
        }
      ],
      ...visibility('data_source','EQUAL','manual')
    },
    {
      name: 'hubdb_resources',
      label: 'HubDB',
      type: 'group',
      inline_help_text: 'In the below fields add the column names from your table that you want to map to.',
      children: [
        {
          name: 'table',
          label: 'Table',
          type: 'hubdbtable'
        },
        {
          name: 'thumbnail',
          label: 'Thumbnail',
          type: 'text',
          show_loading: true,
          inline_help_text: 'Must map to an <strong>Image</strong> column.',
          placeholder: 'thumbnail',
          ...visibility('card_style','NOT_EQUAL','text-list')
        },
        {
          name: 'date',
          label: 'Date',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Date</strong> or <strong>Date and time</strong> column.',
          placeholder: 'date'
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Text</strong> column.',
          placeholder: 'eyebrow'
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Text</strong> column.',
          placeholder: 'title'
        },
        {
          name: 'summary',
          label: 'Summary',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Text</strong> column.',
          placeholder: 'summary'
        },
        {
          name: 'pill_tags',
          label: 'Pill Tags',
          type: 'group',
          occurrence: {
            default: 1,
            sorting_label_field: 'tag'
          },
          ...visibility('card_style','MATCHES_REGEX','grid|slider'),
          children: [
            {
              name: 'tag',
              label: 'Tag',
              type: 'text',
              inline_help_text: 'Must map to a <strong>Text</strong>, <strong>Select</strong>, or <strong>Multi-select</strong> column.'
            },
            Field({
              name: 'color_setting',
              label: 'Color Setting',
              type: 'choice',
              required: true,
              choices: ['Single','Alternate by Card','Alternate by Tag'],
              default: 'single',
              inline_help_text: 'Choose how to color the pill tags. Set to a single color OR choose a selection of colors to alternate through per card or per tag (only for multi-select columns).'
            }),
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              ...visibility('hubdb_resources.pill_tags.color_setting','EQUAL','single'),
              inherited_value: {
                default_value_path: globals.accent_secondary
              }
            },
            {
              name: 'alternating_colors',
              label: 'Color',
              type: 'color',
              occurrence: {
                default: 1
              },
              ...visibility('hubdb_resources.pill_tags.color_setting','NOT_EQUAL','single'),
              default: [{}]
            }
          ]
        },
        {
          name: 'text_tags',
          label: 'Text Tags',
          type: 'group',
          occurrence: {
            default: 1,
            sorting_label_field: 'tag'
          },
          children: [
            ...Icon({
              exclude: ['icon_color','icon_size'],
              path: ['hubdb_resources.text_tags'],
              flat: true
            }),
            {
              name: 'tag',
              label: 'Tag',
              type: 'text',
              inline_help_text: 'Must map to a <strong>Text</strong>, <strong>Select</strong>, or <strong>Multi-select</strong> column.',
              placeholder: 'tag'
            }
          ]
        },
        {
          name: 'link',
          label: 'Link',
          type: 'text',
          inline_help_text: 'Must map to a <strong>URL</strong> or <strong>Text</strong> column.',
          placeholder: 'link'
        }
      ],
      ...visibility('data_source','EQUAL','hubdb')
    },
    Field({
      name: 'crm_objects',
      label: 'CRM Objects',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'crmobject_source',
          label: 'CRM Objects to Pull From',
          type: 'choice',
          required: true,
          choices: ['Product','Marketing Event','Custom','Contact','Company','Deal','Ticket','Quote','Line Item'],
          inline_help_text: '<strong>Note:</strong> Objects other than Product, Marketing Event, and Custom can only be used on pages that require either a <a href="https://knowledge.hubspot.com/website-pages/password-protect-a-page">password</a> or a <a href="https://knowledge.hubspot.com/website-pages/require-member-registration-to-access-private-content">membership login</a>.',
          default: "product"
        },
        {
          name: 'custom_object_name',
          label: 'Custom Object Name',
          type: 'text',
          required: true,
          default: 'custom_object_name',
          inline_help_text: 'Enter the internal name of your custom object.',
          ...visibility('crm_objects.crmobject_source','EQUAL','custom')
        },
        {
          name: 'thumbnail',
          label: 'Thumbnail',
          type: 'text',
          inline_help_text: 'Must map to a property containing an image URL.',
          placeholder: 'hs_images'
        },
        {
          name: 'date',
          label: 'Date',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Date</strong> or <strong>Date and time</strong> picker property.',
          placeholder: 'createdate'
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Text/Values input type</strong>, <strong>select</strong>, or <strong>single checkbox</strong> property.',
          placeholder: 'hs_product_type'
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Text/Values input type</strong>, <strong>select</strong>, or <strong>single checkbox</strong> property.',
          placeholder: 'name'
        },
        {
          name: 'summary',
          label: 'Summary',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Text/Values input type</strong>, <strong>select</strong>, or <strong>single checkbox</strong> property.',
          placeholder: 'description'
        },
        {
          name: 'pill_tags',
          label: 'Pill Tags',
          type: 'group',
          inline_help_text: 'In a <strong>detailed</strong> list these will appear as text tags instead.',
          occurrence: {
            default: 1,
            sorting_label_field: 'tag'
          },
          children: [
            {
              name: 'tag',
              label: 'Tag',
              type: 'text',
              inline_help_text: 'Must map to a <strong>Text/Values input type</strong>, <strong>select</strong>, or <strong>checkbox</strong> property.'
            },
            Field({
              path: ['crm_objects','pill_tags'],
              name: 'color_setting',
              label: 'Color Setting',
              type: 'choice',
              required: true,
              inline_help_text: 'Choose how to color the pill tags. Set to a single color OR choose a selection of colors to alternate through per card or per tag (only for multi-select columns).',
              choices: ['Single','Alternate by Card','Alternate by Tag'],
              default: 'single'
            }),
            {
              name: 'color',
              label: 'Color',
              type: 'color',
              ...visibility('crm_objects.pill_tags.color_setting','EQUAL','single'),
              inherited_value: {
                default_value_path: globals.accent_secondary
              }
            },
            {
              name: 'alternating_colors',
              label: 'Color',
              type: 'color',
              occurrence: {
                default: 1
              },
              ...visibility('crm_objects.pill_tags.color_setting','NOT_EQUAL','single'),
              default: [{}]
            }
          ]
        },
        {
          name: 'text_tags',
          label: 'Text Tags',
          type: 'group',
          occurrence: {
            default: 1,
            sorting_label_field: 'tag'
          },
          children: [
            ...Icon({
              exclude: ['icon_color','icon_size'],
              path: ['crm_objects.text_tags'],
              flat: true
            }),
            {
              name: 'tag',
              label: 'Tag',
              type: 'text',
              inline_help_text: 'Must map to a <strong>Text/Values input type</strong>, <strong>select</strong>, or <strong>checkbox</strong> property.',
              placeholder: 'hs_product_type'
            }
          ]
        },
        {
          name: 'link',
          label: 'Link',
          type: 'text',
          inline_help_text: 'Must map to a property containing a URL.',
          placeholder: 'hs_url'
        }
      ],
      ...visibility('data_source','EQUAL','crm-objects')
    }),
    Field({
      name: 'query',
      label: 'Query',
      type: 'group',
      children: [
        {
          name: 'limit',
          label: 'Limit',
          type: 'number',
          inline_help_text: 'If you have multiple resource modules on the same page only 1000 can be called in total on the page across all modules. This is a HubSpot limitation.',
          max: 1000,
          default: 3
        },
        {
          name: 'order',
          label: 'Order By',
          type: 'text',
          inline_help_text: 'Set the column/property to order by.',
          default: null
        },
        {
          name: 'reverse_order',
          label: 'Reverse Order',
          type: 'boolean',
          default: false,
          ...visibility('query.order','NOT_EMPTY')
        },
        {
          name: 'filter',
          label: 'Filter',
          type: 'group',
          inline_help_text: 'Filter the results by a specific value. Use the column/property name and the value you want to filter by.',
          occurrence: {
            default: 0
          },
          default: null,
          children: [
            {
              name: 'column',
              label: 'Column/Property',
              type: 'text',
              default: null
            },
            {
              name: 'query_type',
              label: 'Query Type',
              type: 'choice',
              inline_help_text: 'Choose the type of query to apply. <strong>Note:</strong> Some query types are only applicable to certain columns/property types.',
              choices: [
                ['eq','EQUAL'],
                ['neq','NOT EQUAL'],
                ['gt','GREATER THAN'],
                ['lt','LESS THAN'],
                ['gte','GREATER THAN OR EQUAL'],
                ['lte','LESS THAN OR EQUAL'],
                ['contains','CONTAINS'],
                ['is_null','IS NULL'],
                ['not_null','NOT NULL'],
                ['in','IN'],
                ['nin','NOT IN']
              ],
              default: 'eq'
            },
            {
              name: 'value',
              label: 'Value',
              type: 'text',
              default: null,
              ...visibility('query.filter.query_type','MATCHES_REGEX','^(?!.*(is_null|not_null))')
            }
          ]
        }
      ],
      ...visibility('data_source','MATCHES_REGEX','crm-objects|hubdb')
    }),
    Field({
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: [
        {
          name: 'add_divider',
          label: 'Add Divider',
          type: 'boolean',
          display: 'toggle',
          default: true,
          ...visibility('card_style','EQUAL','list')
        },
        {
          name: 'text_tags_position',
          label: 'Text Tags Position',
          type: 'choice',
          choices: [
            [
              'top',
              'Top of Content'
            ],
            [
              'bottom',
              'Bottom of Content'
            ]
          ],
          default: 'bottom'
        },
        {
          name: 'date_position',
          label: 'Date Position',
          type: 'choice',
          inline_help_text: 'On smaller screens "left/right of content" will move the date into a single line box above/below the text content.',
          choices: [
            [
              'left',
              'Left of Content',
            ],
            [
              'right',
              'Right of Content',
            ],
            [
              'right-tags',
              'Right of Tags'
            ],
            [
              'left-tags',
              'Left of Tags'
            ],
            [
              'in-tags',
              'In Tags',
            ]
          ],
          default: "left",
          ...visibility('card_style','MATCHES_REGEX','grid|slider')
        },
        {
          name: 'slider_label',
          label: 'Slider Label',
          type: 'text',
          inline_help_text: 'A label to for screen readers to describe the content of the slider. This element does not display visually.',
          default: 'Resource Slider',
          ...visibility('card_style','EQUAL','slider')
        },
        Field({
          name: 'carousel_type',
          label: 'Carousel Type',
          type: 'choice',
          choices: ['Loop','Slide','Fade'],
          default: 'slide',
          ...visibility('card_style','EQUAL','slider')
        }),
        {
          name: 'carousel_rewind',
          label: 'Rewind?',
          type: 'boolean',
          inline_help_text: 'Determines whether to rewind the carousel when navigating past the last slide.',
          default: true,
          ...visibilityAdvanced("AND",
            [
              ['card_style','EQUAL','slider'],
              ['layout.carousel_type','NOT_EQUAL','loop']
            ]
          )
        },
        Field({
          name: 'arrow_style',
          label: 'Arrow Style',
          type: 'choice',
          choices: ['Arrow','Chevron'],
          default: 'chevron',
          ...visibility('card_style','EQUAL','slider')
        }),
        ...layoutOptions()
      ]
    }),
    Strings(
      [
        globalStrings.ReadTime,
        {
          name: 'truncate_summary_main',
          label: 'Truncate Summary (Main)',
          type: 'number',
          required: false,
          inline_help_text: 'Cut off text after a certain number of characters in the first featured item. Leave blank to display entire text.',
          default: null,
          ...visibility('card_style','EQUAL','featured')
        },
        {
          name: 'truncate_summary',
          label: 'Truncate Summary',
          type: 'number',
          required: false,
          inline_help_text: 'Cut off text after a certain number of characters. Leave blank to display entire text.',
          default: null
        },
        globalStrings.DateFormat,
        globalStrings.MonthFormat,
        globalStrings.DayFormat
      ]
    ),
    Strings(
      [
        globalStrings.Slider,
        globalStrings.PreviousSlide,
        globalStrings.NextSlide,
        globalStrings.FirstSlide,
        globalStrings.LastSlide,
        globalStrings.PaginationLabel,
        globalStrings.SlideNum,
        globalStrings.PageNum
      ],
      'slider_strings',
      'Slider Strings',
      [],
      {
        "controlling_field_path": "card_style",
        "controlling_value_regex": "slider",
        "operator": "EQUAL"
      }
    ),
    Advanced(),
    Styles([
      ModuleStyles(),
      BoxStyles({
        name: 'card',
        label: 'Card',
        box_type: 'hover',
        path: ['styles']
      },{
        boxshadow: {
          animate: 'animate-in'
        }
      }),
      Field({
        name: 'thumbnail',
        label: 'Thumbnail',
        type: 'group',
        ...visibility('card_style','NOT_EQUAL','text-list'),
        children: [
          {
            name: 'width',
            label: 'Width',
            type: 'number',
            inline_help_text: 'Leave blank to set as 100% (if top/bottom position) or 30% (if left/right position).',
            default: null
          },
          AspectRatio(
            'aspect_ratio_main',
            'Aspect Ratio (Main)',
            '16/9',
            [],
            {...visibility('card_style','EQUAL','featured')}
          ),
          AspectRatio(),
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
            default: 'zoom-in'
          },
          Borders({
            path: ['styles.thumbnail']
          })
        ]
      }),
      Field({
        name: 'date',
        label: 'Date',
        type: 'group',
        children: [
          Font({
            name: 'month',
            label: 'Month',
            hover: true,
            exclude: ['dark_mode']
          }),
          Font({
            name: 'day',
            label: 'Day',
            hover: true,
            exclude: ['dark_mode']
          }),
          ...BoxStyles({
            path: ['styles.date'],
            box_type: 'hover',
            exclude: ['box_shadow'],
            flat: true
          })
        ],
        ...visibility('layout.date_position','NOT_EQUAL','in-tags')
      }),
      Font({
        name: 'eyebrow',
        exclude: ['dark_mode'],
        label: 'Eyebrow'
      }),
      Font({
        name: 'title',
        label: 'Title',
        exclude: ['dark_mode'],
        hover: true
      },{
        font_hover: {
          styles: {
            "text-decoration": "underline"
          }
        }
      }),
      Font({
        name: 'summary',
        exclude: ['dark_mode'],
        label: 'Summary'
      }),
      {
        name: 'pill_tags',
        label: 'Pill Tags',
        type: 'group',
        ...visibility('card_style','MATCHES_REGEX','grid|slider'),
        children: [
          {
            name: 'width',
            label: 'Minimum Width',
            type: 'number',
            min: 0,
            suffix: 'px',
            placeholder: 85
          },
          ...Font({
            flat: true,
            exclude: ['dark_mode']
          }),
          {
            name: 'gap',
            label: 'Space between tags',
            type: 'number',
            min: 0,
            suffix: 'px',
            placeholder: 5
          },
          {
            name: 'spacing',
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
            default: 'slash'
          },
          ...Font({
            name: 'text_tags',
            label: 'Text Tags',
            path: ['styles.text_tags'],
            exclude: ['dark_mode'],
            flat: true
          })
        ]
      },
      SliderStyles()
    ])
  ]
}