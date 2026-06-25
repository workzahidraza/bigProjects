const express = require("express");
const app = express();
const geminiGenrate = require("./contoller/Gemini.controller");

app.use(express.json());

app.post("/gemini", async (req, res) => {
  try {
    const { prompt } = req.body;

    const gemini = await geminiGenrate(prompt);

    // console.log(gemini);

    res.status(200).json({
      message: prompt,
      data: gemini.text,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Something went wrong",
    });
  }
});

module.exports = app;
