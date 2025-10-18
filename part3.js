let  products = [
    {
        name: "phone", price: 500, quantity: 2
    },
    {
        name: "laptop", price: 1000, quanrity: 1
    },
    {
        name: "headphones", price: 150, quantity: 3
    },
    {
        name: "monitor", price: 300, quantity: 2
    }
];
// use map() to calculate total value for each product  (price x quantity)
let productTotals = products.map(product => {
  return {
    name: product.name,
    totalValue: product.price * product.quantity
  };
});
console.log("✅ Total value for each product:");
console.log(productTotals);

// use reduce() to calculate the total value of all products combined
let totalValue = products.reduce((sum, product) => {
  return sum + (product.price * product.quantity);
}, 0);
console.log(`\n💰 Total value of all products combined: $${totalValue}`);


// using for ... of loop (loop through each product)
console.log("\n📦 Product Details (for...of loop):");
for (let product of products) {
  console.log(`${product.name} - price: $${product.price}, quantity: ${product.quantity}`);
}
// using for ... in loop (loop through keys in first product)

console.log("\n🔑 Product Details (for...in loop):");
for (let key in products[0]) {
  console.log(`${key}: ${products[0][key]}`);
}
// use filter() to show only expensive products (price > $300)

let expensiveProducts = products.filter(product => product.price > 300);
console.log(" \n Expensive products (price > $300):");
console.log(expensiveProducts);
