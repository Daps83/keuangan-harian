import { createContext, useContext, useEffect, useState } from "react";

const KonteksKeuangan = createContext();

export function PenyediaKeuangan({ children }) {
  const [transaksi, setTransaksi] = useState(() => {
    const data = localStorage.getItem("transaksi");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("transaksi", JSON.stringify(transaksi));
  }, [transaksi]);

  function tambahTransaksi(data) {
    setTransaksi(prev => [...prev, { id: Date.now(), ...data }]);
  }

  function hapusTransaksi(id) {
    setTransaksi(prev => prev.filter(t => t.id !== id));
  }

  function perbaruiTransaksi(id, updated) {
    setTransaksi(prev =>
      prev.map(t => (t.id === id ? { ...t, ...updated } : t))
    );
  }

  const totalPemasukan = transaksi
    .filter(t => t.jenis === "pemasukan")
    .reduce((a, b) => a + Number(b.nominal), 0);

  const totalPengeluaran = transaksi
    .filter(t => t.jenis === "pengeluaran")
    .reduce((a, b) => a + Number(b.nominal), 0);

  const saldo = totalPemasukan - totalPengeluaran;

  return (
    <KonteksKeuangan.Provider
      value={{
        transaksi,
        tambahTransaksi,
        hapusTransaksi,
        perbaruiTransaksi,
        totalPemasukan,
        totalPengeluaran,
        saldo,
      }}
    >
      {children}
    </KonteksKeuangan.Provider>
  );
}

export const useKonteksKeuangan = () => useContext(KonteksKeuangan);
