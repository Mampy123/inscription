const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

let utilisateurs = [];

app.post("/envoyer", (req, res) => {
  const { nom, prenom, telephone } = req.body;

  utilisateurs.push({ nom, prenom, telephone });

  res.send("Merci ! Vos informations ont été envoyées.");
});

app.get("/admin-data", (req, res) => {
  res.json(utilisateurs);
});

app.listen(3000, () => {
  console.log("Serveur lancé sur http://localhost:3000");
});
