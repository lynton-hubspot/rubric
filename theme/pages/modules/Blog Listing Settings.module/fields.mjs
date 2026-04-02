export default (fieldOptions) => {
  return [
    {
      name: 'blog_view',
      label: 'Choose which listing you want to edit:',
      inline_help_text: '<p>Only the listing area of the template is changeable per listing. The hero, sidebar, and callout areas are the same across all listings.</p><p><strong>Note:</strong> You may have to refresh the page after applying a new view to be able to edit the listing contents.</p>',
      type: 'choice',
      display: 'select',
      choices: [
        ['main','Main Listing'],
        ['simple','Simple Listing (All)'],
        ['tags','Tag Listing'],
        ['authors','Author Listing']
      ],
      default: 'main'
    },
    {
      name: 'blog_areas',
      label: 'Areas to include:',
      type: 'choice',
      multiple: true,
      reordering_enabled: false,
      display: 'checkbox',
      choices: [
        ['hero','Hero'],
        ['sidebar','Sidebar'],
        ['callout','Callout']
      ],
      default: ['hero','sidebar','callout']
    }
  ];
};
