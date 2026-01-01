import Team from "../models/Team.js";

// Get all team members
export const getTeam = async (req, res) => {
  try {
    const team = await Team.find();
    res.json(team);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single team member
export const getTeamMemberById = async (req, res) => {
  const { id } = req.params;
  try {
    const member = await Team.findById(id);
    if (!member) return res.status(404).json({ message: "Team member not found" });
    res.json(member);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add new team member
export const addTeamMember = async (req, res) => {
  const { name, position, bio, image } = req.body;
  try {
    const member = new Team({ name, position, bio, image });
    await member.save();
    res.status(201).json(member);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update team member
export const updateTeamMember = async (req, res) => {
  const { id } = req.params;
  const { name, position, bio, image } = req.body;
  try {
    const member = await Team.findById(id);
    if (!member) return res.status(404).json({ message: "Team member not found" });
    
    if (name) member.name = name;
    if (position) member.position = position;
    if (bio) member.bio = bio;
    if (image) member.image = image;
    
    await member.save();
    res.json(member);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete team member
export const deleteTeamMember = async (req, res) => {
  const { id } = req.params;
  try {
    await Team.findByIdAndDelete(id);
    res.json({ message: "Team member deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
