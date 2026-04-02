import flatChildren from '../utility/flatChildren.mjs';
import filterChildren from '../utility/filterChildren.mjs';
import Field from '../Field.mjs';
import fieldVisibility from '../utility/visibility.mjs';

const defaultPageSettings = {
  header: 'default',
  header_transparent: true,
  add_social_meta: false,
  add_schema: false,
  indexing: [],
  landing_header: 'header-landing-1'
};

const PageSettings = (options = {}, content = {}) => {
  const {
    name = 'page_settings',
    label = 'Page Settings',
    exclude = [],
    path = [],
    visibility = {},
    flat = false
  } = options;

  const {
    header,
    header_transparent,
    add_social_meta,
    add_schema,
    indexing,
    landing_header
  } = {
    ...defaultPageSettings,
    ...content
  }

  const childPath = flat ? path : [...path, name];

  const childVisibilityElement = (element) => {
    return [...childPath, element].join('.')
  }

  const children = [
    {
      name: 'header',
      label: 'Header Type',
      type: 'choice',
      required: true,
      choices: [
        ['none','None'],
        ['default','Default'],
        ['landing','Landing']
      ],
      default: header
    },
    {
      name: 'header_transparent',
      label: 'Make header transparent',
      type: 'boolean',
      display: 'toggle',
      default: header_transparent
    },
    {
      name: 'add_social_meta',
      label: 'Add custom social meta',
      type: 'boolean',
      display: 'toggle',
      default: add_social_meta
    },
    {
      name: 'indexing',
      label: 'Indexing',
      type: 'choice',
      multiple: true,
      reordering_enabled: false,
      display: 'checkbox',
      choices: [
        ['noindex', 'Disallow search engines to index this page'],
        ['nofollow', 'Disallow search engines to crawl this page']
      ],
      default: indexing
    },
    Field({
      name: 'landing_header',
      label: 'Landing Header',
      type: 'choice',
      required: true,
      choices: [
        ['header-landing-1', 'Version 1'],
        ['header-landing-2', 'Version 2']
      ],
      default: landing_header,
      ...fieldVisibility(childVisibilityElement('header'),'EQUAL','landing')
    }),
    Field({
      name: 'social_meta',
      label: 'Custom Social Meta',
      type: 'group',
      children: [
        {
          name: 'add_twitter',
          label: 'Add custom Twitter Card meta',
          type: 'boolean',
          display: 'toggle',
          default: false
        },
        {
          name: 'add_og',
          label: 'Add custom Open Graph meta',
          inline_help_text: 'Open Graph is used by social platforms like Facebook, Linkedin, and Pinterest',
          type: 'boolean',
          display: 'toggle',
          default: false
        },
        {
          name: 'twitter',
          label: 'Twitter',
          type: 'group',
          children: [
            {
              name: 'card_type',
              label: 'Card Type',
              type: 'choice',
              required: true,
              choices: [
                [
                  'summary',
                  'Summary'
                ],
                [
                  'summary_large_image',
                  'Summary with Large Image'
                ],
                [
                  'player',
                  'Video Player'
                ]
              ],
              default: 'summary'
            },
            {
              name: 'web_attr',
              label: 'Website Attribution',
              type: 'text',
              inline_help_text: 'Indicates the Twitter account for the website or platform on which the content was published',
              placeholder: '@companyhandle'
            },
            {
              name: 'image',
              label: 'Image',
              inline_help_text: '<p>Must be less than 5MB in size. Supports JPG, PNG, WEBP, GIF. Only first frame of animated GIF will be used.</p><p><strong>Summary:</strong> 1:1 ratio, between 144x144 and 4096x4096 pixels.</p><p><strong>Summary with Large Image:</strong> 2:1 ratio, between 300x157 and 4096x4096 pixels.</p><p><strong>Player:</strong> Should be same dimensions as your player.</p>',
              type: 'image'
            },
            {
              name: 'title',
              label: 'Title',
              type: 'text',
              validation_regex: '^(.{0,70})$',
              validation_error_message: 'Must be less than 70 characters.',
              inline_help_text: 'By default HubSpot uses the public title of the the page.'
            },
            {
              name: 'description',
              label: 'Description',
              type: 'text',
              validation_regex: '^(.{0,200})$',
              validation_error_message: 'Must be less than 200 characters.',
              inline_help_text: 'By default HubSpot uses the meta description of the page.'
            },
            {
              name: 'video_url',
              label: 'Video URL',
              type: 'text',
              inline_help_text: 'HTTPS URL to iFrame player. This must be a HTTPS URL which does not generate active mixed content warnings in a web browser. The audio or video player must not require plugins such as Adobe Flash.',
              ...fieldVisibility('social_meta.twitter.card_type','EQUAL','player')
            },
            {
              name: 'height',
              label: 'Video Height',
              type: 'number',
              min: 100,
              max: 1920,
              suffix: 'px',
              default: 1200,
              ...fieldVisibility('social_meta.twitter.card_type','EQUAL','player')
            },
            {
              name: 'width',
              label: 'Video Width',
              type: 'number',
              min: 100,
              max: 1920,
              suffix: 'px',
              default: 1920,
              ...fieldVisibility('social_meta.twitter.card_type','EQUAL','player')
            }
          ],
          ...fieldVisibility(childVisibilityElement('social_meta.add_twitter'),'EQUAL', true)
        },
        {
          name: 'og',
          label: 'Open Graph',
          type: 'group',
          children: [
            {
              name: 'image',
              label: 'Image',
              type: 'image',
              inline_help_text: 'By default HubSpot uses the featured image of the page. Use high-quality images with dimensions of at least 1200x630 pixels, while keeping the file size under 8 MB. <strong>Note:</strong> If an image is present LinkedIn will not display a description.'
            },
            {
              name: 'title',
              label: 'Title',
              type: 'text',
              validation_regex: '^(.{0,63})$',
              validation_error_message: 'Must be less than 63 characters.',
              inline_help_text: 'By default Hubspot uses the public title of the page.',
            },
            {
              name: 'description',
              label: 'Description',
              type: 'text',
              validation_regex: '^(.{0,200})$',
              validation_error_message: 'Must be less than 200 characters.',
              inline_help_text: 'By default Hubspot uses the meta description of the page.'
            }
          ],
          ...fieldVisibility(childVisibilityElement('social_meta.add_og'),'EQUAL', true)
        }
      ],
      ...fieldVisibility(childVisibilityElement('add_social_meta'),'EQUAL', true)
    })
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
      children: filterChildren(children, exclude)
    }
  )
}

export default PageSettings;
export {
  defaultPageSettings
};