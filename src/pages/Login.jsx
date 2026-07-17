export default function Login() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Corporate Campus PPM</h1>
      <h2>User Login</h2>

      <input
        type="email"
        placeholder="Email"
        style={{ padding: "10px", width: "250px" }}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        style={{ padding: "10px", width: "250px" }}
      />

      <br /><br />

      <button>Login</button>
    </div>
  );
}
