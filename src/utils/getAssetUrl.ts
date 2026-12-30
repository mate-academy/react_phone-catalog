const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, '');

export const getAssetUrl = (path: string) =>
  `${baseUrl}/${path.replace(/^\//, '')}`;
