const db = require("./config/db");
const seedData = require("./data/seed");

function setupDatabase() {
  db.serialize(() => {
    db.run(
      `CREATE TABLE IF NOT EXISTS dishes (
        dishId TEXT PRIMARY KEY,
        dishName TEXT,
        imageUrl TEXT,
        isPublished BOOLEAN
      );`,
      (err) => {
        if (err) console.error("Table creation error:", err);
        else console.log("Table ready");
      }
    );


    db.get("SELECT COUNT(*) AS count FROM dishes", (err, row) => {
      if (row.count === 0) {
        console.log("Seeding initial data...");
        const stmt = db.prepare(
          `INSERT INTO dishes (dishId, dishName, imageUrl, isPublished) VALUES (?, ?, ?, ?)`
        );

        seedData.forEach((dish) => {
          stmt.run(dish.dishId, dish.dishName, dish.imageUrl, dish.isPublished);
        });

        stmt.finalize();
        console.log("Seed data inserted");
      } else {
        console.log("Seed skipped (data already exists)");
      }
    });
  });
}

module.exports = setupDatabase;
