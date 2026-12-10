import Image from "next/image";
import type { ReactNode } from "react";

import type { BlockInline, BlockNode, BlockText } from "@/lib/strapi/types";
import { cn, isExternalUrl } from "@/lib/utils";

function renderText(node: BlockText, key: number): ReactNode {
  let content: ReactNode = node.text;
  if (node.code) content = <code className="bg-neutral-200 px-1">{content}</code>;
  if (node.bold) content = <strong className="font-semibold">{content}</strong>;
  if (node.italic) content = <em>{content}</em>;
  if (node.underline) content = <u>{content}</u>;
  if (node.strikethrough) content = <s>{content}</s>;
  return <span key={key}>{content}</span>;
}

function renderInline(children: BlockInline[]): ReactNode[] {
  return children.map((child, index) => {
    if (child.type === "link") {
      const external = isExternalUrl(child.url);
      return (
        <a
          key={index}
          href={child.url}
          className="underline underline-offset-4 transition-colors duration-(--duration-fast) hover:text-hover"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {child.children.map(renderText)}
        </a>
      );
    }
    return renderText(child, index);
  });
}

const headingClass: Record<number, string> = {
  1: "type-h3",
  2: "type-h4",
  3: "type-h5",
  4: "type-h6",
  5: "type-h6",
  6: "type-h6",
};

/** Renders Strapi v5 "blocks" rich text with the site's type scale. */
export function RichText({ blocks, className }: { blocks: BlockNode[] | null | undefined; className?: string }) {
  if (!blocks?.length) return null;

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return <p key={index}>{renderInline(block.children)}</p>;
          case "heading": {
            const Tag = `h${Math.min(Math.max(block.level + 1, 2), 6)}` as "h2";
            return (
              <Tag key={index} className={cn(headingClass[block.level], "mt-4 text-fg")}>
                {renderInline(block.children)}
              </Tag>
            );
          }
          case "quote":
            return (
              <blockquote key={index} className="border-l border-line pl-4 type-h5 text-fg">
                {renderInline(block.children)}
              </blockquote>
            );
          case "code":
            return (
              <pre key={index} className="overflow-x-auto bg-neutral-200 p-4 type-small">
                <code>{block.children.map((child) => child.text).join("")}</code>
              </pre>
            );
          case "list": {
            const List = block.format === "ordered" ? "ol" : "ul";
            return (
              <List
                key={index}
                className={cn("flex flex-col gap-2 pl-5", block.format === "ordered" ? "list-decimal" : "list-disc")}
              >
                {block.children.map((item, itemIndex) => (
                  <li key={itemIndex}>{renderInline(item.children)}</li>
                ))}
              </List>
            );
          }
          case "image":
            return block.image?.url ? (
              <Image
                key={index}
                src={block.image.url}
                alt={block.image.alternativeText ?? ""}
                width={block.image.width ?? 1600}
                height={block.image.height ?? 1000}
                sizes="(min-width: 1024px) 60vw, 100vw"
                quality={80}
                className="h-auto w-full"
              />
            ) : null;
          default:
            return null;
        }
      })}
    </div>
  );
}
