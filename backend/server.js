require("dotenv").config({ path: "./.env" });

const app = require("./src/app");
const sequelize = require("./src/db")
require("./src/models/issues")
require("./src/models/users")

const PORT = process.env.PORT || 4000;
const HOST = "127.0.0.1";

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log("[database] connected");

        await sequelize.sync();
        console.log("[database] synced");

        app.listen(PORT, HOST, () => {
            console.log(`[server] listening on ${HOST}:${PORT}`);
        });
    } catch (error) {
        console.error("[startup error]", error);
    }
};

startServer();