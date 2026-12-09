// Thin fetch wrapper. In dev Vite proxies /api to Express; in production Express serves both.
async function request(path, options) {
  const res = await fetch('/api' + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    /* empty body */
  }
  if (!res.ok) {
    const err = new Error((data && data.message) || 'Request failed');
    err.status = res.status;
    err.fields = (data && data.errors) || {};
    throw err;
  }
  return data;
}

export const getServices = () => request('/services');
export const sendInquiry = (body) => request('/inquiries', { method: 'POST', body: JSON.stringify(body) });
