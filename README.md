# 🎯 JavaScript Sayı Tahmin Oyunu

Bu proje, yazılıma başlarken geliştirdiğim ilk JavaScript terminal oyunudur. Program arka planda rastgele bir sayı belirler ve kullanıcının yönlendirmelerle (yukarı/aşağı) bu sayıyı en kısa sürede tahmin etmesini sağlar.

## 🛠️ Kullanılan Teknolojiler & Özellikler

- **JavaScript (Node.js)** ortamı.
- `Math.random()` ve `Math.floor()` ile dinamik sayı üretimi.
- `prompt-sync` kütüphanesi ile terminal üzerinden kullanıcı etkileşimi.
- `while` döngüsü ile oyun akışı kontrolü.
- `if-else` blokları ile akıllı tahmin yönlendirmeleri (Yükseltin 👆 / Düşürün 👇).
- `isNaN()` kontrolü ile hatalı veri girişlerinin (harf vb.) engellenmesi.

## 🚀 Nasıl Çalıştırılır?

Oyunu kendi bilgisayarınızda test etmek için aşağıdaki adımları takip edebilirsiniz:

1. Bu depoyu (repository) bilgisayarınıza indirin veya klonlayın.
2. Terminalinizi projenin bulunduğu klasörde açın.
3. Gerekli kütüphaneyi terminale şu komutu yazarak yükleyin:
   ```bash
   npm install prompt-sync
   ```
4. Oyunu başlatmak için şu komutu çalıştırın:
   ```bash
   node sayi_tahmin_oyunu.js
   ```

## 👩‍💻 Geliştirici

Bu proje **Zeynep** tarafından, kodlama temellerini pekiştirmek ve Git/GitHub entegrasyonunu öğrenmek amacıyla geliştirilmiştir.
