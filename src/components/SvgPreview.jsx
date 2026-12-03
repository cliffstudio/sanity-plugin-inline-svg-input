import {sanitizeSvg} from '../sanitize'

const PREVIEW_CLASS = 'cliff-inline-svg-preview'

/**
 * Smallest building block of the plugin: sanitizes and renders an inline SVG string.
 * Use this to build your own preview components.
 *
 * Pass an explicit width and height on the wrapper so the SVG can scale to fit
 * (viewBox-only SVGs collapse when the parent only has max-* constraints).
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
				.${PREVIEW_CLASS} {
					display: flex;
					align-items: center;
					justify-content: center;
				}
				.${PREVIEW_CLASS} svg {
					display: block;
					max-width: 100%;
					max-height: 100%;
					width: auto;
					height: auto;
				}
			`}</style>
			<div
				className={[PREVIEW_CLASS, className].filter(Boolean).join(' ')}
				style={style}
				// eslint-disable-next-line react/no-danger
				dangerouslySetInnerHTML={{__html: sanitizeSvg(value)}}
			/>
		</>
	)
}
