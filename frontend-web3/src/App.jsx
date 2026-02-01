import { useEffect, useState } from "react";
import DonateForm from "./components/DonateForm";
import DonationStats from "./components/DonationStats";
import DonationHistory from "./components/DonationHistory";
import ConnectWallet from "./components/ConnectWallet";
import { getTotalDonation, getDonations } from "./services/api";

function App() {
  const [wallet, setWallet] = useState("");
  const [total, setTotal] = useState("0");
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    getTotalDonation()
      .then((d) => setTotal(d.totalEth))
      .catch(() => setTotal("0"));

    getDonations()
      .then((data) => setDonations(data))
      .catch(() => setDonations([]));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Web Donasi Blockchain</h1>

      {/* CONNECT METAMASK */}
      <ConnectWallet onConnect={setWallet} />

      {wallet && (
        <>
          <p>
            Wallet aktif:
            <br />
            <b>{wallet}</b>
          </p>

          <DonationStats total={total} />

          {/* DONASI */}
          <DonateForm />

          {/* RIWAYAT */}
          <DonationHistory donations={donations} />
        </>
      )}
    </div>
  );
}

export default App;
