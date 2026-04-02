import GlobalFields from './theme-fields/global.mjs';
import HeaderFields from './theme-fields/header.mjs';
import FooterFields from './theme-fields/footer.mjs';
import TypographyFields from "./theme-fields/typography.mjs";
import ButtonFields from './theme-fields/buttons.mjs';
import FormFields from './theme-fields/forms.mjs';
import ListFields from './theme-fields/lists.mjs';
import IconFields from './theme-fields/icons.mjs';
import SliderFields from './theme-fields/sliders.mjs';
import TabFields from './theme-fields/tabs.mjs';
import Blog from './theme-fields/blog.mjs';

/**
 * For now, it looks like watch on this is broken on Windows! Fun!
 * You can fix this by going to node_modules/@hubspot/local-dev-lib/lib/cms/handleFieldsJs.js
 * and changing line 124 to:
 * (inModuleFolder || relativePath == '/' || relativePath == '\\')
 * Basically, check both kinds of slashes. Just have to do it that way until HubSpot
 * pushes a fix.
 */

export default (fieldOptions) => {
  return [
    GlobalFields(),
    HeaderFields(),
    FooterFields(),
    TypographyFields(),
    ButtonFields(),
    ListFields(),
    IconFields(),
    FormFields(),
    SliderFields(),
    TabFields(),
    Blog()
  ];
};
