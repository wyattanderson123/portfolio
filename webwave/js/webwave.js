// WebWave Creations is a demo site, so the contact form shows a note
// instead of sending a message anywhere.

document.querySelectorAll('.contact-form form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let note = form.querySelector('.form-note');
    if (!note) {
      note = document.createElement('p');
      note.className = 'form-note';
      note.setAttribute('role', 'status');
      form.append(note);
    }
    note.textContent = 'Thanks! This is a demo site for a class project, so messages are not sent.';
    form.reset();
  });
});
