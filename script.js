document.getElementById(form-login).addEventListener('submit', function(d) {
  d.preventDefault();
  
  const email = document.getElementById('email').value.trim();
  const pass = document.getElementById('password').value.trim();
  
  if ( !email || !pass ) {
    alert('Email dan password harus di isi!!');
    return;
  }
  
  alert('Berhasil Login!!!')
});