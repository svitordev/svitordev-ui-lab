// components/site/footers/footer-cta.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
// Evolução 035 — trigger client leaf (Server Component permanece Server).
import { ConsentPreferencesTrigger } from "@/components/site/consent/consent-preferences";

type FooterCtaProps = {
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    action: { label: string; href: string };
  };
  copyright: string;
  note: string;
};

// Evolução 040 — migrado para contrato data-driven (auditoria T1 aprovada).
// Conteúdo configurável via props; consumer dono dos dados (copy 1:1).
// Sem defaults internos escondendo hardcode. Estrutura (CTA blocão, linha
// final, spacing, border, responsive, tokens) permanece interna.
// Server Component preservado — ConsentPreferencesTrigger continua client
// leaf isolado (DEC-012): integração estrutural interna, NÃO é prop.
// ArrowRight é ícone estrutural interno (lucide-react, dependência existente).
export function FooterCta({ cta, copyright, note }: FooterCtaProps) {
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-10">
        {/* CTA blocão */}
        <div className="mb-6 rounded-2xl border bg-background/90 p-4 shadow-sm md:flex md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {cta.eyebrow}
            </p>
            <h2 className="text-sm font-semibold md:text-base">{cta.title}</h2>
            <p className="text-xs text-muted-foreground">{cta.description}</p>
          </div>

          <Button size="sm" className="mt-3 md:mt-0" asChild>
            <Link href={cta.action.href}>
              {cta.action.label}
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* linha final */}
        <div className="flex flex-col items-center justify-between gap-2 border-t pt-4 text-[11px] text-muted-foreground md:flex-row">
          <p>{copyright}</p>
          <p>{note}</p>
          {/* Evolução 035 — reabertura das preferências de privacidade. */}
          <ConsentPreferencesTrigger />
        </div>
      </div>
    </footer>
  );
}
