import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use('/mora-homelab', express.static(path.join(__dirname, 'mora-homelab')));
app.use('/mora-design-system', express.static(path.join(__dirname, 'mora-design-system')));
app.use('/original-homelab-page', express.static(path.join(__dirname, 'original-homelab-page')));
app.use('/', express.static(path.join(__dirname, 'mora-homelab')));

app.listen(PORT, HOST, () => {
  console.log(`Mora Homelab server running at http://${HOST}:${PORT}`);
});
