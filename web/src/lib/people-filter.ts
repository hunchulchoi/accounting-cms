const FIELDS = ['audit', 'tax', 'fas', 'venture'];
export function peopleField(params: URLSearchParams | { get(name: string): string | null }): string {
  const field = params.get('field');
  return field && FIELDS.includes(field) ? field : 'all';
}
export function peopleFilterQuery(query: string, field: string): string {
  const params = new URLSearchParams(query);
  if (FIELDS.includes(field)) params.set('field', field);
  else params.delete('field');
  return params.toString();
}
