function KartuTugas({ judul, mataKuliah, deadline }) {
  return (
    <div className="kartu">
      <h3>{judul}</h3>
      <p>Deadline: {deadline}</p>
      <span className="badge">{mataKuliah}</span>
    </div>
  );
}

export default KartuTugas;
