// Lay du lieu tu API va render danh sach bang destructuring
async function fetchUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const users = await response.json();
    const list = document.getElementById("user-list");

    users.forEach(({ name, email, phone, website }) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h2>${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Website:</strong> ${website}</p>
      `;
      list.appendChild(card);
    });
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}

document.addEventListener("DOMContentLoaded", fetchUsers);
