const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const session = require("express-session");
const bcrypt = require("bcrypt");

const app = express();

// ================= MIDDLEWARE =================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "http://localhost:3001",
    credentials: true,
  })
);

app.use(
  session({
    secret: "secretkey",
    resave: false,
    saveUninitialized: false,
  })
);

// ================= DATABASE =================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "mms",
});

db.connect((err) => {
  if (err) console.log("❌ DB ERROR:", err);
  else console.log("✅ Database Connected");
});

// ================= AUTH =================

// LOGIN
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username=?";

  db.query(sql, [username], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid login" });
    }

    const user = result[0];

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).json(err);

      if (!isMatch) {
        return res.status(401).json({ message: "Invalid login" });
      }

      req.session.user = {
        userid: user.userid,
        username: user.username,
      };

      res.json({ message: "Login Successful" });
    });
  });
});

// CREATE ACCOUNT
app.post("/api/create_account", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  db.query(
    "SELECT * FROM users WHERE username=?",
    [username],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.length > 0) {
        return res.status(409).json({ message: "User already exists" });
      }

      bcrypt.hash(password, 10, (err, hash) => {
        if (err) return res.status(500).json(err);

        db.query(
          "INSERT INTO users (username, password) VALUES (?, ?)",
          [username, hash],
          (err) => {
            if (err) return res.status(500).json(err);

            res.json({ message: "Account created successfully" });
          }
        );
      });
    }
  );
});

// ================= EMPLOYEE =================

// CREATE
app.post("/api/employee", (req, res) => {
  const { employeename, phone, salary } = req.body;

  if (!employeename || !phone || !salary) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const sql =
    "INSERT INTO employee (employeename, phone, salary) VALUES (?, ?, ?)";

  db.query(sql, [employeename, phone, salary], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json({ message: "Employee inserted", result });
  });
});

// READ
app.get("/api/employee", (req, res) => {
  db.query("SELECT * FROM employee", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// UPDATE
app.put("/api/employee/:id", (req, res) => {
  const { employeename, phone, salary } = req.body;

  db.query(
    "UPDATE employee SET employeename=?, phone=?, salary=? WHERE employeeid=?",
    [employeename, phone, salary, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Updated" });
    }
  );
});

// DELETE
app.delete("/api/employee/:id", (req, res) => {
  db.query(
    "DELETE FROM employee WHERE employeeid=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Deleted" });
    }
  );
});

// ================= PRODUCTS =================

// CREATE
app.post("/api/products", (req, res) => {
  const { productname, price } = req.body;

  if (!productname || !price) {
    return res.status(400).json({ message: "Missing fields" });
  }

  db.query(
    "INSERT INTO products (productname, price) VALUES (?, ?)",
    [productname, price],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product inserted" });
    }
  );
});

// READ
app.get("/api/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.post("/api/production", (req, res) => {
  const { employeeid, productid, productdate } = req.body;

  console.log("BODY:", req.body); //  DEBUG IMPORTANT

  if (!employeeid || !productid || !productdate) {
    return res.status(400).json({
      message: "employeeid, productid, productdate are required",
    });
  }

  const sql =
    "INSERT INTO production (employeeid, productid, productdate) VALUES (?, ?, ?)";

  db.query(sql, [employeeid, productid, productdate], (err, result) => {
    if (err) {
      console.log("❌ DB ERROR:", err.sqlMessage);
      return res.status(500).json({
        message: "Database error",
        error: err.sqlMessage,
      });
    }

    res.json({
      message: "Production saved successfully",
      result,
    });
  });
});

// READ
app.get("/api/production", (req, res) => {
  db.query("SELECT * FROM production", (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

// DELETE
app.delete("/api/production/:id", (req, res) => {
  db.query(
    "DELETE FROM production WHERE productionid=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Deleted successfully" });
    }
  );
});

// UPDATE
app.put("/api/production/:id", (req, res) => {
  const { employeeid, productid, productdate } = req.body;

  db.query(
    "UPDATE production SET employeeid=?, productid=?, productdate=? WHERE productionid=?",
    [employeeid, productid, productdate, req.params.id],
    (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }
      res.json({ message: "Updated successfully" });
    }
  );
});

// ================= REPORT =================
app.get("/api/report", (req, res) => {
  const sql = `
    SELECT 
      p.productionid,
      e.employeename,
      pr.productname,
      pr.price,
      p.productdate
    FROM production p
    JOIN employee e ON p.employeeid = e.employeeid
    JOIN products pr ON p.productid = pr.productid
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ================= START SERVER =================
app.listen(5000, () => {
  console.log(" Server running on port 5000");
});