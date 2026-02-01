import { useState } from "react";
import { ethers } from "ethers";

function ConnectWallet({ onConnect }) {
  const [address, setAddress] = useState("");

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("MetaMask belum terinstall");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const addr = await signer.getAddress();

      setAddress(addr);
      onConnect(addr);
    } catch (err) {
      console.error(err);
      alert("Gagal connect MetaMask");
    }
  };

  return (
    <div>
      {address ? (
        <p>✅ Connected: {address}</p>
      ) : (
        <button onClick={connectWallet}>
          🔌 Connect MetaMask
        </button>
      )}
    </div>
  );
}

export default ConnectWallet;
