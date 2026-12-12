import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const pdfName = "mohamed-zihan-resume.pdf";
const pdfDirectory = "documents";

export function ResumeDownload() {
  if (!existsSync(join(process.cwd(), "public", pdfDirectory, pdfName))) return null;

  return (
    <a href={`/${pdfDirectory}/${pdfName}`} download={pdfName} className={buttonVariants()}>
      <Download aria-hidden="true" /> Download CV
    </a>
  );
}
