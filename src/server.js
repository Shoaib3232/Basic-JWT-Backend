const dns = require('dns');
// Force Google DNS if needed (your working solution)
dns.setServers(['8.8.8.8', '8.8.4.4']);

const app = require("./app");
const config = require("./config/config");
const connectDB = require("./config/db");

// Connect to DB
connectDB().then(() => {
  app.listen(config.PORT, () => {
    console.log(`✅ Server running on port ${config.PORT}`);
    console.log(`📝 Day 1: JWT Authentication ready`);
    console.log(`🔐 Day 2: Password hashing with bcrypt ready`);
  });
}).catch(err => {
  console.error("Failed to connect to database:", err);
  process.exit(1);
});