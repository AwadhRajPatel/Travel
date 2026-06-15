require("dotenv").config({quiet: true,});
// require("dotenv").config();

const app = require("./app");

const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

connectDB();

app.listen(PORT, () => {
    console.log(`\x1b[35mServer Running On Port ${PORT}\x1b[0m`);
});