export const formatPrice = (value: number) => `$${value}`;

export const formatSpec = (value: string) =>
  value.replace(/^(\d+)(GB|TB|MB)$/i, '$1 $2');
