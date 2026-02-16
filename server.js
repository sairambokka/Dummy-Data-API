const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

function loadData() {
  const csv = fs.readFileSync(path.join(__dirname, "DummyData.csv"), "utf-8");
  const lines = csv.trim().split("\n");
  const headers = lines[0].split(",");
  return lines.slice(1).map((line) => {
    const values = line.split(",");
    return {
      salesOrder: values[0],
      customer: values[1],
      material: values[2],
      qty: Number(values[3]),
      deliveryDate: values[4],
      status: values[5],
    };
  });
}

// GET /orders - all orders, with optional query filters
app.get("/orders", (req, res) => {
  let data = loadData();
  const { customer, material, status } = req.query;
  if (customer) data = data.filter((d) => d.customer === customer);
  if (material) data = data.filter((d) => d.material === material);
  if (status) data = data.filter((d) => d.status === status);
  res.json(data);
});

// GET /orders/:salesOrder - single order by sales order number
app.get("/orders/:salesOrder", (req, res) => {
  const order = loadData().find((d) => d.salesOrder === req.params.salesOrder);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}`);
});
