import filterChildren from '../utility/filterChildren.mjs';
import Field from "../Field.mjs";
import flatChildren from '../utility/flatChildren.mjs';
import Strings, { globalStrings } from '../global/Strings.mjs';
import fieldVisibility from '../utility/visibility.mjs';

const defaultSearch = {
  search_type: 'bar',
  content_types: ['website-pages','blog-posts','landing-pages'],
  use_custom: false,
  path_id: {
    type: 'CONTENT',
    content_id: null,
  }
}

const Search = (options = {}, content = {}) => {
  const {
    name = 'search',
    label = 'Search',
    exclude = [],
    path = [],
    visibility = {},
    occurrence = null,
    flat = false
  } = options;

  const {
    content_types,
    path_id
  } = {
    ...defaultSearch,
    ...content,
  };

  const childPath = flat ? path : [...path, name];

  const predictiveVisibility = {
    visibility_rules: "ADVANCED",
    advanced_visibility: {
      boolean_operator: "AND",
      criteria: [
        visibility,
        {
          controlling_field: childPath ? [...childPath, "enable_predictive_search"].join('.') : "enable_predictive_search",
          controlling_value_regex: true,
          operator: "EQUAL",
        }
      ]
    }
  }

  const children = [
    {
      name: 'content_types',
      label: 'Search results include:',
      type: 'choice',
      multiple: true,
      choices: ['Website pages','Landing pages','Blog posts','Knowledge articles'],
      default: content_types,
      visibility: visibility
    },
    {
      name: 'path_id',
      label: 'Search results page',
      type: 'url',
      inline_help_text: 'Leave blank to use the search results page set in your portal at Settings > Website > Pages > System Pages.',
      supported_types: ['CONTENT'],
      default: path_id,
      visibility: visibility
    },
    {
      name: 'enable_predictive_search',
      label: 'Enable Predictive Search',
      type: 'boolean',
      inline_help_text: "Displays a list of results as the user types. In the editor you will see example results; to see live results you must view on a live page and have published content on your website.",
      default: false,
      visibility: visibility
    },
    {
      name: 'predictive_results_limit',
      label: 'Predictive Results Limit',
      type: 'number',
      default: 3,
      inline_help_text: 'The number of results to display in the predictive search results.',
      ...predictiveVisibility
    },
    Field({
      name: 'predictive_results_elements',
      label: 'Elements to display in predictive results:',
      path: [...childPath],
      type: 'choice',
      multiple: true,
      choices: ['Featured Image','Blog Tags','Page Type Tag','Meta Description'],
      default: [],
      inline_help_text: 'Title is always displayed.',
      ...predictiveVisibility
    }),
    {
      name: 'predictive_results_description_truncate',
      label: 'Truncate Meta Description',
      type: 'number',
      default: null,
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          {
            controlling_field_path: childPath ? [...childPath, "enable_predictive_search"].join('.') : "enable_predictive_search",
            controlling_value_regex: true,
            operator: "EQUAL",
          },
          {
            controlling_field_path: childPath ? [...childPath, "predictive_results_elements"].join('.') : "predictive_results_elements",
            controlling_value_regex: `\\bmeta-description`,
            operator: "MATCHES_REGEX"
          }
        ]
      }
    },
    Field({
      name: 'predictive_layout',
      label: 'Layout',
      type: 'group',
      path: [...childPath],
      children: [
        Field({
          name: 'image_position',
          label: 'Image Position',
          path: [...childPath, 'predictive_layout'],
          type: 'choice',
          required: true,
          choices: ['Top','Right','Left'],
          default: 'left'
        }),
        Field({
          name: 'image_spacing',
          label: 'Spacing between image and text',
          path: [...childPath, 'predictive_layout'],
          type: 'number',
          min: 0,
          suffix: 'px',
          placeholder: 24
        }),
        Field({
          name: 'tags_position',
          label: 'Tags Position',
          path: [...childPath, 'predictive_layout'],
          type: 'choice',
          required: true,
          choices: ['Top of Content','Bottom of Content'],
          default: 'top-of-content'
        }),
        {
          name: 'divider',
          label: "Divider symbol between tags",
          type: 'choice',
          required: true,
          choices: ['None','Slash','Vertical Bar','Bullet','Caret'],
          default: 'vertical-bar'
        },
        {
          name: 'spacing',
          label: 'Spacing between tags',
          type: 'number',
          min: 0,
          suffix: 'px'
        },
        {
          name: 'align',
          label: 'Align Content',
          type: 'choice',
          inline_help_text: 'How the items should align on with each other.',
          choices: ['stretch','center','flex-start','flex-end'],
          default: 'flex-start'
        },
        {
          name: 'justify',
          label: 'Justify Content',
          type: 'choice',
          inline_help_text: 'Some options will only be noticeable on non-even columns and/or in rows that do not contain the max number of columns.',
          choices: ['normal','start','center', 'end','space-between','space-around','space-evenly'],
          default: 'start',
          ...fieldVisibility(childPath ? [...childPath, "predictive_layout.image_position"].join('.') : "predictive_layout.image_position",'NOT_EQUAL','top')
        }
      ],
      ...predictiveVisibility
    }),
    Strings(
      [
        globalStrings.SearchLabel,
        globalStrings.SearchPlaceholder,
        globalStrings.SearchToggle,
        globalStrings.SearchSubmit,
        {
          name: 'blog_post',
          label: 'Blog Post Type Tag',
          type: 'text',
          required: true,
          default: 'Article'
        },
        {
          name: 'listing_page',
          label: 'Blog Listing Type Tag',
          type: 'text',
          required: true,
          default: 'Blog'
        },
        {
          name: 'site_page',
          label: 'Site Page Type Tag',
          type: 'text',
          required: true,
          default: 'Website'
        },
        {
          name: 'landing_page',
          label: 'Landing Page Type Tag',
          type: 'text',
          required: true,
          default: 'Resource'
        },
        {
          name: 'knowledge_article',
          label: 'Knowledgebase Article Type Tag',
          type: 'text',
          required: true,
          default: 'Help Documentation'
        }
      ],
      'search_strings',
      'Strings',
      childPath,
      visibility
    )
  ];

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field(
    {
      name,
      path,
      type: 'group',
      label,
      visibility,
      occurrence,
      children: filterChildren(children, exclude)
    }
  )
}

export default Search;
export {
  defaultSearch,
}
