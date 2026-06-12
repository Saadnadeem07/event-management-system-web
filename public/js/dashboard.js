// Dashboard — load aggregate counts.
async function loadStats() {
  const { row } = await api('GET', '/api/stats');
  document.getElementById('stat-events').textContent = row.events;
  document.getElementById('stat-participants').textContent = row.participants;
  document.getElementById('stat-notifications').textContent = row.notifications;
}
loadStats().catch((e) => console.error(e));
