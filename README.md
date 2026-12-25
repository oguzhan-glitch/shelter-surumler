# Shelter

Windows için indirme ve canlı yayın kayıt programı. Bağlantıyı yapıştırırsın, gerisini o halleder: dosya, video, albüm, torrent, canlı yayın. İnenleri düzenli bir kitaplıkta gösterir, istersen şifreli kasada saklar. Arayüzü Türkçe ve İngilizce.

**[Shelter'ı indir (Windows 10/11, 64 bit)](https://github.com/oguzhan-glitch/shelter-surumler/releases/latest/download/Shelter-windows-x64.zip)** (yaklaşık 313 MB, hep en yeni sürüm)

![Shelter'ın İndirmeler sayfası](gorsel/indirmeler.jpg)

## Kurulum

1. İnen zip'e sağ tıkla, "Tümünü ayıkla" de ve kalıcı bir klasör seç (örneğin `C:\Shelter`). Zip'in içinden çalıştırma.
2. Klasördeki `OtomatikIndirici.exe` dosyasını aç.
3. Program yayıncı sertifikası taşımadığı için Windows ilk açılışta uyarı gösterebilir. Dosyayı bu sayfadan indirdiysen "Ek bilgi", sonra "Yine de çalıştır" ile açılır.
4. Tarayıcındaki videoları ve indirmeleri de alsın istersen programın Tarayıcılar sayfasından eklentiyi kur. Adımları orada gösterir.

Yeni sürümler kendiliğinden gelir: Shelter açıkken yeni sürümü indirir, imzasını denetler, süren indirme ve kayıtlar bitince kurup yeniden açılır. Yeni sürüm açılmazsa eskisine döner. Ayarlar'dan kapatılabilir.

## Özellikler

### İndirme

- **Her yerden yapıştır:** Bağlantıyı kutuya ya da programın herhangi bir sayfasına yapıştır (Ctrl+V). Bir seferde birçok bağlantı ya da `foto[001-120].jpg` gibi numaralı adres de olur.
- **Hızlı:** Her siteye en uygun bağlantı sayısını (1 ile 16 arası) ölçerek bulur. HTTP/2 kullanır, aynı dosyayı birkaç kaynaktan birden indirebilir (Metalink ya da elle eklediğin kaynak).
- **Kaldığı yerden sürer:** Program kapansa, bilgisayar çökse ya da internet kopsa da baştan başlamaz. Kopan işi 1 dakikadan 24 saate uzayan aralıklarla kendisi yeniden dener.
- **Sıra senin elinde:** Sürükleyerek sırala, duraklat, zamanla, hız sınırı koy, albümleri tek grupta yönet, listede ara ve süz. "Hepsi bitince bilgisayarı uyut" seçeneği var.
- **Aynı dosyayı iki kez indirmez:** İndirdiklerini hatırlar; dosyayı taşımış, çevirmiş ya da kasaya almış olsan da.
- **Ne olduğunu söyler:** Her indirmenin "Öykü"sü adım adım ne yaşandığını, "Neden bu hız" ise yavaşlığın nedenini yazar. Hatalar düz Türkçe açıklanır.
- **Arşivleri açar:** ZIP, 7z ve RAR kendiliğinden açılır; parçalı ve parolalı arşivler de. Bozuk arşivi yanındaki PAR2 dosyalarıyla onarmayı dener.
- **Arşivin içine bakar:** ZIP, RAR ya da MEGA bağlantısının içindekileri indirmeden listeler. ZIP'ten yalnız seçtiklerini indirebilirsin.
- **Paylaşım siteleri:** Gofile gibi sitelerdeki albümü tek iş olarak indirir, yarım kalırsa yalnız eksikleri tamamlar. MEGA, FTP ve SFTP bağlantıları da iner.
- **Dosyayı denetler:** Sayfada SHA-256 özeti yazıyorsa inen dosyayı onunla karşılaştırır.
- **Fotoğrafın büyüğü:** Küçük önizleme yerine aynı resmin en büyük hâlini bulur.
- **Bulunanlar:** Tarayıcıda açık sekmelerdeki videolar tek listede durur, buradan indirirsin.
- **Düzen:** Aynı, benzer ve bozuk dosyaları bulur. Hiçbirini kendiliğinden silmez, kararı sana bırakır.

### Video

- YouTube ve yaklaşık 1800 siteden video indirir, kaliteyi sen seçersin.
- Parçalı yayınları (HLS, m3u8, DASH) indirir; ayrı gelen ses ve görüntüyü tek MP4 yapar.
- Altyazıları videoya gömer ya da yanına SRT olarak koyar. Bölümleri işaretler, istersen her bölümü ayrı dosya yapar.
- İndirmeden önce videonun bir parçasını oynatıp bakabilir, video daha inerken "İzle" ile seyredebilirsin.
- Bir sitede hangi yöntemin işe yaradığını öğrenir, sonraki indirmeye onunla başlar.

### Canlı yayın kaydı

- Bastığın andan başlayarak en yüksek kalitede kaydeder. Sekmeyi ya da tarayıcıyı kapatsan da kayıt sürer.
- Yayıncı ara verirse 15 dakika bekler, dönerse aynı dosyada sürdürür.
- Aynı anda 20 yayını kaydedebilir. "Canlı duvar" süren yayınları yan yana gösterir.
- Kanalları takip eder, yayın başlayınca kaydı kendisi başlatır.
- "Zaman makinesi" ile takip ettiğin yayının son 10 dakikasını sonradan kaydedersin. Site izin veriyorsa kayıt yayının başından başlar.
- Reklam aralarını atlayabilir, önemli anları işaretler, kopan saniyeleri yayının tekrarı çıkınca oradan tamamlar.
- Yayıncıya ya da siteye göre klasör, dosya adı ve "kasaya al" kuralı koyabilirsin.
- Elektrik kesilse bile o ana kadarki kayıt açılır.

### X (Twitter) ve Telegram

- **X:** Kendi hesabının yer işaretlerindeki videoları en yeniden başlayarak tek tek indirir, istersen ineni yer işaretlerinden kaldırır.
- **Telegram:** Kendi hesabınla bağlanırsın. Seçtiğin özel kanala ya da Kayıtlı Mesajlar'a ilettiğin video, fotoğraf ve dosyalar kasaya şifreli girer. Bir sohbetteki bütün medyayı toplu da indirebilirsin. İletmeye kapalı sohbetlerden bir şey indirilmez.

### Torrent

- Magnet bağlantısı ve .torrent dosyası. Hangi dosyaların ineceğini önce sen seçersin.
- İki motor: aria2 hazır gelir, rqbit isteğe bağlı kurulur.
- "Doktor" takılan torrentin nedenini söyler. Eşler, parça haritası ve izleyiciler ayrıntılı görünür.
- Genel, torrent başına ve saate göre hız sınırı.
- Yerel torrent araması (deneysel, kapalı gelir).

### Kitaplık

- Bütün fotoğraf ve videoların tek yerde: süreye, çözünürlüğe, biçime ve boyuta göre süz, ara. Video kaldığı yerden devam eder, üzerinde gezinince önizleme çıkar.
- **Altyazı üretir:** Konuşmayı bilgisayarında yazıya döker, Türkçeye ya da İngilizceye çevirir. Ses ve metin internete gönderilmez.
- **İyileştirir:** Fotoğrafı 4 kat büyütüp netleştirir; videoda titremeyi giderir, kare hızını artırır, büyütür. Özgün dosyaya dokunmaz.
- Video kırpar, kayan sesi eşitler, süresi yanlış görünen videoyu onarır.
- Fotoğraf ve videoların çekildiği yeri internete bağlanmadan haritada gösterir.
- Yapay zekâ ile üretilmiş olduğunu bildiren dosyaları etiketler (C2PA).
- Disk haritası nelerin yer kapladığını gösterir.

### Kasa

- Dosyalar AES-256 ile şifrelenir; 6 haneli PIN ya da şifreyle açılır. PIN'i unutursan kurulumda aldığın yedek anahtar açar.
- Yeni indirmeler doğrudan kasaya inebilir.
- Sahte PIN zararsız ayrı bir kasa açar. Yanlış denemeleri saatiyle kaydeder, istersen kamerayla fotoğraf çeker.
- Panik kısayolu, kendiliğinden kilitlenme, ekran görüntüsünde ve Alt+Tab'da gizlenme.
- Albümler, favoriler, yıldız ve renk işaretleri. Silinen dosya 30 gün geri alınabilir. Hepsini tek adımda dışarı çıkarabilirsin.

### Tarayıcı eklentisi ve reklam engelleyici

- Chrome, Edge, Brave, Vivaldi, Opera ve Opera GX. Firefox eklentisi hazır ama Mozilla imzası beklendiği için şimdilik geçici yükleniyor.
- Oynatıcının üstünde indirme düğmesi, yan panelde sayfada bulunan yayın, video ve fotoğraflar.
- Reklamları, izleyicileri, açılır pencereleri ve çerez uyarılarını engeller; sahte "İndir" düğmelerini işaretler.
- Görüntülü görüşme özelliğinin (WebRTC) IP adresini sızdırmasını önler.
- Reklamlı kısa bağlantıların geri sayımını senin yerine bekler. "Robot değilim" kutusunu sen işaretlersin.
- Engelleyicinin ayarlarına ayrı şifre konabilir.

### Telefon

- QR kodu okut, aynı Wi-Fi'deki telefondan kasanı ve kitaplığını gez. Dışarıdayken Tailscale ile de çalışır.
- Telefondan bilgisayara bağlantı gönder, indirmeleri ve torrentleri yönet. Android'de Tailscale ile bağlanınca Paylaş menüsünde de çıkar.

### Bilgisayar araçları

- **Temizleyici:** Geçici dosyaları, Windows, tarayıcı, uygulama ve oyun önbelleklerini temizler. Şifre, çerez ve oturumlara dokunmaz.
- **Hızlandırıcı:** Başlangıç programları, güç planı, internet hız testi ve DNS karşılaştırması. Sen onaylamadan bir şey değişmez, her değişiklik geri alınır.
- **DPI aşımı:** Açık kaynak GoodbyeDPI'ı yönetir. Kapalı gelir, yalnız seçtiğin uygulamaları etkiler.
- **Engellenen siteler:** Eklediğin siteler tarayıcında Shelter üzerinden açılır. VPN değildir, IP adresini gizlemez.
- **Oyunlar:** Steam'de yeni çıkan ve yaklaşan oyunlar, fiyatları ve sistem gereksinimleri.

### Kullanım

- Ctrl+K ile her menü, ayar ve dosya aranır. Sağ tık menüsü, klavye kısayolları ve "Geri al" vardır.
- Hazır temalar, hareketli arka planlar, yazı ve saydamlık ayarı.
- Ayarlarını yedekleyip başka bilgisayara taşıyabilirsin. İstersen haftalık özet bildirimi gelir.
- Sistem tepsisinde sessizce bekler; ağır işleri düşük öncelikte yapar, bilgisayarı kasmaz.
- yt-dlp, Deno, ffmpeg, aria2 ve 7-Zip içinde gelir. mpv, Real-ESRGAN, RIFE, rqbit, whisper.cpp, gallery-dl, Czkawka ve par2 Araçlar sayfasından tek tıkla kurulur ve güncellenir. İstediğin başka bir GitHub aracını da ekleyebilirsin.

### Gizlilik ve güvenlik

- Hesap istemez, kullanım verisi göndermez. İndirme listen, kasan, ayarların ve çökme kayıtları bilgisayarında kalır.
- Yeni sürüm ve yardımcı program denetimi GitHub'a bağlanır. GitHub, her site gibi, bağlanan bilgisayarın IP adresini görür.
- Güncelleme paketleri imzalıdır, imzası tutmayan paket kurulmaz.
- İstersen güvenli DNS (DoH) kullanır.

## Bilmen gerekenler

- Yalnız indirme hakkın olan içeriği indir.
- DRM korumalı içerik indirilmez; robot denetimi, yaş onayı ve aktarım kotası aşılmaz.
- Bazı özellikler (altyazı üretme, fotoğraf büyütme gibi) ilk kullanımda ek indirme ister. Fotoğraf büyütme için Vulkan destekli ekran kartı gerekir.
- Bazı virüs programları DPI aşımının kullandığı GoodbyeDPI dosyasını riskli sayıp silebilir. Öteki özellikler bundan etkilenmez.
- Shelter, burada adı geçen site ve programlarla bağlantılı değildir.

## Kaldırma

Klasördeki `Kaldir.exe` programı bilgisayarından kaldırır. İndirdiğin dosyalar silinmez.
