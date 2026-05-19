const mysql = require('mysql');
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});

db.connect();

const photoIDs = [
    '1590766940554-634a7ed41450', '1582510003544-4d00b7f74220', '1598977123418-4545450388b4',
    '1623940176472-88600028292d', '1614088685112-0a760b71a3c8', '1596422846543-75c6fc197f07',
    '1574068468668-a05a11f871da', '1548013146-72479768b921', '1590050752117-23aae2362f39',
    '1586348943529-beaae6c28db9', '1517248135467-4c7edcad34c4', '1599661046289-e318978b8e41',
    '1444703686981-a3abbc4d4fe3', '1506461883276-594a12b11cf3', '1566073771259-6a8506099945',
    '1542314831-068cd1dbfeeb', '1520250497591-112f2f40a3f4', '1551882547-ff43c61f3c3a',
    '1564501049412-61c2a3083791', '1552566626-52f8b828add9', '1514362545857-3bc16c4c7d1b',
    '1544148103-0773bf10d330', '1559339352-11d035aa65de', '1504674900247-0877df9cc836',
    '1512100356956-c1227c331f01', '1589302168068-964664d93dc0', '1592364395653-83e648b00cc2',
    '1519046904884-53103b34b206', '1493246507139-91e8bef99c18', '1501785888041-af3ef285b470',
    '1530789253388-582c481c54b0', '1502759683299-cdcc69741a7f', '1476514525535-07fb3b4ae5f1',
    '1506744038136-46273834b3fb', '1469474968028-56623f02ffd9', '1441974231531-c6227db76b6e'
];

let photoIdx = 0;
const getNextPhoto = () => `https://images.unsplash.com/photo-${photoIDs[photoIdx++ % photoIDs.length]}?auto=format&fit=crop&w=800&q=80`;

db.query('SELECT place_id FROM tourist_places', (err, rows) => {
    rows.forEach(r => {
        db.query('UPDATE tourist_places SET image_url = ? WHERE place_id = ?', [getNextPhoto(), r.place_id]);
    });
});

db.query('SELECT hotel_id FROM hotels', (err, rows) => {
    rows.forEach(r => {
        db.query('UPDATE hotels SET image_url = ? WHERE hotel_id = ?', [getNextPhoto(), r.hotel_id]);
    });
});

db.query('SELECT restaurant_id FROM restaurants', (err, rows) => {
    rows.forEach(r => {
        db.query('UPDATE restaurants SET image_url = ? WHERE restaurant_id = ?', [getNextPhoto(), r.restaurant_id]);
    });
});

console.log('Unique visual overhaul complete');
setTimeout(() => db.end(), 5000);
