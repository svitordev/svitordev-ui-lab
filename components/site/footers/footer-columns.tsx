// components/site/footers/footer-columns.tsx
import Link from "next/link";

type FooterLink = { href: string; label: string };

type FooterLinkGroup = { title: string; links: FooterLink[] };

type FooterColumnsProps = {
  about: { title: string; description: string };
  navGroups: FooterLinkGroup[];
  contact: { title: string; items: string[] };
  copyright: string;
  note: string;
};

// Evolução 040 — migrado para contrato data-driven (auditoria T1 aprovada).
// Conteúdo configurável via props; consumer dono dos dados (copy 1:1).
// Sem defaults internos escondendo hardcode. Estrutura (grid, spacing, border,
// responsive, tokens, typography) permanece interna — nada de Tailwind em props.
// Server Component preservado (import Link apenas). Itens de contato são texto
// puro (string[]) — não links (zero redesign). keys item.href / item.label.
export function FooterColumns({
  about,
  navGroups,
  contact,
  copyright,
  note,
}: FooterColumnsProps) {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 text-sm text-muted-foreground md:grid-cols-[2fr_1fr_1fr]">
          {/* Sobre */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">
              {about.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed">{about.description}</p>
          </div>

          {/* Links */}
          {navGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">
                {group.title}
              </h3>
              <ul className="mt-2 space-y-1 text-xs">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:text-foreground">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contato */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">
              {contact.title}
            </h3>
            <ul className="mt-2 space-y-1 text-xs">
              {contact.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-[11px] text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>{copyright}</p>
          <p>{note}</p>
        </div>
      </div>
    </footer>
  );
}
