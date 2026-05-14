const prisma = require('../config/db');

const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
        description,
        userId: req.user.userId
      }
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка создания задачи', error: error.message });
  }
};

const getTasks = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const where = { userId: req.user.userId };

    if (status !== undefined) {
      where.completed = status === 'true';
    }
    if (search) {
      where.title = { contains: search, mode: 'insensitive' };
    }

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' }
      }),
      prisma.task.count({ where })
    ]);

    res.json({
      data: tasks,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Ошибка получения задач', error: error.message });
  }
};

const getTaskById = async (req, res) => {
  try {
    const task = await prisma.task.findFirst({
      where: { 
        id: Number(req.params.id), 
        userId: req.user.userId 
      }
    });

    if (!task) {
      return res.status(404).json({ message: 'Задача не найдена' });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка получения задачи' });
  }
};

const updateTask = async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    const task = await prisma.task.update({
      where: { 
        id: Number(req.params.id), 
        userId: req.user.userId 
      },
      data: { title, description, completed }
    });

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка обновления задачи', error: error.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    await prisma.task.delete({
      where: { 
        id: Number(req.params.id), 
        userId: req.user.userId 
      }
    });

    res.json({ message: 'Задача успешно удалена' });
  } catch (error) {
    res.status(500).json({ message: 'Ошибка удаления задачи', error: error.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
};
