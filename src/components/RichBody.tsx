import Image from "next/image";
import { RichText, type JSXConvertersFunction } from "@payloadcms/richtext-lexical/react";
import type { SerializedEditorState } from "@payloadcms/richtext-lexical/lexical";

/* eslint-disable @typescript-eslint/no-explicit-any */
const converters: JSXConvertersFunction = ({ defaultConverters }) => ({
  ...defaultConverters,
  table: ({ node, nodesToJSX }: any) => (
    <div className="rich-table">
      <table>
        <tbody>{nodesToJSX({ nodes: node.children })}</tbody>
      </table>
    </div>
  ),
  tablerow: ({ node, nodesToJSX }: any) => <tr>{nodesToJSX({ nodes: node.children })}</tr>,
  tablecell: ({ node, nodesToJSX }: any) => {
    const Tag = node.headerState ? "th" : "td";
    return (
      <Tag colSpan={node.colSpan > 1 ? node.colSpan : undefined} rowSpan={node.rowSpan > 1 ? node.rowSpan : undefined}>
        {nodesToJSX({ nodes: node.children })}
      </Tag>
    );
  },
  upload: ({ node }: any) => {
    const v = node.value;
    if (!v || typeof v !== "object" || !v.url) return null;
    return (
      <span className="rich-figure">
        <Image src={v.url} alt={v.alt || ""} width={v.width || 1000} height={v.height || 700} sizes="(min-width:1200px) 800px, 100vw" style={{ width: "100%", height: "auto" }} />
      </span>
    );
  },
});

/** Hiển thị nội dung rich text của CMS (bài viết). */
export default function RichBody({ data }: { data: unknown }) {
  if (!data) return null;
  return (
    <div className="rich-body">
      <RichText data={data as SerializedEditorState} converters={converters} />
    </div>
  );
}
