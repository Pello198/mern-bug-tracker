import Bug from '../models/Bug.js';

export const createBug = async (req, res) => {
  try {
    const bug = await Bug.create(req.body);
    res.status(201).json(bug);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getBugs = async (req, res) => {
  const bugs = await Bug.find();
  res.status(200).json(bugs);
};
export const getBugById = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);
    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }
    res.status(200).json(bug);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const updateBug = async (req, res) => {
  try {
    const bug = await Bug.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(bug);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const deleteBug = async (req, res) => {
  try {
    await Bug.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Bug deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
