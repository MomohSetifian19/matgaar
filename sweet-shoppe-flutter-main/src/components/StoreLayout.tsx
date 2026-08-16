import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { STORE_NAME, OWNER_WHATSAPP, FACEBOOK_PAGE } from "@/lib/store-data";
import logoAsset from "@/assets/logo.png";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MessageCircle, Facebook, ChevronDown } from "lucide-react";

export function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={logoAsset}
              alt={STORE_NAME}
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border border-primary/20 object-cover shadow-soft"
            />
            <span className="font-display text-xl font-extrabold text-brand-deep">{STORE_NAME}</span>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-accent">
                تواصل معنا
                <ChevronDown className="h-4 w-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="min-w-[12rem] rounded-2xl border border-primary/20 p-2 shadow-xl"
            >
              <DropdownMenuItem asChild className="rounded-xl px-3 py-2.5 text-base cursor-pointer focus:bg-accent">
                <a
                  href={`https://wa.me/${OWNER_WHATSAPP}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-foreground"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span className="font-medium">واتساب</span>
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild className="rounded-xl px-3 py-2.5 text-base cursor-pointer focus:bg-accent">
                <a
                  href={FACEBOOK_PAGE}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-foreground"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/10 text-blue-600">
                    <Facebook className="h-4 w-4" />
                  </span>
                  <span className="font-medium">فيسبوك</span>
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-20 border-t border-border/60 bg-brand-soft/60">
        <div className="mx-auto max-w-6xl px-4 py-10 text-center text-sm text-muted-foreground">
          <p className="font-display text-lg font-bold text-brand-deep">{STORE_NAME}</p>
          <p className="mt-2">توصيل لكل ولايات الوطن · الدفع عند الاستلام</p>
          <p className="mt-4">© {new Date().getFullYear()} جميع الحقوق محفوظة</p>
        </div>
      </footer>
    </div>
  );
}
