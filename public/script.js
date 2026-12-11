// City Care Hospital - static client script served via the fs module

document.addEventListener('DOMContentLoaded', () => {
  console.log('Static script loaded successfully from the Node.js HTTP server (fs module).');

  const footer = document.querySelector('footer p');
  if (footer) {
    const year = new Date().getFullYear();
    footer.textContent = `\u00A9 ${year} City Care Hospital. All rights reserved.`;
  }
});
