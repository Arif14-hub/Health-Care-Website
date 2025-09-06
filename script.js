const form = document.getElementById('form');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const fname = document.getElementById('first').value;
  const lname = document.getElementById('last').value;
  const addr = document.getElementById('add').value;
  const phone = document.getElementById('phone').value;

  // now send to backend:
  fetch('http://localhost:3000/a', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstname: fname,
      lastname: lname,
      address: addr,
      phone: phone
    })
  })
  .then(res => res.json())
  .then(data => {
    console.log(data);
    alert("Appointment booked!");
  })
  .catch(err => console.error(err));
 });
