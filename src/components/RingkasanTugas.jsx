function RingkasanTugas({ jumlah, jumlahMataKuliah }) {
  return (
    <div className="ringkasan">
      <span>
        Total tugas: <strong>{jumlah}</strong>
      </span>
      <span>
        Jumlah mata kuliah: <strong>{jumlahMataKuliah}</strong>
      </span>
    </div>
  );
}

export default RingkasanTugas;
