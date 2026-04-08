const API_URL = import.meta.env.VITE_API_URL;
type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
type callAPIProps = {
  url: String,
  method: Method,
  headers?: HeadersInit,
  body?: any
}
export function callPublicAPI({ url, method, headers = {}, body }: callAPIProps) {
  return fetch(`${API_URL}${url}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers
    },
    body: body ? JSON.stringify(body) : undefined
  })
  .then(res => res.json())
  .catch(err => {
    console.error('API call error:', err);
    throw err;
  });
}

export function callPrivateAPI({ url, method, headers = {}, body }: callAPIProps) {
  const accessToken = localStorage.getItem('accessToken');
  return fetch(`${API_URL}${url}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
      ...headers
    },
    body: body ? JSON.stringify(body) : undefined
  })
  .then(res => res.json())
  .catch(err => {
    console.error('API call error:', err);
    throw err;
  });
}