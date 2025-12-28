const express = require("express");
const app = express();
require("dotenv").config();

const PORT = process.env.PORT || 3000;

// middleware
app.use(express.json());

const fileupload = require("express-fileupload");
app.use(
  fileupload({
    useTempFiles: true,
    tempFileDir: "/tmp",
  })
);

// DB connection
const db = require("./config/database");
db.connect();

// Cloudinary connection
const cloudinary = require("./config/cloudinary");
cloudinary.cloudinaryConnect();

// routes
const Upload = require("./routes/fileupload.routes");
app.use("/api/v1/upload", Upload);

// server
app.listen(PORT, () => {
  console.log(`App running at ${PORT}`);
});
 