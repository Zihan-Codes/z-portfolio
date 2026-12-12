import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";

export default function ProjectNotFound() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Project not found">This case study may have moved or is unavailable.</EditorialHeader>
      <Link className={buttonVariants({ className: "mt-6" })} href="/projects">
        <ArrowLeft aria-hidden="true" /> Browse projects
      </Link>
    </div>
  );
}
