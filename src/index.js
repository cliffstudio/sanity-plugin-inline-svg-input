import {definePlugin} from 'sanity'
import {createInlineSvgSchema} from './schema'

export {SvgPreview, SvgPreviewItem} from './components'

/**
 * Sanity plugin for uploading, sanitizing and previewing inline SVGs
 *
 * @example
 * ```js
 * // sanity.config.js
 * import {inlineSvgInput} from '@cliff-studio/sanity-plugin-inline-svg-input'
 *
 * export default defineConfig({
 *   plugins: [inlineSvgInput()],
 * })
 * ```
 *
 * Then use in your schemas:
 * ```js
 * defineField({
 *   name: 'icon',
 *   title: 'Icon',
 *   type: 'inlineSvg',
 * })
 * ```
 */
export const inlineSvgInput = definePlugin((config = {}) => {
	return {
		name: 'sanity-plugin-inline-svg-input',
		schema: {
			types: [createInlineSvgSchema(config)],
		},
	}
})
