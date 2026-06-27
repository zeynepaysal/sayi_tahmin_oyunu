const prompt = require("prompt-sync")();
const gizliSayi = Math.floor(Math.random() * 100) + 1;
//console.log(gizliSayi);
let isim = prompt("Adın ne? ");
console.log("Merhaba " + isim + "!");
let tahmin = Number(prompt("Gizli sayıyı tahmin et: "));

while (gizliSayi !== tahmin) {
  if (isNaN(tahmin)) {
    console.log("Lütfen harf değil, geçerli bir SAYI giriniz! ❌");
  } else if (gizliSayi > tahmin) {
    console.log("Başarısız, Tahmini Yükseltin👍 ");
  } else {
    console.log("Başarısız, Tahmini Düşürün👎");
  }
  tahmin = Number(prompt("Yeni bir tahmin gir: "));
}
console.log("Tebrikler Gizli Sayıyı buldunuz🎉");
