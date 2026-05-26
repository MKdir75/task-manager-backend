const Project = require("../models/Project");

const createProject = async (req, res) => {
  const project = await Project.create({ name: req.body.name, description: req.body.description, members: [req.user._id] });
  res.json(project);
};

const getProjects = async (req, res) => {
  const projects = await Project.find({ members: req.user._id });
  res.json(projects);
};

module.exports = { createProject, getProjects };
