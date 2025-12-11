import { formatRupiah } from "../utils/formatRupiah";
import { useKonteksKeuangan } from "../context/KonteksKeuangan";

export default function ItemTransaksi({ item, mulaiEdit }) {
  const { hapusTransaksi } = useKonteksKeuangan();

  return (
    <div className="item">
      <div>
        <h4>{item.nama}</h4>
        <p className={item.jenis}>{formatRupiah(item.nominal)}</p>
      </div>

      <div className="actions">
        <button onClick={() => mulaiEdit(item)}>Edit</button>
        <button className="danger" onClick={() => hapusTransaksi(item.id)}>
          Hapus
        </button>
      </div>
    </div>
  );
}
