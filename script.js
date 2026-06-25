const actionButton = document.getElementById('actionButton');
const message = document.getElementById('message');

actionButton.addEventListener('click', () => {
  const now = new Date();
  message.textContent = `Button clicked at ${now.toLocaleTimeString()}.`;
});
