const cities = ["Berlino", "New York", "Londra", "New Delhi"];

const hasMoreWords = cities.some(city => city.split(" ").length > 1);

console.log(hasMoreWords);