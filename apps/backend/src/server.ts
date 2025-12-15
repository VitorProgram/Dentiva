import express from 'express';

const app = express(); // Creates an instance of Express.

app.use(express.json());

app.get('/', (_, res) => {
  return res.json({ status: 'ok' });
}); // Creates an default URL for API

const PORT = process.env.PORT || 3333;

app.listen(PORT, () => {
  console.log(`🚀 Backend running on port ${PORT}`);
});
