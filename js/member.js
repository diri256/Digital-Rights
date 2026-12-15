(async () => {
  const client = window.diriSupabase;
  try {
    if (!client) throw Error();
    const {data, error} = await client.auth.getSession();
    if (error) throw error;
    const login = () => location.replace('login.html?redirect=' +
      encodeURIComponent(location.pathname.split('/').pop() + location.search + location.hash));
    if (!data.session) return login();
    client.auth.onAuthStateChange(event => { if (event === 'SIGNED_OUT') login(); });
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    document.querySelector('#lesson-lock').remove();
  } catch {
    document.body.replaceChildren('Unable to check your account. Please refresh or ');
    const link = document.createElement('a');
    link.href = 'login.html';
    link.textContent = 'sign in again';
    document.body.append(link);
    document.querySelector('#lesson-lock').remove();
  }
})();
