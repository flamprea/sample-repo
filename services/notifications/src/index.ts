import express from "express";
import { formatMoney } from "@acme/ts-common";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "notifications" });
});

app.post("/v1/webhooks/dispatch", (req, res) => {
  const { tenantId, templateId, amountCents } = req.body;
  console.log(
    JSON.stringify({
      event: "webhook.dispatch",
      tenantId,
      templateId,
      display: formatMoney(amountCents ?? 0),
    })
  );
  res.json({ status: "queued" });
});

const port = Number(process.env.PORT ?? 8090);
app.listen(port, () => {
  console.log(`notifications listening on ${port}`);
});
