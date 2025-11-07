
const form = document.getElementById('login-form');
const message = document.getElementById('message');
const loginButton = document.getElementById('login-button');

loginButton.addEventListener('click', async (e) => {
  e.preventDefault();

  const username = form.username.value;
  const password = form.password.value;

  try {
    const response = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    });

    if (response.ok) {
      message.textContent = 'Login successful!';
      window.location.href = '/dashboard.html';
    } else {
      const data = await response.json();
      message.textContent = data.error || 'Login failed';
    }
  } catch (error) {
    message.textContent = 'An error occurred. Please try again.';
  }
});
