const normalizeBaseUrl = (baseUrl: string): string => {
  if (!baseUrl) {
    return '/';
  }

  return baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
};

export const getAssetUrl = (path: string): string => {
  if (!path) {
    return '';
  }

  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }

  const base = normalizeBaseUrl(import.meta.env.BASE_URL);
  const cleanPath = path.replace(/^\/+/, '');

  return `${base}${cleanPath}`;
};
