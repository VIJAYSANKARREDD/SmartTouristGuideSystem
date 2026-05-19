const mysql = require('mysql');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'VIJAYREDDY',
    database: 'smart_tourist_guide'
});
db.connect();

const curatedImages = {
    // Bangalore Restaurants
    'Karavalli': 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=800&q=80', // South Indian Seafood vibe
    'Pecos Pub': 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80', // Classic pub vibe
    'Toit Brewpub': 'https://images.unsplash.com/photo-1581005814238-eb34d35eb18f?auto=format&fit=crop&w=800&q=80', // Brewery vats
    'The Biere Club': 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=800&q=80', // Craft beer vibe
    
    // Mysore Restaurants
    'Mylari Hotel': 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?auto=format&fit=crop&w=800&q=80', // Authentic Dosa
    'Gayatri Tiffin Room': 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=800&q=80', // Indian breakfast
    'Anima Madhva Bhavan': 'https://images.unsplash.com/photo-1626132647523-66f55fc0008b?auto=format&fit=crop&w=800&q=80', // South Indian Thali
    "Poojari's Fish Land": 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=800&q=80', // Fish fry
    
    // Munnar Hotels (Resorts/Nature vibes)
    'Blanket Hotel': 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80', // Luxury resort nature
    'The Fog': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80', // Foggy luxury hotel
    'Windy Woods': 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80', // Resort pool
    'Parakkat Nature': 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80', // Nature resort
    'Elixir Hills': 'https://images.unsplash.com/photo-1551882547-ff43c61f3c3a?auto=format&fit=crop&w=800&q=80', // Hill resort
    'Amber Dale': 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80', // Munnar style resort
    
    // Munnar Restaurants
    'Rapsy': 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80', // Small cafe
    'Saravana Bhavan': 'https://images.unsplash.com/photo-1589301760014-d929f39ce9b1?auto=format&fit=crop&w=800&q=80', // South Indian
    'Mayabazar': 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80' // Indian restaurant
};

function applyCurated() {
    for (const [name, url] of Object.entries(curatedImages)) {
        db.query("UPDATE restaurants SET image_url=? WHERE restaurant_name=?", [url, name]);
        db.query("UPDATE hotels SET image_url=? WHERE hotel_name=?", [url, name]);
    }
    console.log("Curated fallback applied.");
    setTimeout(() => db.end(), 2000);
}

applyCurated();
