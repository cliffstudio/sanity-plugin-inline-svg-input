import DOMPurify from 'dompurify'

export const SANITIZE_OPTIONS = {USE_PROFILES: {svg: true, svgFilters: true}}

export const sanitizeSvg = (raw) => {
	if (typeof raw !== 'string') return ''
	return DOMPurify.sanitize(raw, SANITIZE_OPTIONS)
}

export const looksLikeSvg = (text) => {
	return typeof text === 'string' && /<svg[\s>]/i.test(text)
}
