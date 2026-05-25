const { Router } = require("express");
const {
  listClaims,
  getClaim,
  getClaimSettlement,
} = require("../controllers/claimController");

const claimRouter = Router();

claimRouter.get("/", listClaims);
claimRouter.get("/:id/settlement", getClaimSettlement);
claimRouter.get("/:id", getClaim);

module.exports = { claimRouter };
