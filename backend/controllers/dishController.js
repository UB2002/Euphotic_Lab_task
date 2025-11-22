const db = require("../config/db");

exports.getDishes = (req, res) => {
  db.all("SELECT * FROM dishes ORDER BY dishId", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.toggleDishStatus = (io) => (req, res) => {
  const { id } = req.params;

  db.get("SELECT * FROM dishes WHERE dishId = ?", [id], (err, dish) => {
    if (!dish) return res.status(404).json({ message: "Dish not found" });

    const newStatus = !dish.isPublished;

    db.run(
      "UPDATE dishes SET isPublished = ? WHERE dishId = ?",
      [newStatus, id],
      () => {
        const updatedDish = { ...dish, isPublished: newStatus };

        // Send real-time update
        io.emit("dishUpdated", updatedDish);

        res.json(updatedDish);
      }
    );
  });
};
