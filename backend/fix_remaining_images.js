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

const fetchGoogleImage = async (query) => {
    return new Promise((resolve) => {
        const url = `https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=isch`;
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    // Look for the encrypted-tbn0.gstatic.com images which are the actual search results
                    const regex = /<img[^>]+src="(https:\/\/encrypted-tbn0\.gstatic\.com\/images[^"]+)"/g;
                    let matches;
                    let imgUrls = [];
                    while ((matches = regex.exec(data)) !== null) {
                        imgUrls.push(matches[1]);
                    }
                    if (imgUrls.length > 0) {
                        // Return the first valid thumbnail (often index 0 or 1 is best)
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

async function fixRemaining() {
    console.log("Starting Google Image Fetcher for remaining generic images...");

    // PLACES
    const places = await new Promise(r => db.query("SELECT place_id, place_name, city FROM tourist_places WHERE image_url LIKE '%unsplash%'", (err, res) => r(res)));
    for (let place of places) {
        let img = await fetchGoogleImage(`${place.place_name} ${place.city} tourist spot`);
        if (img) {
            await new Promise(r => db.query('UPDATE tourist_places SET image_url=? WHERE place_id=?', [img, place.place_id], () => r()));
            console.log(`Place fixed: ${place.place_name}`);
        }
        await delay(500);
    }

    // HOTELS
    const hotels = await new Promise(r => db.query("SELECT hotel_id, hotel_name, city FROM hotels WHERE image_url LIKE '%unsplash%'", (err, res) => r(res)));
    for (let hotel of hotels) {
        let img = await fetchGoogleImage(`${hotel.hotel_name} ${hotel.city} hotel exterior`);
        if (img) {
            await new Promise(r => db.query('UPDATE hotels SET image_url=? WHERE hotel_id=?', [img, hotel.hotel_id], () => r()));
            console.log(`Hotel fixed: ${hotel.hotel_name}`);
        }
        await delay(500);
    }

    // RESTAURANTS
    const restaurants = await new Promise(r => db.query("SELECT restaurant_id, restaurant_name, city FROM restaurants WHERE image_url LIKE '%unsplash%'", (err, res) => r(res)));
    for (let rest of restaurants) {
        let img = await fetchGoogleImage(`${rest.restaurant_name} restaurant ${rest.city} inside`);
        if (img) {
            await new Promise(r => db.query('UPDATE restaurants SET image_url=? WHERE restaurant_id=?', [img, rest.restaurant_id], () => r()));
            console.log(`Restaurant fixed: ${rest.restaurant_name}`);
        }
        await delay(500);
    }

    console.log("Done fixing remaining images!");
    db.end();
}

fixRemaining();
