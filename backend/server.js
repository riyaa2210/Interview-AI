require("dotenv").config()

const app = require("./src/app")   // ✅ ONLY IMPORT APP
const connect = require("./src/config/database")

const PORT = 5000

connect()

app.listen(PORT, () => {
  console.log("server is running")
})