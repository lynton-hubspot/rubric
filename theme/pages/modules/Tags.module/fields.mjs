import Field from "../_fields/Field.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import Font from "../_fields/styles/Font.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import visibilityAdvanced from "../_fields/utility/visibilityAdvanced.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";

export default (fieldOptions) => {
  return [
    Field({
      name: 'style',
      label: 'Style',
      type: 'choice',
      required: true,
      choices: ['Simple','Pill'],
      default: 'pill'
    }),
    {
      name: 'custom_tags',
      label: 'Tags',
      type: 'group',
      occurrence: {
        min: 1,
        default: 5
      },
      children: [
        {
          name: 'dynamic_data',
          label: 'Use dynamic data',
          inline_help_text: 'Check this to dynamically add content like blog tags, author name, read time, etc.',
          type: 'boolean',
          display: 'toggle',
          default: false
        },
        Field({
          name: 'data_type',
          label: 'Data Type',
          type: 'choice',
          inline_help_text: '<b>Note:</b> <i>Read time</i> can only be used with blog posts.',
          choices: ['Blog Tags','Author Name','Publish Date','Updated Date','Read Time'],
          default: 'blog-tags',
          required: true,
          ...visibility('custom_tags.dynamic_data','EQUAL', true)
        }),
        {
          name: 'is_blog_post',
          label: 'Is this page a blog post/listing?',
          inline_help_text: 'Check this to grab dynamic data from the current blog or blog post.',
          type: 'boolean',
          default: false,
          ...visibilityAdvanced("AND", [
            ['custom_tags.data_type','EQUAL', 'blog-tags'],
            ['custom_tags.dynamic_data','EQUAL', true]
          ])
        },
        {
          name: 'blog',
          label: 'Blog',
          type: 'blog',
          inline_help_text: 'Select the blog you want the tags to link to. Leave unselected if you do not want the tags to be linked.',
          ...visibilityAdvanced("AND", [
            ['custom_tags.data_type','EQUAL', 'blog-tags'],
            ['custom_tags.is_blog_post','EQUAL', false],
            ['custom_tags.dynamic_data','EQUAL', true]
          ])
        },
        {
          name: 'blog_tags',
          label: 'Tags',
          tag_value: 'NAME',
          type: 'tag',
          occurrence: {
            min: 1
          },
          ...visibilityAdvanced("AND", [
            ['custom_tags.data_type','EQUAL', 'blog-tags'],
            ['custom_tags.is_blog_post','EQUAL', false],
            ['custom_tags.dynamic_data','EQUAL', true]
          ])
        },
        {
          name: 'read_time_text',
          label: 'Read Time Text',
          type: 'text',
          inline_help_text: 'Use % to indicate where the dynamically generated number should be placed within the text.',
          required: true,
          default: '% min read',
          ...visibilityAdvanced("AND", [
            ['custom_tags.data_type','EQUAL', 'read-time'],
            ['custom_tags.dynamic_data','EQUAL', true]
          ])
        },
        {
          name: 'date_format',
          label: 'Date Format',
          type: 'text',
          required: true,
          inline_help_text: 'Use a custom pattern following <a href="https://unicode.org/reports/tr35/tr35-dates.html#Date_Format_Patterns">Unicode LDML</a>',
          default: 'MMMM dd, yyyy',
          ...visibilityAdvanced("AND", [
            ['custom_tags.data_type','MATCHES_REGEX', 'publish-date|updated-date'],
            ['custom_tags.dynamic_data','EQUAL', true]
          ])
        },
        {
          name: 'date_timezone',
          label: 'Time Zone',
          type: 'text',
          inline_help_text: 'The time zone of the output date in <a href="https://data.iana.org/time-zones/tzdb/">IANA TZDB</a> format. Leave blank to use the time zone set in your portal settings.',
          default: null,
          placeholder: 'America/New_York',
          ...visibilityAdvanced("AND", [
            ['custom_tags.data_type','MATCHES_REGEX', 'publish-date|updated-date'],
            ['custom_tags.dynamic_data','EQUAL', true]
          ])
        },
        {
          name: 'date_locale',
          label: 'Locale',
          type: 'text',
          inline_help_text: 'The locale to use for locale-aware formats',
          default: null,
          placeholder: 'de-DE',
          ...visibilityAdvanced("AND", [
            ['custom_tags.data_type','MATCHES_REGEX', 'publish-date|updated-date'],
            ['custom_tags.dynamic_data','EQUAL', true]
          ])
        },
        {
          name: 'author_name_text',
          label: 'Author Name Text',
          type: 'text',
          inline_help_text: 'Use % to indicate where the dynamically generated name should be placed within the text.',
          required: true,
          default: 'By: %',
          ...visibilityAdvanced("AND", [
            ['custom_tags.data_type','EQUAL', 'author-name'],
            ['custom_tags.dynamic_data','EQUAL', true]
          ])
        },
        {
          name: 'tag_name',
          label: 'Name',
          type: 'text',
          default: 'Tag Name',
          ...visibility('custom_tags.dynamic_data','EQUAL',false)
        },
        {
          name: 'tag_link',
          label: 'Link',
          type: 'link',
          ...visibility('custom_tags.dynamic_data','EQUAL',false)
        }
      ]
    },
    {
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: [
        Field({
          name: 'divider',
          label: "Divider symbol between links",
          type: 'choice',
          required: true,
          choices: ['None','Slash','Vertical Bar','Bullet','Caret'],
          default: 'vertical-bar',
          ...visibility('style','EQUAL','simple')
        }),
        {
          name: 'spacing',
          label: 'Spacing between each tag',
          type: 'number',
          min: 0,
          suffix: 'px'
        }
      ]
    },
    Advanced(),
    Styles([
      ModuleStyles(),
      Field({
        name: 'tags',
        label: 'Tags',
        type: 'group',
        inline_help_text: 'Hover options will only be applied to linked tags',
        children: [
          ...Font({
            path: ['style.tags'],
            exclude: ['dark_mode','margin'],
            hover: true,
            flat: true
          }),
          ...BoxStyles({
            path: ['style.tags'],
            exclude: ['box_shadow'],
            box_type: 'hover',
            ...visibility('style','EQUAL','pill'),
            flat: true
          })
        ]
      })
    ])
  ];
};
