// Simulating a network request that returns a Promise
const fetchUserData = new Promise((resolve, reject) => {
  let success = true; // Simulating success/failure toggle

  setTimeout(() => {
    if (success) {
      resolve({ userId: 101, name: "Alice" }); // Fulfilled
    } else {
      reject("Failed to fetch user data."); // Rejected
    }
  }, 2000);
});

// Consuming the Promise
fetchUserData
  .then((data) => {
    console.log("Success:", data); // Runs if resolved
  })
  .catch((error) => {
    console.error("Error:", error); // Runs if rejected
  })
  .finally(() => {
    console.log("Operation complete."); // Runs no matter what
  });