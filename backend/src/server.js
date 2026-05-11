"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const buildchain_1 = require("./chain/buildchain");
const app = (0, express_1.default)();
app.use((0, cors_1.default)()); //request from browser 
app.use(express_1.default.json()); //convert json body into js object 
const chain = (0, buildchain_1.buildChain)();
//Auth → Role → RateLimit → Logging
app.post("/api/request", (req, res) => {
    const request = req.body;
    const result = chain.handle(request);
    res.json(result);
});
app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
