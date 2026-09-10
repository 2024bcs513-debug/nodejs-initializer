const repository = require("./repository");

async function getEntities() {
  return repository.findAll();
}

async function addEntity({ name, email, course }) {
  await repository.create({ name, email, course });
  return { message: "EntityName added successfully" };
}

async function updateEntity(id, { name, email, course }) {
  await repository.updateById(id, { name, email, course });
  return { message: "EntityName updated successfully" };
}

async function deleteEntity(id) {
  await repository.deleteById(id);
  return { message: "EntityName deleted successfully" };
}

module.exports = {
  getEntities,
  addEntity,
  updateEntity,
  deleteEntity,
};
