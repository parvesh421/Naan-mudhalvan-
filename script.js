// Basic contact form handling for demo (CodePen won't send emails by default).
const form = document.getElementById('contactForm');
const feedback = document.getElementById('feedback');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    message: form.message.value
  };
  console.log('Contact form data:', data);
  feedback.style.display = 'block';
  setTimeout(()=> feedback.style.display = 'none', 3500);
  form.message.value = '';
});