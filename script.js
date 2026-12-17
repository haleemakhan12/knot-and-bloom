// Simple JavaScript demo function for the ICT project.
// This form is for display only and does not send or save messages.
function showMessage(event) {
  event.preventDefault();
  const visitorName = document.getElementById('name').value.trim();
  const notice = document.getElementById('formNotice');
  notice.textContent = visitorName
    ? `Thank you, ${visitorName}! This is a demo form for our handmade website.`
    : 'Thank you for visiting Knot & Bloom! This is a demo form.';
}
