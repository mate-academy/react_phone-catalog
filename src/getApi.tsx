export const getApi = async (type: string) => {
  const name = type.toLowerCase();
  const allowed = ['accessories', 'phones', 'tablets', 'products'];

  if (!allowed.includes(name)) {
    throw new Error('Need params GetApi');
  }

  const res = await fetch(`${import.meta.env.BASE_URL}/api/${name}.json`);

  if (!res.ok) {
    throw new Error(`Erro no getApi: ${res.status}`);
  }

  return res.json();
};
