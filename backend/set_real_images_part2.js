const mysql = require('mysql');
const db = mysql.createConnection({ host: 'localhost', user: 'root', password: 'VIJAYREDDY', database: 'smart_tourist_guide' });
db.connect();

const updates = [
  // === COORG PLACES ===
  [19, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Raja_Seat_Madikeri_Coorg.jpg/1280px-Raja_Seat_Madikeri_Coorg.jpg'], // Raja Seat
  [20, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Abbey_Falls_Coorg.jpg/1280px-Abbey_Falls_Coorg.jpg'], // Abbey Falls
  [21, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Madikeri_Fort.jpg/1280px-Madikeri_Fort.jpg'], // Madikeri Fort
  [22, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Omkareshvara_temple%2C_Madikeri.jpg/1280px-Omkareshvara_temple%2C_Madikeri.jpg'], // Omkareshwara Temple
  [23, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Mandalpatti_viewpoint_Coorg.jpg/1280px-Mandalpatti_viewpoint_Coorg.jpg'], // Mandalpatti
  [24, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Elephant_Camp_Dubare.jpg/1280px-Elephant_Camp_Dubare.jpg'], // Dubare Camp
  [25, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Nisargadhama_Island.jpg/1280px-Nisargadhama_Island.jpg'], // Nisargadhama
  [26, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Talakaveri.jpg/1280px-Talakaveri.jpg'], // Talacauvery
  [27, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Bhagamandala_Triveni_Sangama.jpg/1280px-Bhagamandala_Triveni_Sangama.jpg'], // Bhagamandala
  [28, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Namdroling_Monastery_Golden_Temple.jpg/1280px-Namdroling_Monastery_Golden_Temple.jpg'], // Golden Temple
  [29, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Kodagu_coffee_plantation.jpg/1280px-Kodagu_coffee_plantation.jpg'], // Coffee Estate
  [30, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Iruppu_Waterfall.jpg/1280px-Iruppu_Waterfall.jpg'], // Iruppu Falls
  [31, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Mallalli_Falls_Coorg.jpg/1280px-Mallalli_Falls_Coorg.jpg'], // Mallalli Falls
  [32, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Harangi_Dam.jpg/1280px-Harangi_Dam.jpg'], // Harangi Dam
  [33, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Tadiandamol_Peak.jpg/1280px-Tadiandamol_Peak.jpg'], // Tadiandamol Peak
  [34, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Pushpagiri_Wildlife_Sanctuary.jpg/1280px-Pushpagiri_Wildlife_Sanctuary.jpg'], // Pushpagiri Hills
  [35, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Chelavara_Falls_Coorg.jpg/1280px-Chelavara_Falls_Coorg.jpg'], // Chelavara Falls
  [36, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Nalknad_Palace_Coorg.jpg/1280px-Nalknad_Palace_Coorg.jpg'], // Nalknad Palace

  // === GOA PLACES ===
  [37, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Baga_Beach_Goa.jpg/1280px-Baga_Beach_Goa.jpg'], // Baga Beach
  [38, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Calangute_Beach_Goa.jpg/1280px-Calangute_Beach_Goa.jpg'], // Calangute Beach
  [39, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Anjuna_Beach_Goa.jpg/1280px-Anjuna_Beach_Goa.jpg'], // Anjuna Beach
  [40, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Candolim_Beach.jpg/1280px-Candolim_Beach.jpg'], // Candolim Beach
  [41, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Fort_Aguada_Goa.jpg/1280px-Fort_Aguada_Goa.jpg'], // Fort Aguada
  [42, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Chapora_Fort_Goa.jpg/1280px-Chapora_Fort_Goa.jpg'], // Chapora Fort
  [43, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Basilica_of_Bom_Jesus%2C_Goa.jpg/1280px-Basilica_of_Bom_Jesus%2C_Goa.jpg'], // Basilica Church
  [44, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Dudhsagar_Falls.jpg/1280px-Dudhsagar_Falls.jpg'], // Dudhsagar Falls
  [45, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Colva_Beach_Goa.jpg/1280px-Colva_Beach_Goa.jpg'], // Colva Beach
  [46, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Palolem_Beach_Goa.jpg/1280px-Palolem_Beach_Goa.jpg'], // Palolem Beach
  [47, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Vagator_Beach_Goa.jpg/1280px-Vagator_Beach_Goa.jpg'], // Vagator Beach
  [48, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Miramar_Beach_Goa.jpg/1280px-Miramar_Beach_Goa.jpg'], // Miramar Beach
  [49, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Panaji_Market_Goa.jpg/1280px-Panaji_Market_Goa.jpg'], // Panaji Market
  [50, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Deltin_Royale_Casino_Goa.jpg/1280px-Deltin_Royale_Casino_Goa.jpg'], // Casino Goa
  [51, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Cruise_ride_Goa_river.jpg/1280px-Cruise_ride_Goa_river.jpg'], // Cruise Ride
  [52, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Spice_Plantation_Goa.jpg/1280px-Spice_Plantation_Goa.jpg'], // Spice Plantation
  [53, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Reis_Magos_Fort_Goa.jpg/1280px-Reis_Magos_Fort_Goa.jpg'], // Reis Magos Fort
  [54, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Arambol_Beach_Goa.jpg/1280px-Arambol_Beach_Goa.jpg'], // Arambol Beach

  // === HAMPI PLACES ===
  [55, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Virupaksha_Temple_Hampi.jpg/1280px-Virupaksha_Temple_Hampi.jpg'], // Virupaksha Temple
  [56, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Vittala_temple_Hampi.jpg/1280px-Vittala_temple_Hampi.jpg'], // Vittala Temple
  [57, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Stone_Chariot_Hampi.jpg/1280px-Stone_Chariot_Hampi.jpg'], // Stone Chariot
  [58, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Lotus_Mahal_Hampi.jpg/1280px-Lotus_Mahal_Hampi.jpg'], // Lotus Mahal
  [59, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Elephant_Stables_Hampi.jpg/1280px-Elephant_Stables_Hampi.jpg'], // Elephant Stables
  [60, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Queens_Bath_Hampi.jpg/1280px-Queens_Bath_Hampi.jpg'], // Queen Bath
  [61, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Matanga_Hill_Hampi.jpg/1280px-Matanga_Hill_Hampi.jpg'], // Matanga Hill
  [62, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Hampi_Bazaar.jpg/1280px-Hampi_Bazaar.jpg'], // Hampi Bazaar
  [63, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Hemakuta_Hill_Hampi.jpg/1280px-Hemakuta_Hill_Hampi.jpg'], // Hemakuta Hill
  [64, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Achyutaraya_Temple_Hampi.jpg/1280px-Achyutaraya_Temple_Hampi.jpg'], // Achyutaraya Temple
  [65, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Krishna_Temple_Hampi.jpg/1280px-Krishna_Temple_Hampi.jpg'], // Krishna Temple
  [66, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Underground_Shiva_Temple_Hampi.jpg/1280px-Underground_Shiva_Temple_Hampi.jpg'], // Underground Temple
  [67, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Lakshmi_Narasimha_Hampi.jpg/1280px-Lakshmi_Narasimha_Hampi.jpg'], // Lakshmi Narasimha
  [68, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Sugriva_Cave_Hampi.jpg/1280px-Sugriva_Cave_Hampi.jpg'], // Sugriva Cave
  [69, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Sanapur_Lake_Hampi.jpg/1280px-Sanapur_Lake_Hampi.jpg'], // Sanapur Lake
  [70, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Tungabhadra_River_Hampi_Coracle.jpg/1280px-Tungabhadra_River_Hampi_Coracle.jpg'], // Coracle Ride
  [71, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Hampi_Sunset_view.jpg/1280px-Hampi_Sunset_view.jpg'], // Sunset Point
  [72, 'tourist_places', 'place_id', 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Royal_Enclosure_Hampi.jpg/1280px-Royal_Enclosure_Hampi.jpg'], // Royal Enclosure
];

async function run() {
  for (const [id, table, col, url] of updates) {
    await new Promise(r => db.query(`UPDATE ${table} SET image_url=? WHERE ${col}=?`, [url, id], r));
    console.log(`Updated id=${id}`);
  }
  console.log('Part 2 done!');
  db.end();
}
run();
