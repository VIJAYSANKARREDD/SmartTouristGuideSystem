const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});

db.connect();

const extraData = [
    ['Mysore Zoo', 'One of the oldest and most popular zoos in India.', 'Mysore', 'https://images.unsplash.com/photo-1574068468668-a05a11f871da'],
    ['St Philomena Church', 'Neo-gothic style church, one of the tallest in Asia.', 'Mysore', 'https://images.unsplash.com/photo-1548013146-72479768b921'],
    ['Jaganmohan Palace', 'Art gallery and former royal palace.', 'Mysore', 'https://images.unsplash.com/photo-1590766940554-634a7ed41450'],
    ['KRS Dam', 'Magnificent dam with musical fountains.', 'Mysore', 'https://images.unsplash.com/photo-1598977123418-4545450388b4'],
    ['Ooty Lake', 'Beautiful artificial lake for boating.', 'Ooty', 'https://images.unsplash.com/photo-1590050752117-23aae2362f39'],
    ['Botanical Gardens', 'Lush green gardens with rare plant species.', 'Ooty', 'https://images.unsplash.com/photo-1623940176472-88600028292d'],
    ['Doddabetta Peak', 'Highest point in the Nilgiris.', 'Ooty', 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220'],
    ['Tea Museum', 'Learn about the history and processing of tea.', 'Ooty', 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9']
];

extraData.forEach(p => db.query('INSERT INTO tourist_places (place_name, description, city, image_url) VALUES (?,?,?,?)', p));
db.query('UPDATE tourist_places SET rating = 4.5 WHERE rating IS NULL OR rating = 0');

console.log('Extra city data inserted');
setTimeout(() => db.end(), 3000);
