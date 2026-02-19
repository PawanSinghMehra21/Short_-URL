const express = require('express');
const app = express();

const urlRoute = require('./routes/url');
const URL = require('./models/url');
const { connectToMongoDB } = require('./connect');

const port = 8001;

app.use(express.json());

connectToMongoDB('mongodb://localhost:27017/shorturl')
  .then(() => console.log("mongo connected"));

app.use("/url", urlRoute);

app.get('/:shortId', async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $inc: { totalClick: 1 } },
    { new: true }
  );

  if (!entry) {
    return res.status(404).json({ error: "URL not found" });
  }

  res.redirect(entry.redirectURL);
});

app.listen(port, () => console.log("running"));
