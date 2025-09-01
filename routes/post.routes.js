const express = require("express");
const router = express.Router();
const postController = require("../controllers/post.controller");

router.post("/", postController.create);
router.get("/", postController.findAll);
router.get("/:id", postController.findOne);
router.patch("/:id", postController.update);
router.delete("/:id", postController.delete);

module.exports = router;

