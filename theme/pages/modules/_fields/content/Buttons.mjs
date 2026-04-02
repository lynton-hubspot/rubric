import Field from "../Field.mjs"
import filterChildren from "../utility/filterChildren.mjs";
import flatChildren from "../utility/flatChildren.mjs";
import visibilityAdvanced from "../utility/visibilityAdvanced.mjs";
import inheritedValue from "../utility/inheritedValue.mjs";

const defaultButtonContent = {
  button_type: 'content',
  cta: '',
  link: {
    url: {
      href: "https://themes.lyntonweb.com"
    }
  },
  text: 'Learn More',
  anchor: null,
  style: 'button button--primary',
  arrow: false,
  narrow: false,
  video: {
    source_type: "html",
    embed_html: '<iframe width="560" height="315" src="https://www.youtube.com/embed/yQcbs5itR5M?si=dG_Nf2YR_sXrcHSC" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>'
  },
  video_description: "<p><a href='#' target='_blank'>Open video transcript in new window.</a></p>",
  buttons: []
};

const buttonStyles = [
  [
    "button button--primary",
    "Primary"
  ],
  [
    "button button--secondary",
    "Secondary"
  ],
  [
    "button button--tertiary",
    "Tertiary"
  ],
  [
    "button button--quaternary",
    "Quaternary"
  ],
  [
    "button button--text",
    "Text Link"
  ],
  [
    "button button--text-dark",
    "Text Link (Dark)"
  ]
];

const Buttons = (options = {}, content = {}) => {
  const {
    name = 'buttons',
    label = 'Buttons',
    exclude = [],
    path = [],
    visibility = {},
    childVisibility = [],
    occurrence = null,
    flat = false
  } = options;

  const {
    button_type,
    cta,
    link,
    text,
    anchor,
    style,
    arrow,
    narrow,
    video,
    video_description,
    buttons
  } = {
    ...defaultButtonContent,
    ...content,
  };

  const childPath = flat ? path : [...path, name]

  const settingsVisibility = (type) => {
    const settingsPath = [...childPath, 'button_type'].join('.');

    return [settingsPath, "MATCHES_REGEX", type]
  };

  const children = [
    {
      name: "button_type",
      label: "Button Type",
      required: true,
      type: "choice",
      default: button_type,
      choices: [
        [
          "content",
          "Link"
        ],
        [
          "video",
          "Video Popup"
        ],
        [
          "cta",
          "HubSpot CTA"
        ],
        [
          "anchor",
          "Anchor"
        ]
      ],
      ...visibilityAdvanced("AND",[
        childVisibility
      ])
    },
    {
      name: "cta",
      label: "CTA",
      required: true,
      type: "cta",
      default: cta,
      ...visibilityAdvanced("AND",[
        childVisibility,
        settingsVisibility('cta')
      ])
    },
    {
      name: "link",
      label: "Link",
      required: true,
      type: "link",
      default: link,
      supported_types: [ "EXTERNAL", "CONTENT", "FILE", "EMAIL_ADDRESS", "BLOG", "CALL_TO_ACTION", "PHONE_NUMBER", "WHATSAPP_NUMBER", "PAYMENT" ],
      ...visibilityAdvanced("AND",[
        childVisibility,
        settingsVisibility('content')
      ])
    },
    {
      name: "text",
      label: "Text",
      required: true,
      type: "text",
      default: text,
      ...visibilityAdvanced("AND",[
        childVisibility,
        settingsVisibility('content|video|anchor')
      ])
    },
    {
      name: "anchor",
      label: "Anchor",
      inline_help_text: "An ID of a module you would like the page to scroll to.",
      type: "text",
      placeholder: "#module-id",
      default: anchor,
      ...visibilityAdvanced("AND",[
        childVisibility,
        settingsVisibility('anchor')
      ])
    },
    {
      name: "style",
      label: "Style",
      required: true,
      type: "choice",
      default: style,
      choices: buttonStyles,
      ...visibilityAdvanced("AND",[
        childVisibility,
        settingsVisibility('content|video|anchor')
      ])
    },
    {
      name: "arrow",
      label: "Add Arrow",
      type: "boolean",
      default: arrow
    },
    {
      name: "narrow",
      label: "Narrow",
      type: "boolean",
      inline_help_text: "Check to use narrow padding settings set in your Theme global spacing settings.",
      default: narrow,
      ...visibilityAdvanced("AND",[
        [
          [...childPath, 'style'].join('.'),
          "MATCHES_REGEX",
          "--(?!text)"
        ],
        childVisibility,
        settingsVisibility('content|video|anchor')
      ])
    },
    {
      name: "video",
      label: "Video",
      required: true,
      type: "embed",
      supported_source_types: [
        "oembed",
        "html"
      ],
      supported_oembed_types: [
        "video"
      ],
      default: video,
      ...visibilityAdvanced("AND",[
        childVisibility,
        settingsVisibility('video')
      ])
    },
    {
      name: "description",
      label: "Video Description",
      type: "richtext",
      inline_help_text: "This text displays inside the popup dialog. If there's a link to a video transcript or text equivalent of the information presented, include it here.",
      default: video_description,
      ...visibilityAdvanced("AND",[
        childVisibility,
        settingsVisibility('video')
      ])
    }
  ]

  if (flat) {
    return flatChildren(children, exclude, path);
  }

  if (occurrence) {
    return Field(
      {
        name,
        path,
        type: 'group',
        label,
        visibility,
        occurrence,
        children: filterChildren(children, exclude),
        default: buttons
      }
    )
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
  );
}

export default Buttons;
export {
  defaultButtonContent,
  buttonStyles,
};
