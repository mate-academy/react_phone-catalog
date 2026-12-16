import * as fs from 'node:fs';

function getProducts(category) {
  const productsString = fs.readFileSync(`public/api/${category}.json`);

  return JSON.parse(productsString);
}

const phones = getProducts('phones');
const tablets = getProducts('tablets');
const accessories = getProducts('accessories');

const allProducts = [...phones, ...tablets, ...accessories];

const colors = allProducts.map(product => product.colorsAvailable).flat();

const uniqueColors = new Set(colors);

const uniqueColorsObj = Object.fromEntries([...uniqueColors].map(color => [color, '']));

console.log(uniqueColorsObj);
