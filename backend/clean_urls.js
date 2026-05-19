const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});

db.connect();

const cleanUrl = (url) => {
    if(!url) return 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800';
    // Remove extra q= parameters and ensure a clean photo URL
    const idMatch = url.match(/photo-([a-zA-Z0-9]+)/);
    if(idMatch){
        return `https://images.unsplash.com/photo-${idMatch[1]}?auto=format&fit=crop&w=800&q=80`;
    }
    return url;
};

db.query('SELECT place_id, image_url FROM tourist_places', (err, rows) => {
    rows.forEach(r => {
        db.query('UPDATE tourist_places SET image_url = ? WHERE place_id = ?', [cleanUrl(r.image_url), r.place_id]);
    });
});

db.query('SELECT hotel_id, image_url FROM hotels', (err, rows) => {
    rows.forEach(r => {
        db.query('UPDATE hotels SET image_url = ? WHERE hotel_id = ?', [cleanUrl(r.image_url), r.hotel_id]);
    });
});

db.query('SELECT restaurant_id, image_url FROM restaurants', (err, rows) => {
    rows.forEach(r => {
        db.query('UPDATE restaurants SET image_url = ? WHERE restaurant_id = ?', [cleanUrl(r.image_url), r.place_id || r.restaurant_id]);
    });
});

console.log('URLs cleaned and standardized');
setTimeout(() => db.end(), 5000);
