const shortid = require("shortid");
const URL = require("../models/url");

async function handleGenrateNewShortURL(req, res) {
  const body = req.body;

  if (!body.url) {
    return res.status(400).json({ error: "url require" });
  }

  const shortID = shortid.generate();

  await URL.create({
    shortId: shortID,
    redirectURL: body.url,
    totalClick: "0",   // matches your schema
  });

  return res.json({ id: shortID });
}

module.exports = {
  handleGenrateNewShortURL,
};
