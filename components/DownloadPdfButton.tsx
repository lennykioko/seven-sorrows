import { Download } from "lucide-react";
import { PDF_FILENAME, PDF_PATH } from "@/lib/sorrows";

type Props = {
  variant?: "primary" | "secondary";
  label?: string;
};

// A plain link with `download` — works on desktop and mobile, no JS needed.
export function DownloadPdfButton({
  variant = "secondary",
  label = "Download the prayers (PDF)",
}: Props) {
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-accent-strong"
      : "border border-border bg-surface text-accent hover:border-accent";
  return (
    <a
      href={PDF_PATH}
      download={PDF_FILENAME}
      className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-[14px] font-bold transition-colors ${styles}`}
    >
      <Download size={16} aria-hidden="true" />
      {label}
    </a>
  );
}
