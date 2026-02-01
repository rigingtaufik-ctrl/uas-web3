function DonationHistory({ donations }) {
  // guard biar ga error saat data belum ada
  if (!Array.isArray(donations) || donations.length === 0) {
    return (
      <div style={{ marginTop: 20 }}>
        <h3>Riwayat Donasi</h3>
        <p>Belum ada donasi</p>
      </div>
    );
  }

  return (
    <div style={{ marginTop: 20 }}>
      <h3>Riwayat Donasi</h3>

      <ul>
        {donations.map((d, i) => (
          <li key={i}>
            <b>{d.alamat_donor}</b> — {d.jumlah_eth} ETH
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DonationHistory;
