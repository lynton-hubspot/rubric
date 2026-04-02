import PageSettings from '../_fields/content/PageSettings.mjs';

export default (fieldOptions) => {
  return [
    ...PageSettings({
      flat: true
    })
  ];
};
