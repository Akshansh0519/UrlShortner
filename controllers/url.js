const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function handleGenerateNewShortURL(req, res) {
    const body = req.body;
    if (!body.url) return res.status(400).json({ error: "URL is required" });
    const shortId = nanoid(8);
    await URL.create({
        shortID: shortId,
        redirectURL: body.url,
        visitHistory: [],
    });

    return res.json({ id: shortId, msg: "Short URL generated successfully"})
}

async function handleGetAnalytics(req, res){
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortID: shortId });
    if (!result) {
        return res.status(404).json({ error: "Short URL not found" });
    }
    return res.json({
        totalClicks : result.visitHistory.length,
        analytics : result.visitHistory,
    });   
}

module.exports = {
    handleGenerateNewShortURL,
    handleGetAnalytics,
}