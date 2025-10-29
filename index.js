import express from "express";
import dbConnect from "./db/db.js";
import ContactRoutes from "./routes/contacts.routes.js";

const app = express();

// middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

const Port = process.env.port

dbConnect();

app.use("/", ContactRoutes);

app.listen(Port, () => {
  console.log(`✅ Server Started Successfully on http://localhost:3000`);
});
