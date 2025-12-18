import express from "express";
import dotenv from "dotenv";
import cors from 'cors';

import dbRoutes from "./routes/dbRoutes.js";
import accRoutes from "./routes/accRoutes.js";
import guruRoutes from "./routes/guruRoutes.js";
import tuRoutes from "./routes/tuRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import jadwalRoutes from "./routes/jadwalRoutes.js";
import kelasRoutes from "./routes/kelasRoutes.js";
import siswaRoutes from "./routes/siswaRoutes.js";
import mapelRoutes from "./routes/mapelRoutes.js";
import jabatanRoutes from "./routes/jabatanRoutes.js";
import sppRoutes from "./routes/sppRoutes.js";
import absenRoutes from "./routes/absenRoutes.js";
import nilaiRoutes from "./routes/nilaiRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
app.use('/api/db', dbRoutes);
app.use('/acc', accRoutes);

app.use('/guru', guruRoutes);
app.use('/tu', tuRoutes);
app.use('/admin', adminRoutes);

app.use('/jadwal', jadwalRoutes);

app.use('/kelas', kelasRoutes);

app.use('/siswa', siswaRoutes);

app.use('/mapel', mapelRoutes);

app.use('/jabatan', jabatanRoutes);

app.use('/spp', sppRoutes);

app.use('/absen', absenRoutes);

app.use('/nilai', nilaiRoutes);

app.get("/", (req, res) => {
  res.send("Server running...");
});

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
