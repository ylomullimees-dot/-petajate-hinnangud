
async function login() {
  const res = await fetch("/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: username.value,
      password: password.value
    })
  });
  if (res.ok) location.href = "/app.html";
  else msg.innerText = "Login ebaõnnestus";
}
