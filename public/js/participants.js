// Participants page — create / read / delete, with an event dropdown.
const form = document.getElementById('participant-form');
const tbody = document.getElementById('participants-body');
const msg = document.getElementById('msg');
const eventSelect = document.getElementById('event-select');

async function loadEventOptions() {
  const { rows } = await api('GET', '/api/events');
  eventSelect.innerHTML = '<option value="">— select event —</option>' +
    rows.map((e) => `<option value="${e.event_id}">${escapeHtml(e.eventname)}</option>`).join('');
}

async function loadParticipants() {
  const { rows } = await api('GET', '/api/participants');
  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty">No participants yet.</td></tr>';
    return;
  }
  tbody.innerHTML = rows.map((p) => `
    <tr>
      <td>${p.participant_id}</td>
      <td>${escapeHtml(p.name)}</td>
      <td>${escapeHtml(p.email || '')}</td>
      <td>${escapeHtml(p.phone || '')}</td>
      <td>${p.eventname ? `<span class="badge">${escapeHtml(p.eventname)}</span>` : '<span class="empty">—</span>'}</td>
      <td><button class="small danger" onclick="deleteParticipant(${p.participant_id})">Delete</button></td>
    </tr>`).join('');
}

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const body = {
    event_id: eventSelect.value || null,
    name:     form.name.value,
    email:    form.email.value,
    phone:    form.phone.value,
  };
  try {
    await api('POST', '/api/participants', body);
    flash(msg, 'Participant registered.');
    form.reset();
    loadParticipants();
  } catch (e) { flash(msg, e.message, false); }
});

async function deleteParticipant(id) {
  if (!confirm('Remove this participant?')) return;
  try {
    await api('DELETE', `/api/participants/${id}`);
    flash(msg, 'Participant removed.');
    loadParticipants();
  } catch (e) { flash(msg, e.message, false); }
}

Promise.all([loadEventOptions(), loadParticipants()]).catch((e) => flash(msg, e.message, false));
