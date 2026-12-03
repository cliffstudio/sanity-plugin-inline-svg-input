import {useCallback, useRef, useState} from 'react'
import {set, unset} from 'sanity'
import {Box, Button, Card, Flex, Text} from '@sanity/ui'
import {Menu, MenuButton, MenuItem} from '@sanity/ui/menu'
import {useToast} from '@sanity/ui/toast'
import {EllipsisVerticalIcon, ImageIcon, TrashIcon, UploadIcon} from './icons'
import {SvgPreview} from './SvgPreview'
import {looksLikeSvg, sanitizeSvg} from '../sanitize'

const CHECKERBOARD_STYLE = {
	backgroundImage: [
		'linear-gradient(45deg, var(--card-hairline-hard-color) 25%, transparent 25%)',
		'linear-gradient(-45deg, var(--card-hairline-hard-color) 25%, transparent 25%)',
		'linear-gradient(45deg, transparent 75%, var(--card-hairline-hard-color) 75%)',
		'linear-gradient(-45deg, transparent 75%, var(--card-hairline-hard-color) 75%)',
	].join(', '),
	backgroundSize: '20px 20px',
	backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0',
}

export const SvgInput = (props) => {
	const {value, onChange, elementProps, readOnly: readOnlyProp} = props
	const {id, ref, onFocus, onBlur, readOnly: readOnlyElement} = elementProps || {}
	const readOnly = readOnlyProp ?? readOnlyElement
	const [isDraggingOver, setIsDraggingOver] = useState(false)
	const fileInputRef = useRef(null)
	const toast = useToast()

	const applyMarkup = useCallback(
		(markup) => {
			if (!looksLikeSvg(markup)) {
				toast.push({
					status: 'error',
					title: 'That doesn’t look like an SVG',
				})
				return
			}

			const cleaned = sanitizeSvg(markup)
			if (!cleaned || !looksLikeSvg(cleaned)) {
				toast.push({
					status: 'error',
					title: 'Could not sanitize that SVG',
				})
				return
			}

			onChange(set(cleaned))
		},
		[onChange, toast],
	)

	const readFile = useCallback(
		(file) => {
			if (!file) return
			const isSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name)
			if (!isSvg) {
				toast.push({status: 'error', title: 'Please choose an .svg file'})
				return
			}
			const reader = new FileReader()
			reader.onload = (event) => {
				const text = event.target?.result
				if (typeof text === 'string') applyMarkup(text)
			}
			reader.onerror = () => toast.push({status: 'error', title: 'Could not read the file'})
			reader.readAsText(file)
		},
		[applyMarkup, toast],
	)

	const handleFileInputChange = useCallback(
		(event) => {
			const file = event.target.files?.[0]
			readFile(file)
			event.target.value = ''
		},
		[readFile],
	)

	const handleDrop = useCallback(
		(event) => {
			event.preventDefault()
			setIsDraggingOver(false)
			if (readOnly) return
			const file = event.dataTransfer.files?.[0]
			if (file) {
				readFile(file)
				return
			}
			const text = event.dataTransfer.getData('text/plain')
			if (text) applyMarkup(text)
		},
		[applyMarkup, readFile, readOnly],
	)

	const handlePaste = useCallback(
		(event) => {
			if (readOnly) return
			const file = Array.from(event.clipboardData?.files || [])[0]
			if (file) {
				event.preventDefault()
				readFile(file)
				return
			}
			const text = event.clipboardData?.getData('text/plain')
			if (looksLikeSvg(text)) {
				event.preventDefault()
				applyMarkup(text)
			}
		},
		[applyMarkup, readFile, readOnly],
	)

	const handleRemove = useCallback(() => {
		onChange(unset())
	}, [onChange])

	const openFileDialog = useCallback(() => {
		fileInputRef.current?.click()
	}, [])

	const setFileInputRef = useCallback(
		(node) => {
			fileInputRef.current = node
			if (typeof ref === 'function') ref(node)
			else if (ref) ref.current = node
		},
		[ref],
	)

	const hiddenFileInput = (
		<input
			ref={setFileInputRef}
			id={id}
			type="file"
			accept=".svg,image/svg+xml"
			onChange={handleFileInputChange}
			onFocus={onFocus}
			onBlur={onBlur}
			disabled={readOnly}
			tabIndex={-1}
			style={{
				position: 'absolute',
				width: 1,
				height: 1,
				overflow: 'hidden',
				opacity: 0,
			}}
		/>
	)

	if (value) {
		return (
			<Card
				radius={2}
				border
				tone={isDraggingOver ? 'primary' : 'inherit'}
				style={{position: 'relative', overflow: 'hidden'}}
				onDragOver={(event) => {
					event.preventDefault()
					if (!readOnly) setIsDraggingOver(true)
				}}
				onDragLeave={() => setIsDraggingOver(false)}
				onDrop={handleDrop}
			>
				<Box
					padding={4}
					style={{
						minHeight: 200,
						...CHECKERBOARD_STYLE,
					}}
				>
					<Flex align="center" justify="center" style={{minHeight: 160}}>
						<SvgPreview
							value={value}
							style={{maxWidth: '70%', maxHeight: 160, width: '100%'}}
						/>
					</Flex>
				</Box>

				{!readOnly && (
					<Flex
						gap={1}
						style={{
							position: 'absolute',
							top: 8,
							right: 8,
						}}
					>
						<Card radius={2} shadow={1}>
							<MenuButton
								id={`${id || 'inline-svg'}-actions`}
								button={
									<Button
										icon={EllipsisVerticalIcon}
										mode="bleed"
										padding={2}
										aria-label="SVG actions"
									/>
								}
								popover={{portal: true, placement: 'bottom-end'}}
								menu={
									<Menu>
										<MenuItem
											icon={UploadIcon}
											text="Replace"
											onClick={openFileDialog}
										/>
										<MenuItem
											icon={TrashIcon}
											text="Clear"
											tone="critical"
											onClick={handleRemove}
										/>
									</Menu>
								}
							/>
						</Card>
					</Flex>
				)}

				{hiddenFileInput}
			</Card>
		)
	}

	if (readOnly) {
		return (
			<div style={{padding: 1}}>
				<Card tone="transparent" border paddingX={3} paddingY={2} radius={2}>
					<Flex align="center" gap={3}>
						<Text size={1} muted>
							<ImageIcon />
						</Text>
						<Text size={1} muted>
							Read only
						</Text>
					</Flex>
				</Card>
			</div>
		)
	}

	return (
		<div style={{padding: 1}}>
			<Card
				tone={isDraggingOver ? 'primary' : 'inherit'}
				border
				paddingX={3}
				paddingY={2}
				radius={2}
				tabIndex={0}
				onFocus={onFocus}
				onBlur={onBlur}
				onDragOver={(event) => {
					event.preventDefault()
					setIsDraggingOver(true)
				}}
				onDragLeave={() => setIsDraggingOver(false)}
				onDrop={handleDrop}
				onPaste={handlePaste}
			>
				<Flex align="center" gap={4} justify="space-between">
					<Flex flex={1} align="center" gap={3}>
						<Text size={1} muted>
							<ImageIcon />
						</Text>
						<Text size={1} muted>
							{isDraggingOver ? 'Drop to upload' : 'Drag or paste SVG here'}
						</Text>
					</Flex>
					<label style={{display: 'contents'}}>
						<Button
							as="span"
							icon={UploadIcon}
							text="Upload"
							mode="bleed"
							padding={2}
							style={{cursor: 'pointer'}}
						/>
						{hiddenFileInput}
					</label>
				</Flex>
			</Card>
		</div>
	)
}
