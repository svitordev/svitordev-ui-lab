// app/library/footers/page.tsx
import type { Metadata } from "next";
import { FooterSimple } from "@/components/site/footers/footer-simple";
import { FooterColumns } from "@/components/site/footers/footer-columns";
import { FooterCta } from "@/components/site/footers/footer-cta";

export const metadata: Metadata = {
  title: "Library · Footers",
  description: "Variações de rodapé para sites institucionais.",
};

// Evolução 040 — página convertida para consumer dono dos dados (padrão das
// heterogêneas pós-019: preview React.ReactNode). Copy 1:1 preservada.
// Os 3 Footers já data-driven (T2/T3/T4) — todos os previews usam dados locais.

// Evolução 040 (T4) — FooterSimple data-driven: consumer dono dos dados (copy 1:1).
const footerSimpleDemo = {
  copyright: "© 2026 Sua Empresa. Todos os direitos reservados.",
  note: "Este site pode ser adaptado para diferentes áreas de atuação.",
};

const footerColumnsDemo = {
  about: {
    title: "Sobre",
    description:
      "Use este espaço para uma breve descrição da empresa: área de atuação, principais serviços, valores e diferenciais no atendimento aos clientes.",
  },
  navGroups: [
    {
      title: "Navegação",
      links: [
        { href: "/", label: "Início" },
        { href: "/#services", label: "Serviços" },
        { href: "/blog", label: "Blog" },
        { href: "/#contact", label: "Contato" },
      ],
    },
  ],
  contact: {
    title: "Contato",
    items: [
      "WhatsApp: (00) 00000-0000",
      "E-mail: contato@suaempresa.com",
      "Cidade: Cidade / Estado",
    ],
  },
  copyright: "© 2026 Sua Empresa. Todos os direitos reservados.",
  note: "Este site pode ser adaptado para diferentes áreas: escritórios, clínicas, consultorias e outros negócios de serviços.",
};

// Evolução 040 (T3) — FooterCta data-driven: consumer dono dos dados (copy 1:1).
const footerCtaDemo = {
  cta: {
    eyebrow: "Pronto para o próximo passo?",
    title:
      "Entre em contato e veja qual solução faz mais sentido para a sua necessidade.",
    description:
      "Com algumas informações básicas, já é possível entender o seu cenário e indicar caminhos, prazos e formas de atendimento.",
    action: { label: "Falar com a equipe", href: "/#contact" },
  },
  copyright: "© 2026 Sua Empresa. Todos os direitos reservados.",
  note: "Este rodapé pode ser adaptado para escritórios, clínicas, consultorias e outros negócios de serviços.",
};

type FooterItem = {
  id: string;
  name: string;
  description: string;
  preview: React.ReactNode;
};

const footers: FooterItem[] = [
  {
    id: "footer-simple",
    name: "Footer simples",
    description:
      "Linha única com direitos reservados e uma frase complementar. Ideal para sites mais enxutos.",
    preview: <FooterSimple {...footerSimpleDemo} />,
  },
  {
    id: "footer-columns",
    name: "Footer em colunas",
    description:
      "Três colunas para sobre, navegação e contato. Ótimo para escritórios e empresas com mais informações fixas.",
    preview: <FooterColumns {...footerColumnsDemo} />,
  },
  {
    id: "footer-cta",
    name: "Footer com CTA",
    description:
      "Bloco de chamada para ação acima da linha de direitos reservados. Bom para incentivar contato direto.",
    preview: <FooterCta {...footerCtaDemo} />,
  },
];

export default function FootersLibraryPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Footers / Rodapés
          </h1>
          <p className="text-sm text-muted-foreground">
            Exemplos de rodapés prontos para reutilizar em sites institucionais.
            Basta ajustar textos, dados de contato e links para cada projeto.
          </p>
        </header>

        <section className="space-y-4">
          {footers.map(({ id, name, description, preview }) => (
            <div
              key={id}
              className="space-y-3 rounded-2xl border bg-muted/20 p-4 text-sm shadow-sm"
            >
              <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-base font-semibold">{name}</h2>
                  <p className="text-xs text-muted-foreground">
                    {description}
                  </p>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Componente: <code className="font-mono text-[10px]">{id}</code>
                </p>
              </div>

              {/* Preview */}
              <div className="overflow-hidden rounded-xl border bg-background">
                {preview}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
