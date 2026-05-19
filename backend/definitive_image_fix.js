const mysql = require('mysql');
const https = require('https');
const http = require('http');

const db = mysql.createConnection({ host: 'localhost', user: 'root', password: 'VIJAYREDDY', database: 'smart_tourist_guide' });
db.connect();

const delay = ms => new Promise(res => setTimeout(res, ms));

// Step 1: Try Wikipedia API
const fetchWikipediaImage = async (query) => {
    return new Promise((resolve) => {
        const path = `/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&prop=pageimages&format=json&pithumbsize=800`;
        https.get({ hostname: 'en.wikipedia.org', path, headers: { 'User-Agent': 'SmartTouristBot/1.0 (test@example.com)' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const json = JSON.parse(data);
                    if (json.query && json.query.pages) {
                        const pages = Object.values(json.query.pages).sort((a, b) => a.index - b.index);
                        for (let p of pages) {
                            if (p.thumbnail && p.thumbnail.source && !p.thumbnail.source.includes('.svg') && !p.thumbnail.source.includes('logo')) {
                                return resolve(p.thumbnail.source);
                            }
                        }
                    }
                    resolve(null);
                } catch (e) { resolve(null); }
            });
        }).on('error', () => resolve(null));
    });
};

// Step 2: Fallback to Bing Image Search
const fetchBingImage = async (query) => {
    return new Promise((resolve) => {
        const url = `https://www.bing.com/images/search?q=${encodeURIComponent(query)}&first=1`;
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    const regex = /murl&quot;:&quot;(https?:\/\/[^&]+)&quot;/g;
                    let matches;
                    let urls = [];
                    while ((matches = regex.exec(data)) !== null) {
                        urls.push(matches[1]);
                    }
                    resolve(urls.length > 0 ? urls[0] : null);
                } catch (e) { resolve(null); }
            });
        }).on('error', () => resolve(null));
    });
};

// Step 3: Validate a URL actually returns an image (status 200 or 301/302)
const validateUrl = async (url) => {
    return new Promise((resolve) => {
        const client = url.startsWith('https') ? https : http;
        const req = client.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 5000 }, (res) => {
            // 200 = OK, 301/302 = redirect (still valid)
            resolve(res.statusCode >= 200 && res.statusCode < 400);
            res.destroy();
        });
        req.on('error', () => resolve(false));
        req.on('timeout', () => { req.destroy(); resolve(false); });
    });
};

// Combined fetcher: Wikipedia -> Bing -> validate
const getVerifiedImage = async (name, city, type) => {
    // Try Wikipedia with specific query
    let wikiQuery;
    if (type === 'place') wikiQuery = `${name} ${city}`;
    else if (type === 'hotel') wikiQuery = `${name} hotel ${city}`;
    else wikiQuery = `${name} restaurant ${city}`;

    let img = await fetchWikipediaImage(wikiQuery);
    if (img) {
        const valid = await validateUrl(img);
        if (valid) return { url: img, source: 'Wikipedia' };
    }

    // Fallback: Bing
    let bingQuery;
    if (type === 'place') bingQuery = `${name} ${city} tourist place photo`;
    else if (type === 'hotel') bingQuery = `${name} ${city} hotel building photo`;
    else bingQuery = `${name} ${city} restaurant food photo`;

    img = await fetchBingImage(bingQuery);
    if (img) {
        const valid = await validateUrl(img);
        if (valid) return { url: img, source: 'Bing' };
    }

    return null;
};

async function fixEverything() {
    const usedUrls = new Set();
    let wikiCount = 0, bingCount = 0, failCount = 0;

    console.log('=== STARTING COMPLETE IMAGE OVERHAUL ===');
    console.log('Processing all tourist_places, hotels, and restaurants...\n');

    // --- PLACES ---
    const places = await new Promise(r => db.query('SELECT place_id, place_name, city FROM tourist_places ORDER BY city', (e, res) => r(res)));
    console.log(`--- Processing ${places.length} PLACES ---`);
    for (let p of places) {
        const result = await getVerifiedImage(p.place_name, p.city, 'place');
        if (result && !usedUrls.has(result.url)) {
            usedUrls.add(result.url);
            await new Promise(r => db.query('UPDATE tourist_places SET image_url=? WHERE place_id=?', [result.url, p.place_id], r));
            if (result.source === 'Wikipedia') wikiCount++; else bingCount++;
            console.log(`  ✅ [${result.source}] ${p.place_name} (${p.city})`);
        } else if (result) {
            // URL was already used (duplicate) — try Bing with a slightly different query
            const alt = await fetchBingImage(`${p.place_name} ${p.city} travel tourism`);
            if (alt && !usedUrls.has(alt)) {
                usedUrls.add(alt);
                await new Promise(r => db.query('UPDATE tourist_places SET image_url=? WHERE place_id=?', [alt, p.place_id], r));
                bingCount++;
                console.log(`  ✅ [Bing-Alt] ${p.place_name} (${p.city})`);
            } else {
                failCount++;
                console.log(`  ❌ FAIL: ${p.place_name} (${p.city}) - duplicate or no result`);
            }
        } else {
            failCount++;
            console.log(`  ❌ FAIL: ${p.place_name} (${p.city})`);
        }
        await delay(600);
    }

    // --- HOTELS ---
    const hotels = await new Promise(r => db.query('SELECT hotel_id, hotel_name, city FROM hotels ORDER BY city', (e, res) => r(res)));
    console.log(`\n--- Processing ${hotels.length} HOTELS ---`);
    for (let h of hotels) {
        const result = await getVerifiedImage(h.hotel_name, h.city, 'hotel');
        if (result && !usedUrls.has(result.url)) {
            usedUrls.add(result.url);
            await new Promise(r => db.query('UPDATE hotels SET image_url=? WHERE hotel_id=?', [result.url, h.hotel_id], r));
            if (result.source === 'Wikipedia') wikiCount++; else bingCount++;
            console.log(`  ✅ [${result.source}] ${h.hotel_name} (${h.city})`);
        } else if (result) {
            const alt = await fetchBingImage(`${h.hotel_name} ${h.city} luxury hotel exterior`);
            if (alt && !usedUrls.has(alt)) {
                usedUrls.add(alt);
                await new Promise(r => db.query('UPDATE hotels SET image_url=? WHERE hotel_id=?', [alt, h.hotel_id], r));
                bingCount++;
                console.log(`  ✅ [Bing-Alt] ${h.hotel_name} (${h.city})`);
            } else {
                failCount++;
                console.log(`  ❌ FAIL: ${h.hotel_name} (${h.city})`);
            }
        } else {
            failCount++;
            console.log(`  ❌ FAIL: ${h.hotel_name} (${h.city})`);
        }
        await delay(600);
    }

    // --- RESTAURANTS ---
    const restaurants = await new Promise(r => db.query('SELECT restaurant_id, restaurant_name, city FROM restaurants ORDER BY city', (e, res) => r(res)));
    console.log(`\n--- Processing ${restaurants.length} RESTAURANTS ---`);
    for (let rest of restaurants) {
        const result = await getVerifiedImage(rest.restaurant_name, rest.city, 'restaurant');
        if (result && !usedUrls.has(result.url)) {
            usedUrls.add(result.url);
            await new Promise(r => db.query('UPDATE restaurants SET image_url=? WHERE restaurant_id=?', [result.url, rest.restaurant_id], r));
            if (result.source === 'Wikipedia') wikiCount++; else bingCount++;
            console.log(`  ✅ [${result.source}] ${rest.restaurant_name} (${rest.city})`);
        } else if (result) {
            const alt = await fetchBingImage(`${rest.restaurant_name} ${rest.city} food ambiance`);
            if (alt && !usedUrls.has(alt)) {
                usedUrls.add(alt);
                await new Promise(r => db.query('UPDATE restaurants SET image_url=? WHERE restaurant_id=?', [alt, rest.restaurant_id], r));
                bingCount++;
                console.log(`  ✅ [Bing-Alt] ${rest.restaurant_name} (${rest.city})`);
            } else {
                failCount++;
                console.log(`  ❌ FAIL: ${rest.restaurant_name} (${rest.city})`);
            }
        } else {
            failCount++;
            console.log(`  ❌ FAIL: ${rest.restaurant_name} (${rest.city})`);
        }
        await delay(600);
    }

    console.log('\n=== COMPLETE ===');
    console.log(`Wikipedia: ${wikiCount} | Bing: ${bingCount} | Failed: ${failCount}`);
    console.log(`Total unique images assigned: ${usedUrls.size}`);
    db.end();
}

fixEverything();
