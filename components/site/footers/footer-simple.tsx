// components/site/footers/footer-simple.tsx

type FooterSimpleProps = {
  copyright: string;
  note: string;
};

// Evolução 040 — migrado para contrato data-driven (auditoria T1 aprovada).
// Conteúdo configurável via props; consumer dono dos dados (copy 1:1).
// Sem defaults internos escondendo hardcode. Estrutura (linha única, spacing,
// border, responsive, tokens, typography) permanece interna.
// Server Component preservado (zero imports). Copyright é string completa do
// consumer (sem new Date() interno — decisão da T1: consumer ownership).
export function FooterSimple({ copyright, note }: FooterSimpleProps) {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-[11px] text-muted-foreground md:flex-row">
        <p>{copyright}</p>
        <p>{note}</p>
      </div>
    </footer>
  );
}
