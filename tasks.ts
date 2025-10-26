import { Router } from 'express';
import { auth } from '../middleware/auth';
import Task from '../models/Task';
import Project from '../models/Project';

const router = Router();
router.use(auth);

router.post('/', async (req, res) => {
  const { title, description, status, dueDate, projectId } = req.body;
  const project = await Project.findById(projectId);
  if (!project) return res.status(400).json({ message: 'Invalid project' });
  if (String(project.owner) !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  const t = new Task({ title, description, status, dueDate, project: projectId });
  await t.save();
  res.json(t);
});

router.get('/', async (req, res) => {
  const { projectId, status } = req.query;
  if (!projectId) return res.status(400).json({ message: 'projectId required' });
  const project = await Project.findById(String(projectId));
  if (!project) return res.status(400).json({ message: 'Invalid project' });
  if (String(project.owner) !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  const filter: any = { project: projectId };
  if (status) filter.status = status;
  const tasks = await Task.find(filter);
  res.json(tasks);
});

router.get('/:id', async (req, res) => {
  const t = await Task.findById(req.params.id).populate('project');
  if (!t) return res.status(404).json({ message: 'Not found' });
  const project = t.project as any;
  if (String(project.owner) !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  res.json(t);
});

router.put('/:id', async (req, res) => {
  const t = await Task.findById(req.params.id).populate('project');
  if (!t) return res.status(404).json({ message: 'Not found' });
  const project = t.project as any;
  if (String(project.owner) !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  t.title = req.body.title ?? t.title;
  t.description = req.body.description ?? t.description;
  t.status = req.body.status ?? t.status;
  t.dueDate = req.body.dueDate ?? t.dueDate;
  await t.save();
  res.json(t);
});

router.delete('/:id', async (req, res) => {
  const t = await Task.findById(req.params.id).populate('project');
  if (!t) return res.status(404).json({ message: 'Not found' });
  const project = t.project as any;
  if (String(project.owner) !== req.userId) return res.status(403).json({ message: 'Forbidden' });
  await t.remove();
  res.json({ message: 'Deleted' });
});

export default router;
