const kitaplar = ["JS 101", "Python Başlangıç", "React Rehberi", "Node.js", "HTML & CSS"];

const liste = document.getElementById("kitapList");
kitaplar.forEach(function (kitap) {
  const li = document.createElement("li");
  li.textContent = kitap;
  liste.appendChild(li);
});

const jsKitaplar = kitaplar.filter(function (kitap) {
  return kitap.startsWith("JS");
});
document.getElementById("jsKitaplar").textContent =
  "JS ile başlayan kitaplar " + jsKitaplar.join(", ");

const buyukHarf = kitaplar.map(function (kitap) {
  return kitap.toUpperCase();
});
document.getElementById("buyukHarf").textContent =
  "Büyük harfli kitaplar " + buyukHarf.join(", ");

let sayac = 0;
for (let i = 0; i < kitaplar.length; i++) {
  sayac++;
}
document.getElementById("kitapSayisi").textContent =
  "Kitap sayısı " + sayac;

let uzunKitaplar = [];
for (let i = 0; i < kitaplar.length; i++) {
  if (kitaplar[i].length < 4) {
    continue;
  }
  uzunKitaplar.push(kitaplar[i]);
}
document.getElementById("uzunKitaplar").textContent =
  "4 karakterden kısa olmayan kitaplar " + uzunKitaplar.join(", ");

const pythonKitap = kitaplar.find(function (kitap) {
  return kitap.includes("Python");
});
document.getElementById("pythonKitap").textContent =
  "Python kitabı " + pythonKitap;