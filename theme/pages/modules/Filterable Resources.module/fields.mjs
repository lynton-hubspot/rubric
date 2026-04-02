import Field from "../_fields/Field.mjs";
import Icon from "../_fields/content/Icon.mjs";
import responsiveFields from "../_fields/utility/responsiveFields.mjs";
import { buttonStyles } from "../_fields/content/Buttons.mjs";
import Strings, { globalStrings } from "../_fields/global/Strings.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import { globals } from "../../../theme-fields/global.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import visibilityAdvanced from "../_fields/utility/visibilityAdvanced.mjs";
import placeholderImage from "../_fields/utility/placeholderImage.mjs";
import FilterStyles from "../_fields/styles/FilterStyles.mjs";
import CardStyles from "../_fields/styles/CardStyles.mjs";
import GridFields from "../_fields/content/GridFields.mjs";
import SearchStyles from "../_fields/styles/SearchStyles.mjs";
import PaginationStyles from "../_fields/styles/PaginationStyles.mjs";

const responsiveDetailOptions = (
  rowSpacing = [50,30,30]
) => {
  const detailFields = (name, index) => {
    return [
      {
        name: 'row_spacing',
        label: `Spacing Between Rows:`,
        type: 'number',
        min: 0,
        suffix: 'px',
        default: rowSpacing[index]
      }
    ]
  }

  return responsiveFields(detailFields)
}

const responsiveListOptions = (
  thumbnail_position = ['top','top','top'],
  date_position = ['right','right','in-tags'],
  rowSpacing = [30,30,30],
  imageSpacing = [50,30,30]
) => {
  const listFields = (name, index) => {
    return [
      {
        name: 'thumbnail_position',
        label: 'Thumbnail Position',
        type: 'choice',
        choices: ['Right','Left','Hide'],
        default: thumbnail_position[index]
      },
      {
        name: 'date_position',
        label: 'Date Position',
        type: 'choice',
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
        default: date_position[index]
      },
      {
        name: 'row_spacing',
        label: `Spacing Between Rows:`,
        type: 'number',
        min: 0,
        suffix: 'px',
        default: rowSpacing[index]
      },
      {
        name: 'image_spacing',
        label: `Spacing Between Image and Text:`,
        type: 'number',
        min: 0,
        suffix: 'px',
        default: imageSpacing[index]
      }
    ]
  }

  return responsiveFields(listFields)
}

const responsiveGridOptions = (
  thumbnail_position = ['top','top','top'],
  date_position = ['left','left','left'],
  width_type = ['even','even','even'],
  max_width = [],
  columns = [3,2,1],
  rowSpacing = [40,40,40],
  columnSpacing = [30,30,30],
  imageSpacing = [20,20,20],
  justify = ['start','start','center'],
  align = ['stretch','stretch','stretch']
) => {
  const gridFields = (name, index) => {
    return [
      {
        name: 'thumbnail_position',
        label: 'Thumbnail Position',
        type: 'choice',
        choices: ['Top','Bottom','Hide'],
        default: thumbnail_position[index]
      },
      {
        name: 'date_position',
        label: 'Date Position',
        type: 'choice',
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
        default: date_position[index]
      },
      {
        name: 'image_spacing',
        label: `Spacing Between Image and Text:`,
        type: 'number',
        min: 0,
        suffix: 'px',
        default: imageSpacing[index]
      },
      ...GridFields({
        flat: true,
        path: ['layout','grid', name]
      },{
        width_type: width_type[index],
        max_width: max_width[index],
        columns: columns[index],
        rowSpacing: rowSpacing[index],
        columnSpacing: columnSpacing[index],
        justify: justify[index],
        align: align[index]
      })
    ]
  }

  return responsiveFields(gridFields)
}

export default (fieldOptions) => {
  return [
    Field({
      name: 'listing_styles',
      label: 'Listing Styles',
      type: 'choice',
      multiple: true,
      required: true,
      inline_help_text: 'Selecting both options will add buttons to the filter bar for users to choose which style they want to view.',
      choices: ['Grid', 'List'],
      default: ['grid','list']
    }),
    Field({
      name: 'list_style',
      label: 'List Style',
      type: 'choice',
      required: true,
      choices: ['Default','Detailed'],
      default: 'default',
      ...visibility('listing_styles','MATCHES_REGEX','\\blist')
    }),
    Field({
      name: 'data_source',
      label: 'Data Source',
      type: 'choice',
      required: true,
      choices: ['Manual','Blog','HubDB','CRM Objects'],
      default: 'manual',
      help_text: 'No more than 10 resource modules pulling from <strong>HubDB</strong> or <strong>CRM Objects</strong> can be used on the page. This is a HubSpot limitation. Further limitations apply to <strong>CRM Objects</strong>, only allowing 1000 objects to be pulled in total on the page.',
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
              default: 200,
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
              inline_help_text: 'Choose wether posts selected must contain all tags (AND) or any tag (OR).',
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
              inline_help_text: 'Choose wether posts selected must contain all tags (AND) or any tag (OR).',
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
    Field({
      name: 'manual_resources',
      label: 'Manual',
      type: 'group',
      occurrence: {
        sorting_label_field: 'manual_resources.title',
        default: 20
      },
      children: [
        {
          name: 'thumbnail',
          label: 'Thumbnail',
          type: 'image',
          default: placeholderImage(550,310),
          ...visibilityAdvanced('OR',[
            ['listing_styles','MATCHES_REGEX','\\bgrid'],
            ['list_style','EQUAL','default']
          ])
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
          default: "Lorem ipsum dolor sit amet, sadipsci consetetur elitr sed",
          ...visibilityAdvanced('OR',[
            ['listing_styles','MATCHES_REGEX','\\bgrid'],
            ['list_style','EQUAL','default']
          ])
        },
        {
          name: 'details',
          label: 'Details',
          type: 'group',
          expanded: true,
          children: [
            {
              name: 'text',
              label: 'Text',
              type: 'richtext',
              default: '<p>Lorem ipsum dolor sit amet consetetur sadipscing elitr sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat sed diam voluptua. At vero eos et accusam et justo duo</p><ul><li>Lorem ipsum dolor sit amet conse sadipscing</li><li>Lorem ipsum dolor sit consetetur</li><li>Lorem ipsum dolor sit amet, consetetur</li><li>Lorem ipsum dolor sit amet conse sadipscing</li><li>Lorem ipsum dolor sit consetetur</li><li>Lorem ipsum dolor sit amet, consetetur</li></ul>'
            },
            {
              name: "text_size",
              label: "Text Size",
              inline_help_text: "Changes paragraph text to match one of the body presets in the Theme Settings.",
              type: 'choice',
              choices: ['Default','Medium','Small','Tiny'],
              default: 'medium'
            },
            {
              name: "lists_columns",
              label: "Split list into columns",
              type: "boolean",
              default: true
            },
            {
              name: "lists_column_count_desktop",
              label: "List Column Count (Desktop)",
              type: "number",
              suffix: " Columns",
              min: 1,
              max: null,
              default: 2,
              ...visibility('manual_resources.details.lists_columns','EQUAL',true)
            },
            {
              name: "lists_column_count_tablet",
              label: "List Column Count (Tablet)",
              type: "number",
              suffix: " Columns",
              min: 1,
              max: null,
              default: 1,
              ...visibility('manual_resources.details.lists_columns','EQUAL',true)
            },
            {
              name: "lists_column_count_mobile",
              label: "List Column Count (Mobile)",
              type: "number",
              suffix: " Columns",
              min: 1,
              max: null,
              default: 1,
              ...visibility('manual_resources.details.lists_columns','EQUAL',true)
            }
          ],
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
        },
        {
          name: 'aside',
          label: 'Aside',
          type: 'text',
          default: '24 Total Hrs / 6 - 8 Weeks',
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
        },
        {
          name: 'pill_tags',
          label: 'Pill Tags',
          type: 'group',
          inline_help_text: 'In a <strong>detailed</strong> list these will appear as text tags instead.',
          occurrence: {
            default: 1,
            sorting_label_field: 'manual_resources.pill_tags.tag'
          },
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
            },
            {
              name: 'filter',
              label: 'Filter',
              type: 'text',
              inline_help_text: 'The name of a filter this tag should be associated with.',
              validation_regex: '^[a-z_]*$',
              validation_error_message: 'Must be lowercase letters and underscores only.',
              default: null
            },
            {
              name: 'hide',
              label: 'Do Not Display',
              type: 'boolean',
              display: 'toggle',
              inline_help_text: 'Allows the tag to be used as a filter without displaying it on the page.',
              default: false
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
            },
            {
              name: 'filter',
              label: 'Filter',
              type: 'text',
              inline_help_text: 'The name of a filter this tag should be associated with.',
              validation_regex: '^[a-z_]*$',
              validation_error_message: 'Must be lowercase letters and underscores only.',
              default: null
            },
            {
              name: 'hide',
              label: 'Do Not Display',
              type: 'boolean',
              display: 'toggle',
              inline_help_text: 'Allows the tag to be used as a filter without displaying it on the page.',
              default: false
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
    }),
    Field({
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
          inline_help_text: 'Must map to an <strong>Image</strong> column.',
          placeholder: 'thumbnail',
          ...visibilityAdvanced('OR',[
            ['listing_styles','MATCHES_REGEX','\\bgrid'],
            ['list_style','EQUAL','default']
          ])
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
          placeholder: 'summary',
          ...visibilityAdvanced('OR',[
            ['listing_styles','MATCHES_REGEX','\\bgrid'],
            ['list_style','EQUAL','default']
          ])
        },
        {
          name: 'details',
          label: 'Details',
          type: 'group',
          expanded: true,
          children: [
            {
              name: 'text',
              label: 'Text',
              type: 'text',
              inline_help_text: 'Must map to a <strong>Text</strong> or <strong>Rich Text</strong> column.',
              placeholder: 'details'
            },
            {
              name: "text_size",
              label: "Text Size",
              inline_help_text: "Changes paragraph text to match one of the body presets in the Theme Settings.",
              type: 'choice',
              choices: ['Default','Medium','Small','Tiny'],
              default: 'medium'
            },
            {
              name: "lists_columns",
              label: "Split lists into columns",
              type: "boolean",
              default: true
            },
            {
              name: "lists_column_count_desktop",
              label: "List Column Count (Desktop)",
              type: "number",
              suffix: " Columns",
              min: 1,
              max: null,
              default: 2,
              ...visibility('hubdb_resources.details.lists_columns','EQUAL',true)
            },
            {
              name: "lists_column_count_tablet",
              label: "List Column Count (Tablet)",
              type: "number",
              suffix: " Columns",
              min: 1,
              max: null,
              default: 1,
              ...visibility('hubdb_resources.details.lists_columns','EQUAL',true)
            },
            {
              name: "lists_column_count_mobile",
              label: "List Column Count (Mobile)",
              type: "number",
              suffix: " Columns",
              min: 1,
              max: null,
              default: 1,
              ...visibility('hubdb_resources.details.lists_columns','EQUAL',true)
            }
          ],
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
        },
        {
          name: 'aside',
          label: 'Aside',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Text</strong> column.',
          placeholder: 'aside',
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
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
              inline_help_text: 'Must map to a <strong>Text</strong>, <strong>Select</strong>, or <strong>Multi-select</strong> column.'
            },
            Field({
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
            },
            {
              name: 'hide',
              label: 'Do Not Display',
              type: 'boolean',
              display: 'toggle',
              inline_help_text: 'Allows the tag to be used as a filter without displaying it on the page.',
              default: false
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
            },
            {
              name: 'hide',
              label: 'Do Not Display',
              type: 'boolean',
              display: 'toggle',
              inline_help_text: 'Allows the tag to be used as a filter without displaying it on the page.',
              default: false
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
    }),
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
          ...visibility('crm_objects.crmobject_source','EQUAL','custom')
        },
        {
          name: 'thumbnail',
          label: 'Thumbnail',
          type: 'text',
          inline_help_text: 'Must map to a property containing an image URL.',
          placeholder: 'hs_images',
          ...visibilityAdvanced('OR',[
            ['listing_styles','MATCHES_REGEX','\\bgrid'],
            ['list_style','EQUAL','default']
          ])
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
          placeholder: 'description',
          ...visibilityAdvanced('OR',[
            ['listing_styles','MATCHES_REGEX','\\bgrid'],
            ['list_style','EQUAL','default']
          ])
        },
        {
          name: 'details',
          label: 'Details',
          type: 'group',
          expanded: true,
          children: [
            {
              name: 'text',
              label: 'Text',
              type: 'text',
              inline_help_text: 'Must map to a <strong>Text/Values input type</strong>, <strong>select</strong>, or <strong>single checkbox</strong> property.',
              placeholder: 'description'
            },
            {
              name: "text_size",
              label: "Text Size",
              inline_help_text: "Changes paragraph text to match one of the body presets in the Theme Settings.",
              type: 'choice',
              choices: ['Default','Medium','Small','Tiny'],
              default: 'medium'
            },
            {
              name: "lists_columns",
              label: "Split lists into columns",
              type: "boolean",
              default: true
            },
            {
              name: "lists_column_count_desktop",
              label: "List Column Count (Desktop)",
              type: "number",
              suffix: " Columns",
              min: 1,
              max: null,
              default: 2,
              ...visibility('crm_objects.details.lists_columns','EQUAL',true)
            },
            {
              name: "lists_column_count_tablet",
              label: "List Column Count (Tablet)",
              type: "number",
              suffix: " Columns",
              min: 1,
              max: null,
              default: 1,
              ...visibility('crm_objects.details.lists_columns','EQUAL',true)
            },
            {
              name: "lists_column_count_mobile",
              label: "List Column Count (Mobile)",
              type: "number",
              suffix: " Columns",
              min: 1,
              max: null,
              default: 1,
              ...visibility('crm_objects.details.lists_columns','EQUAL',true)
            }
          ],
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
        },
        {
          name: 'aside',
          label: 'Aside',
          type: 'text',
          inline_help_text: 'Must map to a <strong>Text/Values input type</strong>, <strong>select</strong>, or <strong>single checkbox</strong> property.',
          placeholder: 'aside',
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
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
            },
            {
              name: 'hide',
              label: 'Do Not Display',
              type: 'boolean',
              display: 'toggle',
              inline_help_text: 'Allows the tag to be used as a filter without displaying it on the page.',
              default: false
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
            },
            {
              name: 'hide',
              label: 'Do Not Display',
              type: 'boolean',
              display: 'toggle',
              inline_help_text: 'Allows the tag to be used as a filter without displaying it on the page.',
              default: false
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
          help_text: 'If you have multiple resource modules pulling <strong>CRM Objects</strong> on the same page only 1000 can be called in total on the page across all modules. This is a HubSpot limitation.',
          default: null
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
          inline_help_text: 'Filter the results by a specific value.',
          occurrence: {
            default: 0
          },
          default: null,
          children: [
            {
              name: 'column',
              label: 'Column/Property',
              type: 'text',
              inline_help_text: 'The name of the column/property to filter by.',
              default: null
            },
            {
              name: 'query_type',
              label: 'Query Type',
              type: 'choice',
              inline_help_text: 'Choose the type of query to apply. <strong>Note:</strong> Some query types are only applicable to certain column/property types.',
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
      name: 'filters_manual',
      label: 'Filters',
      type: 'group',
      occurrence: {
        default: 2
      },
      children: [
        {
          name: 'filter_type',
          label: 'Type',
          type: 'choice',
          required: true,
          inline_help_text: '<strong>Date</strong> filters by the date field of each item. <strong>Tag</strong> let\'s you filter by an added tag.',
          choices: ['Date','Tag'],
          default: 'tag'
        },
        {
          name: 'date_type',
          label: 'Date Type',
          type: 'choice',
          choices: ['Month','Day'],
          default: 'month',
          ...visibility('filters_manual.filter_type','EQUAL','date')
        },
        {
          name: 'min',
          label: 'Earliest Date',
          inline_help_text: 'If filtering by a <strong>date column</strong>, set the earliest date allowable to be filtered by (leave blank to allow any date in the past be chosen)',
          type: 'date',
          ...visibility('filters_manual.filter_type','EQUAL','date')
        },
        {
          name: 'max',
          label: 'Latest Date',
          inline_help_text: 'If filtering by a <strong>date column</strong>, set the latest date allowable to be filtered by (leave blank to allow any date in the future to be chosen)',
          type: 'date',
          ...visibility('filters_manual.filter_type','EQUAL','date')
        },
        Icon({
          path: ['filters_manual'],
          exclude: ['icon_color','icon_size'],
          image_resizable: false
        }),
        {
          name: 'filter_multiselect',
          label: 'Make filter multiselect?',
          inline_help_text: 'Allows multiple options to be selected within the dropdown (selected options of all multiselect filters will be displayed below the filters).',
          type: 'boolean',
          default: false,
          ...visibility('filters_manual.filter_type','EQUAL','tag')
        },
        {
          name: 'filter_name',
          label: 'Filter Name',
          type: 'text',
          required: true,
          validation_regex: '^[a-z_]*$',
          validation_error_message: 'Name must be lowercase letters and underscores only.',
          inline_help_text: 'Identifier to set on tags to associate them with this filter.',
          default: 'location',
          ...visibility('filters_manual.filter_type','EQUAL','tag')
        },
        {
          name: 'filter_label',
          label: 'Filter Label',
          type: 'text',
          inline_help_text: 'Label for the filter dropdown displayed on the page.',
          default: 'Where:'
        },
        {
          name: 'filter_placeholder',
          label: 'Filter Placeholder',
          type: 'text',
          inline_help_text: 'This is the text that shows in the dropdown when no option has been selected as well as the text for the clickable option to reset the filter.',
          default: 'Any location',
          ...visibility('filters_manual.filter_multiselect','EQUAL','false')
        },
        {
          name: 'filter_options',
          label: 'Filter Options',
          type: 'text',
          occurrence: {
            min: 1,
            default: 3
          },
          default: [
            'Virtual',
            'Denver, CO',
            'Pensacola, FL'
          ],
          ...visibility('filters_manual.filter_type','EQUAL','tag')
        }
      ],
      default: [
        {
          type: 'tag',
          filter_name: 'location',
          filter_label: 'Where:',
          filter_placeholder: 'Any location',
          filter_options: [
            'Virtual',
            'Denver, CO',
            'Pensacola, FL'
          ]
        },
        {
          type: 'date',
          filter_label: 'When:',
          filter_placeholder: 'Any date'
        }
      ],
      ...visibility('data_source','MATCHES_REGEX','manual|crm-objects')
    }),
    Field({
      name: 'filters_blog',
      label: 'Filters',
      type: 'group',
      occurrence: {
        default: 1,
      },
      children: [
        {
          name: 'filter_type',
          label: 'Filter Type',
          type: 'choice',
          required: true,
          choices: ['Tag','Author','Date'],
          default: 'tag'
        },
        {
          name: 'date_type',
          label: 'Date Type',
          type: 'choice',
          choices: ['Month','Day'],
          default: 'month',
          ...visibility('filters_blog.filter_type','EQUAL','date')
        },
        Icon({
          path: ['filters_blog'],
          exclude: ['icon_color','icon_size'],
          image_resizable: false
        }),
        {
          name: 'tags',
          label: 'Tags',
          type: 'tag',
          inline_help_text: 'Select specific tags to show in the filter.',
          tag_value: "NAME",
          occurrence: {
            default: 0
          },
          ...visibility('filters_blog.filter_type','EQUAL','tag')
        },
        {
          name: 'authors',
          label: 'Authors',
          type: 'text',
          inline_help_text: 'Add slug of specific authors to show in the filter. The slug is what displays in the URL of the author listing page (all lowercase with hyphens instead of spaces).',
          validation_regex: '^[a-z\-]*$',
          occurrence: {
            default: 0
          },
          ...visibility('filters_blog.filter_type','EQUAL','author')
        },
        {
          name: 'filter_multiselect',
          label: 'Make filter multiselect?',
          inline_help_text: 'Allows multiple options to be selected within the dropdown (selected options of all multiselect filters will be displayed below the filters).',
          type: 'boolean',
          default: false,
          ...visibility('filters_blog.filter_type','NOT_EQUAL','date')
        },
        {
          name: 'filter_label',
          label: 'Filter Label',
          type: 'text',
          default: 'Tags:'
        },
        {
          name: 'filter_placeholder',
          label: 'Filter Placeholder',
          type: 'text',
          inline_help_text: 'This is the text that shows in the dropdown when no option has been selected as well as the text for the clickable option to reset the filter.',
          default: 'Any tag',
          ...visibility('filters_blog.filter_multiselect','EQUAL','false')
        }
      ],
      ...visibility('data_source','EQUAL','blog')
    }),
    Field({
      name: 'filters_hubdb',
      label: 'Filters',
      type: 'group',
      occurrence: {
        default: 0,
      },
      children: [
        {
          name: 'filter_type',
          label: 'Filter Type',
          type: 'choice',
          required: true,
          choices: ['Tag','Date'],
          default: 'tag'
        },
        {
          name: 'date_type',
          label: 'Date Type',
          type: 'choice',
          inline_help_text: 'Set the filter selection to choose from months or days.',
          choices: ['Month','Day'],
          default: 'month',
          ...visibility('filters_hubdb.filter_type','EQUAL','date')
        },
        {
          name: 'min',
          label: 'Earliest Date',
          inline_help_text: 'Set the earliest date allowable to be filtered by (leave blank to allow any date in the past be chosen)',
          type: 'date',
          ...visibility('filters_hubdb.filter_type','EQUAL','date')
        },
        {
          name: 'max',
          label: 'Latest Date',
          inline_help_text: 'Set the latest date allowable to be filtered by (leave blank to allow any date in the future to be chosen)',
          type: 'date',
          ...visibility('filters_hubdb.filter_type','EQUAL','date')
        },
        Icon({
          path: ['filters_hubdb'],
          exclude: ['icon_color','icon_size'],
          image_resizable: false
        }),
        {
          name: 'filter_multiselect',
          label: 'Make filter multiselect?',
          inline_help_text: 'Allows multiple options to be selected within the dropdown (selected options of all multiselect filters will be displayed below the filters).',
          type: 'boolean',
          default: false,
          ...visibility('filters_hubdb.filter_type','EQUAL','tag')
        },
        {
          name: 'filter_column',
          label: 'Filter Column',
          type: 'text',
          required: true,
          inline_help_text: 'Name of the column you want to filter by. Must be a Select or Multiselect field and must be a column set in the Text Tags or Pill Tags of this module\'s HubDB group\'s fields.',
          default: 'location',
          ...visibility('filters_hubdb.filter_type','EQUAL','tag')
        },
        {
          name: 'filter_label',
          label: 'Filter Label',
          type: 'text',
          default: 'Where:'
        },
        {
          name: 'filter_placeholder',
          label: 'Filter Placeholder',
          type: 'text',
          inline_help_text: 'This is the text that shows in the dropdown when no option has been selected as well as the text for the clickable option to reset the filter.',
          default: 'Any location',
          ...visibility('filters_hubdb.filter_multiselect','EQUAL','false')
        }
      ],
      ...visibility('data_source','EQUAL','hubdb')
    }),
    Field({
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: [
        {
          name: 'show_search',
          label: 'Show Search',
          type: 'boolean',
          display: 'toggle',
          default: true
        },
        {
          name: 'navigation_type',
          label: 'Navigation Type',
          type: 'choice',
          required: true,
          choices: ['Infinite Scroll','Infinite Load','Pagination'],
          default: 'infinite-load'
        },
        {
          name: 'max_pagination',
          label: 'Max visible numbers in pagination',
          type: 'number',
          required: true,
          min: 1,
          default: 5,
          ...visibility('layout.navigation_type','EQUAL','pagination')
        },
        {
          name: 'load_button_style',
          label: 'Load Button Style',
          type: 'choice',
          required: true,
          choices: buttonStyles,
          default: 'button button--primary',
          ...visibility('layout.navigation_type','EQUAL','infinite-load')
        },
        {
          name: 'per_page',
          label: 'Number of items to show at a time:',
          type: 'number',
          required: true,
          min: 1,
          default: 6
        },
        {
          name: 'grid',
          label: 'Grid',
          type: 'group',
          children: [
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
              name: 'truncate_summary',
              label: 'Truncate Summary',
              type: 'number',
              required: false,
              inline_help_text: 'Cut off text after a certain number of characters. Leave blank to display entire text.',
              default: 50
            },
            ...responsiveGridOptions()
          ],
          ...visibility('listing_styles','MATCHES_REGEX','\\bgrid')
        },
        {
          name: 'list',
          label: 'List',
          type: 'group',
          children: [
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
              name: 'truncate_summary',
              label: 'Truncate Summary',
              type: 'number',
              required: false,
              inline_help_text: 'Cut off text after a certain number of characters. Leave blank to display entire text.',
              default: null
            },
            ...responsiveListOptions(['left','left','hide'])
          ],
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','default']
          ])
        },
        {
          name: 'detail_list',
          label: 'List',
          type: 'group',
          children: [
            {
              name: 'date_position',
              label: 'Date Position',
              type: 'choice',
              choices: [
                [
                  'text-tags',
                  'In Text Tags'
                ],
                [
                  'pill-tags',
                  'In Pill Tags'
                ]
              ],
              default: 'pill-tags'
            },
            ...responsiveDetailOptions()
          ],
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
        }
      ]
    }),
    Strings(
      [
        {
          name: 'details_toggle',
          label: 'Details Toggle',
          type: 'text',
          default: 'Details',
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
        },
        {
          name: 'details_toggle_aria',
          label: 'Details Toggle Aria Text',
          inline_help_text: 'This element does not display visually, but provides further information to screen readers as to the functionality of the details dropdown. Use % to include the title of the card.',
          type: 'text',
          default: 'for %',
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
        },
        {
          name: 'details_button_text',
          label: 'Details Button Text',
          type: 'text',
          default: 'Register Now',
          ...visibilityAdvanced('AND',[
            ['listing_styles','MATCHES_REGEX','\\blist'],
            ['list_style','EQUAL','detailed']
          ])
        },
        globalStrings.ReadTime,
        globalStrings.DateFormat,
        globalStrings.MonthFormat,
        globalStrings.DayFormat,
        {
          name: 'show_filters',
          label: 'Show Filters Button Text',
          inline_help_text: 'This button appears on mobile screens.',
          type: 'text',
          required: true,
          default: 'Show Filters'
        },
        {
          name: 'hide_filters',
          label: 'Hide Filters Button Text',
          inline_help_text: 'This button appears on mobile screens.',
          type: 'text',
          required: true,
          default: 'Hide Filters'
        },
        {
          name: 'skip_filters',
          label: 'Skip Filters Text',
          inline_help_text: 'This button appears when navigating with a keyboard, allows users to skip over the filters directly to the listing.',
          type: 'text',
          required: true,
          default: 'Skip Filters'
        },
        globalStrings.ClearSingleFilter,
        globalStrings.ClearFilters,
        globalStrings.SearchLabel,
        globalStrings.SearchPlaceholder,
        globalStrings.SearchToggle,
        globalStrings.SearchSubmit,
        {
          name: 'load_button_text',
          label: 'Load Button Text',
          type: 'text',
          required: true,
          default: 'Load More',
          ...visibility('layout.navigation_type','EQUAL','infinite-load')
        },
        globalStrings.Pagination,
        globalStrings.PaginationPrevious,
        globalStrings.PaginationNext,
        globalStrings.PaginationX,
        globalStrings.PaginationCurrent,
        globalStrings.StatusLoading,
        globalStrings.StatusEnd,
        globalStrings.StatusNoResults
      ]
    ),
    Advanced(),
    Styles([
      ModuleStyles({
        exclude: ['animation']
      }),
      FilterStyles(),
      SearchStyles(),
      CardStyles({
        exclude: ['button_style','details','aside']
      }),
      CardStyles({
        name: 'list',
        label: 'List'
      },{
        thumbnail: {
          width: 180,
          aspect_ratio: '1/1'
        },
        date: {
          width: 120,
          month: {
            inherit: {
              font: {
                size: 'theme.typography.body_text.font.size'
              }
            }
          }
        }
      }),
      PaginationStyles({
        ...visibility('layout.navigation_type','EQUAL','pagination')
      })
    ])
  ]
}