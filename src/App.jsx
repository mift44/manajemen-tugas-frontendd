import { useState } from "react";
import Header from "./components/Header";
import RingkasanTugas from "./components/RingkasanTugas";
import FormTugas from "./components/FormTugas";
import DaftarTugas from "./components/DaftarTugas";
import "./App.css";

const dataAwal = [
  {
    id: 1,
    judul: "Tugas Bab 6 React Dasar",
    mataKuliah: "PERANCANGAN DAN PEMROGRAMAN WEB",
    deadline: "2026-12-05",
  },
];

function App() {
  const [daftarTugas, setDaftarTugas] = useState(dataAwal);

  function tambahTugas(tugasBaru) {
    setDaftarTugas([...daftarTugas, { id: Date.now(), ...tugasBaru }]);
  }

  const jumlahMataKuliah = new Set(daftarTugas.map((tugas) => tugas.mataKuliah))
    .size;

  return (
    <div className="container">
      <Header
        judul="Manajemen Tugas Kuliah"
        subjudul="Catat dan pantau tugas semester ini"
      />
      <RingkasanTugas
        jumlah={daftarTugas.length}
        jumlahMataKuliah={jumlahMataKuliah}
      />
      <FormTugas onTambah={tambahTugas} />
      <DaftarTugas daftarTugas={daftarTugas} />
    </div>
  );
}

export default App;
