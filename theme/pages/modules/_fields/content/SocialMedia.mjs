import Field from "../Field.mjs";
import Icon from "./Icon.mjs";

const toTitleCase = (str) => {
  return str.replace(
    /\w\S*/g,
    (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
  );
}

const socialMediaItem = service => {
  let aria = `Follow us on ${toTitleCase(service)}`;
  let urlType = 'EXTERNAL';
  let url = `https://${service}.com`;
  switch (service) {
    case 'blog':
      aria = 'Subscribe to Our Blog';
      url = '';
      urlType = 'BLOG';
      break;
    case 'email':
      aria = 'Send us an Email';
      url = 'example@example.com';
      urlType = 'EMAIL_ADDRESS';
      break;
    case 'website':
      aria = 'Visit our Website';
      url = '';
      urlType = 'CONTENT';
      break;
  }

  return {
    service,
    link: {
      url: {
        type: urlType,
        href: url
      },
      open_in_new_tab: true
    },
    aria_text: aria
  }
};

const defaultSocialMediaContent = [
  socialMediaItem('facebook'),
  socialMediaItem('youtube'),
  socialMediaItem('linkedin'),
];

const SocialMedia = (options = {}, content = defaultSocialMediaContent) => {
  const {
    name = 'social_media',
    label = 'Social Media Links',
    path = [],
    visibility = {},
    custom_option = false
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
            "blog",
            "Blog"
          ],
          [
            "discord",
            "Discord"
          ],
          [
            "email",
            "Email"
          ],
          [
            "facebook",
            "Facebook"
          ],
          [
            "instagram",
            "Instagram"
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
            "reddit",
            "Reddit"
          ],
          [
            "tiktok",
            "Tiktok"
          ],
          [
            "twitter",
            "X"
          ],
          [
            "website",
            "Website"
          ],
          [
            "wechat",
            "WeChat"
          ],
          [
            "weibo",
            "Weibo"
          ],
          [
            "whatsapp",
            "WhatsApp"
          ],
          [
            "youtube",
            "YouTube"
          ]
        ]
      },
      {
        name: "link",
        label: "Link",
        required: true,
        type: "link",
        supported_types: [
          "EXTERNAL",
          "CONTENT",
          "EMAIL_ADDRESS",
          "BLOG"
        ],
        default: {
          url: {
            type: "EXTERNAL",
            href: "https://www.facebook.com"
          },
          open_in_new_tab: true
        }
      },
      {
        name: "aria_text",
        label: "Accessible Label",
        required: true,
        type: "text",
        default: "Follow Us",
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
