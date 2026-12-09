#!/usr/bin/env node
import { notesData } from '../src/data/notesData.js';
import { blogData } from '../src/data/blogData.js';

const args = process.argv.slice(2);
const isBlog = args.includes('--blog');
const idArg = args.find((a) => !a.startsWith('--'));

const dataset = isBlog ? blogData : notesData;
const item = idArg
  ? dataset.find((entry) => String(entry.id) === idArg || entry.slug === idArg)
  : dataset[dataset.length - 1];

if (!item) {
  console.error('No se encontró el elemento solicitado.');
  process.exit(1);
}

const baseUrl = 'https://suconsultorfinanciero.online';
const pathPrefix = isBlog ? 'blog' : 'notas';
const url = `${baseUrl}/${pathPrefix}/${item.slug}`;
const imagePath = `public${item.imageUrl}`;

const text = isBlog
  ? `📌 *${item.title}*\n\n${item.excerpt}\n\n🔗 Léelo completo aquí:\n${url}`
  : `💡 *${item.title}*\n\n"${item.quote}"\n\n🔗 Lee la nota completa aquí:\n${url}`;

console.log('====================================');
console.log('  ESTADO LISTO PARA WHATSAPP');
console.log('====================================');
console.log(`Imagen: ${imagePath}`);
console.log('------------------------------------');
console.log(text);
console.log('====================================');
