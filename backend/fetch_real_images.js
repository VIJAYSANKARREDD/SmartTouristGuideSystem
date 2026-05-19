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

const fetchWikipediaImage = async (query) => {
    return new Promise((resolve) => {
        const url = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&prop=pageimages&format=json&pithumbsize=800`;
        https.get(url, { headers: { 'User-Agent': 'SmartTouristBot/1.0 (test@example.com)' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    if (json.query && json.query.pages) {
                        const pages = Object.values(json.query.pages);
                        // Sort by index to get the most relevant
                        pages.sort((a, b) => a.index - b.index);
                        for (let p of pages) {
                            if (p.thumbnail && p.thumbnail.source) {
                                return resolve(p.thumbnail.source);
                            }
                        }
                    }
                    resolve(null);
                } catch (e) {
                    resolve(null);
                }
            });
        }).on('error', () => resolve(null));
    });
};

const genericImages = {
    'Mall': 'https://images.unsplash.com/photo-1519567281027-11576bf42611?auto=format&fit=crop&w=800&q=80',
    'Park': 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=800&q=80',
    'Temple': 'https://images.unsplash.com/photo-1623940176472-88600028292d?auto=format&fit=crop&w=800&q=80',
    'Lake': 'https://images.unsplash.com/photo-1590050752117-23aae2362f39?auto=format&fit=crop&w=800&q=80',
    'Palace': 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=800&q=80',
    'Road': 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80',
    'Street': 'https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=800&q=80',
    'Zoo': 'https://images.unsplash.com/photo-1574068468668-a05a11f871da?auto=format&fit=crop&w=800&q=80',
    'Museum': 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?auto=format&fit=crop&w=800&q=80',
    'Hotel': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    'Restaurant': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    'Cafe': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    'SouthIndian': 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80'
};

const getGenericImage = (name, type) => {
    name = name.toLowerCase();
    if (type === 'Hotel') return genericImages['Hotel'];
    if (type === 'Restaurant') {
        if(name.includes('mtr') || name.includes('brahmin') || name.includes('vidyarthi')) return genericImages['SouthIndian'];
        if(name.includes('coffee') || name.includes('cafe')) return genericImages['Cafe'];
        return genericImages['Restaurant'];
    }
    if (name.includes('mall') || name.includes('city') || name.includes('center')) return genericImages['Mall'];
    if (name.includes('park') || name.includes('garden')) return genericImages['Park'];
    if (name.includes('temple') || name.includes('church') || name.includes('mosque')) return genericImages['Temple'];
    if (name.includes('lake') || name.includes('water')) return genericImages['Lake'];
    if (name.includes('palace') || name.includes('fort')) return genericImages['Palace'];
    if (name.includes('road') || name.includes('street')) return genericImages['Road'];
    if (name.includes('zoo') || name.includes('wildlife')) return genericImages['Zoo'];
    if (name.includes('museum') || name.includes('planetarium')) return genericImages['Museum'];
    
    return 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=800&q=80'; // Fallback nature
};

async function updateAll() {
    console.log("Starting Wikipedia Image Fetcher...");

    // PLACES
    const places = await new Promise(r => db.query('SELECT place_id, place_name, city FROM tourist_places', (err, res) => r(res)));
    for (let place of places) {
        let img = await fetchWikipediaImage(`${place.place_name} ${place.city}`);
        if (!img) img = getGenericImage(place.place_name, 'Place');
        await new Promise(r => db.query('UPDATE tourist_places SET image_url=? WHERE place_id=?', [img, place.place_id], () => r()));
        console.log(`Place: ${place.place_name} -> ${img.substring(0,40)}...`);
        await delay(300); // polite rate limit
    }

    // HOTELS
    const hotels = await new Promise(r => db.query('SELECT hotel_id, hotel_name, city FROM hotels', (err, res) => r(res)));
    for (let hotel of hotels) {
        let img = await fetchWikipediaImage(`${hotel.hotel_name} ${hotel.city} hotel`);
        if (!img) img = getGenericImage(hotel.hotel_name, 'Hotel');
        await new Promise(r => db.query('UPDATE hotels SET image_url=? WHERE hotel_id=?', [img, hotel.hotel_id], () => r()));
        console.log(`Hotel: ${hotel.hotel_name} -> ${img.substring(0,40)}...`);
        await delay(300);
    }

    // RESTAURANTS
    const restaurants = await new Promise(r => db.query('SELECT restaurant_id, restaurant_name, city FROM restaurants', (err, res) => r(res)));
    for (let rest of restaurants) {
        let img = await fetchWikipediaImage(`${rest.restaurant_name} restaurant ${rest.city}`);
        if (!img) img = getGenericImage(rest.restaurant_name, 'Restaurant');
        await new Promise(r => db.query('UPDATE restaurants SET image_url=? WHERE restaurant_id=?', [img, rest.restaurant_id], () => r()));
        console.log(`Restaurant: ${rest.restaurant_name} -> ${img.substring(0,40)}...`);
        await delay(300);
    }

    console.log("Done updating all images!");
    db.end();
}

updateAll();
