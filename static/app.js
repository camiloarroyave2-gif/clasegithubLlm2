document.getElementById('sendBtn').addEventListener('click', sendRequest);

async function sendRequest(){
  const baseRaw = document.getElementById('baseUrl').value.trim();
  const base = baseRaw.replace(/\/$/, '');
  let endpoint = document.getElementById('endpoint').value.trim();
  if (!endpoint.startsWith('/')) endpoint = '/' + endpoint;
  const query = document.getElementById('query')?.value.trim();
  const url = base + endpoint + (query ? ('?' + query) : '');
  const method = document.getElementById('method').value;
  const respEl = document.getElementById('response');

  let options = { method, headers: { 'Accept': 'application/json' } };

  const token = document.getElementById('authToken')?.value.trim();
  if (token) {
    // Si el usuario ingresó solo el token, permite tanto 'Bearer xxx' como 'xxx'
    options.headers['Authorization'] = token.startsWith('Bearer ') ? token : ('Bearer ' + token);
  }

  if (method === 'POST' || method === 'PUT') {
    const bodyText = document.getElementById('body').value.trim();
    if (bodyText.length === 0) {
      respEl.textContent = 'El cuerpo está vacío.';
      return;
    }
    try {
      // Intenta parsear el JSON para asegurar formato
      options.body = JSON.stringify(JSON.parse(bodyText));
      options.headers['Content-Type'] = 'application/json';
    } catch (e) {
      respEl.textContent = 'JSON inválido en el cuerpo: ' + e.message;
      return;
    }
  }

  respEl.textContent = 'Enviando...';
  try {
    const res = await fetch(url, options);
    const txt = await res.text();
    let out = '';
    out += `Status: ${res.status} ${res.statusText}\n\n`;
    try {
      out += JSON.stringify(JSON.parse(txt), null, 2);
    } catch (_) {
      out += txt;
    }
    respEl.textContent = out;
  } catch (err) {
    respEl.textContent = 'Error de conexión: ' + err.message;
  }
}
