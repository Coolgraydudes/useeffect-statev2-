import { useState, useEffect } from "react";

export default function Fitur() {
  const [nama, setNama] = useState("");
  const [angka, setAngka] = useState(0);
  const [sudahBerubah, setSudahBerubah] = useState(false);

  useEffect(() => { console.log("Dashboard Santri berhasil dijalankan"); }, []);

  useEffect(() => {
    console.log(`Angka sekarang: ${angka}`);
    document.title = `Angka: ${angka}`;
    if (angka > 0) setSudahBerubah(true);
  }, [angka]);

  return (
    <div className="p-6 font-mono max-w-xl mx-auto my-10">
      <div className="text-center mb-4">
        <p>===================================</p>
        <h1 className="font-bold text-xl">DASHBOARD SANTRI</h1>
        <p>===================================</p>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span>Nama Santri :</span>
          <input type="text" value={nama} onChange={(e) => setNama(e.target.value)} className="border border-black px-2 py-0.5" />
        </div>

        <p>Halo, {nama}</p>
        <p>Angka : {angka}</p>

        <div>
          <button onClick={() => setAngka(angka + 1)} className="border border-black bg-gray-100 px-4 py-0.5">[ Tambah ]</button>
        </div>

        <div className="border-t border-black pt-2">
          <p className="font-bold">Status:</p>
          <p>{sudahBerubah ? `Angka sudah berubah menjadi ${angka}.` : "Belum ada perubahan angka."}</p>
        </div>
      </div>
    </div>
  );
}