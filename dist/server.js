// server.ts
import express from "express";

// router/router.ts
import { Router as Router2 } from "express";

// module/customer/customer.controller.ts
import { Router } from "express";
var router = Router();
router.get("/nam", (req, res) => {
  res.send("Customer endpoint");
});
var customer_controller_default = router;

// router/router.ts
var v1Router = Router2();
v1Router.use("/customer", customer_controller_default);
var router_default = v1Router;

// server.ts
var app = express();
app.use("/v1", router_default);
app.get("/", (req, res) => {
  res.send("Hello, World!");
});
var PORT = 3e3;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
