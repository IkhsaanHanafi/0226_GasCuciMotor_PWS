const bcrypt = require('bcrypt');
const { db, User, Layanan } = require('./models');

(async () => {
  const [nama, email, password] = process.argv.slice(2);
  if (!nama || !email || !password) throw new Error('Pakai: node src/seed-admin.js "Nama" email password');

  await db.sync();

  if (!(await Layanan.count())) {
    await Layanan.bulkCreate([
      { nama: 'Cuci Biasa', deskripsi: 'Cuci body dan bilas', harga: 15000, durasi_menit: 20 },
      { nama: 'Cuci Plus Wax', deskripsi: 'Cuci body dan wax', harga: 30000, durasi_menit: 40 },
      { nama: 'Poles Body', deskripsi: 'Cuci dan poles body', harga: 60000, durasi_menit: 60 },
    ]);
  }

  const password_hash = await bcrypt.hash(password, 10);
  const [, baru] = await User.findOrCreate({
    where: { email },
    defaults: { nama, password_hash, role: 'admin' },
  });
  console.log(baru ? 'Admin dibuat: ' + email : 'Email sudah ada');
  await db.close();
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});