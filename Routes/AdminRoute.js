// import express from "express";
// import con from "../utils/db.js";
// import jwt from "jsonwebtoken";
// import bcrypt from 'bcrypt'
// import multer from "multer";
// import path from "path";

// const router = express.Router();


// // image upload 
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, 'Public/Images')
//     },
//     filename: (req, file, cb) => {
//         cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname))
//     }
// })
// const upload = multer({
//     storage: storage
// })

// router.post("/adminlogin", (req, res) => {
//   const sql = "SELECT * from admin Where email = ? and password = ?";
//   con.query(sql, [req.body.email, req.body.password], (err, result) => {
//     if (err) return res.json({ loginStatus: false, Error: "Query error" });
//     if (result.length > 0) {
//       const email = result[0].email;
//       const token = jwt.sign(
//         { role: "admin", email: email, id: result[0].id },
//         "jwt_secret_key",
//         { expiresIn: "1d" }
//       );
//       res.cookie('token', token)
//       return res.json({ loginStatus: true });
//     } else {
//         return res.json({ loginStatus: false, Error:"wrong email or password" });
//     }
//   });
// });

// router.get('/category', (req, res) => {
//     const sql = "SELECT * FROM category";
//     con.query(sql, (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"})
//         return res.json({Status: true, Result: result})
//     })
// })

// router.post('/add_category', (req, res) => {
//     const sql = "INSERT INTO category (`name`) VALUES (?)"
//     con.query(sql, [req.body.category], (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"})
//         return res.json({Status: true})
//     })
// })




// router.post('/add_employee',upload.single('image'), (req, res) => {
//     const sql = `INSERT INTO employee 
//     (name,email,password, address, salary,image, category_id) 
//     VALUES (?)`;
//     bcrypt.hash(req.body.password, 10, (err, hash) => {
//         if(err) return res.json({Status: false, Error: "Query Error"})
//         const values = [
//             req.body.name,
//             req.body.email,
//             hash,
//             req.body.address,
//             req.body.salary, 
//             req.file.filename,
//             req.body.category_id
//         ]
//         con.query(sql, [values], (err, result) => {
//             if(err) return res.json({Status: false, Error: err})
//             return res.json({Status: true})
//         })
//     })
// })

// router.get('/employee', (req, res) => {
//     const sql = "SELECT * FROM employee";
//     con.query(sql, (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"})
//         return res.json({Status: true, Result: result})
//     })
// })

// router.get('/employee/:id', (req, res) => {
//     const id = req.params.id;
//     const sql = "SELECT * FROM employee WHERE id = ?";
//     con.query(sql,[id], (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"})
//         return res.json({Status: true, Result: result})
//     })
// })

// router.put('/edit_employee/:id', (req, res) => {
//     const id = req.params.id;
//     const sql = `UPDATE employee 
//         set name = ?, email = ?, salary = ?, address = ?, category_id = ? 
//         Where id = ?`
//     const values = [
//         req.body.name,
//         req.body.email,
//         req.body.salary,
//         req.body.address,
//         req.body.category_id
//     ]
//     con.query(sql,[...values, id], (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"+err})
//         return res.json({Status: true, Result: result})
//     })
// })

// router.delete('/delete_employee/:id', (req, res) => {
//     const id = req.params.id;
//     const sql = "delete from employee where id = ?"
//     con.query(sql,[id], (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"+err})
//         return res.json({Status: true, Result: result})
//     })
// })

// router.get('/admin_count', (req, res) => {
//     const sql = "select count(id) as admin from admin";
//     con.query(sql, (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"+err})
//         return res.json({Status: true, Result: result})
//     })
// })

// router.get('/employee_count', (req, res) => {
//     const sql = "select count(id) as employee from employee";
//     con.query(sql, (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"+err})
//         return res.json({Status: true, Result: result})
//     })
// })

// router.get('/salary_count', (req, res) => {
//     const sql = "select sum(salary) as salaryOFEmp from employee";
//     con.query(sql, (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"+err})
//         return res.json({Status: true, Result: result})
//     })
// })

// router.get('/admin_records', (req, res) => {
//     const sql = "select * from admin"
//     con.query(sql, (err, result) => {
//         if(err) return res.json({Status: false, Error: "Query Error"+err})
//         return res.json({Status: true, Result: result})
//     })
// })

// router.get('/logout', (req, res) => {
//     res.clearCookie('token')
//     return res.json({Status: true})
// })

// export { router as adminRouter };



import express from "express";
import con from "../utils/db.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import multer from "multer";
import path from "path";

const router = express.Router();


// 🔥 GLOBAL API LOG
router.use((req, res, next) => {
  console.log(`🔥 API HIT: ${req.method} ${req.url}`);
  next();
});


// ================= IMAGE UPLOAD =================
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./Public/Images");   // ✅ ensure folder exists
  },
  filename: (req, file, cb) => {
    cb(null, file.fieldname + "_" + Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });


// ================= ADMIN LOGIN =================
router.post("/adminlogin", (req, res) => {
  const sql = "SELECT * FROM admin WHERE email = ? AND password = ?";
  
  con.query(sql, [req.body.email, req.body.password], (err, result) => {
    if (err) {
      console.error("❌ Admin Login Error:", err);
      return res.json({ loginStatus: false, Error: err.message });
    }

    if (result.length > 0) {
      const token = jwt.sign(
        { role: "admin", id: result[0].id },
        "jwt_secret_key",
        { expiresIn: "1d" }
      );

      res.cookie("token", token);
      return res.json({ loginStatus: true });
    } else {
      return res.json({ loginStatus: false, Error: "Wrong email or password" });
    }
  });
});


// ================= CATEGORY =================
router.get("/category", (req, res) => {
  const sql = "SELECT * FROM category";

  con.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Fetch Category Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true, Result: result });
  });
});


// ================= ADD CATEGORY =================
router.post("/add_category", (req, res) => {
  const sql = "INSERT INTO category (`name`) VALUES (?)";

  con.query(sql, [req.body.category], (err, result) => {
    if (err) {
      console.error("❌ Add Category Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true });
  });
});


// ================= ADD EMPLOYEE =================
router.post("/add_employee", upload.single("image"), (req, res) => {
  console.log("📦 Incoming Data:", req.body);
  console.log("📁 File:", req.file);

  const sql = `INSERT INTO employee 
    (name,email,password,address,salary,image,category_id) 
    VALUES (?)`;

  bcrypt.hash(req.body.password, 10, (err, hash) => {
    if (err) {
      console.error("❌ Password Hash Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    const values = [
      req.body.name,
      req.body.email,
      hash,
      req.body.address,
      req.body.salary,
      req.file ? req.file.filename : null,
      req.body.category_id
    ];

    con.query(sql, [values], (err, result) => {
      if (err) {
        console.error("❌ Insert Employee Error:", err);
        return res.json({ Status: false, Error: err.message });
      }

      return res.json({ Status: true });
    });
  });
});


// ================= GET EMPLOYEES =================
router.get("/employee", (req, res) => {
  const sql = "SELECT * FROM employee";

  con.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Fetch Employee Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true, Result: result });
  });
});


// ================= GET EMPLOYEE BY ID =================
router.get("/employee/:id", (req, res) => {
  const sql = "SELECT * FROM employee WHERE id = ?";

  con.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error("❌ Fetch Employee By ID Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true, Result: result });
  });
});


// ================= UPDATE EMPLOYEE =================
router.put("/edit_employee/:id", (req, res) => {
  const sql = `UPDATE employee 
    SET name=?, email=?, salary=?, address=?, category_id=? 
    WHERE id=?`;

  const values = [
    req.body.name,
    req.body.email,
    req.body.salary,
    req.body.address,
    req.body.category_id,
    req.params.id
  ];

  con.query(sql, values, (err, result) => {
    if (err) {
      console.error("❌ Update Employee Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true, Result: result });
  });
});


// ================= DELETE EMPLOYEE =================
router.delete("/delete_employee/:id", (req, res) => {
  const sql = "DELETE FROM employee WHERE id=?";

  con.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error("❌ Delete Employee Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true, Result: result });
  });
});


// ================= COUNTS =================
router.get("/admin_count", (req, res) => {
  con.query("SELECT COUNT(id) AS admin FROM admin", (err, result) => {
    if (err) {
      console.error("❌ Admin Count Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true, Result: result });
  });
});

router.get("/employee_count", (req, res) => {
  con.query("SELECT COUNT(id) AS employee FROM employee", (err, result) => {
    if (err) {
      console.error("❌ Employee Count Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true, Result: result });
  });
});

router.get("/salary_count", (req, res) => {
  con.query("SELECT SUM(salary) AS salary FROM employee", (err, result) => {
    if (err) {
      console.error("❌ Salary Count Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true, Result: result });
  });
});


// ================= ADMIN RECORDS =================
router.get("/admin_records", (req, res) => {
  con.query("SELECT * FROM admin", (err, result) => {
    if (err) {
      console.error("❌ Admin Records Error:", err);
      return res.json({ Status: false, Error: err.message });
    }

    return res.json({ Status: true, Result: result });
  });
});


// ================= LOGOUT =================
router.get("/logout", (req, res) => {
  res.clearCookie("token");
  return res.json({ Status: true });
});


export { router as adminRouter };
