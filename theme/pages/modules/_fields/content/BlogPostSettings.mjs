import flatChildren from '../utility/flatChildren.mjs';
import filterChildren from '../utility/filterChildren.mjs';
import Field from '../Field.mjs';

const BlogPostSettings = (options = {}) => {
  const {
    name = 'post_template_settings',
    label = 'Post Template Settings',
    exclude = [],
    path = [],
    visibility = {},
    flat = false,
    expanded = true
  } = options;

  const childPath = flat ? path : [...path, name];

  const children = [
    Field({
      name: "sections_to_remove",
      label: "Check elements to remove from posts:",
      type: 'choice',
      multiple: true,
      reordering_enabled: false,
      display: 'checkbox',
      choices: ['Socials','Sidebar','Post Body Footer','Content Footer'],
      default: null
    }),
    {
      name: 'post_body_max_width',
      label: 'Post Body Max Width',
      type: 'number',
      suffix: 'px',
      placeholder: 860
    },
    {
      name: 'post_body_gap',
      label: 'Post Body Spacing',
      type: 'number',
      inline_help_text: "Spacing between the socials, sidebar, and post body",
      suffix: 'px',
      placeholder: 90
    },
    {
      name: 'post_body_gap_mobile',
      type: 'number',
      label: 'Post Body Spacing (Mobile)',
      inline_help_text: "Spacing between the socials, sidebar, and post body on mobile devices",
      suffix: 'px',
      placeholder: 30
    },
    {
      name: 'comments_heading',
      label: 'Comments Heading',
      type: 'text',
      default: 'Comments'
    }
  ];

  if (flat) {
    return flatChildren(children, exclude, path, visibility);
  }

  return Field(
    {
      name,
      path,
      type: 'group',
      label,
      visibility,
      expanded,
      children: filterChildren(children, exclude)
    }
  )
}

export default BlogPostSettings;
