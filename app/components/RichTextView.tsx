"use client";

import { useMemo } from "react";
import DOMPurify from "dompurify";

const ALLOWED_TAGS = [
  "p", "br", "strong", "b", "em", "i", "u", "s", "strike",
  "ul", "ol", "li", "h1", "h2", "h3", "h4", "h5", "h6",
  "blockquote", "code", "pre", "hr", "a", "span",
];

interface Props {
  html: string;
  className?: string;
}

/** Renders sanitized Tiptap-produced HTML with the same typographic styling used by the editor. */
export default function RichTextView({ html, className = "" }: Props) {
  const clean = useMemo(
    () => DOMPurify.sanitize(html || "", { ALLOWED_TAGS, ALLOWED_ATTR: ["href", "target", "rel"] }),
    [html],
  );

  if (!clean.trim()) return null;

  return (
    <div
      className={`text-sm text-gray-600 leading-relaxed break-words [overflow-wrap:anywhere] [&_p]:mb-3 [&_p:last-child]:mb-0 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-3 [&_li]:mb-1 [&_h1]:text-lg [&_h1]:font-bold [&_h1]:text-gray-900 [&_h1]:mt-4 [&_h1]:mb-2 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:mt-4 [&_h2]:mb-2 [&_h3]:text-sm [&_h3]:font-bold [&_h3]:text-gray-900 [&_h3]:mt-3 [&_h3]:mb-1.5 [&_strong]:font-bold [&_strong]:text-gray-800 [&_em]:italic [&_blockquote]:border-l-2 [&_blockquote]:border-gray-200 [&_blockquote]:pl-3 [&_blockquote]:text-gray-500 [&_a]:text-green-600 [&_a]:underline ${className}`}
      dangerouslySetInnerHTML={{ __html: clean }}
    />
  );
}
