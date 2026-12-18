const form = document.getElementById('unlock-form');
const input = document.getElementById('code');
const status = document.getElementById('status');
const submit = document.getElementById('open-button');
const toggle = document.getElementById('toggle');
const gate = document.getElementById('gate');
const letter = document.getElementById('letter');
const recipient = document.getElementById('recipient');
const message = document.getElementById('message');

toggle.addEventListener('click', () => {
  const visible = input.type === 'password';
  input.type = visible ? 'text' : 'password';
  toggle.textContent = visible ? 'Hide' : 'Show';
  toggle.setAttribute('aria-label', visible ? 'Hide code' : 'Show code');
  toggle.setAttribute('aria-pressed', String(visible));
});
input.addEventListener('input', () => { status.textContent = ''; input.removeAttribute('aria-invalid'); });
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;
  if (!input.value.trim()) { status.textContent = 'Please enter your personal code.'; input.setAttribute('aria-invalid','true'); input.focus(); return; }
  submit.disabled = true;
  status.textContent = '';
  submit.firstChild.textContent = 'Opening your letter… ';
  try {
    const response = await fetch('/api/unlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify({ code: input.value })
    });
    if (!response.ok) {
      if (response.status === 401 || response.status === 400) {
        status.textContent = 'That code doesn’t match. Please check it and try again.';
        input.setAttribute('aria-invalid','true');
        input.focus();
        return;
      }
      throw new Error('Unable to open letter.');
    }
    const note = await response.json();
    if (typeof note.name !== 'string' || typeof note.message !== 'string') throw new Error('Invalid response');
    recipient.textContent = 'Dear ' + note.name + ',';
    message.textContent = note.message;
    input.value = '';
    if (input.type === 'text') toggle.click();
    gate.hidden = true;
    letter.hidden = false;
    recipient.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:'instant'});
  } catch {
    status.textContent = 'Couldn’t open the letter right now. Please try again.';
  } finally {
    submit.disabled = false;
    submit.firstChild.textContent = 'Open my letter ';
  }
});

document.getElementById('back').addEventListener('click', () => {
  letter.hidden = true;
  recipient.textContent = '';
  message.textContent = '';
  status.textContent = '';
  gate.hidden = false;
  input.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
});
