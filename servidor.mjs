// Servidor local mínimo: só serve os ficheiros da app e só a este PC.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('.', import.meta.url));
const PORTA = Number(process.env.PORT) || 4173;
const TIPOS = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };

createServer(async (req, res) => {
  try {
    const caminho = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const ficheiro = normalize(join(RAIZ, caminho === '/' ? 'index.html' : caminho));
    const tipo = TIPOS[extname(ficheiro)];
    if (!ficheiro.startsWith(RAIZ.endsWith(sep) ? RAIZ : RAIZ + sep) || !tipo) throw new Error('fora');
    const dados = await readFile(ficheiro);
    res.writeHead(200, { 'Content-Type': tipo === 'image/png' ? tipo : `${tipo}; charset=utf-8`, 'Cache-Control': 'no-cache' }).end(dados);
  } catch { res.writeHead(404).end('Não encontrado'); }
}).listen(PORTA, '127.0.0.1', () => console.log(`Refeições em http://localhost:${PORTA}`));
