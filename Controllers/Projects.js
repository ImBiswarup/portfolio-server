const Project = require('../Models/Project');

// GET /projects - list all projects
const listProjects = async (req, res) => {
  try {
    const projects = await Project.find({});
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch projects', error: error.message });
  }
};

// POST /projects - create a new project
const createProject = async (req, res) => {
  try {
    const { title, techStack, imageUrl, liveDemoLink, githubLink } = req.body;

    if (!title || !techStack || !imageUrl || !liveDemoLink || !githubLink) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const project = await Project.create({ title, techStack, imageUrl, liveDemoLink, githubLink });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create project', error: error.message });
  }
};

module.exports = { listProjects, createProject };