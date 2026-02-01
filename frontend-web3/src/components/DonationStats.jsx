export default function DonationStats({ total, loading }) {
  return (
    <div>
      <h2>
        Total Donasi:{" "}
        {loading ? "Loading..." : `${total} ETH`}
      </h2>
    </div>
  );
}
