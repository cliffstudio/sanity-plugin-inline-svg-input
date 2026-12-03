const { showIncompatiblePluginDialog } = require('@sanity/incompatible-plugin')

showIncompatiblePluginDialog({
  name: 'sanity-plugin-inline-svg-input',
  versions: {
    v3: '1.0.0',
  },
})
