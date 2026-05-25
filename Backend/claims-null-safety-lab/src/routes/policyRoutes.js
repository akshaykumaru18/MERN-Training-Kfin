const { Router } = require("express");
const { listPolicies, getPolicy } = require("../controllers/policyController");

const policyRouter = Router();

policyRouter.get("/", listPolicies);
policyRouter.get("/:id", getPolicy);

module.exports = { policyRouter };
