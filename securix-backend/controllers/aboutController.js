import About from "../models/About.js";

export const getAbout = async (req, res) => {
  try {
    const about = await About.findOne();
    res.json(about);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAbout = async (req, res) => {
  const { mainContent, mission, vision } = req.body;

  try {
    let about = await About.findOne();
    if (!about) about = new About({ mainContent, mission, vision });
    else {
      if (mainContent) about.mainContent = mainContent;
      if (mission) about.mission = mission;
      if (vision) about.vision = vision;
    }

    about.updatedAt = new Date();
    await about.save();
    res.json(about);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
