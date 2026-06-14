require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");
const app = express();

// console.log(process.env.MARVEL_API_KEY);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  try {
    return res.status(200).json("Bienvenue sur le serveur Marvel 🦸🏽‍♀️🦸");
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// dans chaque route, on aura une requête axios -en GET-, dont la response sera à renvoyer vers le front

// on va faire :
// - une route pour récupérer une liste de personnages : paramètre query name, et un paramètre query skip (pour l'API)
app.get("/characters", async (req, res) => {
  try {
    let limit = 100;
    // console.log(req.query); // { name: 'spider', page: '3' }
    let filters = "";
    // si on recoit une query name :
    if (req.query.name) {
      filters += `&name=${req.query.name}`;
    }
    // on considère que par defaut, la page demandée sera la première, dans ce cas, aucun résultat n'est "skip" :
    if (req.query.page) {
      filters += `&skip=${(req.query.page - 1) * limit}`;
    }
    // on envoi une requête axios vers l'API pour récupérer la liste de personnages :
    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/characters?apiKey=${process.env.MARVEL_API_KEY}${filters}`,
    );
    // console.log(response.data); // OK
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});
// - une route pour récupérer les comics liés à un personnage : paramètre params id de personnage
app.get("/comics/:characterId", async (req, res) => {
  try {
    console.log(req.params); //  { characterId: '5fcf9249d8a2480017b914f1' }
    // on envoi une requête axios vers l'API pour récupérer la liste des comics selon un id de personnage donné :
    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/comics/${req.params.characterId}?apiKey=${process.env.MARVEL_API_KEY}`,
    );
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// - une route pour récupérer une liste de comics : paramètre query title, et un paramètre query skip
app.get("/comics", async (req, res) => {
  try {
    let limit = 100;
    console.log(req.query); // { title: 'spider', page: '3' }
    let filters = "";
    // si on recoit une query title :
    if (req.query.title) {
      filters += `&title=${req.query.title}`;
    }
    // on considère que par defaut, la page demandée sera la première, dans ce cas, aucun résultat n'est "skip" :
    if (req.query.page) {
      filters += `&skip=${(req.query.page - 1) * limit}`;
    }
    // on envoie une requête axios vers l'API pour récupérer la liste de personnages :
    const response = await axios.get(
      `https://lereacteur-marvel-api.herokuapp.com/comics?apiKey=${process.env.MARVEL_API_KEY}${filters}`,
    );
    // console.log(response.data); // OK
    return res.status(200).json(response.data);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

app.all(/.*/, (req, res) => {
  return res.status(404).json("Not found");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server started on port", PORT);
});
