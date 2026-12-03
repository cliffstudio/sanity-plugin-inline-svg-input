# @cliff-studio/sanity-plugin-inline-svg-input

A Sanity Studio plugin to upload, sanitize and preview inline SVGs. Built to match native Sanity file/image fields and the same packaging approach as `@cliff-studio/sanity-plugin-bunny-input`.

Forked from [`@focus-reactive/sanity-plugin-inline-svg-input`](https://github.com/focusreactive/sanity-plugin-inline-svg-input), rewritten on `@sanity/ui` for Studio v6.

## Features

- Upload via file picker, drag-and-drop, or paste (file or raw markup)
- Empty state matches native “Drag or paste… / Upload” fields
- Filled state uses a checkerboard preview plus the native-style actions menu (Replace / Clear)
- Sanitizes SVG markup with [DOMPurify](https://github.com/cure53/DOMPurify) **before storing** and when rendering
- `SvgPreviewItem` helper for array/object list previews
- `SvgPreview` helper for rendering sanitized SVG in your own components

## Installation

```bash
npm install @cliff-studio/sanity-plugin-inline-svg-input
```

## Usage

1. Add the plugin to `sanity.config.js` (or `.ts`):

```js
import {defineConfig} from 'sanity'
import {inlineSvgInput} from '@cliff-studio/sanity-plugin-inline-svg-input'

export default defineConfig({
  // ...other config
  plugins: [inlineSvgInput()],
})
```

2. Use the `inlineSvg` type in your schemas:

```js
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'myDocument',
  type: 'document',
  fields: [
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'inlineSvg',
    }),
  ],
})
```

The field stores the sanitized SVG markup as a plain string.

## Preview

### Within arrays or objects

Sanity's default array/object preview only knows how to render the `image` type as `media`. To get equivalent list previews for `inlineSvg` fields, use the `SvgPreviewItem` component:

```jsx
import {defineType} from 'sanity'
import {SvgPreviewItem} from '@cliff-studio/sanity-plugin-inline-svg-input'

const iconListItem = defineType({
  type: 'object',
  name: 'iconListItem',
  fields: [
    {name: 'icon', type: 'inlineSvg'},
    {name: 'title', type: 'string'},
    {name: 'subtitle', type: 'string'},
  ],
  preview: {
    select: {icon: 'icon', title: 'title', subtitle: 'subtitle'},
  },
  components: {
    preview: ({icon, title, subtitle}) => (
      <SvgPreviewItem icon={icon} title={title} subtitle={subtitle} />
    ),
  },
})
```

### Custom preview component

`SvgPreview` is the smallest building block of the plugin: it only sanitizes and renders SVG markup. Use it to build your own preview UI:

```jsx
import {SvgPreview} from '@cliff-studio/sanity-plugin-inline-svg-input'

export const IconPreview = ({value}) => (
  <SvgPreview value={value} style={{width: 32, height: 32}} />
)
```

## Development

This plugin uses [@sanity/plugin-kit](https://github.com/sanity-io/plugin-kit) and
[@sanity/pkg-utils](https://github.com/sanity-io/pkg-utils) for building and linking.

```bash
npm install
npm run build
```

Link into a local Studio with npm/yarn/pnpm link, or install from the local path:

```bash
# in the studio
npm install ../sanity-plugin-inline-svg-input
```

## License

MIT — based on the FocusReactive plugin.
