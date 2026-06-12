// Admin login — demonstrates a SELECT ... WHERE check.
const form = document.getElementById('login-form');
const msg = document.getElementById('msg');

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  try {
    const data = await api('POST', '/api/admin/login', {
      username: form.username.value,
      password: form.password.value,
    });
    if (data.success) {
      flash(msg, `Welcome, ${form.username.value}! Login successful.`);
    } else {
      flash(msg, 'Invalid username or password.', false);
    }
  } catch (e) { flash(msg, e.message, false); }
});
