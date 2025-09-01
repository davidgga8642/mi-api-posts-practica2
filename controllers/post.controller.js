const Post = require("../models/Post");

exports.create = async (req, res) => {
  try {
    const { title, text, author } = req.body;
    const post = new Post({ title, text, author });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ code: "bad_request", error: err.message });
  }
};

exports.findAll = async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
};

exports.findOne = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ code: "not_found" });
    res.json(post);
  } catch {
    res.status(404).json({ code: "not_found" });
  }
};

exports.update = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!post) return res.status(404).json({ code: "not_found" });
    res.json(post);
  } catch (err) {
    res.status(400).json({ code: "bad_request", error: err.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ code: "not_found" });
    res.status(204).send();
  } catch {
    res.status(404).json({ code: "not_found" });
  }
};
