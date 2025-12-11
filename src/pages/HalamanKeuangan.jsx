import { useState } from "react";
import Header from "../components/Header";
import KartuRingkasan from "../components/KartuRingkasan";
import FormTransaksi from "../components/FormTransaksi";
import DaftarTransaksi from "../components/DaftarTransaksi";
import { useKonteksKeuangan } from "../context/KonteksKeuangan";

export default function HalamanKeuangan() {
  const { transaksi, totalPemasukan, totalPengeluaran, saldo } =
    useKonteksKeuangan();

  const [editData, setEditData] = useState(null);

  return (
    <div className="container">
      <Header />

      <KartuRingkasan
        pemasukan={totalPemasukan}
        pengeluaran={totalPengeluaran}
        saldo={saldo}
      />

      <FormTransaksi
        editData={editData}
        selesaiEdit={() => setEditData(null)}
      />

      <DaftarTransaksi data={transaksi} mulaiEdit={(t) => setEditData(t)} />
    </div>
  );
}
