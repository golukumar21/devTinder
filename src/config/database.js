const mongoose = require("mongoose");
const dns = require("node:dns/promises");
dns.setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = async () => {
  mongoose.connect(
    "mongodb+srv://golukumar21_db_user:aJKwMej3ai7A0zt2@namastenode.fblycvw.mongodb.net/devTinder",
  );
};

module.exports = connectDB;
