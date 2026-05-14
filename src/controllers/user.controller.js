const prisma = require('../config/db');

const getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { id: true, email: true, role: true, createdAt: true }
    });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка получения данных' });
  }
};

const updateEmail = async (req, res) => {
  try {
    const { email } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser && existingUser.id !== req.user.userId) {
      return res.status(400).json({ message: 'Этот email уже используется' });
    }

    const user = await prisma.user.update({
      where: { id: req.user.userId },
      data: { email },
      select: { id: true, email: true, role: true }
    });

    res.json({ message: 'Email успешно обновлён', user });
  } catch (error) {
    res.status(500).json({ message: 'Ошибка обновления email' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, role: true, createdAt: true }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Ошибка получения списка пользователей' });
  }
};

module.exports = { getCurrentUser, updateEmail, getAllUsers };
