import type {
  ExperimentalEditionComponent,
  ExperimentalEditionDefinition,
} from './types';

/**
 * Automatically discovers every bespoke experimental edition under src/editions/articles/.
 * Adding a new <articleId>.tsx file with a default-exported React component automatically binds it.
 */
const editionModules = import.meta.glob<{ default?: ExperimentalEditionComponent }>(
  './articles/*.tsx',
  { eager: true },
);

const editionMap = new Map<string, ExperimentalEditionDefinition>();

for (const [filePath, mod] of Object.entries(editionModules)) {
  const Component = mod.default;
  if (!Component) continue;
  const fallbackId = filePath.split('/').pop()?.replace(/\.tsx$/, '') ?? '';
  const meta = Component.editionMeta;
  const articleId = meta?.articleId || fallbackId;
  if (!articleId) continue;

  editionMap.set(articleId, {
    articleId,
    editionBadge: meta?.editionBadge || '实验版',
    editionTitle: meta?.editionTitle || '实验排版',
    Component,
  });
}

export function getExperimentalEdition(
  articleId: string,
): ExperimentalEditionDefinition | undefined {
  return editionMap.get(articleId);
}

export function hasExperimentalEdition(articleId: string): boolean {
  return editionMap.has(articleId);
}
