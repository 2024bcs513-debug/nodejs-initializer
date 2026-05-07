const pool = require("../config/config");

// GET all entities
exports.getEntities = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM entities");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD new entity
exports.addEntityName = async (req, res) => {
  const { name, email, course } = req.body;
  try {
    await pool.query("INSERT INTO entities (name, email, course) VALUES (?, ?, ?)", 
      [name, email, course]);
    res.status(201).json({ message: "EntityName added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE entity
exports.updateEntityName = async (req, res) => {
  const { id } = req.params;
  const { name, email, course } = req.body;
  try {
    await pool.query("UPDATE entities SET name=?, email=?, course=? WHERE id=?", 
      [name, email, course, id]);
    res.json({ message: "EntityName updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE entity
exports.deleteEntityName = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM entities WHERE id=?", [id]);
    res.json({ message: "EntityName deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
