import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="flex-1 w-full max-w-3xl self-center px-5 py-12">
        {children}
      </div>
      <SiteFooter />
    </main>
  );
}
