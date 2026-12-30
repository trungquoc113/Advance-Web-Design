let a = 10;

function ham1() {
  let b = 20;
  console.log("ham1 a:", a);
  console.log("ham1 b:", b);
}

function ham2() {
  let c = 30;
  console.log("ham2 a:", a);
  console.log("ham2 c:", c);

  function ham2_1() {
    let d = 40;
    console.log("ham2_1 a:", a);
    // console.log(b); // b khong truy cap duoc o day
    console.log("ham2_1 c:", c);
    console.log("ham2_1 d:", d);
  }

  ham2_1();
}

function ham3() {
  let e = 50;
  console.log("ham3 a:", a);
  // console.log(c); // c khong truy cap duoc o day
  // console.log(d); // d khong truy cap duoc o day
  console.log("ham3 e:", e);
}

ham1();
ham2();
ham3();

console.log("global a:", a);
// console.log(b); // b khong ton tai o global
