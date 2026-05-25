/**
 * ENTRY POINT — NOT MIGRATED
 * Students: server.ts, strict + strictNullChecks, remove all require() in TS files.
 */
const express = require("express");
const { logger } = require("./middleware/logger");
const { errorHandler } = require("./middleware/errorHandler");
const { policyholderRouter } = require("./routes/policyholderRoutes");
const { policyRouter } = require("./routes/policyRoutes");
const { claimRouter } = require("./routes/claimRoutes");
const { documentRouter } = require("./routes/documentRoutes");
const { payoutRouter } = require("./routes/payoutRoutes");

const PORT = process.env.PORT || 4200;
const app = express();

app.use(express.json());
app.use(logger);

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "claims-null-safety-lab" });
});

app.use("/api/policyholders", policyholderRouter);
app.use("/api/policies", policyRouter);
app.use("/api/claims", claimRouter);
app.use("/api/documents", documentRouter);
app.use("/api/payouts", payoutRouter);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Claims API running on http://localhost:${PORT}`);
});

module.exports = { app };
