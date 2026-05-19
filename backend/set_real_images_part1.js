const mysql = require('mysql');
const db = mysql.createConnection({ host: 'localhost', user: 'root', password: 'VIJAYREDDY', database: 'smart_tourist_guide' });
db.connect();

const updates = [
  // === MYSORE PLACES ===
  [1, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Mysore_Palace_in_the_evening.jpg/1280px-Mysore_Palace_in_the_evening.jpg'], // Mysore Palace
  [2, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Chamundi_Hill.jpg/1280px-Chamundi_Hill.jpg'], // Chamundi Hills
  [3, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Brindavan_Gardens_on_a_Full_Moon_Night.jpg/1280px-Brindavan_Gardens_on_a_Full_Moon_Night.jpg'], // Brindavan Gardens
  [4, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Mysore_Zoo_Gate.jpg/1280px-Mysore_Zoo_Gate.jpg'], // Mysore Zoo
  [5, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/St._Philomenas_Cathedral%2C_Mysore.jpg/800px-St._Philomenas_Cathedral%2C_Mysore.jpg'], // Philomena Church
  [6, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Karanji_lake.jpg/1280px-Karanji_lake.jpg'], // Karanji Lake
  [7, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Mysore_Rail_Museum_Engine.JPG/1280px-Mysore_Rail_Museum_Engine.JPG'], // Railway Museum
  [8, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Jaganmohan_Palace.jpg/1280px-Jaganmohan_Palace.jpg'], // Jaganmohan Palace
  [9, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Lalitha_Mahal_Palace_Hotel_%281%29.jpg/1280px-Lalitha_Mahal_Palace_Hotel_%281%29.jpg'], // Lalitha Mahal
  [10, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/GRS_Fantasy_Park.jpg/1280px-GRS_Fantasy_Park.jpg'], // GRS Park
  [11, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Melody_World_Wax_Museum.jpg/1280px-Melody_World_Wax_Museum.jpg'], // Melody Museum
  [12, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Sand_Sculpture_Museum_Puri.jpg/1280px-Sand_Sculpture_Museum_Puri.jpg'], // Sand Museum
  [13, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Folk_Museum_Guwahati.jpg/1280px-Folk_Museum_Guwahati.jpg'], // Folk Museum
  [14, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Lingambudhi_lake_mysore.jpg/1280px-Lingambudhi_lake_mysore.jpg'], // Lingambudhi Lake
  [15, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Kukkarahalli_Lake_1.jpg/1280px-Kukkarahalli_Lake_1.jpg'], // Kukkarahalli Lake
  [16, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Ranganathittu_Bird_Sanctuary.jpg/1280px-Ranganathittu_Bird_Sanctuary.jpg'], // Bird Sanctuary
  [17, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Devaraja_Market.jpg/1280px-Devaraja_Market.jpg'], // Devaraja Market
  [18, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Government_Museum_Aquarium_Mysore.jpg/1280px-Government_Museum_Aquarium_Mysore.jpg'], // Aquarium Mysore
  [187, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Mysore_Zoo_Gate.jpg/1280px-Mysore_Zoo_Gate.jpg'], // Mysore Zoo dup
  [195, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Mysore_Zoo_Gate.jpg/1280px-Mysore_Zoo_Gate.jpg'], // Mysore Zoo dup
  [188, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/St._Philomenas_Cathedral%2C_Mysore.jpg/800px-St._Philomenas_Cathedral%2C_Mysore.jpg'], // St Philomena
  [196, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/St._Philomenas_Cathedral%2C_Mysore.jpg/800px-St._Philomenas_Cathedral%2C_Mysore.jpg'], // St Philomena dup
  [189, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Jaganmohan_Palace.jpg/1280px-Jaganmohan_Palace.jpg'], // Jaganmohan dup
  [197, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Jaganmohan_Palace.jpg/1280px-Jaganmohan_Palace.jpg'], // Jaganmohan dup
  [190, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/KRS_Dam_-_Krishnaraja_Sagara.jpg/1280px-KRS_Dam_-_Krishnaraja_Sagara.jpg'], // KRS Dam
  [198, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/KRS_Dam_-_Krishnaraja_Sagara.jpg/1280px-KRS_Dam_-_Krishnaraja_Sagara.jpg'], // KRS Dam dup

  // === BANGALORE PLACES ===
  [73, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Lalbagh_botanical_garden_Bangalore.jpg/1280px-Lalbagh_botanical_garden_Bangalore.jpg'], // Lalbagh
  [74, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Cubbon_park_in_Bangalore.jpg/1280px-Cubbon_park_in_Bangalore.jpg'], // Cubbon Park
  [75, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Bangalore_Palace.jpg/1280px-Bangalore_Palace.jpg'], // Bangalore Palace
  [76, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Nandi_Hills.jpg/1280px-Nandi_Hills.jpg'], // Nandi Hills
  [77, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/ISKCON_Temple%2C_Bangalore.jpg/1280px-ISKCON_Temple%2C_Bangalore.jpg'], // ISKCON
  [78, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/UB_City%2C_Bangalore.jpg/1280px-UB_City%2C_Bangalore.jpg'], // UB City
  [79, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Wonderla_Bangalore.jpg/1280px-Wonderla_Bangalore.jpg'], // Wonderla
  [80, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Bannerghatta_National_Park.jpg/1280px-Bannerghatta_National_Park.jpg'], // Bannerghatta Zoo
  [81, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/MG_Road_Bangalore.jpg/1280px-MG_Road_Bangalore.jpg'], // MG Road
  [82, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Commercial_Street%2C_Bangalore.jpg/1280px-Commercial_Street%2C_Bangalore.jpg'], // Commercial Street
  [83, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Orion_Mall%2C_Rajajinagar%2C_Bangalore_%282025%29_43.jpg/1280px-Orion_Mall%2C_Rajajinagar%2C_Bangalore_%282025%29_43.jpg'], // Orion Mall
  [84, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Vidhana_Soudha_Bangalore.jpg/1280px-Vidhana_Soudha_Bangalore.jpg'], // Vidhana Soudha
  [85, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Snow_City_Bangalore.jpg/1280px-Snow_City_Bangalore.jpg'], // Snow City
  [86, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Ulsoor_Lake_Bangalore.jpg/1280px-Ulsoor_Lake_Bangalore.jpg'], // Ulsoor Lake
  [87, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Ramoji_Film_City.jpg/1280px-Ramoji_Film_City.jpg'], // Film City
  [88, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Innovative_Film_City_Bangalore.jpg/1280px-Innovative_Film_City_Bangalore.jpg'], // Innovative Park
  [89, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Freedom_Park_Bangalore.jpg/1280px-Freedom_Park_Bangalore.jpg'], // Freedom Park
  [90, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Jawaharlal_Nehru_Planetarium%2C_Bangalore.jpg/1280px-Jawaharlal_Nehru_Planetarium%2C_Bangalore.jpg'], // Jawaharlal Planetarium
  [181, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Lalbagh_botanical_garden_Bangalore.jpg/1280px-Lalbagh_botanical_garden_Bangalore.jpg'], // Lalbagh Botanical
  [182, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Cubbon_park_in_Bangalore.jpg/1280px-Cubbon_park_in_Bangalore.jpg'], // Cubbon Park dup
  [183, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Bannerghatta_National_Park.jpg/1280px-Bannerghatta_National_Park.jpg'], // Bannerghatta Park
  [184, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Jawaharlal_Nehru_Planetarium%2C_Bangalore.jpg/1280px-Jawaharlal_Nehru_Planetarium%2C_Bangalore.jpg'], // JN Planetarium dup
  [185, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Bull_Temple_Bangalore.jpg/1280px-Bull_Temple_Bangalore.jpg'], // Bull Temple
  [186, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/MG_Road_Bangalore.jpg/1280px-MG_Road_Bangalore.jpg'], // Brigade Road
];

async function run() {
  for (const [id, table, col, url] of updates) {
    await new Promise(r => db.query(`UPDATE ${table} SET image_url=? WHERE ${col}=?`, [url, id], r));
    console.log(`Updated ${table} id=${id}`);
  }
  console.log('Part 1 done!');
  db.end();
}
run();
