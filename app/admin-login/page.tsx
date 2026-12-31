export default function AdminLoginPage() {
  return (
    <main className="admin-login">
      <h1>Owner sign in</h1>
      <form action="/api/admin/login" method="post">
        <label>Email<input name="email" type="email" autoComplete="username" required /></label>
        <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
        <button type="submit">Sign in</button>
      </form>
      <p>This route is private and not linked from the public site.</p>
    </main>
  );
}
