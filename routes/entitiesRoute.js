const express = require("express");
const router = express.Router();
const { getEntities, addEntityName, updateEntityName, deleteEntityName } = require("../controllers/entityControllers");

router.get("/", getEntities);
router.post("/", addEntityName);
router.put("/:id", updateEntityName);
router.delete("/:id", deleteEntityName);

module.exports = router;
