import { useState } from "react";

const formAwal = { judul: "", mataKuliah: "", deadline: "" };

function FormTugas({ onTambah }) {
  const [form, setForm] = useState(formAwal);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.judul.trim() || !form.mataKuliah.trim()) return;
    onTambah(form);
    setForm(formAwal);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        name="judul"
        placeholder="Judul tugas"
        value={form.judul}
        onChange={handleChange}
      />
      <input
        name="mataKuliah"
        placeholder="Mata kuliah"
        value={form.mataKuliah}
        onChange={handleChange}
      />
      <input
        name="deadline"
        type="date"
        value={form.deadline}
        onChange={handleChange}
      />
      <button type="submit">Tambah</button>
    </form>
  );
}

export default FormTugas;
