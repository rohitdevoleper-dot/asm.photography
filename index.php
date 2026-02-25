<?php
session_start();
require_once __DIR__ . '/inc/functions.php';

if (is_logged_in()) {
    header('Location: dashboard.php');
    exit;
}

$flash = get_flash();
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Sign In — Awesome App</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="center">
    <section class="card">
      <h1 class="brand">Awesome App</h1>
      <?php if ($flash): ?>
        <div class="flash <?=htmlspecialchars($flash['type'])?>"><?=htmlspecialchars($flash['message'])?></div>
      <?php endif; ?>

      <form method="post" action="authenticate.php" class="form">
        <input type="hidden" name="csrf_token" value="<?=htmlspecialchars(csrf_token())?>">

        <label>
          <span>Username</span>
          <input name="username" type="text" required autofocus>
        </label>

        <label>
          <span>Password</span>
          <div class="pw-row">
            <input name="password" type="password" id="pw" required>
            <button type="button" id="toggle">Show</button>
          </div>
        </label>

        <button class="btn" type="submit">Sign In</button>
      </form>
      <p class="muted">Default demo user: <strong>admin</strong> / <strong>Password123!</strong></p>
    </section>
  </main>

  <script>
    document.getElementById('toggle').addEventListener('click', function(){
      var pw = document.getElementById('pw');
      if (pw.type === 'password') { pw.type = 'text'; this.textContent = 'Hide'; }
      else { pw.type = 'password'; this.textContent = 'Show'; }
    });
  </script>
</body>
</html>
