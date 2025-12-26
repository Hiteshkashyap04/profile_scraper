const cheerio = require('cheerio');

const scrapeInstagram = (html) => {
    const $ = cheerio.load(html);
    let data = {
        username: "Not Found",
        name: "Not Found",
        followers: "0",
        following: "0",
        posts: "0",
        bio: "Not Found"
    };

    // STRATEGY: Meta Tags (The most reliable for your current output)
    try {
        // 1. Get Title for Name/Username
        const title = $('meta[property="og:title"]').attr('content') || $('title').text();
        const titleMatch = title.match(/^(.*?) \(@(.*?)\)/);
        
        if (titleMatch) {
            data.name = titleMatch[1].trim();
            data.username = titleMatch[2].trim();
        }

        // 2. Get Stats from Description
        const description = $('meta[property="og:description"]').attr('content');
        
        if (description) {
            // Split the string at the dash " - "
            // Part 1: "641 followers, 658 following, 221 posts"
            // Part 2: "see Instagram photos..."
            const parts = description.split(' - ');
            const statsText = parts[0]; 
            
            // Parse the stats (using lowercase check)
            const stats = statsText.split(', ');
            stats.forEach(stat => {
                const lowerStat = stat.toLowerCase(); // Convert to lowercase for checking
                
                if (lowerStat.includes('followers')) {
                    data.followers = stat.replace(/followers/i, '').trim();
                }
                if (lowerStat.includes('following')) {
                    data.following = stat.replace(/following/i, '').trim();
                }
                if (lowerStat.includes('posts')) {
                    data.posts = stat.replace(/posts/i, '').trim();
                }
            });

            // 3. Clean Bio Extraction
            // The meta description isn't the real user bio, it's an SEO summary.
            // For the real bio, we often have to look deeper, but let's try to find the JSON
            // or a specific schema script. 
            // If that fails, we leave "bio" as the full description string for now to avoid empty data.
            
            // Try to find the real bio in JSON-LD if available
            const scriptContent = $('script[type="application/ld+json"]').html();
            if (scriptContent) {
                try {
                    const jsonData = JSON.parse(scriptContent);
                    const user = Array.isArray(jsonData) ? jsonData[0] : jsonData;
                    if (user && user.description) {
                        data.bio = user.description;
                    }
                } catch(e) {
                    // JSON parse failed, keep existing bio or set to empty
                    data.bio = "Bio only available via full page render";
                }
            } else {
                // If no JSON, the meta description is the best we have
                data.bio = description; 
            }
        }
    } catch (e) {
        console.log("Scraping error:", e);
    }

    return data;
};

module.exports = { scrapeInstagram };