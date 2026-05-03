// Genera assets/carta-casa-juan.pdf — paleta del sitio (azul rey + crema + dorado)
// Patrón clonado de civera/ciscar-26 (verificado funcional)
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const NAVY = '#1e4a9f';        // azul rey de los carteles de la fachada
const NAVY_DEEP = '#0d2858';
const CREAM = '#f6efe1';
const CREAM_SOFT = '#fbf6e9';
const GOLD = '#c9a961';
const GOLD_DEEP = '#a88a47';
const MUTED = '#a8b5d0';

const carta = {
  'Para empezar': [
    ['Ajoarriero — de la casa', 'Bacalao desmigado, patata, ñoras, ajo y aceite.', '14 €'],
    ['Morcilla de Burgos a la plancha', 'Manzana caramelizada, piñones tostados.', '12 €'],
    ['Croquetas caseras de jamón ibérico (6 ud.)', 'Receta de la casa, bechamel cremosa.', '10 €'],
    ['Calamares a la andaluza', 'Anillas frescas en harina de garbanzo, alioli suave.', '14 €'],
    ['Anchoas del Cantábrico (8 ud.)', 'Selección 00, mantequilla y pan de cristal.', '15 €'],
    ['Pulpo a la brasa', 'Patata violeta, pimentón de la Vera.', '18 €'],
    ['Ensalada de tomate y ventresca', 'Tomate de la huerta, ventresca de bonito, cebolleta.', '12 €'],
    ['Mejillones a la marinera', 'Salsa de tomate, vino blanco, perejil.', '11 €']
  ],
  'De cuchara': [
    ['Potaje de garbanzos — signature', 'Garbanzos pedrosillanos, espinacas, bacalao desmigado.', '15 €'],
    ['Gazpacho manchego', 'Pisto de caza menor sobre torta cenceña.', '16 €'],
    ['Judiones de La Granja', 'Con chorizo, morcilla y oreja confitada.', '15 €'],
    ['Sopa castellana', 'Pan, ajo, jamón, huevo escalfado, pimentón de la Vera.', '11 €'],
    ['Alcachofas con jamón', 'De temporada, salteadas con jamón ibérico.', '14 €'],
    ['Rabo de toro estofado', 'Cocción lenta en vino tinto, patatas confitadas.', '22 €']
  ],
  'Arroces': [
    ['Arroz con rape y carabineros — signature', 'Caldo intenso, alcachofa, azafrán. Mín. 2 personas.', '28 €/p'],
    ['Paella valenciana', 'Pollo, conejo, garrofó, judía verde. Mín. 2 personas.', '22 €/p'],
    ['Arroz a banda', 'Caldo de morralla, sepia, allioli suave. Mín. 2 personas.', '24 €/p'],
    ['Arroz del senyoret', 'Marisco pelado, listo para comer. Mín. 2 personas.', '26 €/p'],
    ['Arroz negro de sepia', 'Tinta de calamar, sepia, allioli. Mín. 2 personas.', '24 €/p'],
    ['Arroz meloso de bogavante', 'Bogavante entero, fumet de marisco. Mín. 2 personas.', '32 €/p']
  ],
  'Del mar': [
    ['Lubina al horno', 'Pieza entera, patata panadera, ajo y vino blanco.', '26 €'],
    ['Bacalao al pil-pil', 'Lomo desmigado, ajo, guindilla.', '24 €'],
    ['Merluza en salsa verde', 'Almejas, espárragos, perejil.', '24 €'],
    ['Rape a la espalda', 'Refrito de ajo, vinagre y guindilla.', '28 €'],
    ['Sepia a la plancha', 'Aceite de albahaca, ajo tierno, flor de sal.', '20 €'],
    ['Calamar de potera', 'A la plancha, su tinta, allioli negro.', '22 €']
  ],
  'De la tierra': [
    ['Solomillo de ternera — signature', 'A la plancha, patata panadera, pimientos.', '26 €'],
    ['Lechazo asado al horno', 'Patata panadera, ensalada de la casa.', '28 €'],
    ['Presa ibérica', 'A la brasa, sal en escamas, pimientos del padrón.', '22 €'],
    ['Callos a la madrileña', 'Garbanzos, chorizo, morcilla, jamón.', '18 €'],
    ['Entrecot de ternera', 'A la plancha, guarnición a elegir.', '24 €'],
    ['Carrillera ibérica', 'Estofada al vino tinto, puré de patata trufado.', '19 €']
  ],
  'Postres caseros': [
    ['Tarta de limón — de Verónica', 'Receta de la casa, base crujiente, merengue tostado.', '7 €'],
    ['Torrijas caramelizadas', 'Pan brioche, leche, canela, helado de vainilla.', '8 €'],
    ['Leche frita', 'Receta tradicional, canela y azúcar moreno.', '7 €'],
    ['Tarta de queso de la casa', 'Cremosa, base de galleta, mermelada de frutos rojos.', '7 €'],
    ['Flan de huevo casero', 'Caramelo casero, nata montada al momento.', '6 €'],
    ['Arroz con leche', 'Estilo asturiano, canela quemada al momento.', '6 €']
  ]
};

const outputPath = path.join(__dirname, 'assets', 'carta-casa-juan.pdf');
fs.mkdirSync(path.dirname(outputPath), { recursive: true });

const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 60, bottom: 60, left: 60, right: 60 },
  info: {
    Title: 'Carta — Restaurante Casa Juan',
    Author: 'Restaurante Casa Juan',
    Subject: 'Carta de Restaurante Casa Juan, Valencia',
    Keywords: 'carta, menu, restaurante, Casa Juan, Valencia, guisos, arroces, cocina tradicional'
  }
});

doc.pipe(fs.createWriteStream(outputPath));

const W = doc.page.width;
const H = doc.page.height;
const M = 60;

function drawBackground(){
  doc.rect(0, 0, W, H).fill(NAVY);
}

function drawCornerOrnaments(){
  doc.save();
  doc.lineWidth(0.6).strokeColor(GOLD);
  // top-left
  doc.moveTo(M-20, M-10).lineTo(M-20, M-30).stroke();
  doc.moveTo(M-20, M-30).lineTo(M, M-30).stroke();
  // top-right
  doc.moveTo(W-M, M-30).lineTo(W-M+20, M-30).stroke();
  doc.moveTo(W-M+20, M-30).lineTo(W-M+20, M-10).stroke();
  // bottom-left
  doc.moveTo(M-20, H-M+10).lineTo(M-20, H-M+30).stroke();
  doc.moveTo(M-20, H-M+30).lineTo(M, H-M+30).stroke();
  // bottom-right
  doc.moveTo(W-M, H-M+30).lineTo(W-M+20, H-M+30).stroke();
  doc.moveTo(W-M+20, H-M+30).lineTo(W-M+20, H-M+10).stroke();
  doc.restore();
}

function drawHeaderRibbon(){
  doc.save();
  doc.font('Helvetica').fontSize(7).fillColor(GOLD)
    .text('CASA JUAN  ·  VALENCIA  ·  GRABADOR ESTEVE', M, 28, { width: W-2*M, align: 'center', characterSpacing: 4 });
  doc.restore();
}

function newPage(){
  doc.addPage();
  drawBackground();
  drawCornerOrnaments();
  drawHeaderRibbon();
}

// === COVER PAGE ===
drawBackground();
drawCornerOrnaments();

// Decorative top line
doc.lineWidth(0.6).strokeColor(GOLD)
  .moveTo(M, 130).lineTo(W-M, 130).stroke();

// Eyebrow
doc.font('Helvetica').fontSize(8).fillColor(GOLD)
  .text('VALENCIA · GRABADOR ESTEVE', M, 100, { width: W-2*M, align: 'center', characterSpacing: 6 });

// Tagline
doc.font('Times-Italic').fontSize(36).fillColor(GOLD)
  .text('Cocina de casa,', M, 200, { width: W-2*M, align: 'center' });

// Title — replicando la fachada: "CASA" arriba y "Juan" en cursiva grande, en blanco
doc.font('Times-Roman').fontSize(60).fillColor(CREAM)
  .text('CASA', M, 270, { width: W-2*M, align: 'center', characterSpacing: 12 });

doc.font('Times-Italic').fontSize(96).fillColor(CREAM)
  .text('Juan', M, 340, { width: W-2*M, align: 'center', characterSpacing: -1 });

// Divider with dots
const cy = 500;
doc.lineWidth(0.6).strokeColor(GOLD)
  .moveTo(W/2, cy-30).lineTo(W/2, cy+30).stroke();
doc.circle(W/2, cy-30, 2.5).fill(GOLD);
doc.circle(W/2, cy+30, 2.5).fill(GOLD);

// Subtitle
doc.font('Helvetica').fontSize(10).fillColor(CREAM).opacity(0.9)
  .text('Guisos del día, arroces tradicionales, pescados,\ncarnes y postres caseros — al estilo de casa,\nhecho con oficio. En pleno El Pla del Remei.',
    M+40, cy+60, { width: W-2*M-80, align: 'center', lineGap: 4 });
doc.opacity(1);

// CARTA stamp
doc.font('Times-Roman').fontSize(24).fillColor(GOLD)
  .text('CARTA', M, 660, { width: W-2*M, align: 'center', characterSpacing: 12 });

doc.font('Helvetica').fontSize(7).fillColor(MUTED)
  .text('— D E   M U E S T R A —', M, 700, { width: W-2*M, align: 'center', characterSpacing: 4 });

// Footer of cover
doc.font('Helvetica-Oblique').fontSize(8).fillColor(GOLD)
  .text('www.casajuan.es', M, H-80, { width: W-2*M, align: 'center' });
doc.lineWidth(0.6).strokeColor(GOLD)
  .moveTo(M, H-100).lineTo(W-M, H-100).stroke();

// === CONTENT PAGES ===
const CATEGORY_ORDER = ['Para empezar', 'De cuchara', 'Arroces', 'Del mar', 'De la tierra', 'Postres caseros'];

function drawCategoryHeader(name){
  // Solo título en cursiva — sin iconos Unicode (los símbolos ✦/◆ no se
  // renderizan correctamente con las fuentes integradas en WinAnsi).
  doc.font('Times-Italic').fontSize(32).fillColor(CREAM)
    .text(name, M, doc.y, { width: W-2*M, align: 'center' });
  doc.moveDown(0.4);
  // gold underline
  const underlineY = doc.y;
  doc.lineWidth(0.5).strokeColor(GOLD).opacity(0.6);
  const ux = W/2 - 40;
  doc.moveTo(ux, underlineY).lineTo(ux+80, underlineY).stroke();
  doc.opacity(1);
  doc.moveDown(1.4);
}

function drawDish(name, desc, price){
  const startY = doc.y;
  if (startY > H - 130) {
    newPage();
    doc.y = M + 20;
  }

  const priceWidth = 90;
  const nameWidth = W - 2*M - priceWidth - 10;

  // Dish name
  doc.font('Times-Roman').fontSize(12).fillColor(CREAM)
    .text(name, M, doc.y, { width: nameWidth, continued: false });
  const afterName = doc.y;

  // Price (right aligned, same line as name)
  doc.font('Times-Italic').fontSize(12).fillColor(GOLD)
    .text(price, W - M - priceWidth, startY, { width: priceWidth, align: 'right' });

  // Reset y to after name
  doc.y = afterName;

  // Description
  if (desc) {
    doc.font('Helvetica').fontSize(8.5).fillColor(MUTED)
      .text(desc, M, doc.y + 1, { width: nameWidth });
  }

  // Dotted separator
  const sepY = doc.y + 8;
  doc.save();
  doc.lineWidth(0.4).strokeColor(GOLD).opacity(0.18).dash(1, { space: 2 });
  doc.moveTo(M, sepY).lineTo(W-M, sepY).stroke();
  doc.undash().opacity(1);
  doc.restore();
  doc.y = sepY + 8;
}

CATEGORY_ORDER.forEach((cat) => {
  const items = carta[cat];
  if (!items) return;

  // Cada categoría empieza en página nueva
  newPage();
  doc.y = 110;
  drawCategoryHeader(cat);

  items.forEach(([name, desc, price]) => {
    drawDish(name, desc, price);
  });

  // Notas específicas por categoría
  if (cat === 'Arroces') {
    doc.moveDown(0.5);
    doc.font('Helvetica-Oblique').fontSize(8).fillColor(MUTED)
      .text('Nuestros arroces se preparan al momento. Tiempo de elaboración: 25 minutos.',
        M, doc.y, { width: W-2*M, align: 'center' });
  }
  if (cat === 'De cuchara') {
    doc.moveDown(0.5);
    doc.font('Helvetica-Oblique').fontSize(8).fillColor(MUTED)
      .text('Cada día tres o cuatro guisos distintos según mercado. Pregunta al equipo de sala los disponibles hoy.',
        M, doc.y, { width: W-2*M, align: 'center' });
  }
});

// === LAST PAGE — NOTAS Y CONTACTO ===
newPage();
doc.y = 110;

doc.font('Times-Italic').fontSize(32).fillColor(CREAM)
  .text('Información', M, doc.y, { width: W-2*M, align: 'center' });
doc.moveDown(0.4);
const notesUnderlineY = doc.y;
doc.lineWidth(0.5).strokeColor(GOLD).opacity(0.6);
doc.moveTo(W/2 - 40, notesUnderlineY).lineTo(W/2 + 40, notesUnderlineY).stroke();
doc.opacity(1);
doc.moveDown(2);

const notes = [
  ['Carta de temporada',
   'Cada día tres o cuatro guisos distintos según el mercado. La carta puede variar según producto de temporada. Pregunta al equipo de sala los disponibles hoy.'],
  ['Vinos',
   'Selección breve pero cuidada de tintos, blancos y espumosos — D.O. valencianas, Rioja, Ribera del Duero y Galicia. Pide consejo, te recomendamos el maridaje según lo que pidas.'],
  ['Alérgenos',
   'Toda nuestra carta dispone de información de alérgenos según el Reglamento UE 1169/2011. Tenemos opciones vegetarianas. Consulta con nuestro equipo de sala antes de hacer tu pedido.'],
  ['Reservas',
   'Mesas hasta 8 personas por teléfono al 963 354 143, WhatsApp o email a reservas@casajuan.es. Para grupos mayores, llama directamente y preparamos un menú a medida.'],
  ['Eventos privados',
   'Casa Juan es un local íntimo y acogedor, ideal para comidas familiares, celebraciones discretas y grupos pequeños. Llama y te preparamos un menú personalizado.']
];

notes.forEach(([title, body]) => {
  doc.font('Times-Roman').fontSize(13).fillColor(GOLD)
    .text(title, M, doc.y, { width: W-2*M });
  doc.moveDown(0.2);
  doc.font('Helvetica').fontSize(9).fillColor(CREAM).opacity(0.85)
    .text(body, M, doc.y, { width: W-2*M, lineGap: 2 });
  doc.opacity(1);
  doc.moveDown(1.2);
});

// Closing block at bottom of last page
doc.font('Times-Italic').fontSize(20).fillColor(GOLD)
  .text('Cocina de casa, con oficio', M, H-220, { width: W-2*M, align: 'center' });

doc.lineWidth(0.6).strokeColor(GOLD)
  .moveTo(W/2-30, H-180).lineTo(W/2+30, H-180).stroke();

doc.font('Helvetica').fontSize(8).fillColor(CREAM).opacity(0.85)
  .text('Juan & Verónica', M, H-170, { width: W-2*M, align: 'center', characterSpacing: 4 });
doc.opacity(1);

doc.font('Helvetica').fontSize(8).fillColor(MUTED)
  .text('Restaurante Casa Juan · C/ Grabador Esteve, 7 — 46004 Valencia', M, H-130, { width: W-2*M, align: 'center', characterSpacing: 1.2 });
doc.font('Helvetica').fontSize(8).fillColor(MUTED)
  .text('+34 963 354 143  ·  reservas@casajuan.es', M, H-115, { width: W-2*M, align: 'center', characterSpacing: 1.2 });
doc.font('Helvetica-Oblique').fontSize(8).fillColor(GOLD)
  .text('www.casajuan.es', M, H-100, { width: W-2*M, align: 'center' });

doc.end();

doc.on('finish', () => {
  const stat = fs.statSync(outputPath);
  console.log('PDF generado: ' + outputPath + ' (' + Math.round(stat.size/1024) + ' KB)');
});
