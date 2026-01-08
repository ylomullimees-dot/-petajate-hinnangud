
async function load() {
  const res = await fetch("/api/teachers");
  if (!res.ok) return location.href = "/";
  const teachers = await res.json();
  teacherSelect.innerHTML = "";
  teachersDiv.innerHTML = "";
  teachers.forEach(t => {
    teacherSelect.innerHTML += `<option value="${t.id}">${t.name}</option>`;
    teachersDiv.innerHTML += `<div>${t.name} (${t.subject})</div>`;
  });
}
async function rate() {
  await fetch("/api/rate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      teacherId: Number(teacherSelect.value),
      rating: Number(rating.value),
      comment: comment.value
    })
  });
  comment.value = "";
}
async function logout() {
  await fetch("/api/logout", { method: "POST" });
  location.href = "/";
}
load();
