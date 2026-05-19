const mysql = require('mysql');
const https = require('https');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});
db.connect();

const delay = ms => new Promise(res => setTimeout(res, ms));

const fetchDDGImage = async (query) => {
    return new Promise((resolve) => {
        const url = `https://html.duckduckgo.com/html/?q=${encodeURIComponent(query + " exterior image")}`;
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    // DuckDuckGo image search results in HTML often have images like "//external-content.duckduckgo.com..."
                    const regex = /src="\/\/(external-content\.duckduckgo\.com\/iu\/\?u=[^"]+)"/g;
                    let matches;
                    let imgUrls = [];
                    while ((matches = regex.exec(data)) !== null) {
                        imgUrls.push("https://" + matches[1].replace(/&amp;/g, '&'));
                    }
                    if (imgUrls.length > 0) {
                        return resolve(imgUrls[0]);
                    }
                    resolve(null);
                } catch (e) {
                    resolve(null);
                }
            });
        }).on('error', () => resolve(null));
    });
};

async function fixFinal() {
    console.log("Starting DuckDuckGo Image Fetcher for final generic images...");

    // HOTELS
    const hotels = await new Promise(r => db.query("SELECT hotel_id, hotel_name, city FROM hotels WHERE image_url LIKE '%unsplash%'", (err, res) => r(res)));
    for (let hotel of hotels) {
        let img = await fetchDDGImage(`${hotel.hotel_name} ${hotel.city} hotel`);
        if (img) {
            await new Promise(r => db.query('UPDATE hotels SET image_url=? WHERE hotel_id=?', [img, hotel.hotel_id], () => r()));
            console.log(`Hotel fixed via DDG: ${hotel.hotel_name}`);
        }
        await delay(1000); // 1s delay to avoid blocking
    }

    // RESTAURANTS
    const restaurants = await new Promise(r => db.query("SELECT restaurant_id, restaurant_name, city FROM restaurants WHERE image_url LIKE '%unsplash%'", (err, res) => r(res)));
    for (let rest of restaurants) {
        let img = await fetchDDGImage(`${rest.restaurant_name} restaurant ${rest.city}`);
        if (img) {
            await new Promise(r => db.query('UPDATE restaurants SET image_url=? WHERE restaurant_id=?', [img, rest.restaurant_id], () => r()));
            console.log(`Restaurant fixed via DDG: ${rest.restaurant_name}`);
        }
        await delay(1000);
    }

    console.log("Done fixing ALL remaining images!");
    db.end();
}

fixFinal();
