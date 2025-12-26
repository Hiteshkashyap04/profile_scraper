const cheerio = require('cheerio');

const scrapeLinkedIn = (html) => {
    const $ = cheerio.load(html);
    
    // 1. Extract Name (Usually the only H1 on the profile page)
    const name = $('h1').first().text().trim();

    // 2. Extract Headline (Usually in the same section as H1, slightly smaller text)
    // We try a few common patterns used by LinkedIn
    let headline = $('.text-body-medium.break-words').first().text().trim();
    if (!headline) {
        headline = $('div[data-view-name="profile-card"] .text-body-medium').first().text().trim();
    }

    // 3. Extract Location (Usually spans in the top card)
    const location = $('.text-body-small.inline.t-black--light.break-words').first().text().trim();

    // 4. Extract About Section
    // This is often in a specific div id="about" or similar sections
    // We look for a section with an id containing 'about' and grab the text inside
    let about = '';
    const aboutSection = $('section').filter((i, el) => $(el).attr('id')?.includes('about'));
    if (aboutSection.length > 0) {
        // The text is usually in a span inside a div inside that section
        about = aboutSection.find('.inline-show-more-text').first().text().trim();
    }

    // 5. Follower Count
    // This is tricky. It's often in the top card "500 connections" or "1000 followers"
    // We look for text that strictly contains "followers" or "connections"
    let followers = '';
    let connections = '';
    
    $('li, span, div').each((i, el) => {
        const text = $(el).text().trim();
        if (text.includes('followers') && text.length < 30 && !followers) {
            followers = text;
        }
        if (text.includes('connections') && text.length < 30 && !connections) {
            connections = text;
        }
    });

    return {
        name: name || "Not Found",
        headline: headline || "Not Found",
        location: location || "Not Found",
        about: about.substring(0, 200) + "..." || "Not Found", // Truncate for cleanliness
        followers: followers || "Not Found",
        connections: connections || "Not Found"
    };
};

module.exports = { scrapeLinkedIn };