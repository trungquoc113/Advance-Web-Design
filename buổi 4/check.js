const checkNumber = () => {
  const value = document.getElementById("number").value;
  const n = Number(value);
  const ketQua = document.getElementById("ketQua");

  if (value === "") {
    ketQua.innerText = "Vui long nhap so";
    return;
  }

  if (n % 2 === 0) {
    ketQua.innerText = `${n} la so chan`;
  } else {
    ketQua.innerText = `${n} la so le`;
  }
};
