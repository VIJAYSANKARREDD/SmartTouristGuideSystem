const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const path = require("path");
const bcrypt = require("bcrypt");
const saltRounds = 10;

const app = express();

/* ================= MIDDLEWARE ================= */

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());


app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


app.use(express.static(path.join(__dirname, "../")));

app.get("/ping", (req, res) => res.json({ status: "ok" }));

app.get("/userStats/:user_id", (req, res) => {
    const user_id = req.params.user_id;
    const query = "SELECT * FROM trips WHERE user_id = ?";
    db.query(query, [user_id], (err, trips) => {
        if (err) return res.status(500).json({ message: "Database error" });
        
        const totalTripsCount = trips.length;
        
        // Traveler Level calculation: 1 level per trip + 1 base
        const travelerLevel = totalTripsCount + 1;
        
        // Eco Traveler Level calculation: points-based XP
        let totalEcoPoints = 0;
        trips.forEach(t => {
            const start = new Date(t.start_date);
            const end = new Date(t.end_date);
            const diffTime = Math.abs(end - start);
            let days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
            if (isNaN(days) || days <= 0) days = 3;
            days = Math.min(days, 6);
            
            const travelers = Number(t.travelers) || 1;
            const carbon = Number(t.carbon_footprint) || (days * travelers * 12.5);
            
            const carbonPerPersonPerDay = carbon / (days * travelers);
            
            // Eco points gamification: lower footprint = more points
            if (carbonPerPersonPerDay <= 8.0) {
                totalEcoPoints += 150; // Exceptional eco rating!
            } else if (carbonPerPersonPerDay <= 11.0) {
                totalEcoPoints += 100; // Good eco rating
            } else if (carbonPerPersonPerDay <= 13.0) {
                totalEcoPoints += 70;  // Average
            } else {
                totalEcoPoints += 40;  // Low points for high footprint
            }
        });
        
        const ecoLevel = Math.floor(totalEcoPoints / 100) + 1;
        
        res.json({
            tripCount: totalTripsCount,
            travelerLevel,
            ecoLevel,
            totalEcoPoints
        });
    });
});



app.get("/", (req, res) => {

res.sendFile(path.join(__dirname, "../index.html"));

});

/* ================= DATABASE ================= */

const dbConfig = process.env.DATABASE_URL || {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "VIJAYREDDY",
    database: process.env.DB_NAME || "smart_tourist_guide",
    port: process.env.DB_PORT || 3306
};

const db = mysql.createConnection(dbConfig);

db.connect((err) => {

if(err){

console.log(err);

}else{

console.log("Connected to MySQL");

}

});

/* ================= REGISTER ================= */
app.post("/register", (req, res) => {
    let { name, email, password, phone } = req.body;
    email = email.trim().toLowerCase();

    if(!email.endsWith("@gmail.com")) {
        return res.json({ message: "Only @gmail.com emails are allowed" });
    }

    if(!/^\d{10}$/.test(phone)) {
        return res.json({ message: "Phone number must be exactly 10 digits" });
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/;
    if(!passwordRegex.test(password)) {
        return res.json({ message: "Password must be 8+ chars with Uppercase, Lowercase, Number and Special char" });
    }

    const checkQuery = "SELECT * FROM users WHERE email=?";
    db.query(checkQuery, [email], async (err, result) => {
        if (result.length > 0) {
            return res.json({ message: "Email already registered" });
        }

        try {
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            const query = "INSERT INTO users (name, email, password, phone) VALUES (?,?,?,?)";
            db.query(query, [name, email, hashedPassword, phone], (err) => {
                if (err) return res.json({ message: "Registration failed" });
                res.json({ message: "User registered successfully" });
            });
        } catch (error) {
            res.json({ message: "Error hashing password" });
        }
    });
});

/* ================= LOGIN ================= */
app.post("/login", (req, res) => {
    let { email, password } = req.body;
    email = email.trim().toLowerCase();

    const query = "SELECT * FROM users WHERE email=?";
    db.query(query, [email], async (err, result) => {
        if (err) return res.json({ message: "Error" });

        if (result.length > 0) {
            const match = await bcrypt.compare(password, result[0].password);
            if (match) {
                res.json({
                    message: "Login successful",
                    user_id: result[0].user_id,
                    name: result[0].name,
                    role: result[0].role
                });
            } else {
                res.json({ message: "Invalid credentials" });
            }
        } else {
            res.json({ message: "Invalid credentials" });
        }
    });
});

/* ================= GET PLACES ================= */

app.get("/places", (req, res) => {

const query = `
SELECT 
    p.place_id, 
    p.place_name, 
    p.description, 
    p.city, 
    p.image_url,
    IFNULL(AVG(r.rating),0) AS rating 
FROM tourist_places p 
LEFT JOIN reviews r ON p.place_id = r.place_id 
GROUP BY p.place_id
`;

db.query(query,(err,result)=>{

if(err){

return res.json([]);

}

res.json(result);

});

});


/* ================= GET CITIES ================= */

app.get("/cities", (req, res) => {
    const query = "SELECT DISTINCT city FROM tourist_places ORDER BY city ASC";
    db.query(query, (err, result) => {
        if (err) {
            console.log(err);
            return res.json([]);
        }
        res.json(result.map(r => r.city));
    });
});

/* ================= GET REVIEWS ================= */


app.get("/reviews/:place_id", (req, res) => {

const query = `

SELECT

users.name,
reviews.rating,
reviews.comment

FROM reviews

JOIN users
ON reviews.user_id = users.user_id

WHERE reviews.place_id=?

`;

db.query(query,[req.params.place_id],(err,result)=>{

if(err){

return res.json([]);

}

res.json(result);

});

});

/* ================= ADD REVIEW ================= */

app.post("/addReview", (req, res) => {

const {
user_id,
place_id,
rating,
comment
} = req.body;

const query = `
INSERT INTO reviews
(user_id,place_id,rating,comment)
VALUES (?,?,?,?)
`;

db.query(
query,
[user_id,place_id,rating,comment],

(err)=>{

if(err){

return res.json({
message:"Review failed"
});

}

res.json({
message:"Review added successfully"
});

}

);

});

/* ================= FAVORITES ================= */

app.post("/addFavorite", (req, res) => {

const {
user_id,
place_id
} = req.body;

const query = `
INSERT INTO favorites
(user_id,place_id)
VALUES (?,?)
`;

db.query(query,[user_id,place_id],(err)=>{

if(err){

return res.json({
message:"Already added to favorites"
});

}

res.json({
message:"Added to favorites"
});

});

});

/* ================= GET FAVORITES ================= */

app.get("/favorites/:user_id", (req, res) => {

const query = `

SELECT

p.place_name,
p.description,
p.city,

IFNULL(AVG(r.rating),0) AS rating

FROM favorites f

JOIN tourist_places p
ON f.place_id = p.place_id

LEFT JOIN reviews r
ON p.place_id = r.place_id

WHERE f.user_id=?

GROUP BY p.place_id

`;

db.query(query,[req.params.user_id],(err,result)=>{

if(err){

return res.json([]);

}

res.json(result);

});

});

/* ================= CREATE TRIP ================= */

app.post("/createTrip",(req,res)=>{
    const {user_id, destination, start_date, end_date, travelers, budget_type = "midrange", travel_style = "couple", travel_pace = "balanced", interests = []} = req.body;
    console.log("Trip request received:", {user_id, destination, start_date, end_date, travelers, budget_type, travel_style, travel_pace, interests});
    
    if(!user_id){
        console.log("User not logged in");
        return res.status(401).json({message: "Unauthorized"});
    }

/* ================= SAVE TRIP ================= */

    /* ================= DAYS CALCULATION ================= */
    // Handle both YYYY-MM-DD and DD-MM-YYYY formats
    const parseDate = (d) => {
        if(!d) return new Date();
        if(d.includes("-")){
            const parts = d.split("-");
            if(parts[0].length === 4) return new Date(d); // YYYY-MM-DD
            return new Date(`${parts[2]}-${parts[1]}-${parts[0]}`); // DD-MM-YYYY
        }
        return new Date(d);
    };

    let start = parseDate(start_date);
    let end = parseDate(end_date);
    if (start > end) {
        const temp = start;
        start = end;
        end = temp;
    }
    
    let diffTime = end.getTime() - start.getTime();
    let totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    let warning = null;
    if (totalDays > 6) {
        warning = "For a better experience, we recommend planning up to 6 days. We've generated a premium 6-day itinerary for you.";
    }
    if (isNaN(totalDays) || totalDays <= 0) totalDays = 3;

    const finalDays = Math.min(totalDays, 6);
    const dailyPlaceCount = 3;
    const totalPlaces = finalDays * dailyPlaceCount;

    // CARBON FOOTPRINT CALCULATION (GAMIFIED SYSTEMS)
    const baseCo2PerDay = 12.5;
    let paceFactor = travel_pace === "fast_paced" ? 1.4 : travel_pace === "adventure_packed" ? 1.6 : travel_pace === "relaxed" ? 0.8 : 1.0;
    let budgetFactor = budget_type === "luxury" ? 1.8 : budget_type === "premium" ? 1.4 : budget_type === "backpacker" ? 0.6 : budget_type === "budget" ? 0.8 : 1.0;
    let styleFactor = travel_style === "adventure_seekers" ? 1.3 : travel_style === "wellness_retreat" ? 0.7 : 1.0;
    const carbonTotal = Number((finalDays * Number(travelers) * baseCo2PerDay * paceFactor * budgetFactor * styleFactor).toFixed(1));

    const saveTrip = `
    INSERT INTO trips
    (user_id, destination, start_date, end_date, travelers, budget_type, travel_style, travel_pace, interests, carbon_footprint)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const generateItinerary = () => {
        /* ================= GET PLACES ================= */
        const placesQuery = `SELECT * FROM tourist_places WHERE city=?`;
        db.query(placesQuery, [destination], (err, places) => {
                if (err) return res.json({ message: "Places error" });

                    /* ================= HOTELS ================= */
                    db.query("SELECT * FROM hotels WHERE city=?", [destination], (err, hotels) => {
                        /* ================= RESTAURANTS ================= */
                        db.query("SELECT * FROM restaurants WHERE city=?", [destination], (err, restaurants) => {
                            let itinerary = [];
                            let dayNum = 1;

                            const interestList = Array.isArray(interests) ? interests : [];
                            const travelersCount = Number(travelers) || 1;
                            const shuffle = (array) => array.sort(() => Math.random() - 0.5);

                            // Enhanced budget type configuration
                            const budgetConfig = {
                                'backpacker': { mealMultiplier: 0.6, hotelMaxPrice: 1000, activityCount: 2, restaurantType: 'street_food' },
                                'budget': { mealMultiplier: 0.8, hotelMaxPrice: 2000, activityCount: 2, restaurantType: 'budget' },
                                'midrange': { mealMultiplier: 1.2, hotelMaxPrice: 4000, activityCount: 3, restaurantType: 'casual' },
                                'premium': { mealMultiplier: 1.6, hotelMaxPrice: 7000, activityCount: 4, restaurantType: 'fine_dining' },
                                'luxury': { mealMultiplier: 2.2, hotelMaxPrice: 15000, activityCount: 5, restaurantType: 'luxury' }
                            };

                            const currentBudget = budgetConfig[budget_type] || budgetConfig['midrange'];

                            // Enhanced travel style configuration
                            const styleConfig = {
                                'solo_explorer': { activityTypes: ['adventure', 'heritage', 'nature'], mealPreference: 'quick_bites', accommodation: 'hostel_boutique' },
                                'romantic_getaway': { activityTypes: ['nature', 'heritage', 'romantic'], mealPreference: 'fine_dining', accommodation: 'boutique_luxury' },
                                'family_with_kids': { activityTypes: ['family', 'nature', 'adventure'], mealPreference: 'family_friendly', accommodation: 'family_resort' },
                                'adventure_seekers': { activityTypes: ['adventure', 'nature', 'extreme'], mealPreference: 'hearty', accommodation: 'budget_midrange' },
                                'cultural_enthusiasts': { activityTypes: ['heritage', 'spiritual', 'museum'], mealPreference: 'local_cuisine', accommodation: 'heritage_boutique' },
                                'wellness_retreat': { activityTypes: ['nature', 'spiritual', 'wellness'], mealPreference: 'healthy', accommodation: 'wellness_resort' },
                                'foodie_explorer': { activityTypes: ['food', 'heritage', 'local'], mealPreference: 'fine_dining', accommodation: 'boutique_midrange' },
                                'digital_nomad': { activityTypes: ['cafe', 'cowork', 'heritage'], mealPreference: 'cafe_casual', accommodation: 'serviced_apartment' }
                            };

                            const currentStyle = styleConfig[travel_style] || styleConfig['romantic_getaway'];

                            // Enhanced travel pace configuration
                            const paceConfig = {
                                'relaxed': { activitiesPerDay: 2, timeBetweenActivities: 3, startHour: 10, endHour: 18 },
                                'moderate': { activitiesPerDay: 3, timeBetweenActivities: 2, startHour: 9, endHour: 20 },
                                'fast_paced': { activitiesPerDay: 4, timeBetweenActivities: 1.5, startHour: 8, endHour: 21 },
                                'adventure_packed': { activitiesPerDay: 5, timeBetweenActivities: 1, startHour: 7, endHour: 22 }
                            };

                            const currentPace = paceConfig[travel_pace] || paceConfig['moderate'];

                            const scorePlace = (place) => {
                                const text = `${place.place_name || ""} ${place.description || ""}`.toLowerCase();
                                let score = Number(place.rating || 4) * 10;

                                // Interest-based scoring
                                if (interestList.includes("heritage") && /(palace|fort|temple|church|masjid|museum|heritage|historic|mandir)/.test(text)) score += 40;
                                if (interestList.includes("nature") && /(lake|falls|garden|park|hill|valley|beach|forest|wildlife|peak|river)/.test(text)) score += 40;
                                if (interestList.includes("shopping") && /(market|mall|bazaar|street|road)/.test(text)) score += 40;
                                if (interestList.includes("family") && /(zoo|park|lake|garden|museum|snow|wonderla|aquarium)/.test(text)) score += 40;
                                if (interestList.includes("adventure") && /(trek|hike|peak|rafting|paragliding|adventure|sports)/.test(text)) score += 45;
                                if (interestList.includes("spiritual") && /(temple|church|masjid|ashram|monastery|spiritual)/.test(text)) score += 40;
                                if (interestList.includes("food") && /(market|street|food|cuisine|restaurant)/.test(text)) score += 40;

                                // Travel style-based scoring
                                if (currentStyle.activityTypes.includes('adventure') && /(trek|peak|rafting|paragliding|adventure)/.test(text)) score += 35;
                                if (currentStyle.activityTypes.includes('heritage') && /(palace|fort|temple|museum|heritage)/.test(text)) score += 35;
                                if (currentStyle.activityTypes.includes('nature') && /(lake|falls|garden|park|hill|valley|beach|forest)/.test(text)) score += 35;
                                if (currentStyle.activityTypes.includes('family') && /(zoo|park|aquarium|wonderla|snow)/.test(text)) score += 35;
                                if (currentStyle.activityTypes.includes('romantic') && /(lake|sunset|beach|garden|viewpoint)/.test(text)) score += 35;
                                if (currentStyle.activityTypes.includes('wellness') && /(spa|yoga|meditation|garden|peaceful)/.test(text)) score += 35;
                                if (currentStyle.activityTypes.includes('food') && /(market|cuisine|food|street)/.test(text)) score += 35;

                                return score;
                            };

                            const getRestaurantPriceCategory = (r) => {
                                const cuisine = (r.cuisine || "").toLowerCase();
                                const name = (r.restaurant_name || "").toLowerCase();
                                if (cuisine.includes("street") || cuisine.includes("fast") || cuisine.includes("chaat") || cuisine.includes("bazaar") || name.includes("dhaba") || name.includes("street") || name.includes("tapri") || name.includes("mess") || name.includes("darshini") || name.includes("bhojanalaya")) {
                                    return "budget";
                                }
                                if (cuisine.includes("fine") || cuisine.includes("luxury") || cuisine.includes("premium") || name.includes("palace") || name.includes("sheraton") || name.includes("taj") || name.includes("jw") || name.includes("leela") || name.includes("signature") || name.includes("roof") || name.includes("lounge")) {
                                    return "luxury";
                                }
                                return "midrange";
                            };

                            const getMealGroup = (mealType) => {
                                const group = restaurants.filter(r => r.meal_type === mealType);
                                // Filter by budget type
                                const budgetFiltered = group.filter(r => {
                                    const price = getRestaurantPriceCategory(r);
                                    if (budget_type === 'backpacker' || budget_type === 'budget') return price === 'budget';
                                    if (budget_type === 'luxury' || budget_type === 'premium') return price === 'luxury';
                                    return price === 'midrange';
                                });
                                return shuffle(budgetFiltered.length ? budgetFiltered : (group.length ? group : [...restaurants]));
                            };

                            const sortedPlaces = [...places].sort((a, b) => scorePlace(b) - scorePlace(a));
                            const activitiesPerDay = currentPace.activitiesPerDay;
                            const totalPlacesNeeded = finalDays * activitiesPerDay;
                            const shuffledPlaces = sortedPlaces.length >= totalPlacesNeeded ? sortedPlaces.slice(0, totalPlacesNeeded) : shuffle([...places]);

                            const breakfasts = getMealGroup("Breakfast");
                            const lunches = getMealGroup("Lunch");
                            const dinners = getMealGroup("Dinner");

                            // Partition hotels by budget range first
                            const budgetFilteredHotels = hotels.filter(h => {
                                const price = h.price_per_night || 2500;
                                if (budget_type === 'backpacker' || budget_type === 'budget') return price <= 3000;
                                if (budget_type === 'luxury' || budget_type === 'premium') return price >= 6000;
                                return price > 2500 && price < 7000;
                            });
                            const candidateHotels = budgetFilteredHotels.length ? budgetFilteredHotels : hotels;

                            const shuffledHotels = [...candidateHotels].sort((a, b) => {
                                const priceA = a.price_per_night || 2500;
                                const priceB = b.price_per_night || 2500;

                                // Budget-based hotel selection
                                if (budget_type === "backpacker" || budget_type === "budget") {
                                    return priceA - priceB;
                                }
                                if (budget_type === "luxury" || budget_type === "premium") {
                                    return (b.rating || 0) - (a.rating || 0);
                                }

                                // Travel style-based hotel selection
                                if (travel_style === "romantic_getaway" || travel_style === "wellness_retreat") {
                                    return (b.rating || 0) - (a.rating || 0);
                                }
                                if (travel_style === "family_with_kids") {
                                    return (b.rating || 0) - (a.rating || 0); // Prefer higher rated for families
                                }
                                if (travel_style === "solo_explorer" || travel_style === "adventure_seekers") {
                                    return priceA - priceB;
                                }

                                return Math.abs(priceA - 2500) - Math.abs(priceB - 2500);
                            });

                            const firstHotel = shuffledHotels.length > 0 ? shuffledHotels[0] : { hotel_name: "Recommended Hotel", rating: 4.5, price_per_night: 2500, image_url: "" };

                            for(let i=0; i < finalDays; i++){
                                const dayDate = new Date(start);
                                dayDate.setDate(dayDate.getDate() + i);
                                const formattedDate = dayDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

                                // Dynamic activity selection based on pace
                                const dayActivities = [];
                                for(let j=0; j<activitiesPerDay; j++){
                                    const placeIndex = i*activitiesPerDay + j;
                                    if(placeIndex < shuffledPlaces.length){
                                        dayActivities.push(shuffledPlaces[placeIndex]);
                                    }
                                }

                                // Ascending order matching standard meal times (Breakfast 8AM, Lunch 1PM, Dinner 8PM)
                                let morningTime = "9:30 AM";
                                let afternoonTime = "3:00 PM";
                                let eveningTime = "5:30 PM";
                                let extra1Time = "7:00 PM";
                                let extra2Time = "9:30 PM";

                                if (travel_pace === 'relaxed') {
                                    morningTime = "10:00 AM";
                                    afternoonTime = "3:30 PM";
                                    eveningTime = "6:00 PM";
                                } else if (travel_pace === 'fast_paced') {
                                    morningTime = "9:00 AM";
                                    afternoonTime = "2:30 PM";
                                    eveningTime = "5:00 PM";
                                    extra1Time = "7:00 PM";
                                    extra2Time = "9:30 PM";
                                } else if (travel_pace === 'adventure_packed') {
                                    morningTime = "8:30 AM";
                                    afternoonTime = "2:00 PM";
                                    eveningTime = "4:30 PM";
                                    extra1Time = "6:30 PM";
                                    extra2Time = "9:00 PM";
                                }

                                const morningPlace = dayActivities[0] || shuffledPlaces[0] || {};
                                const afternoonPlace = dayActivities[1] || dayActivities[0] || morningPlace;
                                const eveningPlace = dayActivities[2] || dayActivities[1] || afternoonPlace;
                                const extraActivity1 = dayActivities[3] || {};
                                const extraActivity2 = dayActivities[4] || {};

                                const breakfast = breakfasts[i % breakfasts.length] || {};
                                const lunch = lunches[i % lunches.length] || breakfast;
                                const dinner = dinners[i % dinners.length] || lunch;
                                const hotel = shuffledHotels.length ? shuffledHotels[(i + 1) % shuffledHotels.length] : firstHotel;

                                // Helper to get realistic rating
                                const realRating = (base) => (base || (Math.random() * 0.5 + 4.3)).toFixed(1);

                                const dayItinerary = {
                                    day: `Day ${dayNum}`,
                                    date: formattedDate,
                                    checkIn: dayNum === 1 ? { ...firstHotel, rating: realRating(firstHotel.rating) } : null,
                                    morning: {
                                        place: { ...morningPlace, rating: realRating(morningPlace.rating) },
                                        breakfast: { ...breakfast, rating: realRating(breakfast.rating) },
                                        time: morningTime
                                    },
                                    afternoon: {
                                        place: { ...afternoonPlace, rating: realRating(afternoonPlace.rating) },
                                        lunch: { ...lunch, rating: realRating(lunch.rating) },
                                        time: afternoonTime
                                    },
                                    evening: {
                                        place: { ...eveningPlace, rating: realRating(eveningPlace.rating) },
                                        dinner: { ...dinner, rating: realRating(dinner.rating) },
                                        stayHotel: { ...hotel, rating: realRating(hotel.rating) },
                                        time: eveningTime
                                    }
                                };

                                // Add extra activities for fast-paced/adventure-packed
                                if(extraActivity1.place_name){
                                    dayItinerary.extra1 = {
                                        place: { ...extraActivity1, rating: realRating(extraActivity1.rating) },
                                        time: extra1Time
                                    };
                                }
                                if(extraActivity2.place_name){
                                    dayItinerary.extra2 = {
                                        place: { ...extraActivity2, rating: realRating(extraActivity2.rating) },
                                        time: extra2Time
                                    };
                                }

                                itinerary.push(dayItinerary);
                                dayNum++;
                            }



                /* ================= CALCULATE BUDGET ================= */
                let totalBudget = 0;
                let accommodationCost = 0;
                let foodCost = 0;
                let activitiesCost = 0;
                let transportCost = 0;

                itinerary.forEach(item => {
                    const mealMultiplier = currentBudget.mealMultiplier;
                    const dailyMealCost = Math.round((300 + 600 + 900) * mealMultiplier) * travelersCount;
                    const hotelPrice = (item.evening.stayHotel && item.evening.stayHotel.price_per_night ? item.evening.stayHotel.price_per_night : 2500) * travelersCount;
                    const checkInPrice = (item.checkIn && item.checkIn.price_per_night ? item.checkIn.price_per_night : 0) * travelersCount;

                    // Activity costs based on budget type
                    const activityCostPerPlace = budget_type === 'backpacker' ? 50 : budget_type === 'budget' ? 100 : budget_type === 'midrange' ? 200 : budget_type === 'premium' ? 400 : 600;
                    const dailyActivityCost = activityCostPerPlace * activitiesPerDay * travelersCount;

                    // Transport costs (estimated)
                    const dailyTransportCost = budget_type === 'backpacker' ? 100 : budget_type === 'budget' ? 200 : budget_type === 'midrange' ? 400 : budget_type === 'premium' ? 700 : 1000;
                    const transportDaily = dailyTransportCost * travelersCount;

                    const dayTotal = dailyMealCost + hotelPrice + checkInPrice + dailyActivityCost + transportDaily;
                    totalBudget += dayTotal;
                    accommodationCost += hotelPrice + checkInPrice;
                    foodCost += dailyMealCost;
                    activitiesCost += dailyActivityCost;
                    transportCost += transportDaily;
                });

                /* ================= NOVELTY FEATURES ================= */
                const localTips = {
                    'Bangalore': 'Use Namma Metro for quick travel between MG Road and Indiranagar. Best time to visit Cubbon Park is early morning.',
                    'Mysore': 'Visit Mysore Palace on Sunday evenings for illumination. Try the famous Mysore Pak at Guru Sweet Mart.',
                    'Goa': 'Rent a scooter for best beach hopping. Visit spice plantations in morning to avoid heat.',
                    'Jaipur': 'Start Amer Fort visit at 8 AM to avoid crowds. Wear comfortable shoes for walking.',
                    'Manali': 'Carry warm clothes even in summer. Rohtang Pass requires permit, book in advance.',
                    'Ooty': 'Toy train tickets sell out fast, book online. Botanical Garden is best visited in morning.',
                    'Munnar': 'Tea museum tour takes 2 hours. Eravikulam National Park requires prior booking.',
                    'Hampi': 'Best explored on rented bicycle. Carry water and sun protection. Stay in Hospet for better options.',
                    'Coorg': 'Visit coffee plantations during harvest season (Nov-Mar). Abbey Falls is crowded on weekends.',
                    'Hyderabad': 'Charminar area is best visited in evening. Try Hyderabadi biryani at Paradise Restaurant.'
                };

                const hiddenGems = {
                    'Bangalore': ['Bugle Rock', 'Thottikallu Falls', 'Kaikondrahalli Lake'],
                    'Mysore': ['Karanji Lake', 'Railway Museum', 'Jaganmohan Palace'],
                    'Goa': ['Divar Island', 'Butterfly Conservatory', 'Netravali Wildlife Sanctuary'],
                    'Jaipur': ['Sisodia Rani Garden', 'Galta Ji Temple', 'Nahargarh Biological Park'],
                    'Manali': ['Naggar Castle', 'Solang Valley', 'Manikaran'],
                    'Ooty': ['Pykara Lake', 'Doddabetta Peak', 'Avalanche Lake'],
                    'Munnar': ['Echo Point', 'Top Station', 'Chinnar Wildlife Sanctuary'],
                    'Hampi': ['Anegundi Village', 'Sanapur Lake', 'Daroji Bear Sanctuary'],
                    'Coorg': ['Irupu Falls', 'Nagarhole National Park', 'Bylakuppe'],
                    'Hyderabad': ['Qutb Shahi Tombs', 'Paigah Tombs', 'Mrugavani National Park']
                };

                // Things to Know Before You Go
                const thingsToKnow = {
                    'Bangalore': {
                        bestTime: 'October - February (pleasant weather)',
                        language: 'Kannada, English, Hindi widely spoken',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Namma Metro, auto-rickshaws, app-based cabs (Uber, Ola)',
                        dressCode: 'Casual, modest clothing for religious sites',
                        tipping: '5-10% at restaurants, round up for auto-rickshaws'
                    },
                    'Mysore': {
                        bestTime: 'October - March',
                        language: 'Kannada, English',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Auto-rickshaws, city buses, private cabs',
                        dressCode: 'Conservative, cover shoulders and knees for temples',
                        tipping: '10% at restaurants, optional for small services'
                    },
                    'Goa': {
                        bestTime: 'November - February',
                        language: 'Konkani, English, Hindi',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Rent scooters, taxis, buses',
                        dressCode: 'Beach wear on beaches, casual elsewhere',
                        tipping: '10% at restaurants, ₹50-100 for beach services'
                    },
                    'Jaipur': {
                        bestTime: 'October - March',
                        language: 'Hindi, Rajasthani, English',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Auto-rickshaws, cycle rickshaws, app cabs',
                        dressCode: 'Modest, comfortable walking shoes',
                        tipping: '10% at restaurants, negotiate prices beforehand'
                    },
                    'Manali': {
                        bestTime: 'April - June, September - October',
                        language: 'Hindi, Pahari, English',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Shared taxis, private cabs, rented bikes',
                        dressCode: 'Layered clothing, warm jackets',
                        tipping: '10% at restaurants, ₹100-200 for guides'
                    },
                    'Ooty': {
                        bestTime: 'April - June, September - November',
                        language: 'Tamil, English, Hindi',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Auto-rickshaws, taxis, toy train',
                        dressCode: 'Warm clothing, comfortable shoes',
                        tipping: '10% at restaurants'
                    },
                    'Munnar': {
                        bestTime: 'September - March',
                        language: 'Malayalam, English, Hindi',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Jeep tours, auto-rickshaws, private cabs',
                        dressCode: 'Light woolens, rain gear in monsoon',
                        tipping: '10% at restaurants, ₹100 for jeep drivers'
                    },
                    'Hampi': {
                        bestTime: 'October - February',
                        language: 'Kannada, English, Hindi',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Rent bicycles, auto-rickshaws from Hospet',
                        dressCode: 'Modest, sun protection essential',
                        tipping: '10% at restaurants, negotiate prices'
                    },
                    'Coorg': {
                        bestTime: 'October - April',
                        language: 'Kannada, Kodava, English',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Private cabs, rented scooters',
                        dressCode: 'Casual, light woolens in winter',
                        tipping: '10% at restaurants'
                    },
                    'Hyderabad': {
                        bestTime: 'October - March',
                        language: 'Telugu, Urdu, English, Hindi',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Metro, auto-rickshaws, app cabs',
                        dressCode: 'Casual, modest for religious sites',
                        tipping: '10% at restaurants'
                    }
                };

                // Emergency Contacts
                const emergencyContacts = {
                    police: '100',
                    ambulance: '102',
                    fire: '101',
                    touristHelpline: '1363',
                    womenHelpline: '1091'
                };

                // Transportation Tips
                const transportationTips = {
                    'Bangalore': 'Namma Metro covers major areas. Use metro during peak hours (8-10 AM, 5-7 PM) to avoid traffic. Auto-rickshaws may refuse short distances.',
                    'Mysore': 'City buses are economical but crowded. Auto-rickshaws are convenient but negotiate price before boarding. Rent a bicycle for exploring the palace area.',
                    'Goa': 'Renting a scooter (₹300-500/day) is the most popular option. Taxis can be expensive. Local buses connect major towns but are infrequent.',
                    'Jaipur': 'Cycle rickshaws for short distances, auto-rickshaws for medium distances. App-based cabs are reliable. Women can use pink auto-rickshaws.',
                    'Manali': 'Shared taxis are cost-effective for inter-city travel. Rent bikes for local exploration (₹500-800/day). Rohtang Pass requires permit.',
                    'Ooty': 'Toy train is a must-try experience (book in advance). Auto-rickshaws are available. Private taxis recommended for sightseeing.',
                    'Munnar': 'Jeep tours are popular for plantation visits. Auto-rickshaws for local travel. Private cabs for full-day tours (₹2000-3000).',
                    'Hampi': 'Rent bicycles (₹100/day) or mopeds (₹300/day) from Hospet. Auto-rickshaws available but expensive. Walk to explore nearby ruins.',
                    'Coorg': 'Private taxis or rented scooters best for exploring plantations. Public transport limited. Book taxis in advance during peak season.',
                    'Hyderabad': 'Metro is fast and affordable. Auto-rickshaws use meters but may demand extra. App cabs widely available.'
                };

                // Enhanced Packing List based on activities and style
                const getPackingList = (destination, travelStyle, interests) => {
                    const baseItems = [
                        'Comfortable walking shoes',
                        'Sunscreen & Sunglasses',
                        'Personal ID & Tickets',
                        'Power bank & chargers',
                        'First aid kit',
                        'Hand sanitizer & wet wipes'
                    ];

                    const destinationItems = {
                        'Manali': ['Warm jacket & sweaters', 'Thermal inner wear', 'Woollen cap & gloves', 'Umbrella/rain jacket'],
                        'Ooty': ['Light woolens', 'Rain jacket/umbrella', 'Comfortable shoes for hills'],
                        'Munnar': ['Light jacket', 'Rain gear', 'Insect repellent'],
                        'Goa': ['Beach wear', 'Flip-flops', 'Sun hat', 'Waterproof phone case'],
                        'Jaipur': ['Modest clothing for temples', 'Scarf', 'Comfortable sandals'],
                        'Bangalore': ['Light cotton clothes', 'Umbrella for monsoon'],
                        'Mysore': ['Modest clothing', 'Comfortable walking shoes'],
                        'Hampi': ['Sun protection', 'Sturdy shoes', 'Water bottle'],
                        'Coorg': ['Light jacket', 'Rain gear', 'Comfortable shoes'],
                        'Hyderabad': ['Light cotton clothes', 'Modest attire for religious sites']
                    };

                    const styleItems = {
                        'solo_explorer': ['Portable lock', 'Money belt', 'Offline maps downloaded'],
                        'romantic_getaway': ['Camera', 'Romantic attire', 'Couple activities list'],
                        'family_with_kids': ['Snacks & entertainment for kids', 'Extra clothes', 'Medications'],
                        'adventure_seekers': ['Adventure gear', 'Quick-dry clothes', 'Energy bars'],
                        'cultural_enthusiasts': ['Notebook & pen', 'Guide books', 'Modest clothing'],
                        'wellness_retreat': ['Yoga mat', 'Meditation cushion', 'Comfortable loungewear'],
                        'foodie_explorer': ['Antacids', 'Reusable water bottle', 'Food diary'],
                        'digital_nomad': ['Laptop stand', 'Noise-cancelling headphones', 'Portable WiFi hotspot']
                    };

                    const interestItems = [];
                    if(interests.includes('adventure')) interestItems.push('Trekking shoes', 'Backpack', 'Energy snacks');
                    if(interests.includes('nature')) interestItems.push('Binoculars', 'Camera with zoom lens', 'Field guide');
                    if(interests.includes('spiritual')) interestItems.push('Meditation cushion', 'Incense sticks', 'Devotional items');
                    if(interests.includes('shopping')) interestItems.push('Foldable shopping bag', 'Extra cash', 'List of local markets');

                    return {
                        essentials: baseItems,
                        destinationSpecific: destinationItems[destination] || ['Comfortable clothing'],
                        styleSpecific: styleItems[travelStyle] || [],
                        activitySpecific: interestItems
                    };
                };

                const packingList = getPackingList(destination, travel_style, interestList);

                res.json({
                    message: "Advanced Smart Trip Generated",
                    warning: warning,
                    itinerary,
                    estimated_budget: totalBudget,
                    carbon_footprint: carbonTotal,
                    budgetBreakdown: {
                        accommodation: accommodationCost,
                        food: foodCost,
                        activities: activitiesCost,
                        transport: transportCost
                    },
                    preferences: { budget_type, travel_style, travel_pace, interests: interestList },
                    novelty: {
                        localTip: localTips[destination] || 'Pack light and carry local currency for small expenses.',
                        hiddenGems: hiddenGems[destination] || ['Local markets', 'Scenic viewpoints', 'Cultural centers'],
                        aiInsight: `Based on your ${travel_style} travel style and ${interestList.join(', ')} interests, this itinerary balances must-see attractions with hidden gems perfect for your preferences. With ${budget_type} budget and ${travel_pace} pace, you'll experience ${activitiesPerDay} activities per day.`
                    },
                    thingsToKnow: thingsToKnow[destination] || {
                        bestTime: 'Check local weather',
                        language: 'Local language, English',
                        currency: 'Indian Rupee (₹)',
                        transport: 'Local transport available',
                        dressCode: 'Comfortable, modest',
                        tipping: '10% standard'
                    },
                    emergencyContacts,
                    transportationTips: transportationTips[destination] || 'Use local transport options',
                    packingList
                });

            }); // end restaurants
        }); // end hotels
    }); // end places
    }; // end generateItinerary
    
    if (req.body.isHistoryView) {
        generateItinerary();
    } else {
        // Format dates correctly for MySQL DATE column to prevent 'Incorrect date value' errors
        const sqlStart = start.toISOString().split('T')[0];
        const sqlEnd = end.toISOString().split('T')[0];
        
        db.query(
            saveTrip,
            [
                user_id, destination, sqlStart, sqlEnd, travelers, budget_type, travel_style, travel_pace,
                Array.isArray(interests) ? interests.join(",") : "", carbonTotal
            ],
            (err) => {
                if(err) {
                    console.error("Trip save error:", err);
                    return res.json({ message: "Trip creation failed" });
                }
                generateItinerary();
            }
        );
    }
}); // end createTrip



/* ================= MY TRIPS ================= */

app.get("/myTrips/:user_id", (req, res) => {

const query = `
SELECT *
FROM trips
WHERE user_id=?
ORDER BY trip_id DESC
`;

db.query(query,[req.params.user_id],(err,result)=>{

if(err){

return res.json([]);

}

res.json(result);

});

});

/* ================= TOGGLE FAVORITE TRIP ================= */
app.post("/toggleFavoriteTrip/:trip_id", (req, res) => {
    const trip_id = req.params.trip_id;
    const query = "UPDATE trips SET is_favorite = 1 - is_favorite WHERE trip_id = ?";
    db.query(query, [trip_id], (err) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Failed to toggle favorite status" });
        }
        res.json({ message: "Trip favorite toggled successfully" });
    });
});

/* ================= DELETE TRIP ================= */
app.delete("/deleteTrip/:trip_id", (req, res) => {
    const trip_id = req.params.trip_id;
    const query = "DELETE FROM trips WHERE trip_id = ?";
    db.query(query, [trip_id], (err) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Failed to delete trip" });
        }
        res.json({ message: "Trip deleted successfully" });
    });
});

/* ================= ADD PLACE ================= */

app.post("/addPlace", (req, res) => {
    const { place_name, description, city, image_url } = req.body;
    const query = "INSERT INTO tourist_places (place_name, description, city, image_url) VALUES (?, ?, ?, ?)";
    db.query(query, [place_name, description, city, image_url], (err) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Failed" });
        }
        res.json({ message: "Place Added Successfully" });
    });
});


/* ================= ADD HOTEL ================= */

app.post("/addHotel", (req,res)=>{

const {
hotel_name,
city,
price,
rating
} = req.body;

const query = `
INSERT INTO hotels
(hotel_name,city,price_per_night,rating)
VALUES (?,?,?,?)
`;

db.query(
query,
[
hotel_name,
city,
price,
rating
],

(err)=>{

if(err){

return res.json({
message:"Failed"
});

}

res.json({
message:"Hotel Added Successfully"
});

});

});

/* ================= ADD RESTAURANT ================= */

app.post("/addRestaurant", (req,res)=>{

const {
restaurant_name,
city,
cuisine,
rating,
meal_type
} = req.body;

const query = `
INSERT INTO restaurants
(restaurant_name,city,cuisine,rating,meal_type)
VALUES (?,?,?,?,?)
`;

db.query(
query,
[
restaurant_name,
city,
cuisine,
rating,
meal_type
],

(err)=>{

if(err){

return res.json({
message:"Failed"
});

}

res.json({
message:"Restaurant Added Successfully"
});

});

});

/* ================= EXPENSES ================= */

app.post("/addExpense", (req, res) => {
    const { user_id, trip_id, amount, description, category } = req.body;
    const query = "INSERT INTO expenses (user_id, trip_id, amount, description, category) VALUES (?, ?, ?, ?, ?)";
    db.query(query, [user_id, trip_id, amount, description, category], (err) => {
        if (err) {
            console.log(err);
            return res.json({ message: "Failed" });
        }
        res.json({ message: "Expense Added Successfully" });
    });
});

app.get("/getExpenses/:user_id", (req, res) => {
    const query = "SELECT * FROM expenses WHERE user_id = ? ORDER BY date DESC";
    db.query(query, [req.params.user_id], (err, result) => {
        if (err) {
            console.log(err);
            return res.json([]);
        }
        res.json(result);
    });
});

/* ================= SERVER ================= */

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
