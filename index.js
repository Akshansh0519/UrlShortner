require("dotenv").config(); // 1. Load environment variables first
const express = require("express"); 
const connectMongoDB = require("./connect"); 
const URL = require("./models/url");    
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI; // 2. Access the connection string

// 3. Connect to MongoDB
connectMongoDB(MONGO_URI) 
    .then(() => console.log("MongoDB Connected Successfully!"))
    .catch((err) => console.error("MongoDB Connection Error: ", err));

const urlRoute = require("./routes/url");

app.get('/test',(req,res) => {
    return res.end("<h1>Hey this is Akshansh's Server</h1>")
});

app.use("/url", urlRoute);

app.get("/:shortId", async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        { shortID: shortId },
        { $push: { visitHistory: { timestamps: Date.now() } } }
    );
    if (!entry) {
        return res.status(404).json({ error: "Short URL not found" });
    }
    return res.redirect(entry.redirectURL);
});

app.listen(PORT, () => {
    console.log(`Server running on PORT : ${PORT}`);
});
