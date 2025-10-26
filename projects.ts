import { Router } from 'express';
import { auth } from '../middleware/auth';
import Project from '../models/Project';

const router = Router();
router.use(auth);

router.post('/', async (req, res) => {
  const { title, description, status } = req.body;
  const owner = req.userId!;
  const p = new Project({ title, description, status, owner });
  await p.save();
  res.json(p);
});

router.get('/', async (req, res) => {
  const owner = req.userId!;
  const projects = await Project.find({ owner });
  res.json(projects);
});

router.get('/:id', async (req, res) => {
  const p = await Project.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  if (String(p.owner) !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  res.json(p);
});

router.put('/:id', async (req, res) => {
  const p = await Project.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  if (String(p.owner) !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  p.title = req.body.title ?? p.title;
  p.description = req.body.description ?? p.description;
  p.status = req.body.status ?? p.status;
  await p.save();
  res.json(p);
});

router.delete('/:id', async (req, res) => {
  const p = await Project.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  if (String(p.owner) !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  await p.remove();
  res.json({ message: 'Deleted' });
});

export default router;
