// Ganti URL ini setelah Apps Script di-deploy (Publish > Deploy as Web App)
const API_URL = 'https://script.google.com/macros/s/AKfycbwnioiU7mFmytMVGb5eNEZ3B6iwVHtinqcAheJNKUBNJW4-O-W0tXIIakG3sADOSY74/exec';

async function fetchAPI(action, method = 'GET', data = null) {
  try {
    let url = API_URL;
    let options = {
      method: method,
      headers: {
        'Content-Type': 'text/plain;charset=utf-8', // Hindari CORS preflight error
      }
    };

    if (method === 'GET') {
      url += `?action=${action}`;
    } else if (method === 'POST') {
      options.body = JSON.stringify({ action: action, data: data });
    }

    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Network response was not ok');
    
    return await response.json();
  } catch (error) {
    console.error("Fetch error: ", error);
    alert("Gagal terhubung ke database. Silakan coba kembali.");
    return null;
  }
}
