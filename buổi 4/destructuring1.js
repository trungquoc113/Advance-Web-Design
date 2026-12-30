// Ham lay du lieu tu API va destructuring
async function fetchUserData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/2");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const userData = await response.json();
    const {
      id,
      name,
      username,
      email,
      address: { street, city },
      company: { name: companyName },
    } = userData;

    console.log(`ID: ${id}`);
    console.log(`Name: ${name}`);
    console.log(`Username: ${username}`);
    console.log(`Email: ${email}`);
    console.log(`Street: ${street}`);
    console.log(`City: ${city}`);
    console.log(`Company: ${companyName}`);
  } catch (error) {
    console.error("Error fetching user data:", error);
  }
}

fetchUserData();
