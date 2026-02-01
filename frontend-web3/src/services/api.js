const API = "http://localhost:3000";

export const getTotalDonation = async () => {
  const res = await fetch(`${API}/total-donation`);
  return res.json();
};

export const getDonations = async () => {
  const res = await fetch(`${API}/donations`);
  const data = await res.json();
  return Array.isArray(data) ? data : [];
};
