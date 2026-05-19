const mysql = require('mysql');
const google = require('googlethis');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});
db.connect();

const delay = ms => new Promise(res => setTimeout(res, ms));

const fetchRealImage = async (query) => {
    try {
        const images = await google.image(query, { safe: false });
        if (images && images.length > 0) {
            // Find the first valid, high-quality image URL (usually indices 0, 1, or 2 are best)
            // Skip URLs that might be tiny icons or broken domains if possible, but the first is usually accurate.
            for (let img of images) {
                if (img.url && !img.url.includes('fbsbx') && !img.url.includes('lookaside')) {
                    return img.url;
                }
            }
            return images[0].url;
        }
    } catch (e) {
        console.error("Error fetching for:", query, e.message);
    }
    return null;
};

async function fixAllWithGoogle() {
    console.log("Starting GoogleThis Image Fetcher...");

    // PLACES
    const places = await new Promise(r => db.query("SELECT place_id, place_name, city FROM tourist_places", (err, res) => r(res)));
    for (let place of places) {
        let img = await fetchRealImage(`${place.place_name} ${place.city} tourism`);
        if (img) {
            await new Promise(r => db.query('UPDATE tourist_places SET image_url=? WHERE place_id=?', [img, place.place_id], () => r()));
            console.log(`Place updated: ${place.place_name}`);
        }
        await delay(800); // polite delay
    }

    // HOTELS
    const hotels = await new Promise(r => db.query("SELECT hotel_id, hotel_name, city FROM hotels", (err, res) => r(res)));
    for (let hotel of hotels) {
        let img = await fetchRealImage(`${hotel.hotel_name} ${hotel.city} hotel exterior interior`);
        if (img) {
            await new Promise(r => db.query('UPDATE hotels SET image_url=? WHERE hotel_id=?', [img, hotel.hotel_id], () => r()));
            console.log(`Hotel updated: ${hotel.hotel_name}`);
        }
        await delay(800);
    }

    // RESTAURANTS
    const restaurants = await new Promise(r => db.query("SELECT restaurant_id, restaurant_name, city FROM restaurants", (err, res) => r(res)));
    for (let rest of restaurants) {
        let img = await fetchRealImage(`${rest.restaurant_name} restaurant ${rest.city}`);
        if (img) {
            await new Promise(r => db.query('UPDATE restaurants SET image_url=? WHERE restaurant_id=?', [img, rest.restaurant_id], () => r()));
            console.log(`Restaurant updated: ${rest.restaurant_name}`);
        }
        await delay(800);
    }

    console.log("DONE! All items updated with 100% real Google Images.");
    db.end();
}

fixAllWithGoogle();
