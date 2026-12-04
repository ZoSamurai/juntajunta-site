/**
 * Catálogo oficial de templates (`src/data/templates.json`).
 * Validado em tempo de build: qualquer inconsistência (categoria inválida,
 * valor total ≠ parcelas × valor da parcela, texto formatado divergente ou
 * arquivo `.jujutpl` ausente em `public/templates/`) interrompe o `npm run build`.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'astro/zod';
import raw from '../data/templates.json';

export const CATEGORIAS = [
  'Poupança & Reserva',
  'Eletrônicos & Lazer',
  'Contas Anuais',
  'Quitação de Dívidas',
] as const;

export const NIVEIS = ['Suave', 'Equilibrado', 'Intenso'] as const;

const templateSchema = z.object({
  id: z.string().regex(/^tpl-\d{3}$/),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  titulo: z.string().min(3).max(60),
  emoji: z.string().min(1).max(8),
  categoria: z.enum(CATEGORIAS),
  tipo: z.enum(['Caixinha', 'Parcelamento']),
  descricao: z.string().min(20).max(160),
  valorTotalCentavos: z.number().int().positive(),
  numeroParcelas: z.number().int().min(1).max(120),
  valorParcelaCentavos: z.number().int().positive(),
  valorTotalFormatado: z.string(),
  parcelasTexto: z.string(),
  nivelDificuldade: z.enum(NIVEIS),
  arquivoPath: z.string().regex(/^\.\/templates\/[a-z0-9_]+\.jujutpl$/),
  deepLinkHash: z.string().regex(/^JUJUTPL_[A-Za-z0-9_\-.~%]+$/),
  placeholder: z.boolean().default(false),
});

const catalogSchema = z.object({
  $schemaVersion: z.literal(1),
  atualizadoEm: z.string(),
  categorias: z.array(z.enum(CATEGORIAS)),
  templates: z.array(templateSchema).min(1),
});

export type Template = z.infer<typeof templateSchema>;

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
/** Normaliza espaços (Intl usa NBSP entre "R$" e o número). */
export const formatBRL = (centavos: number) => brl.format(centavos / 100).replace(/\s/g, ' ');

function validate() {
  const catalog = catalogSchema.parse(raw);
  const errors: string[] = [];
  const seen = new Set<string>();
  // `process.cwd()` = raiz do projeto durante `astro build` / `astro dev`.
  const publicDir = join(process.cwd(), 'public');

  for (const t of catalog.templates) {
    for (const key of [t.id, t.slug, t.deepLinkHash]) {
      if (seen.has(key)) errors.push(`[${t.id}] valor duplicado: ${key}`);
      seen.add(key);
    }
    if (t.numeroParcelas * t.valorParcelaCentavos !== t.valorTotalCentavos) {
      errors.push(`[${t.id}] ${t.numeroParcelas} × ${t.valorParcelaCentavos} ≠ ${t.valorTotalCentavos}`);
    }
    if (t.valorTotalFormatado !== formatBRL(t.valorTotalCentavos)) {
      errors.push(`[${t.id}] valorTotalFormatado deveria ser "${formatBRL(t.valorTotalCentavos)}"`);
    }
    const esperado = `${t.numeroParcelas}x de ${formatBRL(t.valorParcelaCentavos)}`;
    if (t.parcelasTexto !== esperado) {
      errors.push(`[${t.id}] parcelasTexto deveria ser "${esperado}"`);
    }
    const file = join(publicDir, t.arquivoPath.replace(/^\.\//, ''));
    if (!existsSync(file)) errors.push(`[${t.id}] arquivo ausente: public/${t.arquivoPath.slice(2)}`);
  }

  if (errors.length) {
    throw new Error(`Catálogo de templates inválido:\n - ${errors.join('\n - ')}`);
  }
  return catalog;
}

export const catalog = validate();
export const templates: Template[] = catalog.templates;
