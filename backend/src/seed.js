const pool = require("./db");

const products = [
  { name: "Nike Vomero Plus", brand: "Asstore", category: "Corrida", gender: "Masculino", price: 1099.90, description: "Nike Vomero Plus entrega o nível máximo de maciez para uso no asfalto.", variants: [
    { color_name: "PretoAzul Claro / Off-White", image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", sizes: [38,39,40,41,42,43,44], stock: 10 },
    { color_name: "Preto Total / Grafite Metálico", image_url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600", sizes: [38,39,40,41,42,43,44], stock: 10 },
  ]},
  { name: "Nike Air Zoom Pegasus", brand: "Asstore", category: "Corrida", gender: "Unissex", price: 899.90, description: "Amortecimento responsivo para treinos diários.", variants: [
    { color_name: "Branco / Cinza", image_url: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600", sizes: [38,39,40,41,42,43], stock: 8 },
  ]},
  { name: "Adidas Ultraboost 22", brand: "Asstore", category: "Corrida", gender: "Masculino", price: 1199.90, description: "Retorno de energia Boost para corridas longas.", variants: [
    { color_name: "Preto", image_url: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600", sizes: [39,40,41,42,43,44], stock: 6 },
  ]},
  { name: "Nike Dunk Low", brand: "Asstore", category: "Casual", gender: "Unissex", price: 799.90, description: "Ícone do streetwear com couro premium.", variants: [
    { color_name: "Panda", image_url: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600", sizes: [36,37,38,39,40,41,42,43,44], stock: 12 },
  ]},
  { name: "Jordan 1 Retro High", brand: "Asstore", category: "Basquete", gender: "Masculino", price: 1499.90, description: "Clássico do basquete com design icônico.", variants: [
    { color_name: "Chicago", image_url: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600", sizes: [39,40,41,42,43,44], stock: 5 },
  ]},
  { name: "Nike Air Force 1", brand: "Asstore", category: "Casual", gender: "Unissex", price: 699.90, description: "O tênis branco mais versátil do mundo.", variants: [
    { color_name: "Branco Total", image_url: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600", sizes: [36,37,38,39,40,41,42,43,44], stock: 15 },
  ]},
  { name: "Adidas Samba OG", brand: "Asstore", category: "Casual", gender: "Unissex", price: 749.90, description: "Estilo retrô que virou febre no streetwear.", variants: [
    { color_name: "Preto / Branco", image_url: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600", sizes: [36,37,38,39,40,41,42,43], stock: 9 },
  ]},
  { name: "Nike Air Max 90", brand: "Asstore", category: "Casual", gender: "Masculino", price: 949.90, description: "Amortecimento Air visível e design atemporal.", variants: [
    { color_name: "Infrared", image_url: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600", sizes: [39,40,41,42,43,44], stock: 7 },
  ]},
  { name: "New Balance 550", brand: "Asstore", category: "Casual", gender: "Unissex", price: 849.90, description: "Basquete retrô dos anos 80.", variants: [
    { color_name: "Branco / Verde", image_url: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600", sizes: [37,38,39,40,41,42,43], stock: 8 },
  ]},
  { name: "Nike Ja 1", brand: "Asstore", category: "Basquete", gender: "Masculino", price: 699.90, description: "Tênis de basquete com resposta rápida.", variants: [
    { color_name: "Preto / Rosa", image_url: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600", sizes: [39,40,41,42,43,44], stock: 6 },
  ]},
  { name: "Adidas NMD R1", brand: "Asstore", category: "Casual", gender: "Unissex", price: 899.90, description: "Design urbano com conforto Boost.", variants: [
    { color_name: "Cinza", image_url: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=600", sizes: [37,38,39,40,41,42,43], stock: 9 },
  ]},
  { name: "Nike P-6000", brand: "Asstore", category: "Casual", gender: "Feminino", price: 649.90, description: "Inspirado nos anos 2000, leve e estiloso.", variants: [
    { color_name: "Branco / Rosa", image_url: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600", sizes: [34,35,36,37,38,39,40], stock: 10 },
  ]},
];

async function seed() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("DELETE FROM product_variants");
    await client.query("DELETE FROM products");
    await client.query("DELETE FROM banners");

    for (const p of products) {
      const r = await client.query(
        `INSERT INTO products (name, brand, category, gender, price, description, is_new, sizes, images, stock)
         VALUES ($1,$2,$3,$4,$5,$6,true,$7,$8,$9) RETURNING id`,
        [p.name, p.brand, p.category, p.gender, p.price, p.description, [], [p.variants[0].image_url], 10]
      );
      const pid = r.rows[0].id;
      for (const v of p.variants) {
        await client.query(
          `INSERT INTO product_variants (product_id, color_name, image_url, sizes, stock)
           VALUES ($1,$2,$3,$4,$5)`,
          [pid, v.color_name, v.image_url, v.sizes, v.stock]
        );
      }
    }

    await client.query(
      `INSERT INTO banners (title, subtitle, image_url, active, opacity)
       VALUES ($1,$2,$3,true,100)`,
      ["AS Store Tênis Oficial", "Os melhores tênis com até 5% OFF no PIX", "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1600"]
    );

    await client.query("COMMIT");
    console.log("✅ Seed concluído: 12 produtos + 1 banner");
    process.exit(0);
  } catch (e) {
    await client.query("ROLLBACK");
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  } finally {
    client.release();
  }
}
seed();
