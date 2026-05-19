const { image_search } = require('duckduckgo-images-api');

async function test() {
    try {
        const results = await image_search({ query: 'Mysore Zoo entrance', moderate: true });
        console.log(results.slice(0, 3).map(r => r.image));
    } catch (e) {
        console.error("Error:", e.message);
    }
}
test();
