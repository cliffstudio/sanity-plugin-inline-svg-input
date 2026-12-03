import {Icon} from '@sanity/icons'

// @sanity/icons has changed its per-icon import style across major versions:
// v3.x only exports icons from the root barrel, v4.1+ adds per-icon subpaths
// (e.g. '@sanity/icons/Upload'), and v5.0+ removes the root barrel entirely,
// requiring subpath imports. Consuming apps can end up with any of these
// versions hard-pinned somewhere in their dependency tree (outside our
// control), so no single import style works everywhere.
//
// The one API that has stayed stable across all of these versions is the
// dynamic `Icon` component with a `symbol` prop, exported from the root
// entry point. These thin wrappers let the rest of the plugin use icons as
// normal components (e.g. for @sanity/ui's `icon` prop) while staying
// compatible with whatever @sanity/icons version ends up resolved.
export const UploadIcon = (props) => <Icon symbol="upload" {...props} />
export const ImageIcon = (props) => <Icon symbol="image" {...props} />
export const TrashIcon = (props) => <Icon symbol="trash" {...props} />
export const EllipsisVerticalIcon = (props) => (
	<Icon symbol="ellipsis-vertical" {...props} />
)
