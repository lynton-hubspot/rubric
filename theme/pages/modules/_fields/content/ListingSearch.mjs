import Field from "../Field.mjs";
import Strings, { globalStrings } from '../global/Strings.mjs';
import filterChildren from '../utility/filterChildren.mjs';
import flatChildren from '../utility/flatChildren.mjs';
import fieldVisibility from '../utility/visibility.mjs';

const defaultListingSearch = {
  listing_link: {
    type: 'CONTENT',
    content_id: null
  },
  include_search_bar: true,
  include_filters: false,
  open_in_new_tab: true
}

const ListingSearch = (options = {}, content = {}) => {
  const {
    name = 'listing_search',
    label = 'Listing Search',
    exclude = [],
    path = [],
    visibility = {},
    occurrence = null,
    flat = false
  } = options;

  const childPath = flat ? path : [...path, name];

  const children = [
    {
      name: 'listing_link',
      label: 'Link to Listing Page',
      inline_help_text: 'Link to a page that is using the Filterable Resources module.',
      type: 'url',
      required: true,
      supported_types: ['EXTERNAL', 'CONTENT'],
      visibility,
      default: defaultListingSearch.listing_link
    },
    {
      name: 'open_in_new_tab',
      label: 'Open in New Tab',
      type: 'boolean',
      visibility,
      default: defaultListingSearch.open_in_new_tab
    },
    {
      name: 'include_search_bar',
      label: 'Include Search Bar',
      type: 'boolean',
      visibility,
      default: defaultListingSearch.include_search_bar
    },
    {
      name: 'include_filters',
      label: 'Include Filters',
      type: 'boolean',
      visibility,
      default: defaultListingSearch.include_filters
    },
    {
      name: 'filters',
      label: 'Filters',
      type: 'group',
      inline_help_text: 'Filters must match filters in the Filterable Resources module being linked to.',
      occurrence: {
        min: 0,
        default: 0
      },
      children: [
        {
          name: 'filter_type',
          label: 'Filter Type',
          type: 'choice',
          required: true,
          choices: ['Tag','HubDB Column','Blog Tags','Date'],
          default: 'tag'
        },
        {
          name: 'make_multiselect',
          label: 'Make filter multiselect?',
          type: 'boolean',
          default: false
        },
        {
          name: 'hubdb_table',
          label: 'HubDB Table',
          type: 'hubdbtable',
          required: true,
          inline_help_text: "If adding multiple column filters and/or using other modules using HubDB, keep in mind that HubSpot limits HubDB calls to 10 per page. If you hit this limit, consider using the 'Tag' filter type to manually create the filter instead.",
          ...fieldVisibility(childPath ? [...childPath, "filters.filter_type"].join('.') : "filters.filter_type",'EQUAL','hubdb-column')
        },
        {
          name: 'filter_name',
          label: 'Filter Name',
          inline_help_text: "If filtering by a <strong>HubDB column</strong>, enter the name of the select or multiselect column to filter by.",
          type: 'text',
          required: true,
          ...fieldVisibility(childPath ? [...childPath, "filters.filter_type"].join('.') : "filters.filter_type",'NOT_EQUAL','blog-tags')
        },
        {
          name: 'filter_placeholder',
          label: 'Filter Placeholder',
          type: 'text',
          required: true
        },
        {
          name: 'date_type',
          label: 'Date Type',
          type: 'choice',
          choices: ['Month','Day'],
          default: 'month',
          ...fieldVisibility(childPath ? [...childPath, "filters.filter_type"].join('.') : "filters.filter_type",'EQUAL','date')
        },
        {
          name: 'min',
          label: 'Earliest Date',
          inline_help_text: 'If filtering by a <strong>date column</strong>, set the earliest date allowable to be filtered by (leave blank to allow any date in the past be chosen)',
          type: 'date',
          ...fieldVisibility(childPath ? [...childPath, 'filters.filter_type'].join('.') : 'filters.filter_type','EQUAL','date')
        },
        {
          name: 'max',
          label: 'Latest Date',
          inline_help_text: 'If filtering by a <strong>date column</strong>, set the latest date allowable to be filtered by (leave blank to allow any date in the future to be chosen)',
          type: 'date',
          ...fieldVisibility(childPath ? [...childPath, "filters.filter_type"].join('.') : "filters.filter_type",'EQUAL','date')
        },
        {
          name: 'filter_options',
          label: 'Filter Options',
          type: 'text',
          occurrence: {
            min: 0,
            default: 0
          },
          ...fieldVisibility(childPath ? [...childPath, 'filters.filter_type'].join('.') : 'filters.filter_type','EQUAL','tag')
        },
        {
          name: 'blog_tag_filter_options',
          label: 'Filter Options',
          type: 'tag',
          tag_value: "NAME",
          occurrence: {
            min: 0,
            default: 0
          },
          ...fieldVisibility(childPath ? [...childPath, "filters.filter_type"].join('.') : "filters.filter_type",'EQUAL','blog-tags')
        }
      ],
      visibility_rules: "ADVANCED",
      advanced_visibility: {
        boolean_operator: "AND",
        criteria: [
          visibility,
          {
            controlling_field_path: childPath ? [...childPath, "include_filters"].join('.') : "include_filters",
            controlling_value_regex: true,
            operator: "EQUAL",
          }
        ]
      }
    },
    Strings(
      [
        globalStrings.SearchLabel,
        globalStrings.SearchPlaceholder,
        globalStrings.SearchToggle,
        globalStrings.SearchSubmit
      ],
      'listing_search_strings',
      'Strings',
      childPath,
      visibility
    )
  ];

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  return Field({
    name,
    path,
    type: 'group',
    label,
    visibility,
    occurrence,
    children: filterChildren(children, exclude)
  });
}

export default ListingSearch;
export {
  defaultListingSearch
}
