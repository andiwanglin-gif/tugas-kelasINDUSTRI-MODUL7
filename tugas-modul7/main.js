// JavaScript portofolio

// 1. Daftar keahlian
const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" }
];

const daftarSkill = document.querySelector("#daftar-skill");
const jumlahSkill = document.querySelector("#jumlah-skill");

if (daftarSkill) {
  skills.forEach((skill) => {
    const item = document.createElement("li");
    item.textContent = `${skill.nama} - ${skill.level}`;
    daftarSkill.appendChild(item);
  });

  if (jumlahSkill) {
    jumlahSkill.textContent = `Jumlah keahlian: ${skills.length}`;
  }
}

// 2. Tombol mode gelap
const tombolTema = document.querySelector("#tombol-tema");

if (tombolTema) {
  tombolTema.addEventListener("click", () => {
    document.body.classList.toggle("gelap");

    if (document.body.classList.contains("gelap")) {
      tombolTema.textContent = "Mode Terang";
    } else {
      tombolTema.textContent = "Mode Gelap";
    }
  });
}

// 3. Penghitung karakter pesan
const pesan = document.querySelector("#pesan");
const hitungKarakter = document.querySelector("#hitung-karakter");

if (pesan && hitungKarakter) {
  pesan.addEventListener("input", () => {
    hitungKarakter.textContent =
      `${pesan.value.length}/300 karakter`;
  });
}

// 4. Daftar proyek dan filter
const proyek = [
  {
    judul: "Halaman Profil Pertama",
    kategori: "HTML",
    gambar: "img/proyek-profil.png",
    alt: "Tangkapan layar halaman profil Andi Pratama",
    deskripsi: "Halaman web pertama saya, dibuat dengan HTML dasar."
  },
  {
    judul: "Form Kontak",
    kategori: "HTML",
    gambar: "img/proyek-kontak.png",
    alt: "Tangkapan layar form kontak berisi lima isian",
    deskripsi: "Form dengan label dan validasi bawaan browser."
  },
  {
    judul: "Tabel Jadwal Belajar",
    kategori: "HTML",
    gambar: "img/proyek-jadwal.png",
    alt: "Tangkapan layar tabel jadwal belajar mandiri",
    deskripsi: "Jadwal belajar mingguan dengan thead dan tbody."
  },
  {
    judul: "Portofolio Responsif",
    kategori: "CSS",
    gambar: "img/proyek-responsif.png",
    alt: "Tangkapan layar portofolio di ponsel dan laptop",
    deskripsi: "Rapi di ponsel, tablet, dan laptop dengan Flexbox."
  },
  {
    judul: "Kalkulator Nilai Rapor",
    kategori: "JavaScript",
    gambar: "img/proyek-kalkulator.png",
    alt: "Tangkapan layar hasil kalkulator nilai di Console",
    deskripsi: "Rata-rata dan predikat nilai dengan fungsi JavaScript."
  },
  {
    judul: "Lima Soal Logika",
    kategori: "JavaScript",
    gambar: "img/proyek-logika.png",
    alt: "Tangkapan layar hasil uji lima soal logika",
    deskripsi: "Lima fungsi logika yang masing-masing diuji 3 masukan."
  }
];

const daftarProyek = document.querySelector("#daftar-proyek");
const jumlahProyek = document.querySelector("#jumlah-proyek");

// Fungsi membuat kartu proyek
function buatKartu(item) {
  return `
    <article class="kartu">
      <span class="label">${item.kategori}</span>
      <h3>${item.judul}</h3>
      <img src="${item.gambar}" alt="${item.alt}" width="280">
      <p>${item.deskripsi}</p>
    </article>
  `;
}

// Fungsi menampilkan proyek
function tampilkanProyek(daftar) {
  const semuaKartu = daftar.map((item) => buatKartu(item));

  daftarProyek.innerHTML = semuaKartu.join("");

  jumlahProyek.textContent =
    `Menampilkan ${daftar.length} dari ${proyek.length} proyek`;
}

// Fungsi memasang filter
function pasangFilter(idTombol, kategori) {
  const tombol = document.querySelector(idTombol);

  if (tombol) {
    tombol.addEventListener("click", () => {
      if (kategori === "Semua") {
        tampilkanProyek(proyek);
      } else {
        tampilkanProyek(
          proyek.filter((item) => item.kategori === kategori)
        );
      }
    });
  }
}

// Menjalankan tampilan dan filter proyek
if (daftarProyek && jumlahProyek) {
  tampilkanProyek(proyek);

  pasangFilter("#filter-semua", "Semua");
  pasangFilter("#filter-javascript", "JavaScript");
}