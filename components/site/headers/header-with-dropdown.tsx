// components/site/headers/header-with-dropdown.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MobileNav } from "@/components/site/headers/mobile-nav";
import { cn } from "@/lib/utils";

type HeaderNavItem = { href: string; label: string };

type HeaderDropdownItem = { href: string; label: string };

type HeaderDropdownGroup = { label: string; items: HeaderDropdownItem[] };

type HeaderAction = { label: string; href: string };

type HeaderWithDropdownProps = {
  brand: { prefix: string; suffix: string };
  navItems: HeaderNavItem[];
  dropdown: HeaderDropdownGroup;
  action?: HeaderAction;
};

// Evolução 039 — 4º header data-driven. Consome o primitive DropdownMenu (T2) —
// nunca o Radix direto. Desktop: nav plana + dropdown (trigger Button ghost,
// conteúdo com Label do grupo, Separator e items como Link real via asChild).
// Mobile: MobileNav intocado recebe os destinos flattened
// [...navItems, ...dropdown.items] — mesmos destinos, nenhuma informação
// perdida, sem nested dropdown. action opcional com renderização condicional
// (zero default). Marca em dois tons (prefix bold + suffix muted) — linguagem
// da 038. keys item.href; aria-label="Navegação principal" (QLT-007).
export function HeaderWithDropdown({
  brand,
  navItems,
  dropdown,
  action,
}: HeaderWithDropdownProps) {
  const pathname = usePathname();

  return (
    <header className="border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Marca */}
        <Link href="/" className="text-sm font-semibold tracking-tight">
          <span className="font-bold">{brand.prefix}</span>
          <span className="text-muted-foreground">{brand.suffix}</span>
        </Link>

        {/* Navegação desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-4 text-xs font-medium text-muted-foreground md:flex"
        >
          {navItems.map((item) => {
            const baseHref = item.href.split("#")[0] || "/";
            const isActive =
              baseHref === "/" ? pathname === "/" : pathname === baseHref;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-1 hover:bg-muted hover:text-foreground",
                  isActive && "bg-muted text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Dropdown — trigger é Button ghost real (a observação não-bloqueante
              da T1 APPROVED pede Button renderizando <button> real, sem asChild
              duplicado no Button; o asChild fica apenas no DropdownMenuTrigger). */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="gap-1 text-xs font-medium text-muted-foreground"
              >
                {dropdown.label}
                <ChevronDown
                  aria-hidden="true"
                  className="size-3.5 motion-safe:transition-transform"
                />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-40">
              <DropdownMenuGroup>
                <DropdownMenuLabel>{dropdown.label}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {dropdown.items.map((item) => (
                  <DropdownMenuItem key={item.href} asChild>
                    <Link href={item.href}>{item.label}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* CTA opcional + Menu mobile (destinos flattened — MobileNav intocado) */}
        <div className="flex items-center gap-2">
          {action ? (
            <Button size="sm" asChild>
              <Link href={action.href}>{action.label}</Link>
            </Button>
          ) : null}
          <MobileNav links={[...navItems, ...dropdown.items]} />
        </div>
      </div>
    </header>
  );
}
