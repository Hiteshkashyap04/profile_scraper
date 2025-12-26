const { scrapeLinkedIn } = require('../scrapers/linkedin.scraper');
const { scrapeInstagram } = require('../scrapers/instagram.scraper');

exports.scrapeProfile = async (req, res) => {
    try {
        const { url, html } = req.body;

        if (!url || !html) {
            return res.status(400).json({ error: "Missing URL or HTML data" });
        }

        console.log(`Processing request for: ${url}`);

        let data = {};
        let platform = "";

        // URL Detection & Routing
        if (url.includes("linkedin.com/in/")) {
            platform = "linkedin";
            data = scrapeLinkedIn(html);
        } 
        else if (url.includes("instagram.com/")) {
            platform = "instagram";
            data = scrapeInstagram(html);
        } 
        else {
            return res.status(400).json({ error: "Unsupported Platform. Use LinkedIn or Instagram." });
        }

        // Return the clean data
        res.json({
            success: true,
            platform: platform,
            data: data
        });

    } catch (error) {
        console.error("Scraping Error:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};