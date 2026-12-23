const form = document.getElementById('registerForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const button = document.getElementById('submitBtn');
const message = document.getElementById('message');

// Show a success or error message below the form
function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // stop the page from reloading
  showMessage('', '');

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  // Basic validation before contacting the server
  if (!name || !email) return showMessage('Please fill in both fields.', 'error');
  if (name.length < 2) return showMessage('Name must be at least 2 characters.', 'error');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return showMessage('Enter a valid email address.', 'error');
  }

  button.disabled = true; // prevent double submission
  try {
    const response = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email })
    });
    const data = await response.json();

    if (!response.ok) return showMessage(data.message, 'error');

    showMessage(data.message, 'success');
    form.reset();
  } catch (error) {
    showMessage('Could not reach the server. Check that it is running.', 'error');
  } finally {
    button.disabled = false;
  }
});
