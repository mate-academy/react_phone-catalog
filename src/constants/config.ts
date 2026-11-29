const baseUrl = import.meta.env.BASE_URL;

export const BASE_URL = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
