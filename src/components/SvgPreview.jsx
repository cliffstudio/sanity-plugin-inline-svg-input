import {sanitizeSvg} from '../sanitize'

const PREVIEW_CLASS = 'cliff-inline-svg-preview'

/**
 * Smallest building block of the plugin: sanitizes and renders an inline SVG string.
 * Use this to build your own preview components.
 *
 * ```jsx
 * import {SvgPreview} from '@cliff-studio/sanity-plugin-inline-svg-input'
 *
 * <SvgPreview value={value} style={{width: 32, height: 32}} />
 * ```
 */
export const SvgPreview = ({value, className, style}) => {
	if (!value) return null

	return (
		<>
			<style>{`
				.${PREVIEW_CLASS} svg {
					display: block;
					width: 100%;
					height: 100%;
					max-width: 100%;
					max-height: 100%;
				}
			`}</style>
			<div
				className={[PREVIEW_CLASS, className].filter(Boolean).join(' ')}
				style={{display: 'flex', ...style}}
				// eslint-disable-next-line react/no-danger
				dangerouslySetInnerHTML={{__html: sanitizeSvg(value)}}
			/>
		</>
	)
}
