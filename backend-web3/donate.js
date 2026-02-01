import supabase from "./db.js";

export const createDonation = async (req, res) => {
  try {
    const { donor_address, amount_eth, tx_hash } = req.body;

    const { error } = await supabase
      .from("sumbangan")
      .insert([
        {
          donor_address,
          amount_eth,
          tx_hash,
        },
      ]);

    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    res.json({ message: "✅ Donasi tersimpan" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
