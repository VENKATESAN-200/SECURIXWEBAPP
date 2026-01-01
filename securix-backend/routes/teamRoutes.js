import express from "express";
import { getTeam, getTeamMemberById, addTeamMember, updateTeamMember, deleteTeamMember } from "../controllers/teamController.js";

const router = express.Router();

router.get("/", getTeam);
router.get("/:id", getTeamMemberById);
router.post("/", addTeamMember);
router.put("/:id", updateTeamMember);
router.delete("/:id", deleteTeamMember);

export default router;
