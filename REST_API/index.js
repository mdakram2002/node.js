
const express = require("express");
const users = require("./MOCK_DATA.json");

const app = express();
const PORT = 5000;

app.get("/user", (req, res) => {
  const html = `
    <ul>
      ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>
  `;

  res.send(html);
});

// REST API
app.get("/api/users", (req, res) => {
  return res.json(users);
});

// Grouping of routes
app
  .route("/api/users/:id")
  .get((req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.json(user);
  })
  .patch((req, res) => {
    // TODO:
    return res.json({ status: "pending" });
  })
  .delete((req, res) => {
    // TODO:
    return res.json({ status: "pending" });
  });

// app.get("/api/users/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const user = users.find((user) => user.id === id);

//   if (!user) {
//     return res.status(404).json({ message: "User not found" });
//   }
//   return res.json(user);
// });

// app.patch("/api/users/:id", (req, res) => {
//   return res.json({ status: "pending" });
// });

// app.delete("/api/users/:id", (req, res) => {
//   return res.json({ status: "pending" });
// });

app.post("/api/users", (req, res) => {
  return res.json({ status: "pending" });
});

app.listen(PORT, () => {
  console.log(`SERVER IS RUNNING ON ${PORT}`);
});
