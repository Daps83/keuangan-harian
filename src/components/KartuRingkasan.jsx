import { formatRupiah } from "../utils/formatRupiah";

export default function KartuRingkasan({ pemasukan, pengeluaran, saldo }) {
  return (
    <div className="summary-container">
      <div className="card">
        <p>Pemasukan</p>
        <h2>{formatRupiah(pemasukan)}</h2>
      </div>

      <div className="card">
        <p>Pengeluaran</p>
        <h2>{formatRupiah(pengeluaran)}</h2>
      </div>

      <div className="card saldo">
        <p>Saldo</p>
        <h2>{formatRupiah(saldo)}</h2>
      </div>
    </div>
  );
}
