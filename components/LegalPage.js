import { ArrowLeft } from "lucide-react";
import { PAGE_PATH } from "@/lib/site";
import Footer from "./Footer";
import Logo from "./Logo";

export default function LegalPage({ title, updated, children }) {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="container-x flex h-16 items-center justify-between lg:h-20">
          <a href={PAGE_PATH} aria-label="Kashmir Holiday Lab, Kashmir tour packages">
            <Logo />
          </a>
          <a href={PAGE_PATH} className="btn btn-outline min-h-10 px-4">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Kashmir tour packages</span>
            <span className="sm:hidden">Back</span>
          </a>
        </div>
      </header>
      <main id="main" className="bg-light">
        <div className="container-x py-14 lg:py-20">
          <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-[var(--shadow-card)] sm:p-10">
            <h1 className="h2">{title}</h1>
            <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
            <div className="prose-khl mt-8">{children}</div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
