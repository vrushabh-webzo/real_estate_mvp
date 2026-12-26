const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

export const isDemoMode = !ENDPOINT;

export const SEND_ERROR = 'Your enquiry could not be sent. Please try again.';

export async function sendEnquiry(data) {
  if (isDemoMode) return;
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
}
