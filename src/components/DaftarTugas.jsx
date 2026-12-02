import KartuTugas from "./KartuTugas";

function DaftarTugas({ daftarTugas }) {
  if (daftarTugas.length === 0) {
    return <p className="kosong">Belum ada data tugas</p>;
  }

  return (
    <div className="daftar">
      {daftarTugas.map((tugas) => (
        <KartuTugas
          key={tugas.id}
          judul={tugas.judul}
          mataKuliah={tugas.mataKuliah}
          deadline={tugas.deadline}
        />
      ))}
    </div>
  );
}

export default DaftarTugas;
