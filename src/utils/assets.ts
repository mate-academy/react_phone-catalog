export const getAssetPath = (path: string) => {
  if (!path || path.startsWith('http') || path.startsWith('data:')) {
    return path;
  }

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');

  if (base && clean.startsWith(`${base.replace(/^\//, '')}/`)) {
    return `/${clean}`;
  }

  return `${base}/${clean}`;
};
