import Link from "next/link";

export function Arrow({ direction = "diagonal", className }: { direction?: "diagonal" | "right" | "down"; className?: string }) {
  const paths = { diagonal: "M5 19 19 5M7 5h12v12", right: "M3 12h17m-7-7 7 7-7 7", down: "M12 3v17m-7-7 7 7 7-7" };
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" aria-hidden="true"><path d={paths[direction]} /></svg>;
}

export function LongArrow() {
  return (
    <svg className="long-arrow" width="154" height="43" viewBox="0 0 154 43" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="m1 22 148-2M129 2l22 18-26 21" />
    </svg>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link className="text-link" href={href}>{children}<span className="round-arrow"><Arrow /></span></Link>;
}
