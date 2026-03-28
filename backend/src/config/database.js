const dotenv = require("dotenv")
const mongoose = require("mongoose")

dotenv.config()

async function connect() {
  try {
    console.log("Attempting to connect with URI:", process.env.DB_URL)

    await mongoose.connect(process.env.DB_URL)

    console.log("✅ DB connected")
  } catch (err) {
    console.log("❌ Connection error:", err.message)
  }
}

module.exports = connect