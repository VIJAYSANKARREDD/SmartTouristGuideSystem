const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});

db.connect();

const imageMap = {
    'Mysore Palace': 'https://images.unsplash.com/photo-1590766940554-634a7ed41450',
    'Chamundi Hills': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220',
    'Brindavan Gardens': 'https://images.unsplash.com/photo-1598977123418-4545450388b4',
    'Lalbagh Botanical Garden': 'https://images.unsplash.com/photo-1623940176472-88600028292d',
    'Cubbon Park': 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8',
    'Vidhana Soudha': 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07',
    'Bannerghatta Park': 'https://images.unsplash.com/photo-1574068468668-a05a11f871da',
    'Hampi Ruins': 'https://images.unsplash.com/photo-1581404176043-41584c316719',
    'Abbey Falls': 'https://images.unsplash.com/photo-1590050752117-23aae2362f39',
    'Golden Temple (Coorg)': 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220',
    'Calangute Beach': 'https://images.unsplash.com/photo-1512100356956-c1227c331f01',
    'Dudhsagar Falls': 'https://images.unsplash.com/photo-1589302168068-964664d93dc0',
    'Amber Fort': 'https://images.unsplash.com/photo-1599661046289-e318978b8e41',
    'Hawa Mahal': 'https://images.unsplash.com/photo-1599661046289-e318978b8e41',
    'Rohtang Pass': 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9',
    'Solang Valley': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4'
};

const hotelImages = [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945',
    'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4',
    'https://images.unsplash.com/photo-1551882547-ff43c61f3c3a',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791'
];

const restaurantImages = [
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4',
    'https://images.unsplash.com/photo-1552566626-52f8b828add9',
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b',
    'https://images.unsplash.com/photo-1544148103-0773bf10d330',
    'https://images.unsplash.com/photo-1559339352-11d035aa65de'
];

// Update Places
for (const [name, url] of Object.entries(imageMap)) {
    db.query('UPDATE tourist_places SET image_url = ? WHERE place_name = ?', [url, name]);
}

// Update all others with variety
db.query('SELECT hotel_id FROM hotels', (err, rows) => {
    rows.forEach((row, i) => {
        db.query('UPDATE hotels SET image_url = ? WHERE hotel_id = ?', [hotelImages[i % hotelImages.length], row.hotel_id]);
    });
});

db.query('SELECT restaurant_id FROM restaurants', (err, rows) => {
    rows.forEach((row, i) => {
        db.query('UPDATE restaurants SET image_url = ? WHERE restaurant_id = ?', [restaurantImages[i % restaurantImages.length], row.restaurant_id]);
    });
});

db.query('UPDATE tourist_places SET image_url = "https://images.unsplash.com/photo-1512100356956-c1227c331f01" WHERE image_url IS NULL OR image_url = ""');

console.log('Images updated with unique IDs');
setTimeout(() => db.end(), 3000);
