const REAL_IMAGE_CACHE = new Map();

const PLACE_IMAGE_OVERRIDES = {
    "hampi:achyutaraya temple": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Achyutaraya_Temple_Hampi.jpg/1280px-Achyutaraya_Temple_Hampi.jpg",
    "hampi:krishna temple": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Krishna_Temple_Hampi.jpg/1280px-Krishna_Temple_Hampi.jpg",
    "hampi:underground temple": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Underground_Shiva_Temple_Hampi.jpg/1280px-Underground_Shiva_Temple_Hampi.jpg",
    "hampi:lakshmi narasimha": "https://upload.wikimedia.org/wikipedia/commons/5/57/Lakshmi_narasimha_swamy_idol.jpg",
    "hampi:sugriva cave": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Sugriva_Cave_Hampi.jpg/1280px-Sugriva_Cave_Hampi.jpg",
    "hampi:sanapur lake": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Sanapur_Lake_Hampi.jpg/1280px-Sanapur_Lake_Hampi.jpg",
    "hampi:coracle ride": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Tungabhadra_River_Hampi_Coracle.jpg/1280px-Tungabhadra_River_Hampi_Coracle.jpg",
    "hampi:sunset point": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Hampi_Sunset_view.jpg/1280px-Hampi_Sunset_view.jpg",
    "hampi:royal enclosure": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Royal_Enclosure_Hampi.jpg/1280px-Royal_Enclosure_Hampi.jpg",
    "bangalore:snow city": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Snow_City_Bangalore.jpg/1280px-Snow_City_Bangalore.jpg",
    "bangalore:ulsoor lake": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Ulsoor_lake_Bangalore_India.jpg/960px-Ulsoor_lake_Bangalore_India.jpg",
    "bangalore:orion mall": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Orion_Mall%2C_Rajajinagar%2C_Bangalore_%282025%29_43.jpg/1280px-Orion_Mall%2C_Rajajinagar%2C_Bangalore_%282025%29_43.jpg",
    "bangalore:cubbon park": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Cubbon_park_in_Bangalore.jpg/1280px-Cubbon_park_in_Bangalore.jpg",
    "bangalore:lalbagh": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Lalbagh_botanical_garden_Bangalore.jpg/1280px-Lalbagh_botanical_garden_Bangalore.jpg",
    "bangalore:lalbagh botanical garden": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Lalbagh_botanical_garden_Bangalore.jpg/1280px-Lalbagh_botanical_garden_Bangalore.jpg",
    "bangalore:bangalore palace": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Bangalore_Palace.jpg/1280px-Bangalore_Palace.jpg",
    "bangalore:vidhana soudha": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Vidhana_Soudha_Bangalore.jpg/1280px-Vidhana_Soudha_Bangalore.jpg",
    "mysore:mysore palace": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Mysore_Palace_in_the_evening.jpg/1280px-Mysore_Palace_in_the_evening.jpg",
    "mysore:jaganmohan palace": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Jaganmohan_Palace.jpg/1280px-Jaganmohan_Palace.jpg",
    "mysore:st philomena church": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/St._Philomenas_Cathedral%2C_Mysore.jpg/800px-St._Philomenas_Cathedral%2C_Mysore.jpg",
    "mysore:philomena church": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/St._Philomenas_Cathedral%2C_Mysore.jpg/800px-St._Philomenas_Cathedral%2C_Mysore.jpg",
    "mysore:mysore zoo": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Mysore_Zoo_Gate.jpg/1280px-Mysore_Zoo_Gate.jpg",
    "mysore:karanji lake": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Karanji_lake.jpg/1280px-Karanji_lake.jpg",
    "mysore:krs dam": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/KRS_Dam_-_Krishnaraja_Sagara.jpg/1280px-KRS_Dam_-_Krishnaraja_Sagara.jpg"
};

const TITLE_OVERRIDES = {
    "philomena church": "St. Philomena's Cathedral, Mysore",
    "bird sanctuary": "Ranganathittu Bird Sanctuary",
    "golden temple": "Namdroling Monastery",
    "basilica church": "Basilica of Bom Jesus",
    "queen bath": "Queen's Bath",
    "iskcon": "ISKCON Temple Bangalore",
    "bannerghatta zoo": "Bannerghatta National Park",
    "botanical garden": "Government Botanical Garden, Ooty",
    "toy train": "Nilgiri Mountain Railway",
    "eravikulam park": "Eravikulam National Park",
    "albert museum": "Albert Hall Museum",
    "birla temple": "Birla Mandir, Hyderabad",
    "nehru zoo": "Nehru Zoological Park",
    "durgam lake": "Durgam Cheruvu",
    "himalayan park": "Great Himalayan National Park",
    "vashisht bath": "Vashisht, Himachal Pradesh",
    "atal tunnel": "Atal Tunnel",
    "the leela palace": "The Leela Palace Bangalore",
    "taj west end": "Taj West End Bangalore",
    "vidyarthi bhavan": "Vidyarthi Bhavan",
    "paradise biryani": "Paradise Food Court",
    "bawarchi": "Bawarchi, Hyderabad",
    "mtr": "Mavalli Tiffin Rooms",
    "mtr 1924": "Mavalli Tiffin Rooms",
    "koshy's": "Koshy's",
    "koshys restaurant": "Koshy's",
    // New travel style related overrides
    "solo explorer": "Solo travel adventure",
    "romantic getaway": "Romantic destination",
    "family with kids": "Family-friendly attraction",
    "adventure seekers": "Adventure activity",
    "cultural enthusiasts": "Cultural heritage site",
    "wellness retreat": "Wellness center spa",
    "foodie explorer": "Local food cuisine",
    "digital nomad": "Co-working space cafe",
    // Activity type overrides
    "trekking": "Mountain trekking trail",
    "hiking": "Nature hiking trail",
    "rafting": "River rafting adventure",
    "paragliding": "Paragliding adventure",
    "scuba diving": "Scuba diving underwater",
    "wildlife safari": "Wildlife safari jeep",
    "tea plantation": "Tea garden plantation",
    "coffee plantation": "Coffee estate plantation",
    "spice plantation": "Spice garden plantation",
    "sunset point": "Sunset viewpoint",
    "viewpoint": "Scenic viewpoint",
    "waterfall": "Natural waterfall",
    "beach": "Sandy beach",
    "lake": "Scenic lake",
    "river": "River view",
    "valley": "Mountain valley",
    "peak": "Mountain peak",
    "cave": "Natural cave",
    "fort": "Historical fort",
    "palace": "Royal palace",
    "temple": "Hindu temple",
    "church": "Christian church",
    "mosque": "Islamic mosque",
    "monastery": "Buddhist monastery",
    "museum": "History museum",
    "art gallery": "Art exhibition",
    "market": "Local market",
    "mall": "Shopping mall",
    "street food": "Street food stall",
    "fine dining": "Fine dining restaurant",
    "cafe": "Coffee shop cafe",
    "bakery": "Bakery shop",
    "bar": "Bar pub",
    "nightclub": "Night club",
    "spa": "Spa wellness center",
    "yoga": "Yoga meditation center",
    "garden": "Botanical garden",
    "park": "City park",
    "zoo": "Zoo animals",
    "aquarium": "Aquarium marine life",
    "amusement park": "Theme amusement park",
    "water park": "Water amusement park"
};

function normalizeImageName(value) {
    return String(value || "")
        .toLowerCase()
        .replace(/&/g, " and ")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
}

function escapeImageAttr(value) {
    return String(value || "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function getExactPlaceOverride(name, city) {
    return PLACE_IMAGE_OVERRIDES[`${normalizeImageName(city)}:${normalizeImageName(name)}`] || "";
}

function getImageSearchText(name, city, type, attempt = 0) {
    const item = String(name || "").trim();
    const place = String(city || "").trim();
    const suffix = type === "hotel"
        ? "hotel exterior real photo"
        : type === "restaurant"
            ? "restaurant real photo"
            : "tourist place real photo";
    const extra = attempt ? ` ${attempt + 1}` : "";
    return `${item} ${place} ${suffix}${extra}`.replace(/\s+/g, " ").trim();
}

function getSearchImageUrl(name, city, type, attempt = 0) {
    const query = encodeURIComponent(getImageSearchText(name, city, type, attempt));
    return `https://tse${(attempt % 4) + 1}.mm.bing.net/th?q=${query}&w=900&h=520&c=7&rs=1&p=0&o=5&pid=1.7`;
}

function realImageAttrs(name, city, type) {
    const src = getSearchImageUrl(name, city, type);
    return `src="${escapeImageAttr(src)}" data-real-image="true" data-name="${escapeImageAttr(name)}" data-city="${escapeImageAttr(city)}" data-type="${escapeImageAttr(type)}" data-image-attempt="0" alt="${escapeImageAttr(name)}"`;
}

function markImageUnavailable(img) {
    const attempt = Number(img.dataset.imageAttempt || 0) + 1;
    if (attempt <= 3) {
        img.dataset.imageAttempt = String(attempt);
        img.src = getSearchImageUrl(img.dataset.name, img.dataset.city, img.dataset.type || "place", attempt);
        img.classList.remove("real-image-unavailable");
        return;
    }

    img.style.visibility = "hidden";
}

function getSearchQueries(name, city, type) {
    const normalized = normalizeImageName(name);
    const override = TITLE_OVERRIDES[normalized];
    if (override) return [override];

    const cleanCity = String(city || "").trim();
    if (type === "place") {
        return cleanCity ? [`${name} ${cleanCity}`, name] : [name];
    }

    const label = type === "hotel" ? "hotel" : "restaurant";
    return cleanCity ? [`${name} ${cleanCity} ${label}`, `${name} ${cleanCity}`] : [`${name} ${label}`, name];
}

function isRelevantWikiResult(page, name, city, type) {
    const title = normalizeImageName(page.title);
    const item = normalizeImageName(name);
    const tokens = item.split(" ").filter(token => token.length > 2);
    const hits = tokens.filter(token => title.includes(token)).length;

    if (type === "place") {
        return hits >= Math.min(2, tokens.length);
    }

    return hits >= Math.min(2, tokens.length);
}

async function fetchWikiImage(query, name, city, type) {
    const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: query,
        gsrlimit: "5",
        prop: "pageimages",
        pithumbsize: "900",
        format: "json",
        origin: "*"
    });

    const response = await fetch(`https://en.wikipedia.org/w/api.php?${params.toString()}`);
    if (!response.ok) return "";

    const data = await response.json();
    const pages = Object.values(data.query?.pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
    const match = pages.find(page => page.thumbnail?.source && isRelevantWikiResult(page, name, city, type));
    return match?.thumbnail?.source || "";
}

async function resolveRealImage(name, city, type) {
    const cacheKey = `${type}:${normalizeImageName(city)}:${normalizeImageName(name)}`;
    if (REAL_IMAGE_CACHE.has(cacheKey)) return REAL_IMAGE_CACHE.get(cacheKey);

    if (type === "place") {
        const exactImage = getExactPlaceOverride(name, city);
        if (exactImage) {
            REAL_IMAGE_CACHE.set(cacheKey, exactImage);
            return exactImage;
        }
    }

    for (const query of getSearchQueries(name, city, type)) {
        try {
            const image = await fetchWikiImage(query, name, city, type);
            if (image) {
                REAL_IMAGE_CACHE.set(cacheKey, image);
                return image;
            }
        } catch (error) {
            console.warn("Real image lookup failed:", query, error);
        }
    }

    const searchImage = getSearchImageUrl(name, city, type);
    REAL_IMAGE_CACHE.set(cacheKey, searchImage);
    return searchImage;
}

function hydrateRealImages(root = document) {
    root.querySelectorAll("img[data-real-image]").forEach(async img => {
        const name = img.dataset.name;
        const city = img.dataset.city;
        const type = img.dataset.type || "place";
        const image = await resolveRealImage(name, city, type);

        if (image) {
            img.src = image;
            img.classList.remove("real-image-unavailable");
            img.title = name;
        } else {
            markImageUnavailable(img);
        }
    });
}
