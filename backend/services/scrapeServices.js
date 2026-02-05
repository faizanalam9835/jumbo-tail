const axios = require('axios');
const cheerio = require('cheerio');

// simplified demo scraping
async function scrapePhones() {

  const url = "https://www.flipkart.com/search?q=iphone";

  const html = await axios.get(url);

  const $ = cheerio.load(html.data);

  let data = [];

  $(".product").each((i, el) => {

    data.push({
      title: $(el).find(".title").text() || "iPhone",
      description: "Scraped phone",
      rating: 3 + Math.random()*2,
      stock: Math.floor(Math.random()*50),
      price: 20000 + Math.random()*60000,
      mrp: 80000,
      currency: "Rupee",

      unitsSold: Math.floor(Math.random()*5000),
      returnRate: Math.random()*0.1,
      complaints: Math.floor(Math.random()*20),

      metadata: {
        ram: "8GB",
        storage: ["64GB","128GB","256GB"][i%3],
        color: ["red","black","blue"][i%3],
        model: "iphone "+(13+i%4),
        type: "phone"
      }
    });

  });

  return data;
}

module.exports = { scrapePhones };
