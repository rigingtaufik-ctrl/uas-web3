import supabase from "./db.js";

export const getDonationHistory = async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("sumbangan")
      .select("*")
      .order("dibuat_pada", { ascending: false });

    if (error) {
      console.error(error);
      return res.status(500).json({ error: error.message });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
