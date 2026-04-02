import Field from '../_fields/Field.mjs';
import SocialMedia from '../_fields/content/SocialMedia.mjs';
import SocialShare from '../_fields/content/SocialShare.mjs';
import Advanced from '../_fields/global/Advanced.mjs';
import Styles from '../_fields/styles/Styles.mjs';
import ModuleStyles from '../_fields/Styles/ModuleStyles.mjs';
import Font from '../_fields/Styles/Font.mjs';
import IconStyles from '../_fields/styles/IconStyles.mjs';
import visibility from '../_fields/utility/visibility.mjs';
import responsiveFields from '../_fields/utility/responsiveFields.mjs';

const layoutFields = (name, index) => {
  return [
    {
      name: 'orientation',
      label: 'Orientation',
      type: 'choice',
      required: true,
      choices: ['Vertical','Horizontal'],
      default: 'horizontal'
    },
    {
      name: 'label_position',
      label: 'Label Position',
      type: 'choice',
      required: true,
      choices: ['Top','Right','Bottom','Left'],
      default: 'left'
    },
    {
      name: 'icon_spacing',
      label: 'Space between icons',
      type: 'number',
      min: 0,
      suffix: 'px',
      placeholder: 15
    }
  ]
}

export default (fieldOptions) => {
  return [
    Field({
      name: 'social_type',
      label: 'Social Type',
      type: 'choice',
      required: true,
      choices: ['Follow','Share'],
      default: 'follow'
    }),
    Field({
      name: 'social_label',
      label: 'Label',
      type: 'text'
    }),
    SocialMedia({
      ...visibility('social_type','EQUAL','follow')
    }),
    SocialShare({
      ...visibility('social_type','EQUAL','share')
    }),
    Field({
      name: 'layout',
      label: 'Layout',
      type: 'group',
      children: responsiveFields(layoutFields)
    }),
    Advanced(),
    Styles([
      ModuleStyles(),
      Font({
        name: 'label_font',
        label: 'Label',
        path: ['styles'],
        exclude: ['dark_mode']
      }),
      IconStyles({
        path: ['styles']
      })
    ])
  ]
};
