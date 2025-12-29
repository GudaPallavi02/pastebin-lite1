export default function Home() {
  async function submit(e: any) {
    e.preventDefault();
    const content = e.target.content.value;
    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content })
    });
    const data = await res.json();
    if (data.url) alert(data.url);
    else alert("Error");
  }

  return (
    <main style={{ padding: 20 }}>
      <h1>Pastebin Lite</h1>
      <form onSubmit={submit}>
        <textarea name="content" required style={{ width: "100%", height: 200 }} />
        <br />
        <button type="submit">Create Paste</button>
      </form>
    </main>
  );
}