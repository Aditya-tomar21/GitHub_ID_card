document.getElementById('generate').addEventListener('click', async () => {
  const username = document.getElementById('username').value.trim();
  const errorEl = document.getElementById('error');
  const card = document.getElementById('card');

  if (!username) {
    errorEl.textContent = '⚠️ Please enter a GitHub username.';
    card.style.display = 'none';
    return;
  }

  errorEl.textContent = '';

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) throw new Error('User not found');

    const data = await response.json();

    // Fill data in card
    document.getElementById('avatar').src = data.avatar_url;
    document.getElementById('name').textContent = data.name || 'No Name';
    document.getElementById('login').textContent = data.login;
    document.getElementById('email').textContent = data.email || 'Not Public';
    document.getElementById('location').textContent = data.location || 'Not Available';
    document.getElementById('company').textContent = data.company || 'Not Mentioned';
    document.getElementById('repos').textContent = data.public_repos;
    document.getElementById('followers').textContent = data.followers;
    document.getElementById('following').textContent = data.following;

    card.style.display = 'block';
  } catch (err) {
    errorEl.textContent = '❌ User not found or error fetching data.';
    card.style.display = 'none';
  }
});
