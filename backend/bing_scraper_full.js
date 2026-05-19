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

const fetchBingImage = async (query) => {
    return new Promise((resolve) => {
        const url = `https://www.bing.com/images/search?q=${encodeURIComponent(query)}`;
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    // Bing returns images inside murl":"..."
                    const regex = /murl&quot;:&quot;(https:\/\/[^&]+)&quot;/g;
                    let matches;
                    let imgUrls = [];
                    while ((matches = regex.exec(data)) !== null) {
                        // avoid weird tracking or tiny images if possible
                        imgUrls.push(matches[1]);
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

async function fixAllWithBing() {
    console.log("Starting Bing Image Fetcher to replace all inaccurate Wikipedia/generic images...");

    // First do Hotels
    const hotels = await new Promise(r => db.query("SELECT hotel_id, hotel_name, city FROM hotels", (err, res) => r(res)));
    for (let hotel of hotels) {
        let img = await fetchBingImage(`${hotel.hotel_name} hotel exterior ${hotel.city}`);
        if (img) {
            await new Promise(r => db.query('UPDATE hotels SET image_url=? WHERE hotel_id=?', [img, hotel.hotel_id], () => r()));
            console.log(`Hotel fixed: ${hotel.hotel_name}`);
        }
        await delay(1000); // 1s delay
    }

    // Then do Restaurants
    const restaurants = await new Promise(r => db.query("SELECT restaurant_id, restaurant_name, city FROM restaurants", (err, res) => r(res)));
    for (let rest of restaurants) {
        let img = await fetchBingImage(`${rest.restaurant_name} restaurant ${rest.city} inside food`);
        if (img) {
            await new Promise(r => db.query('UPDATE restaurants SET image_url=? WHERE restaurant_id=?', [img, rest.restaurant_id], () => r()));
            console.log(`Restaurant fixed: ${rest.restaurant_name}`);
        }
        await delay(1000);
    }

    // Finally Places (because some places might be bad too)
    const places = await new Promise(r => db.query("SELECT place_id, place_name, city FROM tourist_places", (err, res) => r(res)));
    for (let place of places) {
        let img = await fetchBingImage(`${place.place_name} ${place.city} tourist spot`);
        if (img) {
            await new Promise(r => db.query('UPDATE tourist_places SET image_url=? WHERE place_id=?', [img, place.place_id], () => r()));
            console.log(`Place fixed: ${place.place_name}`);
        }
        await delay(1000);
    }

    console.log("DONE! All items completely overhauled with Bing Image Search.");
    db.end();
}

fixAllWithBing();
