import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";

export default function ArticleNotFound() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Article not found">This article may have moved or is unpublished.</EditorialHeader>
      <Link href="/journal" className={buttonVariants({ className: "mt-6" })}>
        <ArrowLeft aria-hidden="true" /> Back to journal
      </Link>
    </div>
  );
}
