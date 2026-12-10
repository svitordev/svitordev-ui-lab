// app/(site)/blog/[slug]/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { getPostBySlug, posts } from "@/lib/blog";
import { formatDateOnly } from "@/lib/format-date";

// Evolução 023 — metadata dinâmica pela mesma fonte de conteúdo da página
// (getPostBySlug — nenhuma fonte nova). Slug inexistente → notFound(),
// coerente com a página: sem metadata enganosa para 404.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Evolução 045 — post relacionados derivados da fonte existente
  // (posts — nenhum fonte nova, sem paginação artificial).
  const relatedPosts = posts.filter((p) => p.slug !== post.slug);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
      {/* Evolução 045 — Breadcrumbs (033): primeiro consumer real fora da demo. */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/blog">Blog</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{post.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Evolução 045 — semântica de artigo: article > header > time + h1 +
          excerpt (renderizado UMA única vez, aqui). Sem seção de conteúdo:
          a fonte não tem body (nenhuma seção vazia, nenhum body inventado). */}
      <article>
        <header>
          <time
            dateTime={post.date}
            className="text-[11px] uppercase tracking-wide text-muted-foreground"
          >
            {formatDateOnly(post.date)}
          </time>
          <h1 className="mt-1 mb-4 text-2xl font-semibold tracking-tight md:text-3xl">
            {post.title}
          </h1>
          <p className="text-sm text-muted-foreground">{post.excerpt}</p>

          {/* Evolução 045 — identidade editorial neutra da marca (Avatar 008):
              fallback tipográfico + rótulo institucional visível. Sem
              AvatarImage com src inventado, sem alegação de autor pessoal,
              sem rel="author"/itemProp/Schema.org (sem contrato na fonte). */}
          <div
            role="group"
            aria-label="Publicação Svitordev UI Lab"
            className="mt-6 flex items-center gap-3"
          >
            <Avatar className="size-8">
              <AvatarFallback>SL</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">Svitordev UI Lab</span>
          </div>
        </header>
      </article>

      {/* Evolução 045 — post relacionados: seção única adicional, derivada da
          fonte existente. Com 2 posts na fonte → exatamente 1 relacionado;
          escala naturalmente se a fonte crescer. */}
      {relatedPosts.length > 0 && (
        <section aria-labelledby="related-posts" className="mt-12">
          <h2
            id="related-posts"
            className="mb-4 text-lg font-semibold tracking-tight"
          >
            Posts relacionados
          </h2>
          <div className="space-y-4">
            {relatedPosts.map((related) => (
              <article
                key={related.slug}
                className="rounded-xl border bg-background p-4 shadow-sm"
              >
                <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                  {formatDateOnly(related.date)}
                </p>
                <h3 className="mt-1 text-base font-semibold">
                  <Link href={`/blog/${related.slug}`}>{related.title}</Link>
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {related.excerpt}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}