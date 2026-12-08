import { publicAsset } from '../publicAsset';

export async function get<T>(url: string): Promise<T> {
  const response = await fetch(publicAsset(`api${url}`));

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  return response.json();
}
