const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '');

export function publicAsset(path: string): string {
  return `${baseUrl}/${path}`;
}
