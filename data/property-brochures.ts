const propertyBrochures: Record<string, string> = {};

export function getPropertyBrochurePath(slug: string): string | null {
  return propertyBrochures[slug] ?? null;
}
