/**
 * Verificação pós-build do diretório `dist/`.
 * Garante compatibilidade integral com Google Play Console, Android App Links,
 * Hub de Templates, Blog e identidade verbal do JuntaJunta.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const errors = [];

function mustExist(relPath) {
  const full = join(dist, relPath);
  if (!existsSync(full)) {
    errors.push(`Arquivo obrigatório ausente em dist/: ${relPath}`);
    return null;
  }
  return full;
}

// 1. Rotas históricas obrigatórias (Play Store & Deep Links) + novas rotas
const requiredFiles = [
  'index.html',
  'privacidade.html',
  'termos.html',
  'exclusao.html',
  't/index.html',
  '.well-known/assetlinks.json',
  '.nojekyll',
  'robots.txt',
  'templates.html',
  'blog.html',
  'sitemap-index.xml',
  'assets/css/style.css',
  'assets/js/main.js',
  'assets/img/juju-logo.png',
  'assets/img/juju-icon.png',
];

for (const file of requiredFiles) {
  mustExist(file);
}

// 2. Validar arquivos `.jujutpl` listados no catálogo
const catalog = JSON.parse(readFileSync(join(root, 'src/data/templates.json'), 'utf-8'));
for (const tpl of catalog.templates) {
  const rel = tpl.arquivoPath.replace(/^\.\//, '');
  mustExist(rel);
}

// 3. Validar geração de todos os artigos do blog em `dist/blog/<slug>.html`
const blogSrcFiles = readdirSync(join(root, 'src/content/blog')).filter((f) => f.endsWith('.md'));
for (const md of blogSrcFiles) {
  const slug = md.replace(/\.md$/, '');
  mustExist(`blog/${slug}.html`);
}

// 4. Validar preservação do deep link em `dist/t/index.html`
const tFile = join(dist, 't/index.html');
if (existsSync(tFile)) {
  const tHtml = readFileSync(tFile, 'utf-8');
  if (!tHtml.includes('window.location.hash')) {
    errors.push('dist/t/index.html perdeu a leitura local de window.location.hash');
  }
  if (!tHtml.includes('intent://template#Intent;') || !tHtml.includes('package=com.zosamurai.juntajunta;')) {
    errors.push('dist/t/index.html perdeu o redirecionamento Android Intent para com.zosamurai.juntajunta');
  }
}

// 5. Validar SEO básico e ausência de termos proibidos de planos nas páginas geradas
const forbiddenTerms = [
  /\bJuntaJunta\s+(Pro|Premium|Plus|VIP)\b/i,
  /\bplano\s+(Pro|Premium|Plus|VIP|Vitalício)\b/i,
  /\bassinatura\s+vitalícia\b/i,
  /\bversão\s+(Pro|Premium|Plus|VIP)\b/i,
];

const htmlPages = [
  'index.html',
  'privacidade.html',
  'termos.html',
  'exclusao.html',
  'templates.html',
  'blog.html',
  ...blogSrcFiles.map((f) => `blog/${f.replace(/\.md$/, '')}.html`),
];

for (const page of htmlPages) {
  const full = join(dist, page);
  if (!existsSync(full)) continue;
  const html = readFileSync(full, 'utf-8');
  if (!html.includes('<link rel="canonical"')) {
    errors.push(`${page}: falta <link rel="canonical">`);
  }
  if (!html.includes('property="og:title"')) {
    errors.push(`${page}: falta meta OpenGraph (og:title)`);
  }
  for (const pattern of forbiddenTerms) {
    if (pattern.test(html)) {
      errors.push(`${page}: contém termo proibido de plano (${pattern})`);
    }
  }
}

if (errors.length > 0) {
  console.error('❌ Falha na verificação de dist/:\n - ' + errors.join('\n - '));
  process.exit(1);
}

console.log(
  `✅ Verificação concluída: ${htmlPages.length} páginas HTML, ${catalog.templates.length} templates .jujutpl, App Links (.well-known/assetlinks.json), /t/index.html e sitemap-index.xml válidos.`,
);
