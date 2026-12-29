let products = [];
let productsReady = null;

const categoryMap = {
  'BEBES': 'babies',
  'HALLOWEEN': 'halloween',
  'HOGAR': 'home',
  'COCINA': 'kitchen',
  'ENERG?A SOLAR': 'solar',
  'ENERGIA SOLAR': 'solar',
  'MASCOTAS': 'pets',
  'BELLEZA': 'beauty',
  'MAQUILLAJE': 'makeup',
  'JOYER?A': 'jewelry',
  'JOYERIA': 'jewelry',
  'PELUCHES': 'plush',
  'ENTRETENIMIENTO': 'entertainment',
  'FITNESS': 'fitness',
  'HERRAMIENTAS': 'tools',
  'SONIDO': 'audio',
  'TECNOLOG?A': 'tech',
  'TECNOLOGIA': 'tech',
  'ELECTRODOM?STICOS': 'appliances',
  'ELECTRODOMESTICOS': 'appliances',
  'NAVIDAD': 'navidad',
  'ESCOLAR': 'escolar',
};

const subcategoryMap = {
  'coches': 'coches',
  'montables': 'montables',
  'andaderas y caminadores': 'andaderas',
  'andaderas': 'andaderas',
  'descanso': 'descanso',
  'maternidad': 'maternidad',
  'seguridad': 'seguridad',
  'higiene': 'higiene',
  'juguetes': 'juguetes',
  'construcción': 'construccion',
  'construccion': 'construccion',
  'muebles': 'muebles',
  'comederos': 'comederos',
  'organizadores': 'organizadores',
  'limpieza': 'limpieza',
  'humificadores': 'humificadores',
  'iluminación': 'iluminacion',
  'iluminacion': 'iluminacion',
  'decoración y bienestar': 'decoracion',
  'decoracion y bienestar': 'decoracion',
  'herramientas y utensilios': 'herramientas',
  'oster': 'oster',
  'alimentación': 'alimentacion',
  'alimentacion': 'alimentacion',
  'paseo': 'paseo',
  'cuidado gatos': 'cuidado_gatos',
  'cabello': 'cabello',
  'depilación y afeitado': 'depilacion',
  'depilacion y afeitado': 'depilacion',
  'espejos': 'espejos',
  'maquillaje': 'maquillaje',
  'masajeadores': 'masajeadores',
  'bienestar': 'bienestar',
  'cuidado personal': 'cuidado_personal',
  'juegos de mesa': 'juegos_mesa',
  'vehículos': 'vehiculos',
  'vehiculos': 'vehiculos',
  'arte y creatividad': 'arte_creatividad',
  'música': 'musica',
  'roles e imaginación': 'roles_imaginacion',
  'roles e imaginacion': 'roles_imaginacion',
  'deportivos': 'deportivos',
  'coleccionables': 'coleccionables',
  'cardio': 'cardio',
  'fuerza': 'fuerza',
  'abdominales': 'abdominales',
  'yoga': 'yoga',
  'resistencia': 'resistencia',
  'equipamiento': 'equipamiento',
  'cabinas': 'cabinas',
  'parlantes y barras de sonido': 'parlantes',
  'audio': 'audio',
  'drones y cámaras': 'drones_camaras',
  'tv y streaming': 'tv_streaming',
  'computación': 'computacion',
  'computacion': 'computacion',
  'iluminación y contenido': 'iluminacion_contenido',
  'proyectores': 'proyectores',
  'smartwatch y gadets': 'smartwatch_gadgets',
  'energía y bienestar': 'energia_bienestar',
  'energia y bienestar': 'energia_bienestar',
  'accesorios': 'accesorios',
  'preparación': 'preparacion',
  'preparacion': 'preparacion',
  'cafeteras': 'cafeteras',
  'cocción y hornos': 'coccion_hornos',
  'coccion y hornos': 'coccion_hornos',
  'sanduchera y desayunos': 'sanducheras',
  'sanducheras y desayunos': 'sanducheras',
  'ollas': 'ollas',
  'cubiertos y utensilios': 'cubiertos_utensilios',
  'árboles': 'arboles',
  'arboles': 'arboles',
  'arboles de navidad': 'arboles',
  'adornos': 'adornos',
  'pesebres': 'pesebres',
  'regalos': 'regalos',
  'regalos y envoltura': 'regalos',
};

function canonicalKey(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function toSlug(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

const categoryLookup = {};
for (const [key, value] of Object.entries(categoryMap)) {
  categoryLookup[canonicalKey(key)] = value;
}

const subcategoryLookup = {};
for (const [key, value] of Object.entries(subcategoryMap)) {
  subcategoryLookup[canonicalKey(key)] = value;
}

function normalizeCategory(cat) {
  const key = canonicalKey(cat);
  if (!key) return '';
  if (categoryLookup[key]) return categoryLookup[key];
  return toSlug(cat);
}

function normalizeSubcategory(sub) {
  const key = canonicalKey(sub);
  if (!key) return '';
  if (subcategoryLookup[key]) return subcategoryLookup[key];
  return toSlug(sub);
}

function prettifyLabel(text) {
  const slug = toSlug(text);
  if (!slug) return '';
  return slug.split('_').filter(Boolean).map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

const colorHexMap = {
  'negro': '#1a1a1a',
  'blanco': '#ffffff',
  'rosado': '#f5a0b0',
  'rosa': '#f5a0b0',
  'rosa claro': '#fcc',
  'rojo': '#cc3333',
  'rojo oscuro': '#8b0000',
  'azul': '#3b5998',
  'azul claro': '#a8d8ea',
  'azul oscuro': '#1a2a4a',
  'celeste': '#a8d8ea',
  'gris': '#8c8c8c',
  'gris oscuro': '#4a4a4a',
  'gris claro': '#b0b0b0',
  'plateado': '#c0c0c0',
  'beige': '#d4c9b0',
  'marrón': '#6b3a2a',
  'marron': '#6b3a2a',
  'café': '#6b3a2a',
  'verde': '#4a8c5c',
  'verde claro': '#7ec850',
  'naranja': '#f0a030',
  'amarillo': '#ffd700',
  'dorado': '#c9a94e',
  'vino tinto': '#722f37',
  'purpura': '#800080',
  'púrpura': '#800080',
  'morado': '#800080',
  'violeta': '#8a2be2',
  'lavanda': '#b39eb5',
  'terracota': '#c9663e',
  'crema': '#f5f0eb',
  'vainilla': '#f5e6cc',
  'melocotón': '#ffdab9',
  'menta': '#98ff98',
  'mostaza': '#ffdb58',
  'oliva': '#808000',
  'salmón': '#fa8072',
  'fucsia': '#ff00ff',
  'turquesa': '#40e0d0',
  'coral': '#ff7f50',
  'madera': '#c9a94e',
  'natural': '#c9a94e',
  'multicolor': '#f0a030',
  'transparente': '#f0f0f0',
  'rosado mono': '#f5a0b0',
  'verde rana': '#4a8c5c',
  'beige leon': '#d4c9b0',
  'leon': '#f0a030',
  'tortuga': '#4a8c5c',
  'panda': 'linear-gradient(135deg, #ffffff 50%, #1a1a1a 50%)',
  'elefante': '#8c8c8c',
  'rosado jirafa': '#f5a0b0',
  'niño': '#3b5998',
  'niña': '#f5a0b0',
  'curuba': '#f7c39c',
};

function getColorHex(name) {
  const key = name.trim().toLowerCase().replace(/\s+/g, ' ');
  const direct = colorHexMap[key];
  if (direct) return direct;

  const parts = key.split(/\s+(?:con|y)\s+/);
  if (parts.length === 2) {
    const c1 = colorHexMap[parts[0]];
    const c2 = colorHexMap[parts[1]];
    if (c1 && c2) return `linear-gradient(135deg, ${c2} 50%, ${c1} 50%)`;
  }

  return '#cccccc';
}

function formatPorcentajeDescuento(value) {
  if (value === '' || value === null || value === undefined) return '';
  const n = Number(value);
  if (!Number.isFinite(n) || n === 0) return '';
  const pct = Math.abs(n) <= 1 ? Math.abs(n) * 100 : Math.abs(n);
  return '-' + (Number.isInteger(pct) ? pct : Number(pct.toFixed(1))) + '%';
}

function blackFridayRibbon(product) {
  return product && product.blackFriday
    ? '<span class="bf-ribbon">BLACK FRIDAY</span>'
    : '';
}

function parseRichText(rStr) {
  if (!rStr) return null;
  const simple = rStr.match(/^<t[^>]*>([\s\S]*)<\/t>$/);
  if (simple) return simple[1];
  let result = '';
  const runRegex = /<r>([\s\S]*?)<\/r>/g;
  let match;
  while ((match = runRegex.exec(rStr)) !== null) {
    const content = match[1];
    const isBold = /<b\s*\/>/.test(content);
    const txtMatch = content.match(/<t[^>]*>([\s\S]*)<\/t>/);
    const txt = txtMatch ? txtMatch[1] : '';
    if (isBold) result += '<strong>' + txt + '</strong>';
    else result += txt;
  }
  return result || null;
}

async function loadProductsFromExcel() {
  try {
    const resp = await fetch('BD/Catalogo_Bloopia_Estructurado.xlsx?t=' + Date.now());
    const buffer = await resp.arrayBuffer();
    const wb = XLSX.read(buffer, { type: 'array' });
    const ws = wb.Sheets['Productos'];
    if (!ws || !ws['!ref']) return;

    const range = XLSX.utils.decode_range(ws['!ref']);
    const richKeys = new Set(['descripcion', 'descripcionuno', 'especificaciones', 'envios']);
    const colsByKey = {};
    const usedKeys = {};
    for (let C = range.s.c; C <= range.e.c; C++) {
      const addr = XLSX.utils.encode_cell({ r: range.s.r, c: C });
      let key = canonicalKey((ws[addr] || {}).v);
      if (!key) continue;
      if (Object.prototype.hasOwnProperty.call(usedKeys, key)) {
        let n = 1;
        while (Object.prototype.hasOwnProperty.call(usedKeys, key + n)) n++;
        key = key + n;
      }
      usedKeys[key] = true;
      colsByKey[key] = C;
    }

    const rows = [];
    for (let R = range.s.r + 1; R <= range.e.r; R++) {
      const row = {};
      for (const [key, C] of Object.entries(colsByKey)) {
        const cell = ws[XLSX.utils.encode_cell({ r: R, c: C })];
        if (!cell) continue;
        if (richKeys.has(key) && cell.r) {
          const html = parseRichText(cell.r);
          row[key] = html || cell.v || '';
        } else {
          row[key] = cell.v !== undefined ? cell.v : '';
        }
      }
      rows.push(row);
    }

    const hiddenCategories = ['halloween'];
    const active = rows.filter(r =>
      canonicalKey(r.estado) === 'activo' &&
      String(r.nombre || '').trim() &&
      !hiddenCategories.includes(normalizeCategory(r.categoria))
    );

    const subcategoryByProduct = {};
    for (const r of active) {
      const baseKey = `${String(r.nombre).trim()}|${normalizeCategory(r.categoria)}`;
      const sub = normalizeSubcategory(r.subcategoria);
      if (sub && !subcategoryByProduct[baseKey]) {
        subcategoryByProduct[baseKey] = { key: sub, label: String(r.subcategoria).trim() };
      }
    }

    const groups = {};
    for (const r of active) {
      const baseKey = `${String(r.nombre).trim()}|${normalizeCategory(r.categoria)}`;
      const sub = subcategoryByProduct[baseKey] || { key: '', label: '' };
      const key = `${baseKey}|${sub.key}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(r);
    }

    products = Object.values(groups).map((g, i) => {
      const first = g[0];
      const baseKey = `${String(first.nombre).trim()}|${normalizeCategory(first.categoria)}`;
      const resolvedSub = subcategoryByProduct[baseKey] || { key: '', label: '' };
      const seenImages = [];
      const colors = [];
      const medidaVariants = [];
      let descUno = '', especs = '', envs = '';
      let blackFriday = false;
      let descuento = null;
      let porcentaje = '';
      for (const r of g) {
        if (canonicalKey(r.blackfriday) === 'si') blackFriday = true;
        if (descuento === null) {
          const d = Number(r.descuentos);
          if (Number.isFinite(d) && d > 0) descuento = d;
        }
        if (!porcentaje) porcentaje = formatPorcentajeDescuento(r.porcentaje);
        const normalizedImg = String(r.imagen || '').trim().toLowerCase();
        if (normalizedImg && !seenImages.includes(normalizedImg)) seenImages.push(normalizedImg);
        if (r.color) {
          const existing = colors.find(c => c.name === r.color);
          if (existing) {
            if (normalizedImg && !existing.images.includes(normalizedImg)) existing.images.push(normalizedImg);
          } else {
            colors.push({ name: r.color, hex: getColorHex(r.color), codigo: r.codigo || '', image: normalizedImg, images: [normalizedImg] });
          }
        }
        if (r.medidas) {
          const existing = medidaVariants.find(v => v.name === r.medidas);
          if (!existing) {
            medidaVariants.push({
              name: r.medidas,
              price: Number(r.precio) || 0,
              codigo: r.codigo || ''
            });
          }
        }
        if (!descUno && r.descripcionuno) descUno = String(r.descripcionuno);
        if (!especs && r.especificaciones) especs = String(r.especificaciones);
        if (!envs && r.envios) envs = String(r.envios);
      }
      const images = seenImages.length > 0 ? seenImages : colors.map(c => c.image).filter(Boolean);
      const defaultPrice = medidaVariants.length > 0 ? medidaVariants[0].price : (Number(first.precio) || 0);
      const agotado = g.some(r => canonicalKey(r.estado1) === 'agotado');
      const category = normalizeCategory(first.categoria);
      const subcategory = resolvedSub.key;
      return {
        id: i + 1,
        codigo: first.codigo || '',
        name: first.nombre,
        category: category,
        categoryLabel: String(first.categoria || '').trim() || prettifyLabel(category),
        subcategory: subcategory,
        subcategoryLabel: resolvedSub.label || prettifyLabel(subcategory),
        price: defaultPrice,
        originalPrice: null,
        image: images[0] || '',
        hoverImage: images[1] || images[0] || '',
        badge: null,
        blackFriday: blackFriday,
        descuento: descuento,
        porcentaje: porcentaje,
        images: images,
        colors: colors,
        medidas: medidaVariants,
        shortDesc: first.descripcion || '',
        description: first.descripcion || '',
        agotado: agotado,
        descripcionUno: descUno,
        especificaciones: especs,
        envios: envs,
        specifications: [],
        shipping: '',
      };
    });
  } catch (e) {
    console.error('Error al cargar el catálogo desde Excel:', e);
  }
}

productsReady = loadProductsFromExcel();

function getFeaturedProducts() {
  const codes = [
    'BLO-HOG-201',
    'BLO-BBY-095', 'BLO-BBY-037', 'BLO-PET-011',
    'BLO-OST-014', 'BLO-OST-013', 'BLO-OST-010', 'BLO-OST-015',
    'BLO-OST-009', 'BLO-OST-011', 'BLO-FTNE-021', 'BLO-FTNE-016'
  ];
  return codes.map(code => products.find(p => p.codigo === code)).filter(Boolean);
}
