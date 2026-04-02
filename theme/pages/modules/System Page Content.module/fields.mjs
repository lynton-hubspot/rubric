import Field from "../_fields/Field.mjs";
import Advanced from "../_fields/global/Advanced.mjs";
import Strings, { globalStrings } from "../_fields/global/Strings.mjs";
import { buttonStyles } from "../_fields/content/Buttons.mjs";
import Styles from "../_fields/styles/Styles.mjs";
import ModuleStyles from "../_fields/styles/ModuleStyles.mjs";
import FormStyles from "../_fields/styles/FormStyles.mjs";
import Alignment from "../_fields/styles/Alignment.mjs";
import Font from "../_fields/styles/Font.mjs";
import Borders from "../_fields/styles/Borders.mjs";
import visibility from "../_fields/utility/visibility.mjs";
import visibilityAdvanced from "../_fields/utility/visibilityAdvanced.mjs";
import BoxStyles from "../_fields/styles/BoxStyles.mjs";


export default (fieldOptions) => {
  return [
    Field({
      name: 'page_type',
      label: 'Page Type',
      type: 'choice',
      required: true,
      choices: [
        'Subscription Preferences',
        'Subscription Unknown Contact',
        'Subscription Confirmation',
        'Membership Registration',
        'Membership Login',
        'Membership Reset Password Request',
        'Membership Reset Password',
        'Password Prompt',
        'Site Search Results'
      ],
      default: 'subscription-preferences'
    }),
    Field({
      name: 'subscription_preferences',
      label: 'Subscription Preferences',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'language_dropdown_label',
          label: 'Language dropdown label',
          type: 'text',
          required: true,
          inline_help_text: 'This label will only appear if you have added a language variant for one of your email subscriptions.',
          default: 'Choose language',
        },
        {
          name: 'unsubscribe_all_option',
          label: 'Unsubscribe all label',
          type: 'text',
          required: true,
          default: 'Unsubscribe me from all marketing emails',
        },
        {
          name: 'unsubscribe_all_unsubbed_text',
          label: 'Unsubscribe all help text for a currently unsubbed user',
          type: 'text',
          required: true,
          default: 'You are presently unsubscribed from all of our emails. Would you like to receive our emails again?',
        },
        {
          name: 'button_text',
          label: 'Update preferences button text',
          type: 'text',
          required: true,
          default: 'Submit',
        },
        {
          name: 'resubscribe_button_text',
          label: 'Resubscribe button text',
          type: 'text',
          required: true,
          default: 'Resubscribe',
        }
      ],
      ...visibility('page_type','EQUAL','subscription-preferences')
    }),
    Field({
      name: 'backup_unsubscribe',
      label: 'Subscription Unknown Contact',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'input_label',
          label: 'Input Label',
          type: 'text',
          required: true,
          default: 'Email*',
        },
        {
          name: 'input_placeholder',
          label: 'Input Placeholder',
          type: 'text',
          required: true,
          default: 'email@example.com'
        },
        {
          name: 'error_info_text',
          label: 'Error Info Text',
          type: 'text',
          required: true,
          default: 'There was a problem loading the page. Try using the same link from a more recent email, or contact the company to update your subscription preferences.'
        },
        {
          name: 'button_text',
          label: 'Button Text',
          type: 'text',
          required: true,
          default: 'Unsubscribe'
        }
      ],
      ...visibility('page_type','EQUAL','subscription-unknown-contact')
    }),
    Field({
      name: 'subscription_confirmation',
      label: 'Subscription Confirmation',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'unsubscribe_all_success',
          label: 'Message on unsubscribe',
          type: 'text',
          required: true,
          default: 'You have successfully unsubscribed from all email communications.',
        },
        {
          name: 'subscription_update_success',
          label: 'Message on subscription update',
          type: 'text',
          required: true,
          default: 'Your preferences for {{ personalization_token("contact.email", "username@email.com") }} have been successfully saved.',
        }
      ],
      ...visibility('page_type','EQUAL','subscription-confirmation')
    }),
    Field({
      name: 'membership_registration',
      label: 'Membership Registration',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'email_label',
          label: 'Email Label',
          type: 'text',
          required: true,
          default: 'Email'
        },
        {
          name: 'password_label',
          label: 'Password Label',
          type: 'text',
          required: true,
          default: 'Password'
        },
        {
          name: 'confirmation_label',
          label: 'Confirm Password Label',
          type: 'text',
          required: true,
          default: 'Confirm Password'
        },
        {
          name: 'submit_button_text',
          label: 'Submit Button Text',
          type: 'text',
          required: true,
          default: 'Create Account'
        }
      ],
      ...visibility('page_type','EQUAL','membership-registration')
    }),
    Field({
      name: 'membership_login',
      label: 'Membership Login',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'social_sign_in_text',
          label: 'Social Sign In Text',
          type: 'richtext',
          default: '<p><strong>or Sign in with</strong></p>'
        },
        {
          name: 'facebook_enabled',
          label: 'Facebook enabled',
          type: 'boolean',
          default: true
        },
        {
          name: 'facebook_appid',
          label: 'Facebook App ID',
          type: 'text',
          inline_help_text: 'For Facebook sign in to work an App ID is required. You can visit <a href="https://developers.facebook.com/docs/development/create-an-app" target="_blank">Facebook\'s Create and App documentation</a> to learn how to create an app.',
          ...visibility('membership_login.facebook_enabled','EQUAL', true)
        },
        {
          name: 'google_enabled',
          label: 'Google enabled',
          type: 'boolean',
          default: true
        },
        {
          name: 'google_clientid',
          label: 'Google Client ID',
          type: 'text',
          inline_help_text: 'For Google sign in  to work a Client ID is required. You can visit <a href="https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid" target="_blank">Google\'s Get Google API Client ID documentation</a> to learn how to acquire a client ID.',
          ...visibility('membership_login.google_enabled','EQUAL', true)
        }
      ],
      ...visibility('page_type','EQUAL','membership-login')
    }),
    Field({
      name: 'membership_reset_password_request',
      label: 'Membership Reset Password Request',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'email_label',
          label: 'Email Label',
          type: 'text',
          required: true,
          default: 'Email'
        },
        {
          name: 'submit_button_text',
          label: 'Submit Button Text',
          type: 'text',
          required: true,
          default: 'Reset Password'
        }
      ],
      ...visibility('page_type','EQUAL','membership-reset-password-request')
    }),
    Field({
      name: 'membership_reset_password',
      label: 'Membership Reset Password',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'password_label',
          label: 'Password Label',
          type: 'text',
          required: true,
          default: 'Password'
        },
        {
          name: 'confirmation_label',
          label: 'Confirm Password Label',
          type: 'text',
          required: true,
          default: 'Confirm Password'
        },
        {
          name: 'submit_button_text',
          label: 'Submit Button Text',
          type: 'text',
          required: true,
          default: 'Save Password'
        }
      ],
      ...visibility('page_type','EQUAL','membership-reset-password')
    }),
    Field({
      name: 'password_prompt',
      label: 'Password Prompt',
      type: 'group',
      expanded: true,
      children: [
        {
          name: 'password_placeholder',
          label: 'Password Placeholder',
          type: 'text',
          required: true,
          default: 'Password'
        },
        {
          name: 'bad_password_message',
          label: 'Bad Password Message',
          type: 'richtext',
          required: true,
          default: '<p>Sorry, please try again.</p>'
        },
        {
          name: 'submit_button_text',
          label: 'Submit Button Text',
          type: 'text',
          required: true,
          default: 'Submit'
        }
      ],
      ...visibility('page_type','EQUAL','password-prompt')
    }),
    Field({
      name: 'search_results',
      label: 'Site Search Results',
      type: 'group',
      expanded: true,
      children: [
        Strings(
          [
            {
              name: 'load_button_text',
              label: 'Load Button Text',
              type: 'text',
              required: true,
              default: 'Load More',
              ...visibility('search_results.layout.navigation_type','EQUAL','infinite-load')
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
        {
          name: 'layout',
          label: 'Layout',
          type: 'group',
          children: [
            {
              name: 'navigation_type',
              label: 'Navigation Type',
              type: 'choice',
              required: true,
              choices: ['Infinite Load','Infinite Scroll','Pagination'],
              default: 'infinite-load'
            },
            {
              name: 'max_pagination',
              label: 'Max visible numbers in pagination',
              type: 'number',
              required: true,
              min: 1,
              default: 5,
              ...visibility('search_results.layout.navigation_type','EQUAL','pagination')
            },
            {
              name: 'per_page',
              label: 'Results Per Page',
              type: 'number',
              required: true,
              min: 1,
              default: 4
            },
            {
              name: 'button_position',
              label: 'Load Button Position',
              type: 'choice',
              required: true,
              choices: ['Left','Center',"Right"],
              default: 'center',
              ...visibility('search_results.layout.navigation_type','EQUAL','infinite-load')
            },
            {
              name: 'load_button_style',
              label: 'Load Button Style',
              type: 'choice',
              required: true,
              choices: buttonStyles,
              default: 'button button--primary',
              ...visibility('search_results.layout.navigation_type','EQUAL','infinite-load')
            }
          ]
        }
      ],
      ...visibility('page_type','EQUAL','site-search-results')
    }),
    Field({
      name: 'form_layout',
      label: 'Form Layout',
      type: 'group',
      children: [
        {
          name: 'single_line_form',
          label: 'Single Line Form?',
          type: 'boolean',
          inline_help_text: 'Checking this will move the submit button to be on the same line as the field.',
          default: false,
          ...visibilityAdvanced('OR',[
            ['page_type','EQUAL','subscription-unknown-contact'],
            ['page_type','EQUAL','membership-reset-password-request'],
            ['page_type','EQUAL','password-prompt']
          ])
        },
        {
          name: 'button_position',
          label: 'Button Position',
          type: 'choice',
          inline_help_text: 'This option will be overridden if Single Line Form is selected.',
          choices: ['Left','Center','Right','Full'],
          default: 'center'
        }
      ],
      ...visibilityAdvanced('AND',[
        ['page_type','NOT_EQUAL','subscription-confirmation'],
        ['page_type','NOT_EQUAL','site-search-results']
      ])
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      FormStyles({
        exclude: ['heading','arrow','arrow_color','arrow_color_hover','multistep'],
        visibility: {
          visibility_rules: 'ADVANCED',
          advanced_visibility: {
            boolean_operator: 'AND',
            criteria: [
              {
                controlling_field: 'page_type',
                controlling_value_regex: 'subscription-confirmation',
                operator: 'NOT_EQUAL',
              },
              {
                controlling_field: 'page_type',
                controlling_value_regex: 'site-search-results',
                operator: 'NOT_EQUAL',
              }
            ]
          }
        }
      }),
      Field({
        name: 'confirmation_text',
        label: 'Confirmation Text',
        type: 'group',
        children: [
          Alignment({
            path: ['confirmation_text']
          }, 'CENTER'),
          ...Font({
            flat: true,
            path: ['confirmation_text'],
            exclude: ['dark_mode']
          },{
            inherit: {
              font: {
                size: "theme.typography.body_text_medium.font.size"
              }
            },
            margin: {
              margin: {
                top: {
                  value: 15,
                  units: 'px'
                }
              }
            }
          })
        ],
        ...visibility('page_type','EQUAL','subscription-confirmation')
      }),
      Field({
        name: 'search_results',
        label: 'Search Result',
        type: 'group',
        path: ['styles'],
        children: [
          Font({
            name: 'title',
            label: 'Title',
            exclude: ['dark_mode'],
            path: ['search_results']
          }),
          Font({
            name: 'description',
            label: 'Description',
            exclude: ['dark_mode'],
            path: ['search_results']
          }),
          Font({
            name: 'link',
            label: 'Link',
            path: ['search_results'],
            exclude: ['dark_mode'],
            hover: true
          },{
            font: {
              styles: {
                "text-decoration": "underline"
              }
            },
            font_hover: {
              styles: {
                "text-decoration": "underline"
              }
            }
          }),
          {
            name: 'pill_tags',
            label: 'Pill Tags',
            type: 'group',
            children: [
              {
                name: 'width',
                label: 'Minimum Width',
                type: 'number',
                min: 0,
                suffix: 'px'
              },
              ...Font({
                flat: true,
                exclude: ['dark_mode']
              }),
              ...BoxStyles({
                flat: true,
                path: ['search_results.pill_tags'],
                exclude: ['box_shadow']
              })
            ]
          },
          Borders({
            name: 'divider',
            label: 'Divider',
            exclude: ['radius']
          }),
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
        ],
        ...visibility('page_type','EQUAL','site-search-results')
      })
    ])
  ];
};
