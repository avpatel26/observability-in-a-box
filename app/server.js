const express = require('express');
const pino = require('pino')();
const app = express();

app.get('/health', (req, res) => res.status(200).send('ok'));

app.get('/', (req, res) => {
  pino.info({ route: '/', msg: 'homepage' });
  res.send('Hello Observability 👋');
});

// Slow endpoint (latency SLI)
app.get('/payments', async (req, res) => {
  const delay = Number(req.query.delay || 200);
  await new Promise(r => setTimeout(r, delay));
  res.send({ status: 'processed', delay });
});

// Error endpoint (availability SLI)
app.get('/boom', (req, res) => {
  pino.error({ route: '/boom', msg: 'intentional failure' });
  res.status(500).send({ error: 'boom' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => pino.info(`listening on ${port}`));
