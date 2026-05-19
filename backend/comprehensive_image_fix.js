const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});

db.connect();

const allImageUpdates = [
    // BANGALORE
    ['Lalbagh Botanical Garden', 'https://images.unsplash.com/photo-1623940176472-88600028292d?auto=format&fit=crop&q=80&w=800'],
    ['Cubbon Park', 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&q=80&w=800'],
    ['Bannerghatta Park', 'https://images.unsplash.com/photo-1574068468668-a05a11f871da?auto=format&fit=crop&q=80&w=800'],
    ['Vidhana Soudha', 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=800'],
    ['Bull Temple', 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&q=80&w=800'],
    ['Brigade Road', 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&q=80&w=800'],
    
    // MYSORE
    ['Mysore Palace', 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&q=80&w=800'],
    ['Chamundi Hills', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&q=80&w=800'],
    ['Brindavan Gardens', 'https://images.unsplash.com/photo-1598977123418-4545450388b4?auto=format&fit=crop&q=80&w=800'],
    ['Mysore Zoo', 'https://images.unsplash.com/photo-1574068468668-a05a11f871da?auto=format&fit=crop&q=80&w=800'],
    ['St Philomena Church', 'https://images.unsplash.com/photo-1548013146-72479768b921?auto=format&fit=crop&q=80&w=800'],
    ['Karanji Lake', 'https://images.unsplash.com/photo-1590050752117-23aae2362f39?auto=format&fit=crop&q=80&w=800'],

    // MUNNAR
    ['Tea Museum', 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?auto=format&fit=crop&q=80&w=800'],
    ['Echo Point', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'],
    ['Kundala Lake', 'https://images.unsplash.com/photo-1590050752117-23aae2362f39?auto=format&fit=crop&q=80&w=800'],
    ['Mattupetty Dam', 'https://images.unsplash.com/photo-1548013146-72479768b921?auto=format&fit=crop&q=80&w=800'],
    ['Chinnar Wildlife', 'https://images.unsplash.com/photo-1574068468668-a05a11f871da?auto=format&fit=crop&q=80&w=800'],
    ['Marayoor Forest', 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8?auto=format&fit=crop&q=80&w=800'],

    // JAIPUR
    ['Amber Fort', 'https://images.unsplash.com/photo-1599661046289-e318978b8e41?auto=format&fit=crop&q=80&w=800'],
    ['Hawa Mahal', 'https://images.unsplash.com/photo-1599661046289-e318978b8e41?auto=format&fit=crop&q=80&w=800'],
    ['City Palace', 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&q=80&w=800'],
    ['Jantar Mantar', 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=800'],

    // MANALI
    ['Rohtang Pass', 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?auto=format&fit=crop&q=80&w=800'],
    ['Solang Valley', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'],
    ['Hadimba Temple', 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&q=80&w=800']
];

allImageUpdates.forEach(p => {
    db.query('UPDATE tourist_places SET image_url = ? WHERE place_name = ?', [p[1], p[0]]);
});

// Update all Hotels with diverse premium IDs
const hotelImgList = [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1551882547-ff43c61f3c3a?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&q=80&w=800'
];

db.query('SELECT hotel_id FROM hotels', (err, rows) => {
    rows.forEach((r, i) => {
        db.query('UPDATE hotels SET image_url = ? WHERE hotel_id = ?', [hotelImgList[i % hotelImgList.length], r.hotel_id]);
    });
});

// Update all Restaurants
const restImgList = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800'
];

db.query('SELECT restaurant_id FROM restaurants', (err, rows) => {
    rows.forEach((r, i) => {
        db.query('UPDATE restaurants SET image_url = ? WHERE restaurant_id = ?', [restImgList[i % restImgList.length], r.restaurant_id]);
    });
});

console.log('Comprehensive image update complete');
setTimeout(() => db.end(), 5000);
