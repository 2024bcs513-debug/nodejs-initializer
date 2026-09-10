const service = require("./service");

async function getEntities(req, res) {
  try {
    const rows = await service.getEntities();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function addEntityName(req, res) {
  const { name, email, course } = req.body;
  try {
    const result = await service.addEntity({ name, email, course });
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateEntityName(req, res) {
  const { id } = req.params;
  const { name, email, course } = req.body;
  try {
    const result = await service.updateEntity(id, { name, email, course });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteEntityName(req, res) {
  const { id } = req.params;
  try {
    const result = await service.deleteEntity(id);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  getEntities,
  addEntityName,
  updateEntityName,
  deleteEntityName,
};
