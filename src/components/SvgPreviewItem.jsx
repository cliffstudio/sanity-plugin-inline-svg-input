import {Box, Flex, Text} from '@sanity/ui'
import {ImageIcon} from './icons'
import {SvgPreview} from './SvgPreview'

/**
 * Mimics Sanity's default array item preview, for use with `inlineSvg` fields
 * inside arrays or objects.
 *
 * ```jsx
 * import {defineType} from 'sanity'
 * import {SvgPreviewItem} from '@cliff-studio/sanity-plugin-inline-svg-input'
 *
 * defineType({
 *   type: 'object',
 *   name: 'iconListItem',
 *   fields: [
 *     {name: 'icon', type: 'inlineSvg'},
 *     {name: 'title', type: 'string'},
 *   ],
 *   preview: {
 *     select: {icon: 'icon', title: 'title'},
 *   },
 *   components: {
 *     preview: ({icon, title}) => <SvgPreviewItem icon={icon} title={title} />,
 *   },
 * })
 * ```
 */
export const SvgPreviewItem = ({icon, title, subtitle}) => {
	if ((title && typeof title !== 'string') || (subtitle && typeof subtitle !== 'string')) {
		return (
			<Text size={1} muted>
				SvgPreviewItem only supports string values for `title` and `subtitle`.
			</Text>
		)
	}

	return (
		<Flex align="center" gap={3} padding={2}>
			<Flex align="center" justify="center" style={{width: 35, height: 35, flexShrink: 0}}>
				{icon ? (
					<SvgPreview value={icon} style={{width: '100%', height: '100%'}} />
				) : (
					<Text muted>
						<ImageIcon />
					</Text>
				)}
			</Flex>

			<Box flex={1} style={{minWidth: 0}}>
				<Text
					size={1}
					weight="semibold"
					muted={!title}
					textOverflow="ellipsis"
				>
					{title || 'Untitled'}
				</Text>
				{subtitle && (
					<Text size={0} muted textOverflow="ellipsis">
						{subtitle}
					</Text>
				)}
			</Box>
		</Flex>
	)
}
