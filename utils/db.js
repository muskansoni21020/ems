// import mysql from "mysql2";
// import dotenv from "dotenv";

// dotenv.config();

// const con = mysql.createConnection(process.env.DATABASE_URL);

// con.connect((err) => {
//   if (err) {
//     console.log("❌ DB Error:", err);
//   } else {
//     console.log("✅ Database Connected");
//   }
// });

// export default con;


// import mysql from "mysql2";
// import dotenv from "dotenv";

// dotenv.config();

// const con = mysql.createConnection({
//   host: process.env.DB_HOST,
//   port: process.env.DB_PORT,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
// });

// con.connect((err) => {
//   if (err) {
//     console.error("❌ DB Error:", err);
//   } else {
//     console.log("✅ Connected to Railway MySQL");
//   }
// });

// export default con;



// import mysql from "mysql2";


// const con = mysql.createConnection({
//   host: process.env.DB_HOST,
//   port: process.env.DB_PORT,
//   user: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
// });

// con.connect((err) => {
//   if (err) {
//     console.error("❌ DB Error:", err);
//   } else {
//     console.log("✅ Connected to Railway MySQL");
//   }
// });

// export default con;



import dotenv from "dotenv";
dotenv.config();


import mysql from "mysql2";

console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_USER:", process.env.DB_USER);

const con = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

con.connect((err) => {
  if (err) {
    console.error("❌ DB Error:", err);
  } else {
    console.log("✅ Connected to Railway MySQL");
  }
});

export default con;

