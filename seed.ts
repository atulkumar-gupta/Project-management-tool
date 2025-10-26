import dotenv from 'dotenv';
import { connectDB } from '../config/db';
import User from '../models/User';
import Project from '../models/Project';
import Task from '../models/Task';
import bcrypt from 'bcrypt';

dotenv.config();

async function run() {
  await connectDB();
  await Task.deleteMany({});
  await Project.deleteMany({});
  await User.deleteMany({});

  const hashed = await bcrypt.hash('Test@123', 10);
  const user = new User({ email: 'test@example.com', password: hashed });
  await user.save();

  const p1 = new Project({ title: 'Website Redesign', description: 'Redesign company website', owner: user._id });
  const p2 = new Project({ title: 'Mobile App', description: 'Build mobile experience', owner: user._id });
  await p1.save();
  await p2.save();

  const tasks = [
    { title: 'Wireframes', project: p1._id, status: 'todo' },
    { title: 'UI Design', project: p1._id, status: 'in-progress' },
    { title: 'Deploy', project: p1._id, status: 'todo' },

    { title: 'Auth Flow', project: p2._id, status: 'todo' },
    { title: 'Push Notifications', project: p2._id, status: 'in-progress' },
    { title: 'Beta Release', project: p2._id, status: 'todo' }
  ];

  for (const t of tasks) {
    const doc = new Task(t as any);
    await doc.save();
  }

  console.log('Seeded: test@example.com / Test@123');
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
