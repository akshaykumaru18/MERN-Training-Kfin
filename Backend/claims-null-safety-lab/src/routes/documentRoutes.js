const { Router } = require("express");
const {
  listDocuments,
  getDocument,
} = require("../controllers/documentController");

const documentRouter = Router();

documentRouter.get("/", listDocuments);
documentRouter.get("/:id", getDocument);

module.exports = { documentRouter };
