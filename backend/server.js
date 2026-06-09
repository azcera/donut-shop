import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

const DONUTS_FILE = path.join(__dirname, 'data', 'donuts.json');
const USERS_FILE = path.join(__dirname, 'data', 'users.json');
const FEATURES_FILE = path.join(__dirname, 'data', 'features.json');
const REVIEWS_FILE = path.join(__dirname, 'data', 'reviews.json');

// Вспомогательные функции для чтения/записи JSON файлов
const readData = (filePath) => JSON.parse(fs.readFileSync(filePath, 'utf8'));
const writeData = (filePath, data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');

// --- API ДЛЯ ПОНЧИКОВ ---
app.get('/api/donuts', (req, res) => {
  res.json(readData(DONUTS_FILE));
});

app.post('/api/donuts', (req, res) => {
  const donuts = readData(DONUTS_FILE);
  const newDonut = { ...req.body, id: Date.now() };

  donuts.push(newDonut);
  writeData(DONUTS_FILE, donuts);
  res.status(201).json(newDonut);
});

app.put('/api/donuts/:id', (req, res) => {
  const donuts = readData(DONUTS_FILE);
  const id = parseInt(req.params.id);
  const index = donuts.findIndex(d => d.id === id);
  if (index !== -1) {
    donuts[index] = { ...donuts[index], ...req.body };
    writeData(DONUTS_FILE, donuts);
    res.json(donuts[index]);
  } else {
    res.status(404).json({ message: 'Пончик не найден' });
  }
});

app.delete('/api/donuts/:id', (req, res) => {
  let donuts = readData(DONUTS_FILE);
  const id = parseInt(req.params.id);
  donuts = donuts.filter(d => d.id !== id);
  writeData(DONUTS_FILE, donuts);
  res.json({ message: 'Успешно удалено' });
});

// --- API АВТОРИЗАЦИИ ---
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  const users = readData(USERS_FILE);
  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    res.json({ success: true, username: user.username, isAdmin: user.isAdmin });
  } else {
    res.status(401).json({ success: false, message: 'Неверное имя пользователя или пароль' });
  }
});

// --- API ОТЗЫВЫ ---
app.get('/api/reviews', (req, res) => {
  res.json(readData(REVIEWS_FILE));
});

// --- API ПЛЮСЫ ---
app.get('/api/features', (req, res) => {
  res.json(readData(FEATURES_FILE));
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Сервер бэкенда запущен на порту ${PORT}`));
