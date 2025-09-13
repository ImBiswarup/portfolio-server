const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  techStack: { type: String, required: true, trim: true },
  imageUrl: { type: String, required: true, trim: true },
  liveDemoLink: { type: String, required: true, trim: true },
  githubLink: { type: String, required: true, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
