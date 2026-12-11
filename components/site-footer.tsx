import { ThemeSwitcher } from "@/components/theme-switcher";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="w-full border-t px-5 py-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-5 text-center text-xs sm:flex-row sm:text-left">
        <div className="flex flex-col gap-2">
          <p>TXIRBIL Mecanizados S.L. · Empresa ficticia con fines educativos</p>
          <nav aria-label="Información legal" className="flex flex-wrap justify-center gap-4 sm:justify-start">
            <Link href="/legal/aviso-legal" className="hover:underline">
              Aviso legal
            </Link>
            <Link href="/legal/privacidad" className="hover:underline">
              Privacidad
            </Link>
            <Link href="/legal/cookies" className="hover:underline">
              Cookies
            </Link>
          </nav>
        </div>
        <ThemeSwitcher />
      </div>
    </footer>
  );
}
