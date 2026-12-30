const products = [
  { id: 1, name: "Ao thun basic", price: 150000 },
  { id: 2, name: "Quan jean slim", price: 350000 },
  { id: 3, name: "Giay sneaker", price: 550000 },
];

for (let i = 0; i < products.length; i++) {
  const { id, name, price } = products[i];
  console.log(`ID: ${id} | Ten: ${name} | Gia: ${price} VND`);
}
