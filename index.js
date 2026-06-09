const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors')
const app = express();

const corsOptions = {
    origin: '*',
    optionsSuccessStatus: 200
}

app.use(cors(corsOptions));

const pool = mysql.createPool({
  host: 'localhost',
  user: 'sreehari',
  password: 'Sreehari@1234',
  database: 'db1',
  waitForConnections: true,
  connectionLimit: 10
});

app.get('/api/data', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM merchants');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


app.get('/api/orders/:status', async (req, res)=>{
    try{
        const status = req.params.status;
        const [rows] = await pool.query('SELECT * FROM orders where order_status = ?', [status]);
        res.json(rows);
    } catch (error){
        res.status(500).json({ error: error.message });
    }
})


const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running live on http://localhost:${PORT}`);
});