const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});

db.connect();

const updates = {
    'tourist_places': [
        ['Mysore Palace', 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&q=80&w=800'],
        ['Chamundi Hills', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=800'],
        ['Brindavan Gardens', 'https://images.unsplash.com/photo-1598977123418-4545450388b4?auto=format&fit=crop&q=80&w=800'],
        ['Lalbagh Botanical Garden', 'https://images.unsplash.com/photo-1623940176472-88600028292d?auto=format&fit=crop&q=80&w=800'],
        ['Cubbon Park', 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&q=80&w=800'],
        ['Vidhana Soudha', 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=800'],
        ['Mysore Zoo', 'https://images.unsplash.com/photo-1574068468668-a05a11f871da?auto=format&fit=crop&q=80&w=800'],
        ['St Philomena Church', 'https://images.unsplash.com/photo-1548013146-72479768b921?auto=format&fit=crop&q=80&w=800'],
        ['Karanji Lake', 'https://images.unsplash.com/photo-1590050752117-23aae2362f39?auto=format&fit=crop&q=80&w=800'],
        ['Kundala Lake', 'https://images.unsplash.com/photo-1590050752117-23aae2362f39?auto=format&fit=crop&q=80&w=800'],
        ['Tea Museum', 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?auto=format&fit=crop&q=80&w=800'],
        ['Echo Point', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800']
    ],
    'hotels': [
        ['ITC Gardenia', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'],
        ['The Leela Palace', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800'],
        ['Parakkat Nature', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800']
    ],
    'restaurants': [
        ['The Filter Coffee', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'],
        ['Sunnys', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'],
        ['Sree Mahaveer', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800']
    ]
};

updates.tourist_places.forEach(p => {
    db.query('UPDATE tourist_places SET image_url = ? WHERE place_name = ?', [p[1], p[0]]);
});
updates.hotels.forEach(h => {
    db.query('UPDATE hotels SET image_url = ? WHERE hotel_name = ?', [h[1], h[0]]);
});
updates.restaurants.forEach(r => {
    db.query('UPDATE restaurants SET image_url = ? WHERE restaurant_name = ?', [r[1], r[0]]);
});

db.query('UPDATE tourist_places SET image_url = "https://images.unsplash.com/photo-1548013146-72479768b921?auto=format&fit=crop&q=80&w=800" WHERE image_url IS NULL OR image_url = "" OR image_url LIKE "%photo-1506461883276-594a12b11cf3%"');
db.query('UPDATE hotels SET image_url = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800" WHERE image_url IS NULL OR image_url = ""');
db.query('UPDATE restaurants SET image_url = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800" WHERE image_url IS NULL OR image_url = ""');

console.log('Final image database fix complete');
setTimeout(() => db.end(), 5000);
