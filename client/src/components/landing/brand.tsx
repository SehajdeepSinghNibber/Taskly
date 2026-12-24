import { Check } from "lucide-react";
import Link from "next/link";

export function Brand({
  href = "/",
  inverse = false,
}: {
  href?: string;
  inverse?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`brand-mark ${inverse ? "brand-mark-inverse" : ""}`}
      aria-label="Taskly home"
    >
      <span className="brand-icon">
        <Check size={17} strokeWidth={3} />
      </span>
      <span>taskly</span>
    </Link>
  );
}
