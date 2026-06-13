import express from "express";
import { rm } from "fs/promises";
import validateIdMiddleware from "../middlewares/validateIdMiddleware.js";
import { ObjectId } from "mongodb";
import { getDirectoryById } from "../controllers/directoryController.js";
import { deleteDirectory } from "../controllers/directoryController.js";
import { createDirectory } from "../controllers/directoryController.js";
import { renameDirectory } from "../controllers/directoryController.js";

const router = express.Router();

router.param("parentDirId", validateIdMiddleware);
router.param("id", validateIdMiddleware);

router.get("/:id?",getDirectoryById )

router.post("/:parentDirId?",createDirectory)

router.patch("/:id",renameDirectory );

router.delete("/:id", deleteDirectory);

export default router;
