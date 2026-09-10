const pool = require("../../shared/config");

async function findAll() {
  const [rows] = await pool.query("SELECT * FROM entities");
  return rows;
}

async function create({ name, email, course }) {
  await pool.query(
    "INSERT INTO entities (name, email, course) VALUES (?, ?, ?)",
    [name, email, course]
  );
}

async function updateById(id, { name, email, course }) {
  await pool.query(
    "UPDATE entities SET name=?, email=?, course=? WHERE id=?",
    [name, email, course, id]
  );
}

async function deleteById(id) {
  await pool.query("DELETE FROM entities WHERE id=?", [id]);
}

module.exports = {
  findAll,
  create,
  updateById,
  deleteById,
};
