const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1507791969223704596/0TGO2SD3JXxq1OqqWxyvh1CyrIyEbOtO4DZVxKERYx5UywOB4zG6uh7Pl1-J7xdwc6bH';

function enviarMensajeDiscord(mensaje) {
  if (!DISCORD_WEBHOOK_URL) {
    console.error('Webhook no configurado');
    return Promise.reject('Webhook no configurado');
  }

  return fetch(DISCORD_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      content: mensaje,
      username: '🗽🗽🗽',
      avatar_url: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg'
    })
  }).then(response => {
    if (!response.ok) {
      throw new Error('Error al enviar a Discord');
    }
    return response.json();
  });
}