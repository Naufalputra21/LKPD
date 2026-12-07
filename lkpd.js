
let angka = parseInt(prompt("Masukkan bilangan bulat:"));

// Mengambil angka satuan
let satuan = angka % 10;

// Mengambil angka puluhan
let puluhan = Math.floor(angka / 10) % 10;

// Mengambil angka ratusan
let ratusan = Math.floor(angka / 100) % 10;

// Menampilkan hasil
document.write("Bilangan yang dimasukkan: " + angka + "<br>");
document.write("Angka satuan: " + satuan + "<br>");
document.write("Angka puluhan: " + puluhan + "<br>");
document.write("Angka ratusan: " + ratusan);
