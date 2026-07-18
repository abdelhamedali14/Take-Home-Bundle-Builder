import { useEffect, useState } from "react";
import { ToastProvider } from "@/components/ui/Toast";
import { PageLoader } from "@/components/ui/PageLoader";
import { TwoColumnLayout } from "@/components/layout/TwoColumnLayout";
import { Accordion } from "@/components/builder/Accordion";
import { ReviewPanel } from "@/components/review/ReviewPanel";
import { strings } from "@/i18n";

export default function App() {
  const [isLoading, setIsLoading] = useState(document.readyState !== "complete");

  useEffect(() => {
    if (document.readyState === "complete") return;
    const handleLoad = () => setIsLoading(false);
    window.addEventListener("load", handleLoad);
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  if (isLoading) return <PageLoader />;

  return (
    <ToastProvider>
      <div className="min-h-screen bg-surface-sunken">
        <header className="pt-8 text-center sm:pt-10">
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {strings.header.title}
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            {strings.header.subtitle}
          </p>
        </header>

        <main>
          <TwoColumnLayout left={<Accordion />} right={<ReviewPanel />} />
        </main>
      </div>
    </ToastProvider>
  );
}
