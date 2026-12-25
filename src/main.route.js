const router = require("express").Router();
const path = require("node:path");
const profileModel = require("./profile.model");

router.get("/", (req, res) => {
  return res.sendFile(path.join(__dirname, "../index.html"));
});

router.get("/api/profile", async (req, res) => {
  const profile = await profileModel.findOne();

  if (!profile) {
    await profileModel.create({
      name: "Sherzod",
      email: "info@sherzods.uz",
      hobbies: "Travelling, Hiking",
    });
  }

  return res.status(200).json(profile);
});

router.put("/api/profile", async (req, res) => {
  const { name, email, hobbies } = req.body;

  const profile = await profileModel.findOneAndUpdate(
    {},
    { name, email, hobbies },
    { returnDocument: "after", upsert: true },
  );

  return res.status(200).json(profile);
});

module.exports = router;
