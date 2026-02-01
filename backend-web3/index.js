import express from "express";
import cors from "cors";
import bodyParser from "body-parser";

import { createDonation } from "./donate.js";
import { getDonationHistory } from "./histori.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// routes
app.post("/donate", createDonation);
app.get("/donations", getDonationHistory);

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
