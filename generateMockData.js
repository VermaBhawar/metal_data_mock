const fs = require("fs");

function randomBetween(min, max) {
  return Number((Math.random() * (max - min) + min).toFixed(2));
}

function generateMetalRecords(metal, base24k) {

  const records = [];

  for (let i = 0; i < 100; i++) {

    const price24k = randomBetween(base24k * 0.98, base24k * 1.02);

    const record = {
      metal: metal,
      currency: "INR",

      prev_close_price: randomBetween(price24k * 30, price24k * 32),
      open_price: randomBetween(price24k * 30, price24k * 32),

      high_price: randomBetween(price24k * 31, price24k * 33),
      low_price: randomBetween(price24k * 29, price24k * 31),

      price_gram_24k: Number(price24k.toFixed(2)),
      price_gram_22k: Number((price24k * 0.916).toFixed(2))
    };

    records.push(record);
  }

  return records;
}

const data = {

  XAU: generateMetalRecords("XAU", 15300),
  XAG: generateMetalRecords("XAG", 1950),
  XPT: generateMetalRecords("XPT", 28900),
  XPD: generateMetalRecords("XPD", 36000)

};

fs.writeFileSync("mockData.json", JSON.stringify(data, null, 2));

console.log("mockData.json generated with 100 records per metal");