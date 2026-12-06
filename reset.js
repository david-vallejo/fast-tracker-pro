(function () {
  var status = document.getElementById('status');
  var form = document.getElementById('form');
  var client = window.supabase.createClient(
    'https://krnmvyqbeckbpzyzpcmu.supabase.co',
    'sb_publishable_rZwwhTwBBQzzf4rSile-yA_6Mji23fv'
  );
  var ready = false;
  function show() {
    if (ready) return;
    ready = true;
    status.textContent = 'Choose a new password.';
    form.hidden = false;
  }
  client.auth.onAuthStateChange(function (event, session) {
    if (session && (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN' || event === 'INITIAL_SESSION')) show();
  });
  setTimeout(function () {
    if (!ready) status.textContent = 'This reset link is not valid or has expired. Open the app and choose "Forgot password" to get a new one.';
  }, 4000);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var a = document.getElementById('pw').value;
    var b = document.getElementById('pw2').value;
    if (a.length < 6) { status.textContent = 'Use at least 6 characters.'; return; }
    if (a !== b) { status.textContent = 'The two passwords do not match.'; return; }
    status.textContent = 'Saving…';
    client.auth.updateUser({ password: a }).then(function (res) {
      if (res.error) { status.textContent = res.error.message; return; }
      form.hidden = true;
      status.textContent = 'Your password is changed. Go back to the app and sign in.';
      client.auth.signOut();
    });
  });
})();
