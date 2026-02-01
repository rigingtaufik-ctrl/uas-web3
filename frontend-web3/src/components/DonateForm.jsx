import { useState } from "react";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;
const ABI = ["function donate() payable"];

export default function DonateForm({ onSuccess }) {
  const [amount, setAmount] = useState("");
  const [account, setAccount] = useState("");
  const [loading, setLoading] = useState(false);

  async function connectWallet() {
    if (!window.ethereum) {
      alert("MetaMask belum terpasang");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    setAccount(accounts[0]);
  }

  async function donate() {
    if (!amount) return alert("Masukkan jumlah ETH");
    if (!window.ethereum) return alert("MetaMask belum terpasang");

    try {
      setLoading(true);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        CONTRACT_ADDRESS,
        ABI,
        signer
      );

      // 1️⃣ kirim transaksi ke blockchain
      const tx = await contract.donate({
        value: ethers.parseEther(amount),
      });

      // 2️⃣ tunggu transaksi sukses
      await tx.wait();

      // 3️⃣ SIMPAN KE BACKEND (Supabase)
      await fetch("http://localhost:3000/donate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from_address: await signer.getAddress(),
          amount: amount,
          tx_hash: tx.hash,
        }),
      });

      setAmount("");
      alert("Donasi berhasil 🎉");

      // 4️⃣ auto refresh total + history
      if (onSuccess) await onSuccess();

    } catch (err) {
      console.error(err);
      alert("Transaksi gagal");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ border: "1px solid #ccc", padding: 16, marginTop: 20 }}>
      <h3>Donasi via MetaMask</h3>

      {!account && (
        <button onClick={connectWallet}>
          Connect Wallet
        </button>
      )}

      {account && <p>Wallet: {account}</p>}

      <input
        type="number"
        step="0.001"
        placeholder="Jumlah ETH"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ display: "block", marginTop: 10 }}
      />

      <button onClick={donate} disabled={loading} style={{ marginTop: 10 }}>
        {loading ? "Processing..." : "Donate"}
      </button>
    </div>
  );
}
