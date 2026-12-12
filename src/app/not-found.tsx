import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EditorialHeader } from "@/components/portfolio/editorial-header";
import editorial from "@/components/portfolio/editorial.module.css";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className={`site-container ${editorial.page}`}>
      <EditorialHeader title="Page not found">The page you requested may have moved or is unavailable.</EditorialHeader>
      <Link className={buttonVariants({ className: "mt-6" })} href="/">
        <ArrowLeft aria-hidden="true" /> Back to home
      </Link>
    </div>
  );
}
