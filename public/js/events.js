// Events page — full CRUD.
const form = document.getElementById('event-form');
const tbody = document.getElementById('events-body');
const msg = document.getElementById('msg');
const idField = document.getElementById('event-id');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

async function loadEvents() {
  const { rows } = await api('GET', '/api/events');
  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty">No events yet. Add one above.</td></tr>';
    return;
  }
  tbody.innerHTML = rows.map((e) => `
    <tr>
      <td>${e.event_id}</td>
      <td>${escapeHtml(e.eventname)}</td>
      <td>${escapeHtml(e.event_date)}</td>
      <td>${escapeHtml(e.event_time || '')}</td>
      <td>${escapeHtml(e.location || '')}</td>
      <td>
        <button class="small secondary" onclick='editEvent(${JSON.stringify(e)})'>Edit</button>
        <button class="small danger" onclick="deleteEvent(${e.event_id})">Delete</button>
      </td>
    </tr>`).join('');
}

form.addEventListener('submit', async (ev) => {
  ev.preventDefault();
  const body = {
    eventname:  form.eventname.value,
    event_date: form.event_date.value,
    event_time: form.event_time.value,
    location:   form.location.value,
  };
  const id = idField.value;
  try {
    if (id) {
      await api('PUT', `/api/events/${id}`, body);
      flash(msg, 'Event updated.');
    } else {
      await api('POST', '/api/events', body);
      flash(msg, 'Event created.');
    }
    resetForm();
    loadEvents();
  } catch (e) { flash(msg, e.message, false); }
});

function editEvent(e) {
  idField.value = e.event_id;
  form.eventname.value = e.eventname;
  form.event_date.value = e.event_date;
  form.event_time.value = e.event_time || '';
  form.location.value = e.location || '';
  submitBtn.textContent = 'Update Event';
  cancelBtn.style.display = 'inline-block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function deleteEvent(id) {
  if (!confirm('Delete this event? Its participants will be removed too.')) return;
  try {
    await api('DELETE', `/api/events/${id}`);
    flash(msg, 'Event deleted.');
    loadEvents();
  } catch (e) { flash(msg, e.message, false); }
}

function resetForm() {
  form.reset();
  idField.value = '';
  submitBtn.textContent = 'Add Event';
  cancelBtn.style.display = 'none';
}
cancelBtn.addEventListener('click', resetForm);

loadEvents().catch((e) => flash(msg, e.message, false));
