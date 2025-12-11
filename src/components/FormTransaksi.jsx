import { useEffect, useState } from "react";
import { useKonteksKeuangan } from "../context/KonteksKeuangan";

export default function FormTransaksi({ editData, selesaiEdit }) {
  const { tambahTransaksi, perbaruiTransaksi } = useKonteksKeuangan();

  const [form, setForm] = useState({
    nama: "",
    nominal: "",
    jenis: "pemasukan",
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  function handleSubmit(e) {
    e.preventDefault();

    if (editData) {
      perbaruiTransaksi(editData.id, form);
      selesaiEdit();
    } else {
      tambahTransaksi(form);
    }

    setForm({ nama: "", nominal: "", jenis: "pemasukan" });
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        placeholder="Nama transaksi"
        value={form.nama}
        onChange={(e) => setForm({ ...form, nama: e.target.value })}
      />

      <input
        placeholder="Nominal"
        type="number"
        value={form.nominal}
        onChange={(e) => setForm({ ...form, nominal: e.target.value })}
      />

      <select
        value={form.jenis}
        onChange={(e) => setForm({ ...form, jenis: e.target.value })}
      >
        <option value="pemasukan">Pemasukan</option>
        <option value="pengeluaran">Pengeluaran</option>
      </select>

      <button className="btn-primary">
        {editData ? "Simpan Perubahan" : "Tambah"}
      </button>
    </form>
  );
}
