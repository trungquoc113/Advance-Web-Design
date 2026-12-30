let n = 18;
const kiemTraChanLe = (n) => {
  if (n % 2 === 0) {
    return `${n} la so chan`;
  }
  return `${n} la so le`;
};

console.log(kiemTraChanLe(n));
console.log(kiemTraChanLe(7));
