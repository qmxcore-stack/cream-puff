import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cors from "cors";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cors());

  // Toyyibpay API endpoint
  app.post("/api/create-bill", async (req, res) => {
    try {
      const { billName, billDescription, billAmount, billReturnUrl, billTo, billEmail, billPhone } = req.body;

      const secretKey = process.env.TOYYIBPAY_SECRET_KEY;
      const categoryCode = process.env.TOYYIBPAY_CATEGORY_CODE;

      if (!secretKey || !categoryCode) {
        throw new Error("Toyyibpay credentials are not configured.");
      }

      const toyyibpayEndpoint = "https://dev.toyyibpay.com/index.php/api/createBill";

      // billAmount should be in cents (e.g. 100 for RM 1.00)
      const amountInCents = Math.round(parseFloat(billAmount) * 100);

      const formData = new URLSearchParams();
      formData.append("userSecretKey", secretKey);
      formData.append("categoryCode", categoryCode);
      formData.append("billName", billName);
      formData.append("billDescription", billDescription);
      formData.append("billPriceSetting", "1"); // fixed price
      formData.append("billPayorInfo", "1"); // require info
      formData.append("billAmount", amountInCents.toString());
      formData.append("billReturnUrl", billReturnUrl || process.env.APP_URL || "http://localhost:3000");
      formData.append("billCallbackUrl", "");
      formData.append("billExternalReferenceNo", `REF-${Date.now()}`);
      formData.append("billTo", billTo);
      formData.append("billEmail", billEmail);
      formData.append("billPhone", billPhone);
      formData.append("billSplitPayment", "0");
      formData.append("billSplitPaymentArgs", "");
      formData.append("billPaymentChannel", "0");
      formData.append("billDisplayMerchant", "1");

      const response = await fetch(toyyibpayEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: formData.toString()
      });

      const data = await response.json();

      if (data && data.length > 0 && data[0].BillCode) {
        res.json({ success: true, billCode: data[0].BillCode, paymentUrl: `https://dev.toyyibpay.com/${data[0].BillCode}` });
      } else {
        throw new Error(JSON.stringify(data));
      }
    } catch (error: any) {
      console.error("Toyyibpay error:", error);
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
