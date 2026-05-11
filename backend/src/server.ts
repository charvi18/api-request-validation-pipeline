import express from "express";
import cors from "cors";
import { buildChain } from "./chain/buildchain";
import { Request } from "./core/types";

const app = express();
app.use(cors());//request from browser 
app.use(express.json());//convert json body into js object 

const chain = buildChain();
//Auth → Role → RateLimit → Logging
app.post("/api/request", (req, res) => {
  const request: Request = req.body;

  const result = chain.handle(request);

  res.json(result);
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});