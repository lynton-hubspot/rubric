import Field from "../Field.mjs";
import fieldVisibility from "../utility/visibility.mjs";

const toTitleCase = (str) => {
  return str.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  );
}

const socialMediaItem = service => {
  let aria = `Share to ${toTitleCase(service)}`;
  switch (service) {
    case 'facebook':
      aria = 'Share to Facebook';
      break;
    case 'twitter':
      aria = 'Share to Twitter';
      break;
    case 'linkedin':
      aria = 'Share to LinkedIn';
      break;
    case 'email':
      aria = 'Share through email';
      break;
  }

  return {
    service,
    aria_text: aria
  }
};

const defaultSocialMediaContent = [
  socialMediaItem('facebook'),
  socialMediaItem('linkedin'),
  socialMediaItem('pinterest'),
  socialMediaItem('email')
];

const SocialMedia = (options = {}, content = defaultSocialMediaContent) => {
  const {
    name = 'social_share',
    label = 'Social Share Links',
    path = [],
    visibility = {},
  } = options;

  return Field({
    name,
    path,
    label,
    type: "group",
    default: content,
    visibility,
    occurrence: {
      min: 1,
      max: null,
      sorting_label_field: "service",
      default: content.length
    },
    children: [
      {
        name: "service",
        label: "Service",
        required: true,
        type: "choice",
        default: "facebook",
        choices: [
          [
            "email",
            "Email"
          ],
          [
            "facebook",
            "Facebook"
          ],
          [
            "linkedin",
            "LinkedIn"
          ],
          [
            "pinterest",
            "Pinterest"
          ],
          [
            "twitter",
            "Twitter"
          ],
          [
            "download",
            "Download"
          ]
        ]
      },
      {
        name: "link",
        label: "Custom Share URL",
        inline_help_text: "If left blank, the current page URL will be shared.",
        type: "link",
        supported_types: [
          "EXTERNAL",
          "CONTENT",
          "BLOG",
          "FILE"
        ],
        default: {
          url: {
            type: "EXTERNAL"
          },
          open_in_new_tab: true
        },
        ...fieldVisibility('social_share.service','NOT_EQUAL','download')
      },
      {
        name: "file",
        label: "File",
        inline_help_text: "The file for users to download.",
        required: true,
        type: "link",
        supported_types: [
          "FILE",
          "EXTERNAL"
        ],
        default: {
          url: {
            type: "FILE"
          },
          open_in_new_tab: true
        },
        ...fieldVisibility('social_share.service','EQUAL','download')
      },
      {
        name: 'image',
        label: 'Custom Share Image',
        type: 'image',
        inline_help_text: 'This will be used for the shared image. If left blank, the current page\'s featured image will be used.',
        ...fieldVisibility('social_share.service','MATCHES_REGEX','pinterest')
      },
      {
        name: 'title',
        label: 'Custom Share Subject',
        type: 'text',
        inline_help_text: 'This is used for the subject of the email. If left blank, the current page\'s public title will be used.',
        ...fieldVisibility('social_share.service','MATCHES_REGEX','email')
      },
      {
        name: 'text',
        label: 'Custom Share Text',
        type: 'text',
        inline_help_text: 'This is used for the content of the shared message. If left blank, the current page\'s meta description will be used.',
        ...fieldVisibility('social_share.service','MATCHES_REGEX','twitter|email')
      },
      {
        name: "aria_text",
        label: "Accessible Label",
        required: true,
        type: "text",
        default: "Share",
        inline_help_text: "This does not visually display, but will be the text that screen reader users will hear. It should explain the destination of this link."
      }
    ]
  });
}

export default SocialMedia;
export {
  socialMediaItem,
  defaultSocialMediaContent,
}
