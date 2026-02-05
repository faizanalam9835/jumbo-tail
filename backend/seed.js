const Product = require('./models/Product');

async function seed() {

  for (let i=0; i<1200; i++) {

    await Product.create({

      title: `iPhone ${12 + i%5}`,
      description: "demo product for tier 2 city",

      rating: 3 + Math.random()*2,
      stock: Math.floor(Math.random()*30),

      price: 25000 + Math.random()*50000,
      mrp: 80000,
      currency: "Rupee",

      unitsSold: Math.floor(Math.random()*4000),
      returnRate: Math.random()*0.1,
      complaints: Math.floor(Math.random()*10),

      metadata: {
        ram: "8GB",
        storage: ["64GB","128GB","256GB"][i%3],
        color: ["red","black","white"][i%3],
        model: "iphone "+(12+i%5),
        type: i%5==0 ? "cover" : "phone"
      }

    });

  }

  console.log("1200 products added");
}

seed();
