
const express = require('express');
const cors = require('cors');

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api/registration', require('./routes/registation/router'));
app.use('/api/pemeriksaan', require('./routes/pemeriksaan/router'));
app.use('/api/farmasi', require('./routes/farmasi/router'));
app.use('/api/detail-farmasi', require('./routes/detail_farmasi/router'));
app.use('/api/dokter', require('./routes/dokter/router'));
app.use('/api/poli', require('./routes/poli/router'));
app.use('/api/jadwal-dokter', require('./routes/jadwal_dokter/router'));

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
