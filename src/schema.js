import {defineType} from 'sanity'
import {SvgInput} from './components/SvgInput'

export const createInlineSvgSchema = (config) => {
	return defineType({
		type: 'string',
		title: 'Inline SVG',
		name: 'inlineSvg',
		components: {
			input: (props) => SvgInput({...props, config}),
		},
	})
}
