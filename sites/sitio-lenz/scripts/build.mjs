// Site estático (página única, white label DLBA): o build só copia public/ para dist/.
// Caminhos no HTML são relativos, então funciona em /sites/sitio-lenz/ e no domínio próprio.
import { cpSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
rmSync(`${raiz}dist`, { recursive: true, force: true });
cpSync(`${raiz}public`, `${raiz}dist`, { recursive: true });
console.log('sitio-lenz: public/ copiado para dist/');
