// app/(site)/layout.tsx
import type { ReactNode } from "react";
import { HeaderCentered } from "@/components/site/headers/header-centered";
import { FooterCta } from "@/components/site/footers/footer-cta";

const headerData = {
  brand: { prefix: "Sua", suffix: "Empresa" },
  navItems: [
    { href: "/", label: "Início" },
    { href: "/#services", label: "Serviços" },
    { href: "/#about", label: "Sobre" },
    { href: "/blog", label: "Blog" },
    { href: "/#contact", label: "Contato" },
  ],
};

// Evolução 040 — FooterCta data-driven: consumer dono dos dados (copy 1:1 do
// template hardcoded anterior). Destino da 026 (/#contact) preservado.
const footerCtaData = {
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

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <HeaderCentered brand={headerData.brand} navItems={headerData.navItems} />
      <main className="flex-1">{children}</main>
      <FooterCta {...footerCtaData} />
    </div>
  );
}
