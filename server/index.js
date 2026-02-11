const express = require('express');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Database Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",       // Default XAMPP user
    password: "",       // Default XAMPP password is empty
    database: "agro_db"
});

db.connect((err) => {
    if (err) console.log("Error connecting to DB");
    else console.log("Connected to MySQL");
});

// --- API ROUTES ---

// 1. Register User
app.post('/api/signup', (req, res) => {
    const { username, email, password } = req.body;
    const sql = "INSERT INTO USER (username, email, password) VALUES (?, ?, ?)";
    db.query(sql, [username, email, password], (err, result) => {
        if (err) return res.json({ Error: "Error signing up" });
        return res.json({ Status: "Success" });
    });
});

// 2. Login User
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const sql = "SELECT * FROM USER WHERE username = ? AND password = ?";
    db.query(sql, [username, password], (err, data) => {
        if (err) return res.json("Error");
        if (data.length > 0) return res.json("Success");
        else return res.json("No Record");
    });
});

// 3. Register Farmer (This will fire the DB Trigger automatically)
app.post('/api/add-farmer', (req, res) => {
    const { farmername, adharnumber, gender, age, phonenumber, address, farming_fid } = req.body;
    const sql = "INSERT INTO REGISTER (farmername, adharnumber, gender, age, phonenumber, address, farming_fid) VALUES (?,?,?,?,?,?,?)";
    db.query(sql, [farmername, adharnumber, gender, age, phonenumber, address, farming_fid], (err, result) => {
        if (err) return res.json({ Error: err.message });
        return res.json({ Status: "Success" });
    });
});

// 4. Add Agro Product
app.post('/api/add-product', (req, res) => {
    const { username, email, productdesc, productname } = req.body;
    const sql = "INSERT INTO ADDAGROPRODUCTS (username, email, productdesc, productname) VALUES (?,?,?,?)";
    db.query(sql, [username, email, productdesc, productname], (err, result) => {
        if (err) return res.json({ Error: err.message });
        return res.json({ Status: "Success" });
    });
});

// 5. Get Logs (View the TRIG table data)
app.get('/api/logs', (req, res) => {
    const sql = "SELECT * FROM TRIG";
    db.query(sql, (err, data) => {
        if (err) return res.json(err);
        return res.json(data);
    });
});

app.listen(8081, () => {
    console.log("Server running on port 8081");
});