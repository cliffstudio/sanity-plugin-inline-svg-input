import { set, unset, defineType, definePlugin } from "sanity";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState, useRef, useCallback } from "react";
import { Card, Box, Flex, Button, Text } from "@sanity/ui";
import { MenuButton, Menu, MenuItem } from "@sanity/ui/menu";
import { useToast } from "@sanity/ui/toast";
import { Icon } from "@sanity/icons";
import DOMPurify from "dompurify";
const UploadIcon = (props) => /* @__PURE__ */ jsx(Icon, { symbol: "upload", ...props }), ImageIcon = (props) => /* @__PURE__ */ jsx(Icon, { symbol: "image", ...props }), TrashIcon = (props) => /* @__PURE__ */ jsx(Icon, { symbol: "trash", ...props }), EllipsisVerticalIcon = (props) => /* @__PURE__ */ jsx(Icon, { symbol: "ellipsis-vertical", ...props }), SANITIZE_OPTIONS = { USE_PROFILES: { svg: !0, svgFilters: !0 } }, sanitizeSvg = (raw) => typeof raw != "string" ? "" : DOMPurify.sanitize(raw, SANITIZE_OPTIONS), looksLikeSvg = (text) => typeof text == "string" && /<svg[\s>]/i.test(text), PREVIEW_CLASS = "cliff-inline-svg-preview", SvgPreview = ({ value, className, style }) => value ? /* @__PURE__ */ jsxs(Fragment, { children: [
  /* @__PURE__ */ jsx("style", { children: `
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
			` }),
  /* @__PURE__ */ jsx(
    "div",
    {
      className: [PREVIEW_CLASS, className].filter(Boolean).join(" "),
      style,
      dangerouslySetInnerHTML: { __html: sanitizeSvg(value) }
    }
  )
] }) : null, CHECKERBOARD_STYLE = {
  backgroundImage: [
    "linear-gradient(45deg, var(--card-hairline-hard-color) 25%, transparent 25%)",
    "linear-gradient(-45deg, var(--card-hairline-hard-color) 25%, transparent 25%)",
    "linear-gradient(45deg, transparent 75%, var(--card-hairline-hard-color) 75%)",
    "linear-gradient(-45deg, transparent 75%, var(--card-hairline-hard-color) 75%)"
  ].join(", "),
  backgroundSize: "20px 20px",
  backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0"
}, SvgInput = (props) => {
  const { value, onChange, elementProps, readOnly: readOnlyProp } = props, { id, ref, onFocus, onBlur, readOnly: readOnlyElement } = elementProps || {}, readOnly = readOnlyProp ?? readOnlyElement, [isDraggingOver, setIsDraggingOver] = useState(!1), fileInputRef = useRef(null), toast = useToast(), applyMarkup = useCallback(
    (markup) => {
      if (!looksLikeSvg(markup)) {
        toast.push({
          status: "error",
          title: "That doesn\u2019t look like an SVG"
        });
        return;
      }
      const cleaned = sanitizeSvg(markup);
      if (!cleaned || !looksLikeSvg(cleaned)) {
        toast.push({
          status: "error",
          title: "Could not sanitize that SVG"
        });
        return;
      }
      onChange(set(cleaned));
    },
    [onChange, toast]
  ), readFile = useCallback(
    (file) => {
      if (!file) return;
      if (!(file.type === "image/svg+xml" || /\.svg$/i.test(file.name))) {
        toast.push({ status: "error", title: "Please choose an .svg file" });
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result;
        typeof text == "string" && applyMarkup(text);
      }, reader.onerror = () => toast.push({ status: "error", title: "Could not read the file" }), reader.readAsText(file);
    },
    [applyMarkup, toast]
  ), handleFileInputChange = useCallback(
    (event) => {
      const file = event.target.files?.[0];
      readFile(file), event.target.value = "";
    },
    [readFile]
  ), handleDrop = useCallback(
    (event) => {
      if (event.preventDefault(), setIsDraggingOver(!1), readOnly) return;
      const file = event.dataTransfer.files?.[0];
      if (file) {
        readFile(file);
        return;
      }
      const text = event.dataTransfer.getData("text/plain");
      text && applyMarkup(text);
    },
    [applyMarkup, readFile, readOnly]
  ), handlePaste = useCallback(
    (event) => {
      if (readOnly) return;
      const file = Array.from(event.clipboardData?.files || [])[0];
      if (file) {
        event.preventDefault(), readFile(file);
        return;
      }
      const text = event.clipboardData?.getData("text/plain");
      looksLikeSvg(text) && (event.preventDefault(), applyMarkup(text));
    },
    [applyMarkup, readFile, readOnly]
  ), handleRemove = useCallback(() => {
    onChange(unset());
  }, [onChange]), openFileDialog = useCallback(() => {
    fileInputRef.current?.click();
  }, []), setFileInputRef = useCallback(
    (node) => {
      fileInputRef.current = node, typeof ref == "function" ? ref(node) : ref && (ref.current = node);
    },
    [ref]
  ), hiddenFileInput = /* @__PURE__ */ jsx(
    "input",
    {
      ref: setFileInputRef,
      id,
      type: "file",
      accept: ".svg,image/svg+xml",
      onChange: handleFileInputChange,
      onFocus,
      onBlur,
      disabled: readOnly,
      tabIndex: -1,
      style: {
        position: "absolute",
        width: 1,
        height: 1,
        overflow: "hidden",
        opacity: 0
      }
    }
  );
  return value ? /* @__PURE__ */ jsxs(
    Card,
    {
      radius: 2,
      border: !0,
      tone: isDraggingOver ? "primary" : "inherit",
      style: { position: "relative", overflow: "hidden" },
      onDragOver: (event) => {
        event.preventDefault(), readOnly || setIsDraggingOver(!0);
      },
      onDragLeave: () => setIsDraggingOver(!1),
      onDrop: handleDrop,
      children: [
        /* @__PURE__ */ jsx(
          Box,
          {
            padding: 4,
            style: {
              minHeight: 200,
              ...CHECKERBOARD_STYLE
            },
            children: /* @__PURE__ */ jsx(Flex, { align: "center", justify: "center", style: { height: 200 }, children: /* @__PURE__ */ jsx(
              SvgPreview,
              {
                value,
                style: { width: "70%", height: "100%" }
              }
            ) })
          }
        ),
        !readOnly && /* @__PURE__ */ jsx(
          Flex,
          {
            gap: 1,
            style: {
              position: "absolute",
              top: 8,
              right: 8
            },
            children: /* @__PURE__ */ jsx(Card, { radius: 2, shadow: 1, children: /* @__PURE__ */ jsx(
              MenuButton,
              {
                id: `${id || "inline-svg"}-actions`,
                button: /* @__PURE__ */ jsx(
                  Button,
                  {
                    icon: EllipsisVerticalIcon,
                    mode: "bleed",
                    padding: 2,
                    "aria-label": "SVG actions"
                  }
                ),
                popover: { portal: !0, placement: "bottom-end" },
                menu: /* @__PURE__ */ jsxs(Menu, { children: [
                  /* @__PURE__ */ jsx(
                    MenuItem,
                    {
                      icon: UploadIcon,
                      text: "Replace",
                      onClick: openFileDialog
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    MenuItem,
                    {
                      icon: TrashIcon,
                      text: "Clear",
                      tone: "critical",
                      onClick: handleRemove
                    }
                  )
                ] })
              }
            ) })
          }
        ),
        hiddenFileInput
      ]
    }
  ) : readOnly ? /* @__PURE__ */ jsx("div", { style: { padding: 1 }, children: /* @__PURE__ */ jsx(Card, { tone: "transparent", border: !0, paddingX: 3, paddingY: 2, radius: 2, children: /* @__PURE__ */ jsxs(Flex, { align: "center", gap: 3, children: [
    /* @__PURE__ */ jsx(Text, { size: 1, muted: !0, children: /* @__PURE__ */ jsx(ImageIcon, {}) }),
    /* @__PURE__ */ jsx(Text, { size: 1, muted: !0, children: "Read only" })
  ] }) }) }) : /* @__PURE__ */ jsx("div", { style: { padding: 1 }, children: /* @__PURE__ */ jsx(
    Card,
    {
      tone: isDraggingOver ? "primary" : "inherit",
      border: !0,
      paddingX: 3,
      paddingY: 2,
      radius: 2,
      tabIndex: 0,
      onFocus,
      onBlur,
      onDragOver: (event) => {
        event.preventDefault(), setIsDraggingOver(!0);
      },
      onDragLeave: () => setIsDraggingOver(!1),
      onDrop: handleDrop,
      onPaste: handlePaste,
      children: /* @__PURE__ */ jsxs(Flex, { align: "center", gap: 4, justify: "space-between", children: [
        /* @__PURE__ */ jsxs(Flex, { flex: 1, align: "center", gap: 3, children: [
          /* @__PURE__ */ jsx(Text, { size: 1, muted: !0, children: /* @__PURE__ */ jsx(ImageIcon, {}) }),
          /* @__PURE__ */ jsx(Text, { size: 1, muted: !0, children: isDraggingOver ? "Drop to upload" : "Drag or paste SVG here" })
        ] }),
        /* @__PURE__ */ jsxs("label", { style: { display: "contents" }, children: [
          /* @__PURE__ */ jsx(
            Button,
            {
              as: "span",
              icon: UploadIcon,
              text: "Upload",
              mode: "bleed",
              padding: 2,
              style: { cursor: "pointer" }
            }
          ),
          hiddenFileInput
        ] })
      ] })
    }
  ) });
}, createInlineSvgSchema = (config) => defineType({
  type: "string",
  title: "Inline SVG",
  name: "inlineSvg",
  components: {
    input: (props) => SvgInput({ ...props })
  }
}), SvgPreviewItem = ({ icon, title, subtitle }) => title && typeof title != "string" || subtitle && typeof subtitle != "string" ? /* @__PURE__ */ jsx(Text, { size: 1, muted: !0, children: "SvgPreviewItem only supports string values for `title` and `subtitle`." }) : /* @__PURE__ */ jsxs(Flex, { align: "center", gap: 3, padding: 2, children: [
  /* @__PURE__ */ jsx(Flex, { align: "center", justify: "center", style: { width: 35, height: 35, flexShrink: 0 }, children: icon ? /* @__PURE__ */ jsx(SvgPreview, { value: icon, style: { width: "100%", height: "100%" } }) : /* @__PURE__ */ jsx(Text, { muted: !0, children: /* @__PURE__ */ jsx(ImageIcon, {}) }) }),
  /* @__PURE__ */ jsxs(Box, { flex: 1, style: { minWidth: 0 }, children: [
    /* @__PURE__ */ jsx(
      Text,
      {
        size: 1,
        weight: "semibold",
        muted: !title,
        textOverflow: "ellipsis",
        children: title || "Untitled"
      }
    ),
    subtitle && /* @__PURE__ */ jsx(Text, { size: 0, muted: !0, textOverflow: "ellipsis", children: subtitle })
  ] })
] }), inlineSvgInput = definePlugin((config = {}) => ({
  name: "sanity-plugin-inline-svg-input",
  schema: {
    types: [createInlineSvgSchema()]
  }
}));
export {
  SvgPreview,
  SvgPreviewItem,
  inlineSvgInput
};
//# sourceMappingURL=index.js.map
