const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});

db.connect();

const extraPlaces = [
    ['Lalbagh Botanical Garden', 'Beautiful botanical garden with glass house.', 'Bangalore', 'https://images.unsplash.com/photo-1623940176472-88600028292d'],
    ['Cubbon Park', 'Huge green lung in the center of the city.', 'Bangalore', 'https://images.unsplash.com/photo-1614088685112-0a760b71a3c8'],
    ['Bannerghatta Park', 'Zoo and safari park.', 'Bangalore', 'https://images.unsplash.com/photo-1574068468668-a05a11f871da'],
    ['Jawaharlal Nehru Planetarium', 'Intriguing space shows.', 'Bangalore', 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3'],
    ['Bull Temple', 'Ancient Dravidian style temple.', 'Bangalore', 'https://images.unsplash.com/photo-1590766940554-634a7ed41450'],
    ['Brigade Road', 'Shopping hub of Bangalore.', 'Bangalore', 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07']
];

const extraHotels = [
    ['The Leela Palace', 'Bangalore', 8000, 4.9, 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb'],
    ['JW Marriott', 'Bangalore', 7000, 4.8, 'https://images.unsplash.com/photo-1566073771259-6a8506099945'],
    ['The Ritz-Carlton', 'Bangalore', 9000, 4.9, 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4'],
    ['Taj West End', 'Bangalore', 7500, 4.8, 'https://images.unsplash.com/photo-1551882547-ff43c61f3c3a'],
    ['Ibis City Centre', 'Bangalore', 3500, 4.2, 'https://images.unsplash.com/photo-1517840901100-8179e982ad44']
];

const extraRestaurants = [
    ['MTR 1924', 'Bangalore', 'South Indian', 4.7, 'Breakfast', 'https://images.unsplash.com/photo-1589302168068-964664d93dc0'],
    ['Koshys Restaurant', 'Bangalore', 'Continental', 4.5, 'Lunch', 'https://images.unsplash.com/photo-1552566626-52f8b828add9'],
    ['Karavalli', 'Bangalore', 'Coastal', 4.8, 'Dinner', 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b'],
    ['Corner House', 'Bangalore', 'Desserts', 4.9, 'Breakfast', 'https://images.unsplash.com/photo-1551024601-bec78aea704b'],
    ['The Only Place', 'Bangalore', 'Steaks', 4.6, 'Lunch', 'https://images.unsplash.com/photo-1544148103-0773bf10d330']
];

extraPlaces.forEach(p => db.query('INSERT INTO tourist_places (place_name, description, city, image_url) VALUES (?,?,?,?)', p));
extraHotels.forEach(h => db.query('INSERT INTO hotels (hotel_name, city, price_per_night, rating, image_url) VALUES (?,?,?,?,?)', h));
extraRestaurants.forEach(r => db.query('INSERT INTO restaurants (restaurant_name, city, cuisine, rating, meal_type, image_url) VALUES (?,?,?,?,?,?)', r));

// Fix images
db.query('UPDATE tourist_places SET image_url = "https://images.unsplash.com/photo-1590766940554-634a7ed41450" WHERE place_name = "Mysore Palace"');
db.query('UPDATE tourist_places SET image_url = "https://images.unsplash.com/photo-1614088685112-0a760b71a3c8" WHERE place_name = "Cubbon Park"');
db.query('UPDATE tourist_places SET image_url = "https://images.unsplash.com/photo-1548013146-72479768b921" WHERE image_url IS NULL OR image_url = ""');

console.log('Extra data inserted');
setTimeout(() => db.end(), 3000);
