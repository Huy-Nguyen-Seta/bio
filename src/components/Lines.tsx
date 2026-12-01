import type { Lines } from "@/lib/content";
import { link } from "@/lib/data";
import { Globe, Mail, Phone, Pin, Printer } from "./Icons";

const ICON: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = { addr: Pin, tel: Phone, fax: Printer, mail: Mail, web: Globe };

/** Hiển thị các dòng thông tin (địa chỉ / điện thoại…) lấy từ CMS. */
export function LineItems({ line }: { line: Lines[number] }) {
  return (
    <>
      {line.items.map((it, j) => (
        <span key={j}>
          {j > 0 && " – "}
          {it.href ? (
            <a href={link(it.href)} target={it.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
              {it.label}
            </a>
          ) : (
            it.label
          )}
        </span>
      ))}
    </>
  );
}

export function LineIcon({ kind, size = 14, className }: { kind: string; size?: number; className?: string }) {
  const I = ICON[kind];
  return I ? <I width={size} height={size} className={className} /> : null;
}
