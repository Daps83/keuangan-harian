import ItemTransaksi from "./ItemTransaksi";

export default function DaftarTransaksi({ data, mulaiEdit }) {
  return (
    <div className="list">
      {data.length === 0 && <p className="empty">Belum ada transaksi</p>}

      {data.map((t) => (
        <ItemTransaksi key={t.id} item={t} mulaiEdit={mulaiEdit} />
      ))}
    </div>
  );
}
