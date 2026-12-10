import { test, expect } from '@playwright/test';
import { formatDateOnly } from '../lib/format-date';

test('home carrega com main, banner e um heading nivel 1', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
});

test('blog lista os posts existentes', async ({ page }) => {
  await page.goto('/blog');

  await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Por que sua empresa precisa de um site hoje' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Quando é hora de sair da planilha e ir para um sistema web' }),
  ).toBeVisible();
});

test('blog exibe post de slug valido', async ({ page }) => {
  await page.goto('/blog/por-que-sua-empresa-precisa-de-um-site-hoje');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Por que sua empresa precisa de um site hoje' }),
  ).toBeVisible();
});

test('blog retorna 404 para slug inexistente', async ({ page }) => {
  const response = await page.goto('/blog/slug-inexistente');

  expect(response?.status()).toBe(404);
});

// Evolução 045 — article layout: breadcrumbs, semântica de artigo, Avatar editorial, post relacionado.
test('blog article layout: breadcrumbs, artigo, avatar e relacionados', async ({ page }) => {
  await page.goto('/blog/por-que-sua-empresa-precisa-de-um-site-hoje');

  // Breadcrumbs (033): landmark nav com 3 níveis + aria-current no título.
  const breadcrumb = page.getByRole('navigation', { name: 'breadcrumb' });
  await expect(breadcrumb).toBeVisible();
  await expect(breadcrumb.getByRole('link', { name: 'Home' })).toBeVisible();
  await expect(breadcrumb.getByRole('link', { name: 'Blog' })).toBeVisible();
  // BreadcrumbPage renderiza <span aria-current="page"> (não é link).
  await expect(
    breadcrumb.getByRole('link', { name: 'Por que sua empresa precisa de um site hoje' }),
  ).not.toBeVisible();
  await expect(
    breadcrumb.locator('[aria-current="page"]'),
  ).toHaveText('Por que sua empresa precisa de um site hoje');

  // Semântica de artigo: article > header > time + h1.
  const article = page.getByRole('article').first();
  await expect(article).toBeVisible();
  await expect(article.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(article.locator('time')).toBeVisible();

  // Avatar editorial neutra (008): fallback "SL" + rótulo institucional visível.
  await expect(page.getByText('SL')).toBeVisible();
  await expect(page.getByText('Svitordev UI Lab')).toBeVisible();

  // Post relacionado: seção com h2 + link real ao outro post.
  await expect(page.getByRole('heading', { level: 2, name: 'Posts relacionados' })).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'Quando é hora de sair da planilha e ir para um sistema web' }),
  ).toBeVisible();

  // Zero overflow horizontal.
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('library redireciona para /library/headers', async ({ page }) => {
  await page.goto('/library');

  await expect(page).toHaveURL(/\/library\/headers$/);
});

test('library headers exibe a categoria com previews', async ({ page }) => {
  await page.goto('/library/headers');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Headers / Cabeçalhos' }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible();
});

test('library footers exibe a categoria com previews', async ({ page }) => {
  await page.goto('/library/footers');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Footers / Rodapés' }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { level: 2 }).first()).toBeVisible();
});

// Evolução 040 — os 3 Footers são data-driven via consumer (T2/T3/T4).
// Estes testes provam a lacuna real da auditoria T1: conteúdo vindo dos dados
// do consumer (copy específica, ordem, links reais). A cobertura de consent já
// existe (testes "consent:*", incluindo reabertura pelo footer) — não duplicada.
test('footers: FooterColumns renderiza a partir dos dados do consumer (library)', async ({ page }) => {
  await page.goto('/library/footers');

  // Escopo: preview do FooterColumns (entry "footer-columns").
  const columnsPreview = page
    .locator('div.overflow-hidden.rounded-xl.border.bg-background')
    .filter({ hasText: 'Navegação' })
    .first();

  // Conteúdo configurável vindo dos dados do consumer (copy 1:1 do template).
  await expect(columnsPreview.getByRole('heading', { name: 'Sobre' })).toBeVisible();
  await expect(
    columnsPreview.getByText(
      'Use este espaço para uma breve descrição da empresa: área de atuação, principais serviços, valores e diferenciais no atendimento aos clientes.',
    ),
  ).toBeVisible();

  // Grupo de navegação com ordem e links reais (destinos da 026 preservados).
  const navGroup = columnsPreview.locator('div').filter({ hasText: 'Navegação' }).first();
  const navLinks = navGroup.getByRole('link');
  await expect(navLinks).toHaveCount(4);
  await expect(navLinks.nth(0)).toHaveAttribute('href', '/');
  await expect(navLinks.nth(1)).toHaveAttribute('href', '/#services');
  await expect(navLinks.nth(2)).toHaveAttribute('href', '/blog');
  await expect(navLinks.nth(3)).toHaveAttribute('href', '/#contact');

  // Contato permanece texto puro (não links — zero redesign).
  await expect(columnsPreview.getByText('WhatsApp: (00) 00000-0000')).toBeVisible();
  await expect(columnsPreview.getByText('E-mail: contato@suaempresa.com')).toBeVisible();

  // Copyright e note vindos do consumer.
  await expect(
    columnsPreview.getByText('© 2026 Sua Empresa. Todos os direitos reservados.'),
  ).toBeVisible();
  await expect(
    columnsPreview.getByText(
      'Este site pode ser adaptado para diferentes áreas: escritórios, clínicas, consultorias e outros negócios de serviços.',
    ),
  ).toBeVisible();
});

test('footers: FooterCta renderiza a partir dos dados do consumer com consent trigger intacto', async ({ page }) => {
  await page.goto('/library/footers');

  // Escopo: preview do FooterCta (entry "footer-cta").
  const ctaPreview = page
    .locator('div.overflow-hidden.rounded-xl.border.bg-background')
    .filter({ hasText: 'Pronto para o próximo passo?' })
    .first();

  // Conteúdo configurável vindo dos dados do consumer (copy 1:1).
  await expect(ctaPreview.getByText('Pronto para o próximo passo?')).toBeVisible();
  await expect(
    ctaPreview.getByRole('heading', {
      name: 'Entre em contato e veja qual solução faz mais sentido para a sua necessidade.',
    }),
  ).toBeVisible();
  await expect(
    ctaPreview.getByText(
      'Com algumas informações básicas, já é possível entender o seu cenário e indicar caminhos, prazos e formas de atendimento.',
    ),
  ).toBeVisible();

  // CTA como link real (destino da 026 preservado).
  await expect(
    ctaPreview.getByRole('link', { name: /Falar com a equipe/ }),
  ).toHaveAttribute('href', '/#contact');

  // Consent trigger intacto (DEC-012): botão real presente no preview.
  await expect(
    ctaPreview.getByRole('button', { name: 'Preferências de privacidade' }),
  ).toBeVisible();

  // Copyright e note vindos do consumer.
  await expect(
    ctaPreview.getByText('© 2026 Sua Empresa. Todos os direitos reservados.'),
  ).toBeVisible();
  await expect(
    ctaPreview.getByText(
      'Este rodapé pode ser adaptado para escritórios, clínicas, consultorias e outros negócios de serviços.',
    ),
  ).toBeVisible();
});

test('footers: FooterSimple renderiza a partir dos dados do consumer (library)', async ({ page }) => {
  await page.goto('/library/footers');

  // Escopo: preview do FooterSimple (entry "footer-simple" — linha única).
  const simplePreview = page
    .locator('div.overflow-hidden.rounded-xl.border.bg-background')
    .filter({ hasText: 'Este site pode ser adaptado para diferentes áreas de atuação.' })
    .first();

  // Conteúdo configurável vindo dos dados do consumer (copy 1:1).
  await expect(
    simplePreview.getByText('© 2026 Sua Empresa. Todos os direitos reservados.'),
  ).toBeVisible();
  await expect(
    simplePreview.getByText('Este site pode ser adaptado para diferentes áreas de atuação.'),
  ).toBeVisible();
});

test('footers: regressao integrada — home, landing e library com zero overflow', async ({ page }) => {
  // Home: FooterCta real do layout (site) renderiza a partir dos dados do consumer.
  await page.goto('/');
  await expect(
    page.locator('footer').filter({ hasText: 'Pronto para o próximo passo?' }),
  ).toBeVisible();
  await expect(
    page.locator('footer').filter({ hasText: '© 2026 Sua Empresa. Todos os direitos reservados.' }),
  ).toBeVisible();

  // Landing: FooterColumns renderiza a partir dos dados do consumer.
  await page.goto('/library/landing');
  await expect(
    page.locator('footer').filter({ hasText: 'Navegação' }),
  ).toBeVisible();
  await expect(
    page.locator('footer').getByRole('link', { name: 'Serviços' }),
  ).toHaveAttribute('href', '/#services');

  // Library footers: os 3 previews renderizam sem overflow horizontal.
  await page.goto('/library/footers');
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});

test('navegacao home -> blog pelo header', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('banner').getByRole('link', { name: 'Blog', exact: true }).click();

  await expect(page).toHaveURL(/\/blog$/);
});

test('menu mobile do header basico abre pelo teclado e fecha com Escape devolvendo o foco', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'menu mobile existe apenas abaixo do breakpoint md');

  await page.goto('/library/headers');

  const button = page.locator('button[aria-expanded]').first();
  await expect(button).toBeVisible();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(button).toHaveAttribute('aria-label', 'Abrir menu');

  await button.focus();
  await page.keyboard.press('Enter');

  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(button).toHaveAttribute('aria-label', 'Fechar menu');

  const panelId = await button.getAttribute('aria-controls');
  expect(panelId).toBeTruthy();

  const panel = page.locator(`nav[id="${panelId}"]`);
  await expect(panel).toBeVisible();
  await expect(panel).toHaveAttribute('aria-label', 'Navegação principal');
  await expect(panel.getByRole('link', { name: 'Início' })).toBeVisible();
  await expect(panel.getByRole('link', { name: 'Contato' })).toBeVisible();

  await page.keyboard.press('Escape');

  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(button).toHaveAttribute('aria-label', 'Abrir menu');
  await expect(button).toBeFocused();
});

test('menu mobile do header com topbar abre pelo botao e fecha com clique fora', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'menu mobile existe apenas abaixo do breakpoint md');

  await seedConsentDecision(page); // clique fora em (20,600) cairia sobre o banner em mobile
  await page.goto('/library/headers');

  const button = page.locator('button[aria-expanded]').nth(1);
  await button.click();

  await expect(button).toHaveAttribute('aria-expanded', 'true');

  const panelId = await button.getAttribute('aria-controls');
  expect(panelId).toBeTruthy();

  const panel = page.locator(`nav[id="${panelId}"]`);
  await expect(panel).toBeVisible();
  await expect(panel.getByRole('link', { name: 'Blog' })).toBeVisible();

  await page.mouse.click(20, 600);

  await expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('header com topbar: conteudo renderizado a partir dos dados do consumer', async ({ page }) => {
  // Evolução 038 — lacuna real de cobertura: conteúdo dos previews vem dos dados passados
  // pelo consumer. Dual-project: asserts de visibilidade só para o que é visível nos dois
  // viewports; nav/nota podem estar ocultos em mobile (asserts por DOM/texto).
  await page.goto('/library/headers');

  // Escopo semântico pelo heading da variant (padrão 007/015) — sem acoplamento a classes.
  const preview = page
    .getByRole('heading', { name: 'Header com topbar' })
    .locator('xpath=ancestor::div[3]');

  // Marca em dois tons a partir dos dados (prefix + suffix), link real para /.
  const brand = preview.getByRole('link', { name: /Sua\s*Empresa/ });
  await expect(brand).toBeVisible();
  await expect(brand).toHaveAttribute('href', '/');

  // Topbar: telefone e e-mail vindos dos dados (sempre visíveis nos dois projects).
  await expect(preview.getByText('(00) 00000-0000')).toBeVisible();
  await expect(preview.getByText('contato@suaempresa.com')).toBeVisible();
  // Nota condicional do contrato (hidden md:inline — presente no DOM nos dois projects).
  await expect(
    preview.getByText('Atendimento em horário comercial ou conforme a política da empresa.'),
  ).toHaveCount(1);

  // Ordem dos nav items exatamente como os dados do consumer (DOM — vale mesmo com a
  // nav oculta em mobile).
  const hrefs = await preview
    .locator('nav[aria-label="Navegação principal"] a')
    .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual(['/', '/#services', '/#about', '/blog', '/#contact']);

  // Zero overflow horizontal nos dois viewports.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('header com dropdown: renderiza marca, nav landmark e trigger acessível', async ({ page }, testInfo) => {
  // Evolução 039 — lacuna real de cobertura: o novo Header data-driven com dropdown.
  // Escopo semântico pelo heading da variant (padrão 007/015/038) — sem acoplamento a classes.
  await page.goto('/library/headers');

  const preview = page
    .getByRole('heading', { name: 'Header com dropdown' })
    .locator('xpath=ancestor::div[3]');

  // Marca em dois tons a partir dos dados (prefix + suffix), link real para /.
  const brand = preview.getByRole('link', { name: /Sua\s*Empresa/ });
  await expect(brand).toBeVisible();
  await expect(brand).toHaveAttribute('href', '/');

  // Nav landmark com aria-label (QLT-007) e ordem dos nav items exatamente como os
  // dados do consumer (DOM — vale mesmo com a nav oculta em mobile).
  const nav = preview.locator('nav[aria-label="Navegação principal"]');
  const hrefs = await nav
    .locator('> a')
    .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual(['/', '/#services', '/#contact']);

  // Trigger do dropdown: button real com accessible name (label do grupo) e
  // semântica Radix (aria-expanded/aria-haspopup). data-slot distingue o trigger
  // do dropdown do botão do MobileNav (ambos têm aria-expanded no preview).
  // Visibilidade: a nav desktop (com o trigger) só existe >= md — em mobile o
  // trigger está no DOM mas oculto; asserts de visibilidade só no desktop.
  const trigger = preview.locator('[data-slot="dropdown-menu-trigger"]');
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
  await expect(trigger).toHaveText(/Recursos/);
  if (testInfo.project.name === 'desktop') {
    await expect(trigger).toBeVisible();
    // Validação semântica (QLT-T4-002): o landmark de navegação desktop é exposto
    // com o nome acessível e o trigger é um button real dentro dele.
    const desktopNav = preview.getByRole('navigation', { name: 'Navegação principal' });
    await expect(desktopNav).toBeVisible();
    const semanticTrigger = desktopNav.getByRole('button', { name: 'Recursos' });
    await expect(semanticTrigger).toBeVisible();
    await expect(semanticTrigger).toHaveAttribute('aria-expanded', 'false');
    await expect(semanticTrigger).toHaveAttribute('aria-haspopup', 'menu');
  }

  // Zero overflow horizontal nos dois viewports (QLT-T4-001 — estado fechado).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('header com dropdown: clique abre o menu, links corretos, Escape fecha e foco retorna', async ({ page }, testInfo) => {
  // Abertura/teclado só no desktop (nav visível apenas >= md; em mobile o destino
  // equivalente é coberto pelo teste de mobile abaixo).
  test.skip(testInfo.project.name !== 'desktop', 'dropdown desktop existe apenas no breakpoint md+');

  await seedConsentDecision(page); // banner fixed bottom cobriria o trigger em desktop
  await page.goto('/library/headers');

  const preview = page
    .getByRole('heading', { name: 'Header com dropdown' })
    .locator('xpath=ancestor::div[3]');
  // data-slot distingue o trigger do dropdown do botão do MobileNav (ambos têm
  // aria-expanded no preview — strict mode violado sem o distinguidor).
  const trigger = preview.locator('[data-slot="dropdown-menu-trigger"]');

  await trigger.click();

  // O conteúdo renderiza em PORTAL ao final do body (comportamento Radix) — o escopo
  // por ancestor do preview NÃO contém o menu aberto; usar getByRole global.
  // Comportamento Radix comprovado: o menu modal aplica aria-hidden="true" nos irmãos
  // do portal via hideOthers (o trigger fica aria-hidden enquanto o menu está aberto,
  // mas permanece no DOM) — o estado aberto é provado pelo menu visível (role=menu)
  // e o retorno do trigger é re-verificado após o Escape.
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();

  // Zero overflow horizontal com o dropdown ABERTO no portal (QLT-T4-001).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);

  // Label do grupo + items como links reais (asChild) com os destinos do consumer.
  await expect(menu.getByText('Recursos')).toBeVisible();
  const blogItem = menu.getByRole('menuitem', { name: 'Blog' });
  const sobreItem = menu.getByRole('menuitem', { name: 'Sobre' });
  await expect(blogItem).toBeVisible();
  await expect(sobreItem).toBeVisible();
  await expect(blogItem).toHaveAttribute('href', '/blog');
  await expect(sobreItem).toHaveAttribute('href', '/#about');

  // Escape fecha e o foco retorna ao trigger (herdados do Radix).
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(trigger).toBeFocused();

  // Teclado: Enter abre o menu e o roving focus do Radix navega entre os items
  // (asserções explícitas de foco — QLT-T4-002). Comportamento Radix comprovado:
  // ao abrir por Enter, o foco inicial fica no PRIMEIRO item (Blog); o primeiro
  // ArrowDown move para o segundo (Sobre) e o ArrowUp retorna ao primeiro.
  await trigger.focus();
  await page.keyboard.press('Enter');
  const menuAberto = page.getByRole('menu');
  await expect(menuAberto).toBeVisible();
  await expect(blogItem).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(sobreItem).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(blogItem).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menuAberto).toBeHidden();
});

test('header com dropdown: seleção de item navega para o destino real', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'dropdown desktop existe apenas no breakpoint md+');

  await seedConsentDecision(page); // banner fixed bottom cobriria o trigger em desktop
  await page.goto('/library/headers');

  const preview = page
    .getByRole('heading', { name: 'Header com dropdown' })
    .locator('xpath=ancestor::div[3]');
  await preview.locator('[data-slot="dropdown-menu-trigger"]').click();

  const menu = page.getByRole('menu');
  await menu.getByRole('menuitem', { name: 'Blog' }).click();

  await expect(page).toHaveURL(/\/blog$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();
});

test('header com dropdown: mobile apresenta os mesmos destinos como links flattened', async ({ page }, testInfo) => {
  // Estratégia mobile aprovada na T1: MobileNav intocado recebe
  // [...navItems, ...dropdown.items] — mesmos destinos, nenhuma informação perdida.
  test.skip(testInfo.project.name !== 'mobile', 'menu mobile existe apenas abaixo do breakpoint md');

  await seedConsentDecision(page); // banner fixed bottom cobriria o botão em mobile
  await page.goto('/library/headers');

  const preview = page
    .getByRole('heading', { name: 'Header com dropdown' })
    .locator('xpath=ancestor::div[3]');
  // aria-label distingue o botão do MobileNav do trigger do dropdown (que também
  // tem aria-expanded no preview — strict mode violado sem o distinguidor).
  // Armadilha comprovada: ao abrir, o MobileNav troca o aria-label para "Fechar menu"
  // (o locator por aria-label="Abrir menu" some da árvore) — re-localizar pelo
  // data-slot do Button após o clique.
  const button = preview.locator('button[aria-label="Abrir menu"]');
  await expect(button).toBeVisible();

  await button.click();
  const openButton = preview.locator('button[aria-label="Fechar menu"]');
  await expect(openButton).toHaveAttribute('aria-expanded', 'true');

  const panelId = await openButton.getAttribute('aria-controls');
  expect(panelId).toBeTruthy();
  const panel = page.locator(`nav[id="${panelId}"]`);
  await expect(panel).toBeVisible();

  // Ordem flattened exata: navItems depois dropdown.items (mesma ordem dos dados).
  const hrefs = await panel
    .locator('a')
    .evaluateAll((links) => links.map((a) => a.getAttribute('href')));
  expect(hrefs).toEqual(['/', '/#services', '/#contact', '/blog', '/#about']);

  // Zero overflow horizontal no estado mobile com o painel ABERTO (QLT-T4-001).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('review cards: rating exibe nome acessível com estrelas preenchidas', async ({ page }) => {
  await page.goto('/library/testimonials');

  const cardAna = page.locator('article').filter({ hasText: 'Ana Souza' });
  await expect(cardAna.getByLabel('5 de 5 estrelas')).toHaveCount(1);

  const cardRicardo = page.locator('article').filter({ hasText: 'Ricardo Almeida Albuquerque' });
  await expect(cardRicardo.getByLabel('4 de 5 estrelas')).toHaveCount(1);
});

test('review cards: avatar com src quebrado exibe o fallback', async ({ page }) => {
  await page.goto('/library/testimonials');

  const card = page.locator('article').filter({ hasText: 'Ricardo Almeida Albuquerque' });
  await expect(card.getByText('RA', { exact: true })).toBeVisible();
});

test('review cards: avatar com imagem válida carrega e fica visível', async ({ page }) => {
  await page.goto('/library/testimonials');

  const card = page.locator('article').filter({ hasText: 'Ana Souza' });
  const image = card.locator('[data-slot="avatar-image"]');
  await expect(image).toBeVisible();

  // alt="" torna a imagem decorativa; naturalWidth > 0 prova que ela carregou de fato.
  await expect
    .poll(async () =>
      image.evaluate((el) => (el as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
});

test('hero centralizada data-driven renderiza heading e CTAs como links reais', async ({ page }) => {
  await page.goto('/library/hero');

  // Escopo pela section própria da variante (ancestor::section[1] a partir do heading,
  // padrão consolidado). O filter por hasText casava um ancestral que também contém a
  // HeroPrimary — desde a 026 (CTAs como links) isso gerava ambiguidade em strict mode.
  const hero = page
    .getByRole('heading', {
      level: 1,
      name: 'Apresentamos sua empresa de forma clara, profissional e confiável.',
    })
    .locator('xpath=ancestor::section[1]');

  await expect(
    hero.getByRole('heading', {
      level: 1,
      name: 'Apresentamos sua empresa de forma clara, profissional e confiável.',
    }),
  ).toBeVisible();

  await expect(hero.getByRole('link', { name: 'Falar com a equipe' })).toHaveAttribute(
    'href',
    'mailto:contato@suaempresa.com',
  );
  await expect(hero.getByRole('link', { name: 'Ver conteúdos' })).toHaveAttribute(
    'href',
    '/blog',
  );
});

test('hero primary data-driven: contrato renderizado pelo consumer com variantes preservadas e zero overflow', async ({ page }) => {
  await page.goto('/library/hero');

  // Escopo pela section própria da variante (ancestor::section[1] a partir do heading —
  // padrão consolidado). Os textos abaixo são os dados do consumer
  // (app/library/hero/page.tsx), provando que o conteúdo chega por props.
  const hero = page
    .getByRole('heading', {
      level: 1,
      name: 'Apresente sua empresa com clareza, profissionalismo e confiança.',
    })
    .locator('xpath=ancestor::section[1]');

  await expect(
    hero.getByText('Site institucional · Empresas e profissionais'),
  ).toBeVisible();
  await expect(
    hero.getByRole('heading', {
      level: 1,
      name: 'Apresente sua empresa com clareza, profissionalismo e confiança.',
    }),
  ).toBeVisible();
  await expect(
    hero.getByText('Uma página inicial pensada para explicar quem você é'),
  ).toBeVisible();
  await expect(
    hero.getByText('Esse modelo funciona bem para escritórios'),
  ).toBeVisible();

  // CTAs vindos do consumer: links reais com os destinos da 026 e variantes distintas
  // (default sem borda; outline com borda — verificado por estilo computado).
  const defaultCta = hero.getByRole('link', { name: 'Ver serviços' });
  const outlineCta = hero.getByRole('link', { name: 'Falar com a equipe' });
  await expect(defaultCta).toHaveAttribute('href', '/#services');
  await expect(outlineCta).toHaveAttribute('href', '/#contact');
  expect(await defaultCta.evaluate((el) => getComputedStyle(el).borderTopWidth)).toBe(
    '0px',
  );
  expect(await outlineCta.evaluate((el) => getComputedStyle(el).borderTopWidth)).not.toBe(
    '0px',
  );

  // Rótulos do mock visual vindos do consumer. Exact: "página inicial" também aparece
  // como substring da descrição (getByText faz substring case-insensitive sem exact).
  await expect(hero.getByText('Página inicial', { exact: true })).toBeVisible();
  await expect(hero.getByText('Visualização', { exact: true })).toBeVisible();

  // Zero overflow horizontal (dual-project: desktop 1280×720 + mobile 375×667).
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('feature comparison: tabela semântica com headers, valores textuais e estados acessíveis', async ({ page }) => {
  await page.goto('/library/features');

  const table = page.getByRole('table');
  await expect(table).toBeVisible();

  // Cabeçalho semântico explícito + uma coluna por opção.
  await expect(table.getByRole('columnheader', { name: 'Recurso' })).toBeVisible();
  await expect(table.getByRole('columnheader', { name: 'Essencial' })).toBeVisible();
  await expect(table.getByRole('columnheader', { name: 'Profissional' })).toBeVisible();
  await expect(table.getByRole('columnheader', { name: 'Completo' })).toBeVisible();

  // Pelo menos um recurso com valor textual.
  const projectsRow = table.getByRole('row').filter({ hasText: 'Projetos ativos' });
  await expect(projectsRow.getByRole('rowheader', { name: 'Projetos ativos' })).toBeVisible();
  await expect(projectsRow.getByText('Ilimitado')).toBeVisible();

  // Estados booleanos acessíveis (ícone decorativo + texto sr-only).
  // exact: true — sem isso, "Incluído" também casaria com "Não incluído" (substring).
  const supportRow = table.getByRole('row').filter({ hasText: 'Suporte' });
  await expect(supportRow.getByText('Não incluído', { exact: true })).toHaveCount(1);
  await expect(supportRow.getByText('Incluído', { exact: true })).toHaveCount(2);

  // Valor ausente: representação própria, diferente de false.
  const reportsRow = table
    .getByRole('row')
    .filter({ has: page.getByRole('rowheader', { name: 'Relatórios', exact: true }) });
  await expect(reportsRow.getByText('Não informado', { exact: true })).toHaveCount(1);
});

test('reduced motion: hero media showcase permanece visivel sem animacao', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/library/hero');

  // Escopo pela variante específica (HeroMediaShowcase) — a página tem outras heroes.
  const heading = page.getByRole('heading', {
    level: 1,
    name: 'Veja seu negócio funcionando em um painel claro e objetivo.',
  });
  await expect(heading).toBeVisible();

  // Container animado (section do componente > container principal) — sob reduced motion
  // nenhuma animação deve executar; o conteúdo aparece direto no estado final.
  const container = heading.locator('xpath=ancestor::section[1]/div[1]');
  await expect(container).toBeVisible();
  await expect
    .poll(async () => container.evaluate((el) => getComputedStyle(el).animationName))
    .toBe('none');
});

test('contact forms: associacao label-campo com htmlFor/id, ids unicos e foco por label', async ({ page }) => {
  // Evolução 035 — o banner de consentimento (site-wide) adiciona inputs com id à
  // página; pré-semeia decisão salva para manter a contagem de ids dos 3 forms isolada.
  await seedConsentDecision(page);
  await page.goto('/library/contact');

  // Escopo semântico pelos headings das variants (ordem visual não é contrato do teste).
  const simple = page
    .getByRole('heading', { name: 'Fale com nossa equipe' })
    .locator('xpath=ancestor::section[1]');
  const split = page
    .getByRole('heading', { name: 'Conte um pouco sobre o que você precisa' })
    .locator('xpath=ancestor::section[1]');
  const details = page
    .getByRole('heading', { name: 'Canais de contato' })
    .locator('xpath=ancestor::section[1]');

  // QLT-008: as 10 associações label<->campo (label exato -> id esperado -> tag do campo).
  const associations = [
    { section: simple, label: 'Nome', id: 'contact-simple-name', tag: 'input' },
    { section: simple, label: 'E-mail', id: 'contact-simple-email', tag: 'input' },
    { section: simple, label: 'Assunto', id: 'contact-simple-subject', tag: 'input' },
    { section: simple, label: 'Mensagem', id: 'contact-simple-message', tag: 'textarea' },
    { section: split, label: 'Nome', id: 'contact-split-name', tag: 'input' },
    { section: split, label: 'E-mail ou WhatsApp', id: 'contact-split-contact', tag: 'input' },
    { section: split, label: 'Assunto', id: 'contact-split-subject', tag: 'input' },
    { section: split, label: 'Mensagem', id: 'contact-split-message', tag: 'textarea' },
    { section: details, label: 'Nome', id: 'contact-details-name', tag: 'input' },
    { section: details, label: 'Mensagem', id: 'contact-details-message', tag: 'textarea' },
  ];

  for (const { section, label, id, tag } of associations) {
    // O label aponta para o id esperado (htmlFor -> for no HTML).
    await expect(section.getByText(label, { exact: true })).toHaveAttribute('for', id);
    // O campo correspondente possui esse id e é a tag esperada.
    await expect(section.locator(`${tag}[id="${id}"]`)).toHaveCount(1);
    // Associated name real via label programático (getByLabel só resolve por associação).
    await expect(section.getByLabel(label, { exact: true })).toHaveCount(1);
  }

  // Foco nativo por label: 1 label representativo por variant.
  await simple.getByText('Nome', { exact: true }).click();
  await expect(simple.locator('input[id="contact-simple-name"]')).toBeFocused();

  await split.getByText('Nome', { exact: true }).click();
  await expect(split.locator('input[id="contact-split-name"]')).toBeFocused();

  await details.getByText('Nome', { exact: true }).click();
  await expect(details.locator('input[id="contact-details-name"]')).toBeFocused();

  // Ids de campo únicos na página (apenas input[id]/textarea[id] dos 3 forms de contact).
  const ids = await page.evaluate(() =>
    [...document.querySelectorAll('input[id], textarea[id]')].map((el) => el.id),
  );
  expect(ids).toHaveLength(10);
  expect(new Set(ids).size).toBe(10);
});

test('newsletter: success limpa o campo e mantem a live region acessivel', async ({ page }) => {
  await seedConsentDecision(page); // banner fixed bottom cobriria o botão em mobile
  await page.goto('/library/newsletter');

  const input = page.getByLabel('Seu e-mail');
  const button = page.getByRole('button', { name: 'Inscrever-se' });
  const status = page.getByRole('status');

  await input.fill('valido@exemplo.com');
  await button.click();

  // Janela de submitting: input e botão bloqueados, botão com o label de envio
  // (cobre na prática a prevenção de submit duplicado).
  await expect(input).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Enviando...' })).toBeDisabled();

  await expect(status).toContainText('Inscrição realizada com sucesso.');

  await expect(input).toHaveValue('');
  await expect(input).toBeEnabled();
  await expect(button).toBeEnabled();
  await expect(input).not.toHaveAttribute('aria-invalid');
});

test('newsletter: error preserva o valor, edicao limpa e retry conclui com success', async ({ page }) => {
  await seedConsentDecision(page); // banner fixed bottom cobriria o botão em mobile
  await page.goto('/library/newsletter');

  const input = page.getByLabel('Seu e-mail');
  const button = page.getByRole('button', { name: 'Inscrever-se' });
  const status = page.getByRole('status');

  await input.fill('erro@exemplo.com');
  await button.click();

  await expect(status).toContainText('Não foi possível concluir a inscrição.');
  await expect(input).toHaveValue('erro@exemplo.com');
  await expect(input).toHaveAttribute('aria-invalid', 'true');

  const describedBy = await input.getAttribute('aria-describedby');
  expect(describedBy).toBeTruthy();
  await expect(status).toHaveAttribute('id', describedBy!);

  // Correção: digitar novamente limpa o erro (volta para idle).
  await input.fill('valido@exemplo.com');
  await expect(status).toHaveText('');
  await expect(input).not.toHaveAttribute('aria-invalid');

  // Retry: novo submit conclui com success e limpa o campo.
  await button.click();
  await expect(status).toContainText('Inscrição realizada com sucesso.');
  await expect(input).toHaveValue('');
});

test('pricing: alterna periodo de cobranca e mantem CTAs reais', async ({ page }) => {
  await page.goto('/library/pricing');

  const group = page.getByRole('group', { name: 'Período de cobrança' });
  const monthly = group.getByRole('button', { name: 'Mensal' });
  const yearly = group.getByRole('button', { name: 'Anual' });

  // Estado inicial: mensal selecionado (default interno do componente).
  await expect(monthly).toHaveAttribute('aria-pressed', 'true');
  await expect(yearly).toHaveAttribute('aria-pressed', 'false');

  // Escopo semântico pelo heading do plano (nome vindo da demo data-driven).
  const plan = page
    .getByRole('heading', { name: 'Profissional', exact: true })
    .locator('xpath=ancestor::div[2]');

  await expect(plan.getByText('R$ 99/mês')).toBeVisible();

  // Alternar para anual: aria-pressed inverte e o preço exibido muda (dado, não só visual).
  await yearly.click();
  await expect(monthly).toHaveAttribute('aria-pressed', 'false');
  await expect(yearly).toHaveAttribute('aria-pressed', 'true');
  await expect(plan.getByText('R$ 990/ano')).toBeVisible();

  // Retornar para mensal: estado e preços restaurados.
  await monthly.click();
  await expect(monthly).toHaveAttribute('aria-pressed', 'true');
  await expect(yearly).toHaveAttribute('aria-pressed', 'false');
  await expect(plan.getByText('R$ 99/mês')).toBeVisible();

  // CTA é link real (convenção 001), não botão morto.
  await expect(plan.getByRole('link', { name: 'Falar com a equipe' })).toHaveAttribute(
    'href',
    'mailto:contato@suaempresa.com',
  );
});

test('faq: suporta comportamento single e collapsible', async ({ page }) => {
  await page.goto('/library/faq');

  // Contrato principal: Trigger buttons por accessible name (perguntas reais da demo).
  const first = page.getByRole('button', { name: 'Posso reutilizar estes componentes em outros projetos?' });
  const second = page.getByRole('button', { name: 'Os componentes funcionam bem em dispositivos móveis?' });
  const firstAnswer = page.getByText('Sim. Cada seção é independente e recebe o conteúdo por dados');
  const secondAnswer = page.getByText('Sim. As seções são pensadas para mobile primeiro');

  await expect(first).toHaveAttribute('aria-expanded', 'false');

  // Abrir o primeiro item.
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(firstAnswer).toBeVisible();

  // Associação aria-controls -> painel real, lida DEPOIS de abrir (montagem é decisão do Radix).
  const controls = await first.getAttribute('aria-controls');
  expect(controls).toBeTruthy();
  const panel = page.locator(`[id="${controls}"]`);
  await expect(panel).toHaveCount(1);
  await expect(panel).toContainText('Cada seção é independente');

  // Single: abrir o segundo fecha o primeiro.
  await second.click();
  await expect(second).toHaveAttribute('aria-expanded', 'true');
  await expect(first).toHaveAttribute('aria-expanded', 'false');
  await expect(secondAnswer).toBeVisible();
  await expect(firstAnswer).toBeHidden();

  // Collapsible: clicar novamente no item aberto o fecha.
  await second.click();
  await expect(second).toHaveAttribute('aria-expanded', 'false');
  await expect(secondAnswer).toBeHidden();
});

test('faq: suporta navegacao por teclado e reduced motion', async ({ page }) => {
  await page.goto('/library/faq');

  const first = page.getByRole('button', { name: 'Posso reutilizar estes componentes em outros projetos?' });
  const second = page.getByRole('button', { name: 'Os componentes funcionam bem em dispositivos móveis?' });
  const last = page.getByRole('button', { name: 'Como integro estas seções no meu projeto Next.js?' });

  await first.focus();
  await expect(first).toBeFocused();

  // Enter abre, Space fecha — comportamento nativo do Radix, sem handlers próprios.
  await page.keyboard.press('Enter');
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Space');
  await expect(first).toHaveAttribute('aria-expanded', 'false');

  // Navegação entre triggers fornecida pelo Radix (roving focus).
  await page.keyboard.press('ArrowDown');
  await expect(second).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(first).toBeFocused();
  await page.keyboard.press('End');
  await expect(last).toBeFocused();
  await page.keyboard.press('Home');
  await expect(first).toBeFocused();

  // Reduced motion: o estado visual continua mudando (apenas a transição é desligada).
  await page.emulateMedia({ reducedMotion: 'reduce' });

  const chevron = first.locator('svg');
  // Lê o estado de rotação real (Tailwind 4 pode aplicar rotate como propriedade própria).
  const readRotation = (el: Element) => {
    const s = getComputedStyle(el);
    return [s.transform, s.rotate, s.translate, s.scale].join('|');
  };
  const before = await chevron.evaluate(readRotation);
  await page.keyboard.press('Enter');
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText('Sim. Cada seção é independente e recebe o conteúdo por dados')).toBeVisible();
  const after = await chevron.evaluate(readRotation);
  expect(after).not.toBe(before);
});

test('library: paginas migradas seguem o padrao moderno', async ({ page }) => {
  const migrated = [
    { route: '/library/hero', h1: 'Hero / Destaques', firstId: 'hero-primary' },
    { route: '/library/about', h1: 'About / Sobre', firstId: 'about-simple' },
    { route: '/library/services', h1: 'Services / Serviços', firstId: 'services-grid-simple' },
    { route: '/library/testimonials', h1: 'Testimonials / Depoimentos', firstId: 'testimonials-grid' },
    { route: '/library/pricing', h1: 'Pricing / Planos', firstId: 'pricing-three-tiers' },
    { route: '/library/contact', h1: 'Contact / Contato', firstId: 'contact-simple' },
    { route: '/library/cta', h1: 'CTAs / Chamadas para ação', firstId: 'cta-simple' },
  ];

  for (const { route, h1, firstId } of migrated) {
    await page.goto(route);

    await expect(page.getByRole('heading', { level: 1, name: h1 })).toBeVisible();

    // Padrão moderno: label "Componente: <code>{id}</code>" da primeira entry.
    await expect(page.getByText('Componente:').first()).toBeVisible();
    await expect(page.locator('code').filter({ hasText: firstId })).toBeVisible();

    // Zero overflow horizontal em cada página migrada.
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth === document.documentElement.clientWidth,
      ),
    ).toBe(true);
  }
});

test('sticky cta bar: permanece presa ao fundo do scroll container durante scroll', async ({ page }) => {
  await page.goto('/library/cta');

  // Landmark complementary (aside), escopado pelo conteúdo da demo.
  const bar = page.getByRole('complementary').filter({ hasText: 'Pronto para usar no próximo projeto?' });
  await expect(bar).toBeVisible();

  // Configuração CSS: sticky bottom-0 (prova a configuração, não só a classe).
  const css = await bar.evaluate((el) => {
    const s = getComputedStyle(el);
    return { position: s.position, bottom: s.bottom };
  });
  expect(css.position).toBe('sticky');
  expect(css.bottom).toBe('0px');

  // Ancestral realmente rolável, identificado subindo o DOM (sem cadeia hardcodada).
  const scrollInfo = await bar.evaluate((el) => {
    const sc = (() => {
      let node = el.parentElement;
      while (node) {
        const oy = getComputedStyle(node).overflowY;
        if (oy === 'auto' || oy === 'scroll') return node;
        node = node.parentElement;
      }
      return null;
    })();
    return sc ? { scrollHeight: sc.scrollHeight, clientHeight: sc.clientHeight } : null;
  });
  expect(scrollInfo).not.toBeNull();
  expect(scrollInfo!.scrollHeight).toBeGreaterThan(scrollInfo!.clientHeight);

  // Geometria: bottom da barra vs bottom do scroll container (tolerância p/ border/rounding).
  const geometry = () =>
    bar.evaluate((el) => {
      let node = el.parentElement;
      while (node) {
        const oy = getComputedStyle(node).overflowY;
        if (oy === 'auto' || oy === 'scroll') break;
        node = node.parentElement;
      }
      const c = (node ?? document.documentElement).getBoundingClientRect();
      const a = el.getBoundingClientRect();
      return { containerBottom: c.bottom, asideBottom: a.bottom, asideTop: a.top };
    });

  // Estado A — posição inicial do scroll: barra já presa ao fundo do container.
  const before = await geometry();
  expect(Math.abs(before.containerBottom - before.asideBottom)).toBeLessThanOrEqual(2);

  // Estado B — scroll intermediário significativo (50%).
  await bar.evaluate((el) => {
    let node = el.parentElement;
    while (node) {
      const oy = getComputedStyle(node).overflowY;
      if (oy === 'auto' || oy === 'scroll') {
        node.scrollTop = Math.floor((node.scrollHeight - node.clientHeight) * 0.5);
        return;
      }
      node = node.parentElement;
    }
  });
  await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));

  const during = await geometry();
  expect(Math.abs(during.containerBottom - during.asideBottom)).toBeLessThanOrEqual(2);
  expect(during.asideTop).toBeLessThan(during.containerBottom); // barra visível, não só colapsada no fim

  // Links reais (convenção 001) — sem navegar para o mailto.
  await expect(bar.getByRole('link', { name: 'Explorar componentes' })).toHaveAttribute('href', '/library/headers');
  await expect(bar.getByRole('link', { name: 'Falar com a equipe' })).toHaveAttribute('href', 'mailto:contato@suaempresa.com');

  // Zero overflow horizontal.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('sticky column split: coluna sticky apenas em desktop, mobile em fluxo normal', async ({ page }, testInfo) => {
  await page.goto('/library/features');

  // Section do componente = section ancestral mais próxima do heading da demo;
  // a coluna sticky é o pai direto do heading (localização por conteúdo).
  const heading = page.getByRole('heading', { level: 2, name: 'Contexto sempre visível' });
  await expect(heading).toBeVisible();

  // Coluna sticky localizada de forma robusta: o pai direto do heading da demo.
  const info = await heading.evaluate((h) => {
    const column = h.parentElement!;
    let sc: HTMLElement | null = column.parentElement;
    while (sc) {
      const oy = getComputedStyle(sc).overflowY;
      if (oy === 'auto' || oy === 'scroll') break;
      sc = sc.parentElement;
    }
    if (!sc) return null;
    const s = getComputedStyle(column);
    return { position: s.position, top: s.top, scrollHeight: sc.scrollHeight, clientHeight: sc.clientHeight };
  });
  expect(info).not.toBeNull();

  // Scroll real no container da demo (obrigatório — sem scroll, o teste falha).
  expect(info!.scrollHeight).toBeGreaterThan(info!.clientHeight);

  // Geometria relativa ao scroll container (não coordenada absoluta de viewport).
  const measure = () =>
    heading.evaluate((h) => {
      const column = h.parentElement!;
      let sc: HTMLElement | null = column.parentElement;
      while (sc) {
        const oy = getComputedStyle(sc).overflowY;
        if (oy === 'auto' || oy === 'scroll') break;
        sc = sc.parentElement;
      }
      const c = (sc ?? document.documentElement).getBoundingClientRect();
      const a = column.getBoundingClientRect();
      return { deltaTop: Math.round(a.top - c.top), scrollTop: sc ? sc.scrollTop : 0 };
    });

  const scrollTo = (fraction: number) =>
    heading.evaluate((h, f) => {
      const column = h.parentElement!;
      let sc: HTMLElement | null = column.parentElement;
      while (sc) {
        const oy = getComputedStyle(sc).overflowY;
        if (oy === 'auto' || oy === 'scroll') break;
        sc = sc.parentElement;
      }
      if (sc) sc.scrollTop = Math.floor((sc.scrollHeight - sc.clientHeight) * f);
    }, fraction);

  const settle = () => page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())));

  if (testInfo.project.name === 'mobile') {
    // Mobile: lg:sticky não se aplica — coluna deve permanecer em fluxo normal.
    expect(info!.position).not.toBe('sticky');

    const before = await measure();
    await scrollTo(0.5);
    await settle();
    const after = await measure();

    // A coluna se move junto com o conteúdo (sticky não engatou).
    expect(Math.abs(after.deltaTop - before.deltaTop)).toBeGreaterThan(20);
  } else {
    // Desktop: configuração CSS comprovada (parte central do comportamento).
    expect(info!.position).toBe('sticky');
    expect(info!.top).toBe('32px');

    // Scroll intermediário: sticky engajado — deltaTop em relação ao scrollport ≈ top-8.
    await scrollTo(0.5);
    await settle();
    const mid = await measure();
    expect(Math.abs(mid.deltaTop - 32)).toBeLessThanOrEqual(2);

    // Boundary: rolando até o fim (conteúdo demo-only após a section), a coluna
    // deixa de ocupar o offset — o containing block terminou e ela foi empurrada.
    await scrollTo(1);
    await settle();
    const end = await measure();
    expect(Math.abs(end.deltaTop - 32)).toBeGreaterThan(20);
  }

  // Zero overflow horizontal.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('landing: compoe sections em uma pagina completa', async ({ page }) => {
  await page.goto('/library/landing');

  // Hero da landing (h1 por texto exato — o h1 do shell e o da landing coexistem).
  await expect(
    page.getByRole('heading', { level: 1, name: 'Organize sua operação e entregue uma experiência melhor aos seus clientes.' }),
  ).toBeVisible();

  // Ordem relativa das sections principais por heading único (bounding box, sem nth global).
  const headings = [
    'Empresas que confiam no nosso trabalho',
    'Números que mostram a operação',
    'Compare os recursos disponíveis em cada plano',
    'O que dizem os clientes',
    'Planos para cada fase do negócio',
    'Perguntas frequentes',
    'Pronto para simplificar sua operação?',
  ];
  const ys: number[] = [];
  for (const name of headings) {
    const heading = page.getByRole('heading', { level: 2, name });
    await expect(heading).toBeVisible();
    const box = await heading.boundingBox();
    expect(box).not.toBeNull();
    ys.push(box!.y);
  }
  for (let i = 1; i < ys.length; i++) {
    expect(ys[i]).toBeGreaterThan(ys[i - 1]);
  }

  // Sticky CTA (aside) e footer presentes — localizados por conteúdo, não por landmark global.
  await expect(page.getByRole('complementary')).toBeVisible();
  await expect(page.locator('footer').filter({ hasText: '©' })).toBeVisible();

  // Fragmentos LOCAIS (fragmento puro criado pelos dados da landing) precisam
  // resolver no DOM da própria página.
  for (const sel of ['#services', '#contact']) {
    const found = await page.evaluate((s) => document.querySelector(s) !== null, sel);
    expect(found, `âncora local ${sel} inexistente`).toBe(true);
  }
  await expect(page.getByRole('link', { name: 'Ver recursos' })).toHaveAttribute('href', '#services');
  await expect(page.getByRole('link', { name: 'Ver planos' })).toHaveAttribute('href', '#services');
  await expect(page.getByRole('link', { name: 'Começar com o Profissional' })).toHaveAttribute('href', '#contact');

  // Links root+fragment do footer (/#...) são navegação real para a home —
  // NÃO são validados contra o DOM atual (pathname importa; falso positivo corrigido).
  const rootFragments = await page.evaluate(() =>
    [...document.querySelectorAll('footer a')]
      .map((a) => a.getAttribute('href')!)
      .filter((h) => h.includes('#')),
  );
  expect(rootFragments.length).toBeGreaterThan(0);
  for (const href of rootFragments) {
    expect(href.startsWith('/')).toBe(true); // destino: outra rota (home), não âncora local
  }

  // Zero overflow horizontal.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('landing: mantem interacoes client funcionando em conjunto', async ({ page }) => {
  await page.goto('/library/landing');

  // Pricing — toggle Mensal/Anual (Client Component dentro da page Server).
  const group = page.getByRole('group', { name: 'Período de cobrança' });
  await expect(group.getByRole('button', { name: 'Mensal' })).toHaveAttribute('aria-pressed', 'true');
  await expect(group.getByRole('button', { name: 'Anual' })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByText('R$ 99/mês')).toBeVisible();

  await group.getByRole('button', { name: 'Anual' }).click();

  await expect(group.getByRole('button', { name: 'Anual' })).toHaveAttribute('aria-pressed', 'true');
  await expect(group.getByRole('button', { name: 'Mensal' })).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByText('R$ 990/ano')).toBeVisible();

  // FAQ — accordion (closed -> open), no mesmo page load.
  const trigger = page.getByRole('button', { name: 'Posso adaptar a plataforma ao meu negócio?' });
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');

  await trigger.click();

  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(
    page.getByText('Sim. A estrutura é configurável: você define serviços, horários e campos conforme a rotina do seu atendimento.'),
  ).toBeVisible();
});

test('metadata: paginas estaticas representativas com title e description proprios', async ({ page }) => {
  const routes = [
    { path: '/', title: 'Início | Svitordev UI Lab' },
    { path: '/blog', title: 'Blog | Svitordev UI Lab' },
    { path: '/library/landing', title: 'Library · Landing | Svitordev UI Lab' },
    { path: '/library/faq', title: 'Library · FAQ | Svitordev UI Lab' },
  ];

  for (const { path, title } of routes) {
    await page.goto(path);

    await expect(page).toHaveTitle(title);

    // O nome do site aparece uma única vez no title (sem duplicação do template).
    const occurrences = title.split('Svitordev UI Lab').length - 1;
    expect(occurrences, `title duplicado em ${path}`).toBe(1);

    // Meta description presente e não vazia.
    const description = await page.evaluate(
      () => document.querySelector('meta[name="description"]')?.getAttribute('content') ?? null,
    );
    expect(description, `description ausente em ${path}`).toBeTruthy();

    // Viewport padrão continua presente.
    await expect(
      page.locator('meta[name="viewport"]').first(),
    ).toHaveAttribute('content', /width=device-width/);
  }
});

test('metadata: blog dinamico usa title e description reais do post', async ({ page }) => {
  const slug = 'por-que-sua-empresa-precisa-de-um-site-hoje';
  await page.goto(`/blog/${slug}`);

  // generateMetadata: title = título real + template; description = excerpt real.
  await expect(page).toHaveTitle('Por que sua empresa precisa de um site hoje | Svitordev UI Lab');

  const description = await page.evaluate(
    () => document.querySelector('meta[name="description"]')?.getAttribute('content') ?? null,
  );
  expect(description).toBe(
    'Mesmo com redes sociais fortes, ter um site próprio aumenta a credibilidade e o controle da sua presença digital.',
  );

  // Slug inexistente → 404 sem metadata enganosa (sem title/excerpt do post real).
  const response = await page.goto('/blog/slug-inexistente-023');
  expect(response?.status()).toBe(404);

  const title404 = await page.title();
  expect(title404).not.toContain('Por que sua empresa precisa de um site hoje');
  const description404 = await page.evaluate(
    () => document.querySelector('meta[name="description"]')?.getAttribute('content') ?? null,
  );
  expect(description404).not.toBe(
    'Mesmo com redes sociais fortes, ter um site próprio aumenta a credibilidade e o controle da sua presença digital.',
  );
});

test('blog: datas date-only sao renderizadas sem deslocamento', async ({ page }) => {
  // Prova direta do helper puro (import relativo — a suíte não resolve alias tsconfig):
  // sem Date, sem Intl, sem timezone, sem locale — o resultado é determinístico
  // em qualquer ambiente (a formatação ocorre no Server Component).
  expect(formatDateOnly('2025-11-01')).toBe('01/11/2025');
  expect(formatDateOnly('2025-11-10')).toBe('10/11/2025');

  // E2E listagem — escopado pelo article do post (sem getByText global).
  await page.goto('/blog');
  const card = page
    .locator('article')
    .filter({ has: page.getByRole('link', { name: 'Por que sua empresa precisa de um site hoje' }) });
  await expect(card).toContainText('01/11/2025');

  // E2E detalhe — mesma data editorial cadastrada na fonte.
  await page.goto('/blog/por-que-sua-empresa-precisa-de-um-site-hoje');
  await expect(page.getByText('01/11/2025', { exact: true })).toBeVisible();
});

test('menu mobile do header basico abre e navega para a home pelo link do painel', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'menu mobile existe apenas abaixo do breakpoint md');

  await page.goto('/library/headers');

  // Escopo semântico pelo heading da variant (padrão dos testes das evoluções 007/015) —
  // sem depender de ordem global de button[aria-expanded] na página.
  // h2 → div interno → div flex → card (ancestor::div[3]).
  const preview = page
    .getByRole('heading', { name: 'Header básico' })
    .locator('xpath=ancestor::div[3]');

  const button = preview.locator('button[aria-expanded]');
  await expect(button).toBeVisible();
  await expect(button).toHaveAttribute('aria-expanded', 'false');

  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');

  const panelId = await button.getAttribute('aria-controls');
  expect(panelId).toBeTruthy();

  const panel = page.locator(`nav[id="${panelId}"]`);
  await expect(panel).toBeVisible();

  // Navegação real pelo painel aberto (critério da 025). O painel do HeaderBasic tem
  // Início/Serviços/Sobre/Contato (Blog pertence a outros headers) — 'Início' é o link
  // real para outra rota (/).
  await panel.getByRole('link', { name: 'Início' }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
});

test('library: rotas sem smoke proprio renderizam via shell com entry e zero overflow', async ({ page }) => {
  // Navegação real pela shell nav da Library até as duas categorias ainda sem smoke próprio.
  await page.goto('/library/headers');

  const shellNav = page.getByRole('navigation', { name: 'Navegação da biblioteca' });

  await shellNav.getByRole('link', { name: 'Logos' }).click();

  await expect(page).toHaveURL(/\/library\/logos$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Logos / Prova social' })).toBeVisible();
  await expect(page.getByText('Componente:').first()).toBeVisible();
  await expect(page.locator('code').filter({ hasText: 'logos-strip' })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);

  await shellNav.getByRole('link', { name: 'Stats' }).click();

  await expect(page).toHaveURL(/\/library\/stats$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Stats / Métricas' })).toBeVisible();
  await expect(page.getByText('Componente:').first()).toBeVisible();
  await expect(page.locator('code').filter({ hasText: 'stats-grid' })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('nenhuma rota representativa lanca page error durante render', async ({ page }) => {
  // Somente pageerror (exceções não capturadas — determinísticas). console.error fica
  // de fora deliberadamente: o dev server pode emitir mensagens irrelevantes (instável).
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  const routes = [
    '/',
    '/blog',
    '/blog/por-que-sua-empresa-precisa-de-um-site-hoje',
    '/library/logos',
    '/library/stats',
    '/library/landing',
  ];

  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), `status inesperado em ${route}`).toBe(200);
    expect(pageErrors, `pageerror em ${route}`).toEqual([]);
  }
});

test('destinos de CTAs e anchors seguem o contrato sem links mortos', async ({ page }) => {
  // Evolução 026 — lista explícita de contratos (inventário reauditorado), sem heurística
  // global de buttons: Buttons com comportamento Client legítimo (submit, toggle, menu)
  // não entram aqui; apenas os elementos navegacionais corrigidos.
  const contracts: Array<{ route: string; name: string; href: string }> = [
    { route: '/', name: 'Entrar em contato', href: '/#contact' }, // CtaSimple (home)
    { route: '/library/hero', name: 'Ver serviços', href: '/#services' }, // HeroPrimary
    { route: '/library/hero', name: 'Falar com a equipe', href: '/#contact' }, // HeroPrimary
    { route: '/library/hero', name: 'Quero conversar sobre um projeto', href: '/#contact' }, // HeroSteps
    { route: '/library/pricing', name: 'Conversar sobre um serviço sob medida', href: '/#contact' }, // PricingHighlight
    { route: '/library/pricing', name: 'Ver qual faz sentido para mim', href: '/#contact' }, // PricingSimpleCards
    { route: '/library/cta', name: 'Falar com a equipe', href: '/#contact' }, // CtaBanner
    { route: '/library/cta', name: 'Entrar em contato', href: '/#contact' }, // CtaSimple + CtaSplit
    { route: '/library/headers', name: 'Entrar em contato', href: '/#contact' }, // HeaderBasic
    { route: '/library/footers', name: 'Falar com a equipe', href: '/#contact' }, // FooterCta
  ];

  for (const contract of contracts) {
    await page.goto(contract.route);
    await expect(
      page.locator(`a[href="${contract.href}"]`, { hasText: contract.name }).first(),
      `link real ausente em ${contract.route}: ${contract.name}`,
    ).toBeVisible();
    await expect(page.locator('a[href="#"]'), `href="#" em ${contract.route}`).toHaveCount(0);
  }

  // Âncoras da home: alvos reais e únicos para /#services, /#about e /#contact.
  await page.goto('/');
  await expect(page.locator('[id="services"]')).toHaveCount(1);
  await expect(page.locator('[id="about"]')).toHaveCount(1);
  await expect(page.locator('[id="contact"]')).toHaveCount(1);
});

test('navegacao representativa da home: header para #services e CTA para #contact', async ({ page }, testInfo) => {
  await page.goto('/');

  // HeaderCentered (header da home): o link Serviços aponta para o alvo real da home.
  const servicesLink = page
    .getByRole('navigation', { name: 'Navegação principal' })
    .getByRole('link', { name: 'Serviços' });
  await expect(servicesLink).toHaveAttribute('href', '/#services');

  // Clique exercitado apenas no desktop (nav do HeaderCentered é visível nos dois
  // projects, mas o critério não deve depender de elemento que poderia ser oculto).
  if (testInfo.project.name === 'desktop') {
    await servicesLink.click();
    await expect(page).toHaveURL(/#services$/);
    await expect(page.locator('[id="services"]')).toHaveCount(1);
  }

  // CTA visível nos dois projects (CtaSimple da home) → /#contact.
  await page.getByRole('link', { name: 'Entrar em contato' }).first().click();
  await expect(page).toHaveURL(/^http:\/\/localhost:3000\/#contact$/);
  await expect(page.locator('[id="contact"]')).toHaveCount(1);
});

test('alerts: primitive renderiza variantes e semantica base', async ({ page }) => {
  await page.goto('/library/alerts');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Alerts / Feedback' }),
  ).toBeVisible();

  // Duas demos (default + destructive) com title/description textuais — o
  // significado é carregado pelo texto, não pela cor. Sem acoplamento a classes
  // internas da CVA: apenas data-slots, textos e semântica.
  await expect(page.locator('[data-slot="alert"]')).toHaveCount(2);
  await expect(page.locator('[data-slot="alert-title"]')).toHaveCount(2);
  await expect(page.locator('[data-slot="alert-description"]')).toHaveCount(2);
  await expect(page.getByText('Prazo de resposta')).toBeVisible();
  await expect(page.getByText('Falha no envio')).toBeVisible();

  // Contrato do primitive base: nenhuma live region é imposta automaticamente —
  // role/aria-live pertencem ao consumer. Escopo nas raízes do demo: asserts
  // globais casariam com overlays injetados pelo dev server fora do conteúdo.
  await expect(page.locator('[data-slot="alert"][role]')).toHaveCount(0);
  await expect(page.locator('[data-slot="alert"][aria-live]')).toHaveCount(0);

  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('contact forms: submit demonstrativo exibe Alert acessivel sem envio real', async ({ page }) => {
  await seedConsentDecision(page); // banner fixed bottom cobriria botões Enviar em mobile
  await page.goto('/library/contact');

  // Evidencia de ausencia de envio real: nenhum POST deve ocorrer durante os
  // submits e a pagina nao pode recarregar (flag sobrevive ao submit —
  // submit nativo com action/GET recarregaria a pagina e perderia a flag).
  const posts: string[] = [];
  page.on('request', (request) => {
    if (request.method() === 'POST') posts.push(request.url());
  });
  await page.evaluate(() => {
    (window as unknown as Record<string, boolean>).__goal028NoReload = true;
  });

  // Os 3 forms reais do QLT-004, escopados pelos headings das variants
  // (mesmo padrao do teste de associacao label-campo).
  const forms = [
    {
      heading: 'Fale com nossa equipe',
      button: 'Enviar mensagem',
      fields: {
        Nome: 'Maria Demo',
        'E-mail': 'maria@exemplo.com',
        Assunto: 'Orcamento',
        Mensagem: 'Mensagem de teste para o formulario centralizado.',
      },
    },
    {
      heading: 'Conte um pouco sobre o que você precisa',
      button: 'Enviar',
      fields: {
        Nome: 'Joao Demo',
        'E-mail ou WhatsApp': '(00) 90000-0000',
        Assunto: 'Atendimento',
        Mensagem: 'Mensagem de teste para o formulario split.',
      },
    },
    {
      heading: 'Canais de contato',
      button: 'Enviar mensagem',
      fields: {
        Nome: 'Ana Demo',
        Mensagem: 'Mensagem curta de teste.',
      },
    },
  ];

  for (const { heading, button, fields } of forms) {
    const section = page
      .getByRole('heading', { name: heading })
      .locator('xpath=ancestor::section[1]');

    for (const [label, value] of Object.entries(fields)) {
      await section.getByLabel(label, { exact: true }).fill(value);
    }
    await section.getByRole('button', { name: button }).click();

    // Feedback demonstrativo visivel, com live semantics fornecidas pelo consumer.
    const alert = section.locator('[data-slot="alert"]');
    await expect(alert).toHaveCount(1);
    await expect(alert).toHaveAttribute('role', 'status');
    await expect(alert).toHaveAttribute('aria-live', 'polite');
    await expect(alert.getByText('Demonstração concluída')).toBeVisible();
    await expect(
      alert.getByText('Este formulário funciona apenas como demonstração. Nenhum dado foi enviado.'),
    ).toBeVisible();

    // Campos preservados — nada foi apagado como se tivesse ocorrido envio real.
    for (const [label, value] of Object.entries(fields)) {
      await expect(section.getByLabel(label, { exact: true })).toHaveValue(value);
    }

    // Sem envio real: permanece na rota esperada.
    expect(page.url()).toContain('/library/contact');
  }

  expect(posts).toHaveLength(0);
  expect(
    await page.evaluate(
      () => (window as unknown as Record<string, boolean>).__goal028NoReload === true,
    ),
  ).toBe(true);

  // Edicao apos o feedback oculta o aviso demonstrativo (comportamento simples e consistente).
  const first = page
    .getByRole('heading', { name: 'Fale com nossa equipe' })
    .locator('xpath=ancestor::section[1]');
  await first.getByLabel('Assunto', { exact: true }).fill('Editando novamente');
  await expect(first.locator('[data-slot="alert"]')).toHaveCount(0);
});

test('tabs: primitive Radix com selecao por clique, teclado e paineis correspondentes', async ({ page }) => {
  await page.goto('/library/tabs');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Tabs / Abas' }),
  ).toBeVisible();

  // Semantica ARIA real do Radix (roles nativos, nao classes internas).
  await expect(page.getByRole('tablist')).toHaveCount(1);
  const tabGeral = page.getByRole('tab', { name: 'Visão geral' });
  const tabRecursos = page.getByRole('tab', { name: 'Recursos' });
  const tabDetalhes = page.getByRole('tab', { name: 'Detalhes' });
  await expect(tabGeral).toHaveCount(1);
  await expect(tabRecursos).toHaveCount(1);
  await expect(tabDetalhes).toHaveCount(1);

  // Estado inicial: primeira tab selecionada com o painel correspondente visivel.
  await expect(tabGeral).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByText('Resumo do conteúdo em destaque nesta área do template.')).toBeVisible();

  // Selecao por clique: painel acompanha a selecao.
  await tabRecursos.click();
  await expect(tabRecursos).toHaveAttribute('aria-selected', 'true');
  await expect(tabGeral).toHaveAttribute('aria-selected', 'false');
  await expect(page.getByText('Lista neutra de recursos disponíveis para o seu projeto.')).toBeVisible();

  // Associacao tab->panel real (aria-controls do Radix aponta para o painel visivel).
  const controls = await tabRecursos.getAttribute('aria-controls');
  expect(controls).toBeTruthy();
  await expect(page.locator(`[id="${controls}"]`)).toBeVisible();

  // Teclado (activation mode automatico do Radix: setas movem selecao e foco).
  // Foco ja esta em tabRecursos (clique); ArrowRight -> Detalhes.
  await page.keyboard.press('ArrowRight');
  await expect(tabDetalhes).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByText('Informações complementares, estáveis e independentes de dados.')).toBeVisible();

  // ArrowLeft -> volta para Recursos.
  await page.keyboard.press('ArrowLeft');
  await expect(tabRecursos).toHaveAttribute('aria-selected', 'true');

  // Home -> primeira tab; End -> ultima tab.
  await page.keyboard.press('Home');
  await expect(tabGeral).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(tabDetalhes).toHaveAttribute('aria-selected', 'true');

  // Foco acompanha a selecao via teclado (comportamento real do Radix, sem handlers manuais).
  await expect
    .poll(async () =>
      page.evaluate(() => document.activeElement?.getAttribute('aria-selected') === 'true'),
    )
    .toBe(true);

  // Zero overflow horizontal (mobile 375 + desktop 1280).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('tema: politica oficial dark-only com paleta unica aplicada em rotas representativas', async ({ page }) => {
  const routes = ['/', '/blog', '/library/landing', '/library/alerts', '/library/tabs'];

  for (const route of routes) {
    await page.goto(route);

    // Politica dark-only: o html nao carrega mais a classe .dark (nenhum mecanismo de tema).
    expect(
      await page.evaluate(() => !document.documentElement.classList.contains('dark')),
    ).toBe(true);

    // A paleta oficial unica esta aplicada no :root (sem bloco .dark sobrescrevendo).
    // Comparacao via resolucao de cor no navegador com tolerancia (valores computados sao normalizados).
    expect(
      await page.evaluate(() => {
        const parse = (v: string) => v.match(/[\d.]+/g)?.map(Number) ?? [];
        const el = document.createElement('div');
        document.body.appendChild(el);
        el.style.color = 'color-mix(in srgb, var(--background), white 0%)';
        const fromPalette = parse(getComputedStyle(el).color);
        el.style.color = 'color-mix(in srgb, oklch(0.145 0 0), white 0%)';
        const officialDark = parse(getComputedStyle(el).color);
        el.remove();
        return (
          fromPalette.length >= 3 &&
          officialDark.length >= 3 &&
          fromPalette
            .slice(0, 3)
            .every((v, i) => Math.abs(v - officialDark[i]) < 0.002)
        );
      }),
    ).toBe(true);

    // Render real: h1 ou main presente e zero overflow horizontal (mobile 375 + desktop 1280).
    expect(
      await page.evaluate(
        () => document.querySelector('h1') !== null || document.querySelector('main') !== null,
      ),
    ).toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
      ),
    ).toBe(true);
  }
});

test('hero steps: conteudo do componente vem dos dados do consumer (contrato)', async ({ page }) => {
  await page.goto('/library/hero');

  // Conteúdo provém dos dados passados pelo consumer (heroStepsDemo na página da Library) —
  // o componente não carrega hardcode próprio (Evolução 032).
  await expect(
    page.getByRole('heading', { name: 'Transformando ideia em sistema web em poucos passos.' }),
  ).toBeVisible();
  await expect(
    page.getByText('Nada de processos gigantes e burocráticos. Aqui você fala diretamente com o dev, sem intermediários, e acompanha o projeto de perto.'),
  ).toBeVisible();

  // Steps na ordem dos dados (bounding box, sem nth frágil — vale para desktop e mobile).
  const stepNames = ['1. Conversa rápida', '2. Proposta clara', '3. Entrega + suporte'];
  const ys: number[] = [];
  for (const name of stepNames) {
    const heading = page.getByRole('heading', { name });
    await expect(heading).toBeVisible();
    const box = await heading.boundingBox();
    expect(box).not.toBeNull();
    ys.push(box!.y);
  }
  for (let i = 1; i < ys.length; i++) {
    expect(ys[i]).toBeGreaterThan(ys[i - 1]);
  }

  // Descrições dos steps vêm do contrato (campo description de cada item).
  await expect(page.getByText('Você me explica o que precisa e o tipo de negócio que tem.')).toBeVisible();
  await expect(page.getByText('Resumo em texto o que vou fazer, prazos e valor, sem enrolação.')).toBeVisible();
  await expect(page.getByText('Implementação, ajustes finos e suporte para você usar no dia a dia.')).toBeVisible();

  // CTA real (convenção 001 — caminho interno → next/link), dados do consumer.
  await expect(page.getByRole('link', { name: 'Quero conversar sobre um projeto' })).toHaveAttribute('href', '/#contact');

  // Supporting text dos dados do consumer.
  await expect(
    page.getByText('Esses mesmos blocos você pode reaproveitar em qualquer landing comercial, trocando só o contexto e os textos.'),
  ).toBeVisible();

  // Zero overflow horizontal (mobile 375 + desktop 1280).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('hero steps: hierarquia de headings sem skip (principal h1 + steps h2)', async ({ page }) => {
  await page.goto('/library/hero');

  // QLT-011 (evidence: hero-steps pulava h1 → h3). O planejamento histórico sugeria
  // h1 → h3 no heading principal, mas a home compõe HeroSteps como primeira section e
  // o h1 do componente é o único h1 da página (testes da home o protegem). Correção
  // correta provada pelo código: steps sobem para h2 — hierarquia h1 → h2, sem skip.
  await expect(
    page.getByRole('heading', { level: 1, name: 'Transformando ideia em sistema web em poucos passos.' }),
  ).toBeVisible();

  // Steps no nível 2 — o skip h1 → h3 deixou de existir.
  for (const name of ['1. Conversa rápida', '2. Proposta clara', '3. Entrega + suporte']) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
  }

  // Conteúdo dos cards preservado (visual inalterado — apenas o nível semântico mudou).
  await expect(page.getByText('Você me explica o que precisa e o tipo de negócio que tem.')).toBeVisible();

  // CTA real (convenção 001).
  await expect(page.getByRole('link', { name: 'Quero conversar sobre um projeto' })).toHaveAttribute('href', '/#contact');

  // Zero overflow horizontal (mobile 375 + desktop 1280).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('breadcrumbs: landmark nav com accessible name e lista ordenada', async ({ page }) => {
  await page.goto('/library/breadcrumbs');

  // Landmark de navegacao com nome acessivel (padrao breadcrumb).
  const navs = page.getByRole('navigation', { name: 'breadcrumb' });
  await expect(navs).toHaveCount(2);

  // Listas ordenadas na arvore de acessibilidade (separadores decorativos nao contam).
  const firstList = navs.first().locator('ol');
  await expect(firstList).toBeVisible();
  await expect(firstList.getByRole('listitem')).toHaveCount(2);

  const secondList = navs.nth(1).locator('ol');
  await expect(secondList).toBeVisible();
  await expect(secondList.getByRole('listitem')).toHaveCount(3);

  // Ordem dos niveis no demo de 3 itens (asChild + next/link).
  const items = secondList.getByRole('listitem');
  await expect(items.nth(0)).toContainText('Library');
  await expect(items.nth(1)).toContainText('Blog');
  await expect(items.nth(2)).toContainText('Breadcrumbs');
});

test('breadcrumbs: links, aria-current=page e separador decorativo', async ({ page }) => {
  await page.goto('/library/breadcrumbs');

  // Links raiz presentes (exact evita substring — armadilha conhecida do getByText/getByRole).
  await expect(page.getByRole('link', { name: 'Library', exact: true })).toHaveCount(2);
  await expect(page.getByRole('link', { name: 'Blog', exact: true })).toHaveCount(1);

  // Pagina atual: span com aria-current=page (nao e link).
  const current = page.locator('[data-slot="breadcrumb-page"]');
  await expect(current).toHaveCount(2);
  await expect(current.first()).toHaveAttribute('aria-current', 'page');
  await expect(current.first()).not.toHaveAttribute('role', 'link');

  // Separadores decorativos: aria-hidden=true, fora da arvore de acessibilidade.
  const separators = page.locator('[data-slot="breadcrumb-separator"]');
  await expect(separators).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await expect(separators.nth(i)).toHaveAttribute('aria-hidden', 'true');
  }
});

test('breadcrumbs: teclado percorre os links com foco visivel', async ({ page }) => {
  await page.goto('/library/breadcrumbs');

  const firstLink = page.getByRole('link', { name: 'Library', exact: true }).first();
  await firstLink.focus();
  await expect(firstLink).toBeFocused();

  // Tab avanca para o proximo link focavel (pagina atual nao e link e separador esta fora da arvore).
  await page.keyboard.press('Tab');
  const nextLink = page.getByRole('link', { name: 'Library', exact: true }).nth(1);
  await expect(nextLink).toBeFocused();
  expect(await page.locator('*:focus-visible').count()).toBeGreaterThan(0);
});

test('breadcrumbs: demo sem overflow horizontal nos dois viewports', async ({ page }) => {
  await page.goto('/library/breadcrumbs');

  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('gallery: tabs reais alternam conjuntos com conteudo dos dados (teclado + zero overflow)', async ({ page }) => {
  await page.goto('/library/gallery');

  // Page header + heading da section (h1 pagina → h2 section → h3 cards).
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Projetos em destaque' })).toBeVisible();

  // Tablist com os 3 conjuntos do contrato (dados do consumer).
  await expect(page.getByRole('tablist')).toHaveCount(1);
  const tabA = page.getByRole('tab', { name: 'Conjunto A' });
  const tabB = page.getByRole('tab', { name: 'Conjunto B' });
  const tabC = page.getByRole('tab', { name: 'Conjunto C' });
  await expect(tabA).toBeVisible();
  await expect(tabB).toBeVisible();
  await expect(tabC).toBeVisible();

  // Estado inicial: primeira tab selecionada; painel mostra o conteudo do conjunto A.
  await expect(tabA).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('heading', { level: 3, name: 'Peça de destaque' })).toBeVisible();

  // Clique troca o conteudo ativo (painel inativo sai da arvore — Radix desmonta).
  await tabB.click();
  await expect(tabB).toHaveAttribute('aria-selected', 'true');
  await expect(tabA).toHaveAttribute('aria-selected', 'false');
  await expect(page.getByRole('heading', { level: 3, name: 'Outro conjunto, mesmos dados de contrato' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 3, name: 'Peça de destaque' })).toHaveCount(0);

  // Teclado no consumer: foco ja esta em tabB; ArrowRight -> Conjunto C selecionado
  // (cobertura completa de teclado do primitive ja existe no teste da 029).
  await page.keyboard.press('ArrowRight');
  await expect(tabC).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('heading', { level: 3, name: 'Item sem descrição' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 3, name: 'Outro conjunto, mesmos dados de contrato' })).toHaveCount(0);

  // Conteudo inativo nao aparece como ativo: apenas 1 painel visivel por vez.
  await expect(page.getByRole('tabpanel')).toHaveCount(1);

  // Zero overflow horizontal (mobile 375 + desktop 1280).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

// Evolução 035 — consent preferences (banner site-wide + persistência local).
// Sem helper global de localStorage: cada teste começa sem preferência (contexto novo
// por teste) e só grava storage quando o cenário exige (storage corrompido).

const CONSENT_KEY = 'svitordev:consent-preferences:v1';

const consentHeading = (page: import('@playwright/test').Page) =>
  page.getByRole('heading', { name: 'Preferências de privacidade' });

const readConsent = async (page: import('@playwright/test').Page) =>
  page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), CONSENT_KEY);

// Helper mínimo explícito (auditado na T1): só para testes existentes cuja UI é
// coberta pelo banner fixed bottom ou pela contagem global de ids. Não é aplicado
// automaticamente em todos os testes.
async function seedConsentDecision(page: import('@playwright/test').Page) {
  await page.addInitScript((key) => {
    localStorage.setItem(
      key,
      JSON.stringify({ version: 1, necessary: true, analytics: false, marketing: false }),
    );
  }, CONSENT_KEY);
}

test('consent: primeira visita mostra banner acessivel com acoes de mesmo peso', async ({ page }) => {
  await page.goto('/');

  // Banner não-modal: section com heading próprio (aria-labelledby), sem focus trap.
  await expect(consentHeading(page)).toBeVisible();
  await expect(
    page.getByText('Suas preferências são armazenadas localmente neste navegador.'),
  ).toBeVisible();

  // Aceitar e Recusar com o mesmo peso (anti-dark-pattern): ambos botões reais e ativos.
  const aceitar = page.getByRole('button', { name: 'Aceitar opcionais' });
  const recusar = page.getByRole('button', { name: 'Recusar opcionais' });
  await expect(aceitar).toBeVisible();
  await expect(aceitar).toBeEnabled();
  await expect(recusar).toBeVisible();
  await expect(recusar).toBeEnabled();

  // Teclado: painel Personalizar abre com Enter a partir do summary (details nativo).
  await page.getByText('Personalizar').focus();
  await page.keyboard.press('Enter');

  // Necessários: sempre ativo, disabled com explicação factual no próprio label.
  const necessary = page.getByRole('checkbox', { name: /^Necessários/ });
  await expect(necessary).toBeChecked();
  await expect(necessary).toBeDisabled();
  await expect(page.getByRole('checkbox', { name: /^Analytics/ })).toBeVisible();
});

test('consent: aceitar opcionais persiste no storage e reload mantem banner oculto', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Aceitar opcionais' }).click();
  await expect(consentHeading(page)).toBeHidden();

  const stored = await readConsent(page);
  expect(stored).toMatchObject({ version: 1, necessary: true, analytics: true, marketing: true });

  await page.reload();
  await expect(consentHeading(page)).toBeHidden();
});

test('consent: recusar opcionais salva analytics e marketing false com necessary true', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Recusar opcionais' }).click();
  await expect(consentHeading(page)).toBeHidden();

  const stored = await readConsent(page);
  expect(stored).toMatchObject({ version: 1, necessary: true, analytics: false, marketing: false });

  await page.reload();
  await expect(consentHeading(page)).toBeHidden();
});

test('consent: personalizar altera categoria por label e salvar persiste decisao', async ({ page }) => {
  await page.goto('/');

  await page.getByText('Personalizar').click();
  // Label real associado (htmlFor↔id): interação via label, não via CSS selector.
  await page.getByRole('checkbox', { name: /^Analytics/ }).check();

  // Em primeira visita, salvar fecha o banner (feedback visual — T1 §9); a live
  // region role=status pertence ao painel reaberto (teste da reabertura abaixo).
  await expect(page.getByRole('status')).toHaveCount(0);
  await page.getByRole('button', { name: 'Salvar preferências' }).click();
  await expect(consentHeading(page)).toBeHidden();

  const stored = await readConsent(page);
  expect(stored).toMatchObject({ version: 1, necessary: true, analytics: true, marketing: false });
});

test('consent: reabertura pelo footer carrega estado anterior e nova decisao sobrescreve', async ({ page }) => {
  await page.goto('/');

  // Decisão inicial: recusar tudo.
  await page.getByRole('button', { name: 'Recusar opcionais' }).click();
  await expect(consentHeading(page)).toBeHidden();

  // Reabertura por teclado no controle real do footer (botão com texto acessível).
  const trigger = page.getByRole('button', { name: 'Preferências de privacidade' });
  await expect(trigger).toBeVisible();
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(consentHeading(page)).toBeVisible();

  // Estado anterior carregado no painel: ambos os opcionais desmarcados.
  await page.getByText('Personalizar').click();
  await expect(page.getByRole('checkbox', { name: /^Analytics/ })).not.toBeChecked();
  await expect(page.getByRole('checkbox', { name: /^Marketing/ })).not.toBeChecked();

  // Nova decisão sobrescreve: marketing ligado, analytics continua desligado.
  await page.getByRole('checkbox', { name: /^Marketing/ }).check();
  await page.getByRole('button', { name: 'Salvar preferências' }).click();

  // Live region role=status só existe no painel após ação de save do usuário.
  await expect(page.getByRole('status')).toContainText('Preferências salvas neste navegador.');

  const stored = await readConsent(page);
  expect(stored).toMatchObject({ version: 1, necessary: true, analytics: false, marketing: true });
});

test('consent: storage corrompido e tratado como ausencia sem quebrar a pagina', async ({ page }) => {
  await page.goto('/');

  await page.evaluate(
    ([key]) => localStorage.setItem(key, '{json quebrado'),
    [CONSENT_KEY],
  );
  await page.reload();

  // Fail-safe: storage inválido = ausência → banner reaparece, página segue funcional.
  await expect(consentHeading(page)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Recusar opcionais' })).toBeEnabled();

  // Zero overflow horizontal nos dois viewports (banner fixed bottom, mobile 375 + desktop 1280).
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

// Evolução 036 — contratos data-driven de Services provados via consumers (roles reais,
// conteúdo específico dos consumers, sem asserts de classes Tailwind).

test('services: página da Library prova os dois contratos via consumer (headings, ordem, ícone, Split intacto, zero overflow)', async ({ page }) => {
  await page.goto('/library/services');

  await expect(page.getByRole('heading', { level: 1, name: 'Services / Serviços' })).toBeVisible();

  // Headings vindos dos dados dos consumers (contratos B e A).
  await expect(page.getByRole('heading', { level: 2, name: 'Como sua empresa ajuda os clientes' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Serviços que geram resultado para o seu negócio' })).toBeVisible();
  // SplitWithHighlight (ainda hardcoded — fora da 036) continua renderizando.
  await expect(page.getByRole('heading', { level: 2, name: 'Serviço principal para o seu dia a dia' })).toBeVisible();

  // Ordem dos items na árvore de acessibilidade: grid (3) primeiro, com ícones (3) depois.
  const h3s = page.getByRole('heading', { level: 3 });
  await expect(h3s).toHaveCount(6);
  await expect(h3s.nth(0)).toHaveText('Serviços principais');
  await expect(h3s.nth(1)).toHaveText('Atendimento personalizado');
  await expect(h3s.nth(2)).toHaveText('Suporte e acompanhamento');
  await expect(h3s.nth(3)).toHaveText('Atendimento especializado');
  await expect(h3s.nth(4)).toHaveText('Gestão e organização');
  await expect(h3s.nth(5)).toHaveText('Otimização de processos');

  // Ícones renderizados a partir dos dados do consumer (só o contrato A tem icon).
  // Escopo no preview do componente — a Library Shell injeta 1 svg próprio na página.
  const sectionA = page
    .getByRole('heading', { level: 2, name: 'Serviços que geram resultado para o seu negócio' })
    .locator('xpath=ancestor::section[1]');
  await expect(sectionA.locator('svg')).toHaveCount(3);

  // Zero overflow horizontal nos dois viewports.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('services: home mantém a copy real do contrato migrado (consumer dono dos dados)', async ({ page }) => {
  await page.goto('/');

  // Seção de services da home (escopo semântico pelo heading — mesmo padrão dos testes de contact).
  const section = page
    .getByRole('heading', { level: 2, name: 'Serviços que geram resultado para o seu negócio' })
    .locator('xpath=ancestor::section[1]');
  await expect(section).toBeVisible();
  await expect(
    section.getByText('O foco é facilitar a rotina, dar mais segurança nas decisões e melhorar a experiência de quem é atendido pela sua empresa.'),
  ).toBeVisible();

  // Os 3 cards originais da home, na ordem, com os 3 ícones (dados do consumer).
  const h3s = section.getByRole('heading', { level: 3 });
  await expect(h3s).toHaveCount(3);
  await expect(h3s.nth(0)).toHaveText('Atendimento especializado');
  await expect(h3s.nth(1)).toHaveText('Gestão e organização');
  await expect(h3s.nth(2)).toHaveText('Otimização de processos');
  await expect(section.locator('svg')).toHaveCount(3);

  // Zero overflow horizontal nos dois viewports.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

test('about: página da Library prova o contrato do AboutTimeline via consumer (ordem, copy, zero overflow)', async ({ page }) => {
  await page.goto('/library/about');

  await expect(page.getByRole('heading', { level: 1, name: 'About / Sobre' })).toBeVisible();

  // Ordem das entries na página (labels da shell): simple → split → timeline.
  await expect(page.getByRole('heading', { level: 2, name: 'About simples' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'About em duas colunas' })).toBeVisible();
  await expect(
    page.locator('xpath=//h2[contains(., "About simples")][following::h2[contains(., "Timeline / trajetória")]]'),
  ).toHaveCount(1);

  // Conteúdo do timeline vindo dos dados do consumer (contrato AboutTimelineProps).
  const section = page
    .getByRole('heading', { level: 2, name: 'Um pouco da nossa trajetória' })
    .locator('xpath=ancestor::section[1]');
  await expect(section).toBeVisible();
  await expect(
    section.getByText('Uma história construída ao lado de clientes que confiam no nosso trabalho e crescem junto conosco.'),
  ).toBeVisible();

  // Os 3 passos originais, na ordem editorial, com as descrições dos dados do consumer.
  const h3s = section.getByRole('heading', { level: 3 });
  await expect(h3s).toHaveCount(3);
  await expect(h3s.nth(0)).toHaveText('Início das atividades');
  await expect(h3s.nth(1)).toHaveText('Crescimento e consolidação');
  await expect(h3s.nth(2)).toHaveText('Atuação atual');
  await expect(
    section.getByText('Primeiros atendimentos, entendendo na prática as principais necessidades dos clientes e da área de atuação.'),
  ).toBeVisible();
  await expect(
    section.getByText('Ampliação da carteira de clientes, organização dos processos internos e aprofundamento em serviços especializados.'),
  ).toBeVisible();
  await expect(
    section.getByText('Atendimento focado em oferecer soluções personalizadas, com acompanhamento próximo e foco em resultados concretos para cada cliente.'),
  ).toBeVisible();
  await expect(
    section.getByText('Você pode adaptar os textos dessa linha do tempo para escritórios, clínicas, consultorias e outros tipos de empresas, mantendo a mesma estrutura visual.'),
  ).toBeVisible();

  // Zero overflow horizontal nos dois viewports.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);
});

// Evolução 041 — composition Pricing page (/library/pricing-page): 1 teste abrangente
// dual-project provando a integração (rota, Header/Footer presentes, ordem das
// sections, pricing principal, CTA com destino real, FAQ interativo, anchors com
// consumers reais, zero overflow, sem pageerror). NÃO duplica os testes profundos
// de Accordion/toggle/Header/Footer (cobertura própria já existe) — prova apenas
// composição/integração, conforme plano da T4.
test('pricing-page: composition integra header, pricing, faq, cta e footer na ordem aprovada', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/library/pricing-page');

  // Rota abre diretamente com metadata própria.
  await expect(page).toHaveTitle('Library · Pricing Page | Svitordev UI Lab');

  // Header presente (HeaderBasic data-driven pos-038) com nav local e action real.
  // O nav desktop do HeaderBasic é hidden abaixo de md (MobileNav assume no mobile) —
  // os destinos são provados por atributo (querySelectorAll), sem depender de
  // visibilidade/role por viewport. Names com { exact: true } para não colidir com
  // "Ver planos" (substring) nem com os links da shell.
  const headerHrefs = await page.evaluate(() =>
    [...document.querySelectorAll('header a')].map((a) => [a.textContent?.trim(), a.getAttribute('href')]),
  );
  expect(headerHrefs).toContainEqual(['Planos', '#pricing']);
  expect(headerHrefs).toContainEqual(['Dúvidas', '#faq']);
  expect(headerHrefs).toContainEqual(['Contato', '#contact']);
  expect(headerHrefs).toContainEqual(['Ver planos', '#pricing']);
  // Marca do header presente (link "SuaEmpresa" — prefix+suffix do HeaderBasic).
  await expect(page.getByRole('link', { name: 'SuaEmpresa' }).first()).toBeVisible();

  // Hero/intro (h1 da composition).
  await expect(
    page.getByRole('heading', { level: 1, name: 'Escolha o formato de atendimento ideal para o seu momento.' }),
  ).toBeVisible();

  // Ordem relativa das sections principais por heading único (bounding box).
  const headings = [
    'Planos para cada fase do negócio',
    'Compare os recursos disponíveis em cada plano',
    'Perguntas frequentes',
    'Pronto para simplificar sua operação?',
  ];
  const ys: number[] = [];
  for (const name of headings) {
    const heading = page.getByRole('heading', { level: 2, name });
    await expect(heading).toBeVisible();
    const box = await heading.boundingBox();
    expect(box).not.toBeNull();
    ys.push(box!.y);
  }
  for (let i = 1; i < ys.length; i++) {
    expect(ys[i]).toBeGreaterThan(ys[i - 1]);
  }

  // Pricing principal presente com planos/preços esperados (dados do consumer).
  await expect(page.getByText('R$ 99/mês')).toBeVisible();
  await expect(page.getByText('R$ 249/mês')).toBeVisible();
  await expect(page.getByText('R$ 499/mês')).toBeVisible();

  // CTA principal com destino real (protocolo + rota existente).
  await expect(page.getByRole('link', { name: 'Falar com um especialista' })).toHaveAttribute(
    'href',
    'mailto:contato@suaempresa.com',
  );
  await expect(page.getByRole('link', { name: 'Ver o blog' })).toHaveAttribute('href', '/blog');

  // FAQ funciona (interativo) — integração, sem re-testar o Accordion em profundidade.
  const trigger = page.getByRole('button', { name: 'Posso adaptar a plataforma ao meu negócio?' });
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');

  // Footer presente (FooterColumns data-driven 040).
  await expect(page.locator('footer').filter({ hasText: '©' })).toBeVisible();

  // Anchors usados existem no DOM (arquitetura fechada da T1: sem IDs mortos).
  for (const sel of ['#pricing', '#faq', '#contact']) {
    const found = await page.evaluate((s) => document.querySelector(s) !== null, sel);
    expect(found, `âncora local ${sel} inexistente`).toBe(true);
  }

  // Zero href="#" na página (destinos reais).
  const deadLinks = await page.evaluate(() =>
    [...document.querySelectorAll('a')].filter((a) => a.getAttribute('href') === '#').length,
  );
  expect(deadLinks).toBe(0);

  // Zero overflow horizontal.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);

  // Rota não gera pageerror (padrão atual da suíte).
  expect(pageErrors).toEqual([]);
});

// Evolução 042 — composition Contact page (/library/contact-page): 1 teste
// abrangente dual-project provando a integração (rota, metadata, Header com
// destinos por atributo, h1, ContactSplit com submit demonstrativo → Alert
// role="status", CTA com destinos reais, Footer, ordem das sections por
// bounding box, âncora #contact nativa, link da shell, zero overflow, sem
// pageerror). NÃO duplica os testes profundos dos forms de contato (cobertura
// própria já existe) — prova apenas composição/integração, conforme plano T4.
test('contact-page: composition integra header, hero, contact split, cta e footer na ordem aprovada', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/library/contact-page');

  // Rota abre diretamente com metadata própria.
  await expect(page).toHaveTitle('Library · Contact Page | Svitordev UI Lab');

  // Header presente (HeaderBasic data-driven pos-038) com nav local e action real.
  // O nav desktop do HeaderBasic é hidden abaixo de md (MobileNav assume no mobile) —
  // os destinos são provados por atributo (querySelectorAll), sem depender de
  // visibilidade/role por viewport.
  const headerHrefs = await page.evaluate(() =>
    [...document.querySelectorAll('header a')].map((a) => [a.textContent?.trim(), a.getAttribute('href')]),
  );
  expect(headerHrefs).toContainEqual(['Contato', '#contact']);
  expect(headerHrefs).toContainEqual(['Falar com a equipe', '#contact']);
  // Marca do header presente (link "SuaEmpresa" — prefix+suffix do HeaderBasic).
  await expect(page.getByRole('link', { name: 'SuaEmpresa' }).first()).toBeVisible();

  // Link da shell da Library para a nova rota presente (integração T3).
  const shellHrefs = await page.evaluate(() =>
    [...document.querySelectorAll('nav[aria-label="Navegação da biblioteca"] a')].map((a) => [
      a.textContent?.trim(),
      a.getAttribute('href'),
    ]),
  );
  expect(shellHrefs).toContainEqual(['Contact Page', '/library/contact-page']);
  // Showcase "Contacts" preservado (não substituído pela composition).
  expect(shellHrefs).toContainEqual(['Contacts', '/library/contact']);

  // Hero/intro (h1 da composition).
  await expect(
    page.getByRole('heading', { level: 1, name: 'Fale com a equipe e conte o que o seu negócio precisa.' }),
  ).toBeVisible();

  // Ordem COMPLETA da composition (AC-1): Header da composition → Hero (h1 da
  // composition) → ContactSplit (h2) → CtaSplitActions (h2) → Footer —
  // coordenadas verticais absolutas no documento (getBoundingClientRect().top
  // + window.scrollY), ordem estritamente crescente em desktop e mobile.
  // ATENÇÃO: a shell da Library também renderiza header/h1 (título da
  // biblioteca) — os seletores devem mirar os elementos da COMPOSITION:
  // header que contém a marca "SuaEmpresa" e o h1 com o texto da hero.
  const docYs = await page.evaluate(() => {
    const absTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
    const header = [...document.querySelectorAll('header')].find((h) =>
      h.textContent?.includes('SuaEmpresa'),
    );
    const h1 = [...document.querySelectorAll('h1')].find((h) =>
      h.textContent?.includes('Fale com a equipe e conte o que o seu negócio precisa.'),
    );
    const h2s = [...document.querySelectorAll('h2')];
    const contactHeading = h2s.find((h) => h.textContent?.includes('Conte um pouco sobre o que você precisa'));
    const ctaHeading = h2s.find((h) => h.textContent?.includes('Prefere contato direto?'));
    const footer = document.querySelector('footer');
    return {
      header: header ? absTop(header) : null,
      h1: h1 ? absTop(h1) : null,
      contact: contactHeading ? absTop(contactHeading) : null,
      cta: ctaHeading ? absTop(ctaHeading) : null,
      footer: footer ? absTop(footer) : null,
    };
  });
  expect(docYs.header).not.toBeNull();
  expect(docYs.h1).not.toBeNull();
  expect(docYs.contact).not.toBeNull();
  expect(docYs.cta).not.toBeNull();
  expect(docYs.footer).not.toBeNull();
  const order = [docYs.header!, docYs.h1!, docYs.contact!, docYs.cta!, docYs.footer!];
  for (let i = 1; i < order.length; i++) {
    expect(order[i]).toBeGreaterThan(order[i - 1]);
  }

  // ContactSplit (028) presente: formulário com 4 campos e submit demonstrativo.
  await expect(page.getByLabel('Nome')).toBeVisible();
  await expect(page.getByLabel('E-mail ou WhatsApp')).toBeVisible();
  await expect(page.getByLabel('Assunto')).toBeVisible();
  await expect(page.getByLabel('Mensagem')).toBeVisible();
  await page.getByRole('button', { name: 'Enviar' }).click();
  await expect(page.getByRole('status')).toContainText('Demonstração concluída');

  // Âncora #contact é NATIVA do ContactSplit (sem wrapper duplicado na page).
  const contactSections = await page.evaluate(() => document.querySelectorAll('#contact').length);
  expect(contactSections).toBe(1);

  // Todas as âncoras locais usadas resolvem (AC-1): todo a[href^="#"] tem
  // alvo existente no DOM (sem IDs mortos — arquitetura fechada da T1).
  const deadAnchors = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute('href') as string)
      .filter((href) => href.length > 1 && document.getElementById(href.slice(1)) === null),
  );
  expect(deadAnchors).toEqual([]);

  // CTA final com destinos reais (protocolo + rota existente).
  await expect(page.getByRole('link', { name: 'Falar com um especialista' })).toHaveAttribute(
    'href',
    'mailto:contato@suaempresa.com',
  );
  await expect(page.getByRole('link', { name: 'Ver o blog' }).first()).toHaveAttribute('href', '/blog');

  // Footer presente (FooterColumns data-driven 040).
  await expect(page.locator('footer').filter({ hasText: '©' })).toBeVisible();

  // Zero href="#" na página (destinos reais).
  const deadLinks = await page.evaluate(() =>
    [...document.querySelectorAll('a')].filter((a) => a.getAttribute('href') === '#').length,
  );
  expect(deadLinks).toBe(0);

  // Zero overflow horizontal.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);

  // Rota não gera pageerror (padrão atual da suíte).
  expect(pageErrors).toEqual([]);
});

// Evolução 043 — composition About page (/library/about-page): 1 teste
// abrangente dual-project provando a integração (rota, metadata, Header com
// destinos por atributo, shell com "About Page" + "Abouts" preservado, h1,
// ordem COMPLETA da composition por coordenadas verticais absolutas,
// AboutTimeline + StatsGrid com dados do consumer, wrapper #about único,
// todas as âncoras resolvem, CTA com destinos reais, footer, zero
// overflow, sem pageerror). NÃO duplica os testes profundos de AboutTimeline
// (cobertura própria já existe) — prova apenas composição/integração.
test('about-page: composition integra header, hero, timeline, stats, cta e footer na ordem aprovada', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/library/about-page');

  // Rota abre diretamente com metadata própria.
  await expect(page).toHaveTitle('Library · About Page | Svitordev UI Lab');

  // Header presente (HeaderBasic data-driven pos-038) com nav local e action real.
  // O nav desktop do HeaderBasic é hidden abaixo de md (MobileNav assume no mobile) —
  // os destinos são provados por atributo (querySelectorAll), sem depender de
  // visibilidade/role por viewport. ESCOPO: apenas o <header> da composition
  // (o que contém a marca "SuaEmpresa") — o header da LibraryShell não é
  // misturado. Valida TODOS os destinos de navItems + action do headerData
  // em app/library/about-page/page.tsx.
  const headerHrefs = await page.evaluate(() => {
    const header = [...document.querySelectorAll('header')].find((h) =>
      h.textContent?.includes('SuaEmpresa'),
    );
    return header
      ? [...header.querySelectorAll('a')].map((a) => [a.textContent?.trim(), a.getAttribute('href')])
      : [];
  });
  expect(headerHrefs).toContainEqual(['Sobre', '#about']);
  expect(headerHrefs).toContainEqual(['Falar com a equipe', '#about']);
  // Marca do header presente (link "SuaEmpresa" — prefix+suffix do HeaderBasic).
  await expect(page.getByRole('link', { name: 'SuaEmpresa' }).first()).toBeVisible();

  // Link da shell da Library para a nova rota presente (integração T3).
  const shellHrefs = await page.evaluate(() =>
    [...document.querySelectorAll('nav[aria-label="Navegação da biblioteca"] a')].map((a) => [
      a.textContent?.trim(),
      a.getAttribute('href'),
    ]),
  );
  expect(shellHrefs).toContainEqual(['About Page', '/library/about-page']);
  // Showcase "Abouts" preservado (não substituído pela composition).
  expect(shellHrefs).toContainEqual(['Abouts', '/library/about']);

  // Hero/intro (h1 da composition).
  await expect(
    page.getByRole('heading', { level: 1, name: 'Conheça a história e os números por trás do nosso trabalho.' }),
  ).toBeVisible();

  // Ordem COMPLETA da composition: Header da composition → Hero (h1 da
  // composition) → AboutTimeline (h2) → StatsGrid (h2) → CtaSplitActions
  // (h2) → Footer — coordenadas verticais absolutas no documento
  // (getBoundingClientRect().top + window.scrollY), ordem estritamente
  // crescente em desktop e mobile. ATENÇÃO: a shell da Library também
  // renderiza header/h1 (título da biblioteca) — os seletores miram os
  // elementos da COMPOSITION: header que contém a marca "SuaEmpresa" e o h1
  // com o texto da hero.
  const docYs = await page.evaluate(() => {
    const absTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
    const header = [...document.querySelectorAll('header')].find((h) =>
      h.textContent?.includes('SuaEmpresa'),
    );
    const h1 = [...document.querySelectorAll('h1')].find((h) =>
      h.textContent?.includes('Conheça a história e os números por trás do nosso trabalho.'),
    );
    const h2s = [...document.querySelectorAll('h2')];
    const timelineHeading = h2s.find((h) => h.textContent?.includes('Um pouco da nossa trajetória'));
    const statsHeading = h2s.find((h) => h.textContent?.includes('Resultados que falam pelo nosso trabalho'));
    const ctaHeading = h2s.find((h) => h.textContent?.includes('Quer saber como podemos ajudar o seu negócio?'));
    // Footer da COMPOSITION (contém "©" do copyright) — consistente com o
    // filtro de header/h1/h2 e com a asserção de visibilidade do footer.
    const footer = [...document.querySelectorAll('footer')].find((f) => f.textContent?.includes('©'));
    return {
      header: header ? absTop(header) : null,
      h1: h1 ? absTop(h1) : null,
      timeline: timelineHeading ? absTop(timelineHeading) : null,
      stats: statsHeading ? absTop(statsHeading) : null,
      cta: ctaHeading ? absTop(ctaHeading) : null,
      footer: footer ? absTop(footer) : null,
    };
  });
  expect(docYs.header).not.toBeNull();
  expect(docYs.h1).not.toBeNull();
  expect(docYs.timeline).not.toBeNull();
  expect(docYs.stats).not.toBeNull();
  expect(docYs.cta).not.toBeNull();
  expect(docYs.footer).not.toBeNull();
  const order = [docYs.header!, docYs.h1!, docYs.timeline!, docYs.stats!, docYs.cta!, docYs.footer!];
  for (let i = 1; i < order.length; i++) {
    expect(order[i]).toBeGreaterThan(order[i - 1]);
  }

  // AboutTimeline (037) presente com TODOS os dados do consumer
  // (aboutTimelineData em app/library/about-page/page.tsx): 3 headings h3 +
  // supportingText. Leve — não duplica os testes profundos do showcase.
  await expect(page.getByRole('heading', { level: 3, name: 'Início das atividades' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 3, name: 'Crescimento e consolidação' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 3, name: 'Atuação atual' })).toBeVisible();
  await expect(page.getByText('Você pode adaptar os textos dessa linha do tempo')).toBeVisible();

  // StatsGrid (005) presente com TODOS os 4 valores de métricas do consumer
  // (statsData em app/library/about-page/page.tsx). Leve — não duplica o
  // teste profundo do showcase /library/stats.
  await expect(page.getByText('120+')).toBeVisible();
  await expect(page.getByText('Clientes atendidos')).toBeVisible();
  await expect(page.getByText('8', { exact: true })).toBeVisible();
  await expect(page.getByText('Anos de atuação')).toBeVisible();
  await expect(page.getByText('98%')).toBeVisible();
  await expect(page.getByText('Satisfação')).toBeVisible();
  await expect(page.getByText('15', { exact: true })).toBeVisible();
  await expect(page.getByText('Especialidades')).toBeVisible();

  // Wrapper #about é o ÚNICO na rota (nenhum component About/Stats renderiza ID).
  const aboutSections = await page.evaluate(() => document.querySelectorAll('#about').length);
  expect(aboutSections).toBe(1);

  // Todas as âncoras locais usadas resolvem: todo a[href^="#"] tem alvo
  // existente no DOM (sem IDs mortos — arquitetura fechada da T1).
  const deadAnchors = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute('href') as string)
      .filter((href) => href.length > 1 && document.getElementById(href.slice(1)) === null),
  );
  expect(deadAnchors).toEqual([]);

  // CTA final com destinos reais (protocolo + rota existente). ESCOPO: as
  // asserções miram a section do CtaSplitActions (ancestral <section> do h2
  // da CTA) — sem .first() global, validando visibilidade + href exato
  // dentro do próprio CTA.
  const ctaSection = page
    .getByRole('heading', { level: 2, name: 'Quer saber como podemos ajudar o seu negócio?' })
    .locator('xpath=ancestor::section[1]');
  await expect(ctaSection.getByRole('link', { name: 'Falar com um especialista' })).toBeVisible();
  await expect(ctaSection.getByRole('link', { name: 'Falar com um especialista' })).toHaveAttribute(
    'href',
    'mailto:contato@suaempresa.com',
  );
  await expect(ctaSection.getByRole('link', { name: 'Ver o blog' })).toBeVisible();
  await expect(ctaSection.getByRole('link', { name: 'Ver o blog' })).toHaveAttribute('href', '/blog');

  // Footer presente (FooterColumns data-driven 040).
  await expect(page.locator('footer').filter({ hasText: '©' })).toBeVisible();

  // Zero href="#" na página (destinos reais).
  const deadLinks = await page.evaluate(() =>
    [...document.querySelectorAll('a')].filter((a) => a.getAttribute('href') === '#').length,
  );
  expect(deadLinks).toBe(0);

  // Zero overflow horizontal.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);

  // Rota não gera pageerror (padrão atual da suíte).
  expect(pageErrors).toEqual([]);
});

// Evolução 044 — composition Services page (/library/services-page): 1 teste
// abrangente dual-project provando a integração (rota, metadata, Header com
// destinos por atributo, shell com "Services Page" + "Services" preservado,
// h1, ordem COMPLETA da composition por coordenadas verticais absolutas,
// ServicesGridSimple + ServicesWithIcons + GalleryTabs + TestimonialsRatingCards
// + FaqAccordion com dados do consumer, wrapper #services único, todas as
// âncoras resolvem, CTA com destinos reais, footer, zero overflow, sem
// pageerror). NÃO duplica os testes profundos dos showcases (services,
// gallery, testimonials, faq) — prova apenas composição/integração.
test('services-page: composition integra header, hero, services, gallery, testimonials, faq, cta e footer na ordem aprovada', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto('/library/services-page');

  // Rota abre diretamente com metadata própria.
  await expect(page).toHaveTitle('Library · Services Page | Svitordev UI Lab');

  // Header presente (HeaderBasic data-driven pos-038) com nav local e action real.
  // O nav desktop do HeaderBasic é hidden abaixo de md (MobileNav assume no mobile) —
  // os destinos são provados por atributo (querySelectorAll), sem depender de
  // visibilidade/role por viewport. ESCOPO: apenas o <header> da composition
  // (o que contém a marca "SuaEmpresa") — o header da LibraryShell não é
  // misturado. Valida TODOS os destinos de navItems + action do headerData
  // em app/library/services-page/page.tsx.
  const headerHrefs = await page.evaluate(() => {
    const header = [...document.querySelectorAll('header')].find((h) =>
      h.textContent?.includes('SuaEmpresa'),
    );
    return header
      ? [...header.querySelectorAll('a')].map((a) => [a.textContent?.trim(), a.getAttribute('href')])
      : [];
  });
  expect(headerHrefs).toContainEqual(['Serviços', '#services']);
  expect(headerHrefs).toContainEqual(['Solicitar orçamento', '#services']);
  // TODOS os destinos de headerData validados por atributo: href da marca
  // ("/" — prefix+suffix do HeaderBasic) + navItems + action.
  expect(headerHrefs).toContainEqual(['SuaEmpresa', '/']);
  // Marca do header presente (link "SuaEmpresa" — prefix+suffix do HeaderBasic),
  // ESCOPO: dentro do <header> da composition (sem .first() global).
  const compositionHeader = page.locator('header').filter({ hasText: 'SuaEmpresa' });
  await expect(compositionHeader.getByRole('link', { name: 'SuaEmpresa' })).toBeVisible();

  // Link da shell da Library para a nova rota presente (integração T3).
  const shellHrefs = await page.evaluate(() =>
    [...document.querySelectorAll('nav[aria-label="Navegação da biblioteca"] a')].map((a) => [
      a.textContent?.trim(),
      a.getAttribute('href'),
    ]),
  );
  expect(shellHrefs).toContainEqual(['Services Page', '/library/services-page']);
  // Showcase "Services" preservado (não substituído pela composition).
  expect(shellHrefs).toContainEqual(['Services', '/library/services']);

  // Hero/intro (h1 da composition).
  await expect(
    page.getByRole('heading', { level: 1, name: 'Soluções completas para o crescimento do seu negócio.' }),
  ).toBeVisible();

  // Ordem COMPLETA da composition: Header da composition → Hero (h1 da
  // composition) → ServicesGridSimple (h2) → ServicesWithIcons (h2) →
  // GalleryTabs (h2) → TestimonialsRatingCards (h2) → FaqAccordion (h2) →
  // CtaSplitActions (h2) → Footer — coordenadas verticais absolutas no
  // documento (getBoundingClientRect().top + window.scrollY), ordem
  // estritamente crescente em desktop e mobile. ATENÇÃO: a shell da Library
  // também renderiza header/h1 (título da biblioteca) — os seletores miram
  // os elementos da COMPOSITION: header que contém a marca "SuaEmpresa" e o
  // h1 com o texto da hero.
  const docYs = await page.evaluate(() => {
    const absTop = (el: Element) => el.getBoundingClientRect().top + window.scrollY;
    const header = [...document.querySelectorAll('header')].find((h) =>
      h.textContent?.includes('SuaEmpresa'),
    );
    const h1 = [...document.querySelectorAll('h1')].find((h) =>
      h.textContent?.includes('Soluções completas para o crescimento do seu negócio.'),
    );
    const h2s = [...document.querySelectorAll('h2')];
    const gridHeading = h2s.find((h) => h.textContent?.includes('Como sua empresa ajuda os clientes'));
    const iconsHeading = h2s.find((h) => h.textContent?.includes('Serviços que geram resultado para o seu negócio'));
    const galleryHeading = h2s.find((h) => h.textContent?.includes('Conheça alguns dos nossos trabalhos'));
    const testimonialsHeading = h2s.find((h) => h.textContent?.includes('O que os clientes dizem, em estrelas.'));
    const faqHeading = h2s.find((h) => h.textContent?.includes('Perguntas frequentes'));
    const ctaHeading = h2s.find((h) => h.textContent?.includes('Quer saber como podemos ajudar o seu negócio?'));
    // Footer da COMPOSITION (contém "©" do copyright) — consistente com o
    // filtro de header/h1/h2 e com a asserção de visibilidade do footer.
    const footer = [...document.querySelectorAll('footer')].find((f) => f.textContent?.includes('©'));
    return {
      header: header ? absTop(header) : null,
      h1: h1 ? absTop(h1) : null,
      grid: gridHeading ? absTop(gridHeading) : null,
      icons: iconsHeading ? absTop(iconsHeading) : null,
      gallery: galleryHeading ? absTop(galleryHeading) : null,
      testimonials: testimonialsHeading ? absTop(testimonialsHeading) : null,
      faq: faqHeading ? absTop(faqHeading) : null,
      cta: ctaHeading ? absTop(ctaHeading) : null,
      footer: footer ? absTop(footer) : null,
    };
  });
  expect(docYs.header).not.toBeNull();
  expect(docYs.h1).not.toBeNull();
  expect(docYs.grid).not.toBeNull();
  expect(docYs.icons).not.toBeNull();
  expect(docYs.gallery).not.toBeNull();
  expect(docYs.testimonials).not.toBeNull();
  expect(docYs.faq).not.toBeNull();
  expect(docYs.cta).not.toBeNull();
  expect(docYs.footer).not.toBeNull();
  const order = [
    docYs.header!,
    docYs.h1!,
    docYs.grid!,
    docYs.icons!,
    docYs.gallery!,
    docYs.testimonials!,
    docYs.faq!,
    docYs.cta!,
    docYs.footer!,
  ];
  for (let i = 1; i < order.length; i++) {
    expect(order[i]).toBeGreaterThan(order[i - 1]);
  }

  // ServicesGridSimple (036) presente com os dados do consumer
  // (servicesGridSimpleData em app/library/services-page/page.tsx). Leve —
  // não duplica os testes profundos do showcase /library/services.
  await expect(page.getByRole('heading', { name: 'Serviços principais' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Atendimento personalizado' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Suporte e acompanhamento' })).toBeVisible();

  // ServicesWithIcons (036) presente com os dados do consumer
  // (servicesWithIconsData em app/library/services-page/page.tsx).
  await expect(page.getByRole('heading', { name: 'Atendimento especializado' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Gestão e organização' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Otimização de processos' })).toBeVisible();

  // GalleryTabs (034) presente com as abas do consumer (gallerySets). O
  // primitive Tabs é uncontrolled (defaultValue = primeiro conjunto) — só o
  // conteúdo da aba ativa é visível. Transição REAL provada nos dois lados:
  // antes do clique o conteúdo do Conjunto B NÃO está visível; após clicar
  // em "Conjunto B" o conteúdo dele aparece E o do Conjunto A some.
  await expect(page.getByRole('tab', { name: 'Conjunto A' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Conjunto B' })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Conjunto C' })).toBeVisible();
  await expect(page.getByText('Peça de destaque')).toBeVisible();
  await expect(page.getByText('Outro conjunto, mesmos dados de contrato')).toBeHidden();
  await page.getByRole('tab', { name: 'Conjunto B' }).click();
  await expect(page.getByText('Outro conjunto, mesmos dados de contrato')).toBeVisible();
  await expect(page.getByText('Peça de destaque')).toBeHidden();

  // TestimonialsRatingCards presente com os dados do consumer
  // (testimonialsItems em app/library/services-page/page.tsx): quotes
  // reais, autores, cargos e fallbacks de avatar.
  await expect(
    page.getByText('“Resumo direto: organizou a rotina e melhorou o atendimento.”'),
  ).toBeVisible();
  await expect(
    page.getByText('“A implantação foi tranquila, o time acompanhou cada etapa com clareza, e o resultado apareceu já nas primeiras semanas de uso no dia a dia da equipe.”'),
  ).toBeVisible();
  await expect(page.getByText('“Suporte atencioso do começo ao fim do projeto.”')).toBeVisible();
  await expect(page.getByText('Ana Souza')).toBeVisible();
  await expect(page.getByText('Consultora')).toBeVisible();
  await expect(page.getByText('Ricardo Almeida Albuquerque')).toBeVisible();
  await expect(page.getByText('Diretor de Operações')).toBeVisible();
  await expect(page.getByText('Beatriz Lima')).toBeVisible();
  await expect(page.getByText('RA', { exact: true })).toBeVisible();
  await expect(page.getByText('BL', { exact: true })).toBeVisible();

  // FaqAccordion presente com as perguntas do consumer (faqData). A
  // expansibilidade REAL é provada nos dois estados: antes do clique o
  // botão está com aria-expanded="false" e a resposta oculta; após o
  // clique aria-expanded="true" e a resposta visível.
  const firstFaqButton = page.getByRole('button', { name: 'Como funciona o atendimento inicial?' });
  await expect(firstFaqButton).toBeVisible();
  await expect(firstFaqButton).toHaveAttribute('aria-expanded', 'false');
  await expect(
    page.getByText('Fazemos uma conversa diagnóstico para entender as suas necessidades e propor o formato de atendimento mais adequado.'),
  ).toBeHidden();
  await expect(page.getByRole('button', { name: 'Os serviços podem ser personalizados?' })).toBeVisible();
  await firstFaqButton.click();
  await expect(firstFaqButton).toHaveAttribute('aria-expanded', 'true');
  await expect(
    page.getByText('Fazemos uma conversa diagnóstico para entender as suas necessidades e propor o formato de atendimento mais adequado.'),
  ).toBeVisible();

  // Wrapper #services é o ÚNICO na rota (nenhum component Services/Gallery/
  // Testimonials/FAQ renderiza ID nativo).
  const servicesSections = await page.evaluate(() => document.querySelectorAll('#services').length);
  expect(servicesSections).toBe(1);

  // Todas as âncoras locais usadas resolvem: todo a[href^="#"] tem alvo
  // existente no DOM (sem IDs mortos — arquitetura fechada da T1).
  const deadAnchors = await page.evaluate(() =>
    [...document.querySelectorAll('a[href^="#"]')]
      .map((a) => a.getAttribute('href') as string)
      .filter((href) => href.length > 1 && document.getElementById(href.slice(1)) === null),
  );
  expect(deadAnchors).toEqual([]);

  // CTA final com destinos reais (protocolo + rota existente). ESCOPO: as
  // asserções miram a section do CtaSplitActions (ancestral <section> do h2
  // da CTA) — sem .first() global, validando visibilidade + href exato
  // dentro do próprio CTA.
  const ctaSection = page
    .getByRole('heading', { level: 2, name: 'Quer saber como podemos ajudar o seu negócio?' })
    .locator('xpath=ancestor::section[1]');
  await expect(ctaSection.getByRole('link', { name: 'Falar com um especialista' })).toBeVisible();
  await expect(ctaSection.getByRole('link', { name: 'Falar com um especialista' })).toHaveAttribute(
    'href',
    'mailto:contato@suaempresa.com',
  );
  await expect(ctaSection.getByRole('link', { name: 'Ver o blog' })).toBeVisible();
  await expect(ctaSection.getByRole('link', { name: 'Ver o blog' })).toHaveAttribute('href', '/blog');

  // Footer presente (FooterColumns data-driven 040).
  await expect(page.locator('footer').filter({ hasText: '©' })).toBeVisible();

  // Zero href="#" na página (destinos reais).
  const deadLinks = await page.evaluate(() =>
    [...document.querySelectorAll('a')].filter((a) => a.getAttribute('href') === '#').length,
  );
  expect(deadLinks).toBe(0);

  // Zero overflow horizontal.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth === document.documentElement.clientWidth,
    ),
  ).toBe(true);

  // Rota não gera pageerror (padrão atual da suíte).
  expect(pageErrors).toEqual([]);
});
