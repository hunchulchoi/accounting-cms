// Strapi model -> Next cache tag (issue 11: On-Demand ISR)
export const MODEL_TAGS: Record<string, string> = {
  insight: 'insights',
  member: 'members',
  history: 'histories',
  popup: 'popups',
};

export function tagForModel(rawModel: unknown): string | null {
  const model = String(rawModel ?? '')
    .replace(/^api::/, '')
    .split('.')[0];
  return MODEL_TAGS[model] ?? null;
}
