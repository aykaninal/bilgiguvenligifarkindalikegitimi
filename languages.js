/* The Turkish copy also identifies shared labels in the original course markup. */
const CourseLanguage = (() => {
  const original = {
 "igFeedHelp": "Paylaşım menüsünde Instagram’ı seç. Instagram seçenek sunarsa Gönderi veya Akış’a dokun. Açıklama boşsa aşağıdaki metni kopyalayıp yapıştır.",
 "igDesktopHelp": "Fotoğrafı kaydet ve açıklamayı kopyala. Instagram’da Oluştur (+) → Gönderi seçeneğine gidip fotoğrafı ekle.",
  "igFeedOpen": "Instagram’ı aç",
 "photoTitle": "{platform} gönderin",
 "photoHelp": "Fotoğrafı kaydet, açıklamayı kopyala ve {platform} gönderine fotoğrafı ekle.",
 "photoChoose": "Paylaşım menüsünden {platform} uygulamasını seç. Açıklama boş kalırsa aşağıdaki metni kopyalayıp yapıştırabilirsin.",
 "photoCopy": "Açıklamayı kopyala",
 "photoOpen": "{platform} gönderisini aç",
 "photoOnly": "Yalnızca fotoğrafı paylaş",
 "photoCaption": "Gönderi açıklaması",
 "photoSuccess": "Bilgi Güvenliği Farkındalık Eğitimi sınavını {score}/{total} doğruyla tamamlayarak başarı sertifikamı aldım.",

 "s000": "Bilgi Güvenliği Farkındalık Eğitimleri · Aykan İnal",
 "s001": "Katılımcı girişine geç",
 "s002": "· Bilgi Güvenliği Farkındalık Eğitimi",
 "s003": "Kalan süre",
 "s004": "Bilgi Güvenliği Farkındalık Eğitimleri",
 "s005": "Günlük hayatta hesabını, telefonunu ve dosyalarını nasıl korursun? 15 kısa örnekten istediğin birini seç. Her örneğin sonunda bir soru var.",
 "s006": "Eğitim ilerlemen",
 "s007": "0 / 15 modül tamamlandı.",
 "s008": "Bilgisayar kilidi",
 "s009": "Masandan kalkarken",
 "s010": "Bilgisayarını sana özel kısa kodla (PIN) açtın. Kahve almaya giderken dosyan hâlâ ekranda.",
 "s011": "Windows’ta ekranı kilitlemek için Windows tuşuna basılı tutup L’ye bas. Döndüğünde kaldığın yerden devam edebilirsin.",
 "s012": "PIN’ini kendine sakla. İş bilgisayarına girdikten sonra Teams bazen seni tanır ve tekrar parola istemeden açılır.",
 "s013": "Microsoft · Windows Hello",
 "s014": "Ortak yazıcıda hassas çıktıları hemen al. Tarayıcı güncellemelerini tarayıcının menüsünden veya kurumun yazılım merkezinden kontrol et.",
 "s015": "Kahve almak için masadan kalkıyorsun. Ekranı nasıl kilitlersin?",
 "s016": "Windows tuşu + L ile kilitlerim.",
 "s017": "Yalnızca monitörü kapatırım.",
 "s018": "Yanıtı kontrol et",
 "s019": "Telefonda giriş onayı",
 "s020": "Telefona onay isteği geldiğinde",
 "s021": "Telefonunda “Girişi onaylıyor musun?” diye bir bildirim gördün.",
 "s022": "O anda hesabına sen mi giriyordun? Öyleyse hesap adını kontrol et. Uygulama sayı isterse kendi giriş ekranındaki sayıyı yaz.",
 "s023": "Giriş yapan sen değilsen “Reddet”e bas. İş yerinin teknik destek ekibine (BT) haber ver. Sana mesajla yollanan bir sayıyı girme.",
 "s024": "Microsoft · Authenticator’da sayı eşleştirme",
 "s025": "Telefonun giriş onayı istedi. Giriş yapan sen değilsin. Ne yaparsın?",
 "s026": "Onaylayıp sonra BT’ye sorarım.",
 "s027": "Reddeder ve bilinen BT kanalına bildiririm.",
 "s028": "Şüpheli e-postalar",
 "s029": "Gelen kutusundaki acil talep",
 "s030": "Her ay ödeme yaptığın firma e-postayla yeni bir banka hesabı gönderdi. İmza tanıdık geliyor.",
 "s031": "Ödemeyi beklet. Firmayı önceden bildiğin numaradan ara ve hesap değişikliğini sor. Aramak için yeni e-postadaki numarayı kullanma.",
 "s032": "Mesaj şüpheliyse teknik desteğe bildir. Outlook’ta varsa “Kimlik avını bildir” seçeneğini kullanabilirsin.",
 "s033": "Microsoft · Kimlik avından korunma",
 "s034": "Kargo SMS’i veya QR kod iş hesabıyla giriş ya da ödeme istiyorsa, bağlantıdaki bilgileri kullanmadan resmi uygulamadan veya bilinen iletişim kanalından doğrula.",
 "s035": "Yeni banka hesabını kontrol etmek için hangi numarayı ararsın?",
 "s036": "Yeni e-postanın imzasındaki numaradan.",
 "s037": "Daha önce doğrulanmış kayıtlı numaradan.",
 "s038": "Ekran paylaşımı",
 "s039": "Uzaktan destek isteyen kişi",
 "s040": "Teams’te biri “Kameranı düzelteyim, bilgisayarının kontrolünü bana ver” diye yazdı. Sen yardım istemedin.",
 "s041": "Kontrolü vermeden önce iş yerinin bildiğin destek numarasını ara. Sana yazan kişiyi onların gönderip göndermediğini sor.",
 "s042": "Toplantıda bir sunum göstereceksen yalnızca sunum penceresini paylaş. Parolalarını açmadan önce ekran paylaşımını durdur.",
 "s043": "Microsoft · Teams’te şüpheli sohbetler",
 "s044": "Kamusal alanlarda kulaklık taksan da söylediklerin duyulabilir. Gizli görüşmeleri özel bir yerde yap. Çalışma ortamının bir fotoğrafını paylaşmadan önce ekrandaki bilgileri kontrol et.",
 "s045": "Müşteriye yalnızca sunumu göstermek istiyorsun. Neyi paylaşırsın?",
 "s046": "Sunum penceresini.",
 "s047": "Masaüstünün tamamını.",
 "s048": "Dosya gönderme",
 "s049": "Taslağı bir kişiyle paylaşırken",
 "s050": "Teklifi yalnızca Ece okuyacak. Kişi listende iki Ece var.",
 "s051": "OneDrive’da “Paylaş”ı aç. Ece’nin iş adresini kontrol et. Sadece onu seç ve “Görüntüleyebilir” izni ver. Böylece dosyayı okur, üzerinde değişiklik yapamaz.",
 "s052": "Yanlış kişiyi mi seçtin? Dosyanın paylaşım ayarlarından o kişinin erişimini kaldır veya dosya sahibinden yardım iste. Gizli bilgi paylaşıldıysa teknik desteğe bildir.",
 "s053": "Microsoft · Paylaşımı ve erişimi yönetme",
 "s054": "Müşteri verisini bir yapay zekâ aracında işlemeden önce o aracın bu veri türü için kurumca onaylandığını kontrol et.",
 "s055": "Ece dosyayı okuyacak. Hangi izni seçersin?",
 "s056": "Sadece Ece’nin iş hesabına okuma izni.",
 "s057": "Kuruluşta bağlantıyı alan herkese düzenleme.",
 "s058": "Ortak dosyalar",
 "s059": "Ekibin ortak dosyasını güncellerken",
 "s060": "Yarın izindesin. Ekibin vardiya listesini sen yokken de güncelleyecek.",
 "s061": "Listeyi ekibinin ortak klasörüne kaydet. Örneğin Teams kanalındaki dosyaları veya SharePoint’i kullanabilirsin. Ekibe dosyanın bağlantısını gönder. Herkes aynı listeyi düzenlesin.",
 "s062": "Gizli bir dosya eklemeden önce klasörü kimlerin açabildiğine bak. İzinleri göremiyorsan klasör sahibine sor.",
 "s063": "Microsoft · Teams, SharePoint ve OneDrive ile çalışma",
 "s064": "Evde bir dosyaya erişemediğinde şirketin onaylı cihazını ve erişim yöntemini kullan. Ekip belgesini kişisel posta veya bulut hesabına aktarmadan BT’den destek iste.",
 "s065": "İzindeyken de ekibinin kullanacağı dosyayı nerede saklarsın?",
 "s066": "Kişisel masaüstümde.",
 "s067": "Ekibin açıp düzenleyebildiği ortak klasörde.",
 "s068": "Parola güvenliği",
 "s069": "Her hesaba ayrı parola",
 "s070": "Yeni bir uygulamaya girdin. Yanındaki arkadaşın “Ben de kullanacağım, parolanı söyler misin?” diyor.",
 "s071": "Her hesap için uzun ve farklı bir parola seç. İş yerin izin veriyorsa parolalarını bir parola yöneticisinde saklayabilirsin. Bu uygulama parolalarını senin için hatırlar.",
 "s072": "İş arkadaşın kendi hesabıyla girsin. Gerekirse onun için erişim iste. Aynı hesabı kullanmanız şartsa parolayı mesajla yollamadan önce teknik desteğe güvenli paylaşım yolunu sor.",
 "s073": "NCSC · Parola yöneticisi seçme rehberi",
 "s074": "Arkadaşın da uygulamayı kullanacak. Herkesin kendi hesabı olabiliyor. Ne yaparsın?",
 "s075": "Kendi parolamı özel mesajla gönderirim.",
 "s076": "Kendi hesabıyla giriş yapabilmesi için gereken erişimi isterim.",
 "s077": "Teknik destek",
 "s078": "Bir hata yaptıysan bildirirken",
 "s079": "Bir bağlantıyı açıp iş parolanı yazdın. Sonra adresin her zamankinden farklı olduğunu gördün.",
 "s080": "Sayfayı kapat. Hemen teknik desteğe haber ver. Parolanı, normalde kullandığın iş sitesini kendin açarak değiştir.",
 "s081": "Şöyle anlatabilirsin: “Saat üç gibi bir bağlantı açtım ve iş parolamı yazdım.” Hangi hesabı kullandığını söyle. Parolanı veya doğrulama kodunu mesaja yazma.",
 "s082": "Microsoft · Kimlik avı sonrasında yapılacaklar",
 "s083": "Kayıp iş cihazını, bulunmasını beklemeden BT’ye bildir. Kaynağı belirsiz USB belleği bilgisayara takmadan yetkili kişiye teslim et.",
 "s084": "Teknik desteğe neyi anlatırsın?",
 "s085": "Olayın yaklaşık saati, ilgili iş hesabı ve yaptığım işlem.",
 "s086": "Parolam ve gelen tek kullanımlık doğrulama kodu.",
 "s087": "SMS ve QR kodları",
 "s088": "Telefonda bir bağlantı açarken",
 "s089": "“Paketiniz bekliyor, teslimat için ödeme yapın.” Telefonuna böyle bir mesaj geldi. Gerçekten paket bekliyorsun.",
 "s090": "Mesajdaki bağlantıya dokunma. Kargo şirketinin her zaman kullandığın uygulamasını aç. Gerçekten ödeme gerekiyor mu, oradan bak.",
 "s091": "QR kod da bir bağlantı açar. Bir etkinliğin programına bakarken iş parolan sorulursa sayfayı kapat. Programı nereden bulacağını etkinliği düzenleyenlere sor.",
 "s092": "FTC · QR kodlarla gelen dolandırıcılık girişimleri",
 "s093": "QR kodu açtın. Etkinlik programı için iş parolan isteniyor. Programı nereden bulursun?",
 "s094": "Parolamı girdikten sonra adresi kontrol ederim.",
 "s095": "Organizatörün resmi duyurusundaki bağlantıyı kullanırım.",
 "s096": "Sayfada etkinliğin logosu varsa giriş yaparım.",
 "s097": "Kayıp cihaz ve USB bellek",
 "s098": "Kayıp telefon veya bulunan USB bellek",
 "s099": "Otobüsten indin. İş telefonun cebinde yok. En son otobüste kullandığını hatırlıyorsun.",
 "s100": "Hemen teknik desteği ara. Hangi cihaz olduğunu, en son nerede ve ne zaman gördüğünü söyle. Cihazı bulursan bunu da bildir.",
 "s101": "Peki ya bir USB bellek bulursan? İçine bakmak için bilgisayara takma. Nerede bulduğunu söyleyip teknik desteğe teslim et.",
 "s102": "NCSC · İş cihazlarını güvenli kullanma",
 "s103": "İş telefonunu takside unuttun. Sürücüyü ararken başka ne yaparsın?",
 "s104": "Sürücü dönene kadar kurumla iletişime geçmem.",
 "s105": "Telefon kilitliyse ertesi günü beklerim.",
 "s106": "Kayıp cihazı hemen BT’ye bildirir, son gördüğüm yeri ve saati paylaşırım.",
 "s107": "Ortak çalışma alanları",
 "s108": "Ekranı, kâğıdı ve konuşmayı korurken",
 "s109": "Çalışan listesini ortak yazıcıya göndereceksin. Yazıcı koridorda, herkesin geçebildiği bir yerde.",
 "s110": "Yazıcıya git ve tüm sayfaları çıkar çıkmaz al. Kodla baskı seçeneği varsa sayfaları yazıcının başında kendi kodunla çıkar.",
 "s111": "Müşteri telefonda özel bilgi sorarsa sessiz ve özel bir yere geç. Kulaklık taksan da yanındaki kişiler senin sesini duyar.",
 "s112": "NCSC · Ortak alanlarda iş cihazları",
 "s113": "Yan masada başkaları oturuyor. Müşteri ödeme bilgilerini sordu. Ne yaparsın?",
 "s114": "Özel bir alana geçince konuşmayı öneririm.",
 "s115": "Müşterinin adını söylemeden ödeme bilgilerini okurum.",
 "s116": "Kamerayı kapatıp aynı masada konuşurum.",
 "s117": "Yapay zekâ araçları",
 "s118": "İş belgesini bir araca yüklemeden önce",
 "s119": "Bir müşteriye cevap yazacaksın. Yapay zekâdan yardım almak için müşterinin mesajını kopyalamak üzeresin.",
 "s120": "Mesajda ad, telefon veya müşteri numarası var mı? İş yerinin bu bilgileri o araca yüklemeye izin verdiğinden emin ol. Emin değilsen yüklemeden sor.",
 "s121": "Sadece bir cümle örneği mi lazım? “Teslimatı geciken bir müşteri için kısa bir özür mesajı yaz” diyebilirsin. Göndermeden önce cevabı oku ve kontrol et.",
 "s122": "ASD · Çevrim içi araçlarda bilgilerin korunması",
 "s123": "Gerçek müşteri bilgisi vermeden nasıl örnek cevap hazırlatırsın?",
 "s124": "Adı silinmiş ama müşteri numarası görünen gerçek başvuru.",
 "s125": "Gerçek kişiye veya kuruma ait bilgi içermeyen örnek bir başvuru.",
 "s126": "Gerçek yazışmanın ekran görüntüsü.",
 "s127": "Sosyal medya",
 "s128": "Çalışma ortamından fotoğraf paylaşırken",
 "s129": "İş yerinde çektiğin fotoğrafı paylaşmak istiyorsun. Arkadaki ekranda bir müşterinin adı okunuyor.",
 "s130": "Ekranı kapat ve fotoğrafı yeniden çek. Paylaşmadan önce yaklaştırıp masadaki kâğıtlara, kartlara ve tahtalara da bak. Fotoğraftaki kişilere paylaşmadan önce sor.",
 "s131": "Bir fotoğrafı yalnızca arkadaşlarına göstersen bile birisi kaydedebilir. Sonradan silmen o kopyayı kaldırmaz.",
 "s132": "ASD · Çevrim içi paylaşımlarda gizlilik",
 "s133": "Fotoğrafta müşterinin adı görünüyor. Ne yaparsın?",
 "s134": "Gönderiyi yalnızca yakın çevreme açmak.",
 "s135": "Fotoğrafın açıklamasında müşterinin adını anmamak.",
 "s136": "Belgeyi kaldırıp fotoğrafı yeniden çekmek ve yeni kareyi kontrol etmek.",
 "s137": "Yazılım güncellemeleri",
 "s138": "Gerçek güncelleme uyarısını ayırt ederken",
 "s139": "Haber okurken “Tarayıcını hemen güncelle” yazan bir kutu açıldı. İçinde bir indirme düğmesi var.",
 "s140": "Düğmeye basmadan o sekmeyi kapat. Tarayıcının kendi menüsünden güncelleme olup olmadığına bak. İş bilgisayarında nereden bakacağını bilmiyorsan teknik desteğe sor.",
 "s141": "Dosyayı indirdiysen açma. Açtıysan teknik desteğe hangi dosyayı ne zaman açtığını söyle. Kurulum için virüs korumasını kapatma.",
 "s142": "Microsoft · Edge güncellemelerini kontrol etme",
 "s143": "Bir site güncelleme için virüs korumasını kapatmanı istiyor. Ne yaparsın?",
 "s144": "Durur, güncellemeyi tarayıcının menüsünden veya teknik destekten kontrol ederim.",
 "s145": "Korumayı yalnızca kurulum süresince kapatırım.",
 "s146": "Dosyayı ev bilgisayarımda çalıştırıp denerim.",
 "s147": "İş ve kişisel hesaplar",
 "s148": "Evden dosyalara erişirken",
 "s149": "Evde raporu bitireceksin. İş dosyası ev bilgisayarında açılmıyor. Raporu kişisel e-postana yollamak aklına geliyor.",
 "s150": "İş cihazını ve iş hesabını kullan. Dosya yine açılmazsa sahibine veya teknik desteğe hangi dosyaya ihtiyacın olduğunu söyle.",
 "s151": "Kişisel e-postana veya bulut hesabına gönderdiğin dosya ayrı bir kopyadır. İş yerinde dosyanın paylaşımı kapatılsa bile bu kopya sende kalır.",
 "s152": "Microsoft · OneDrive ve SharePoint paylaşım izinleri",
 "s153": "Ev bilgisayarında ekip dosyası açılmıyor. Ne yaparsın?",
 "s154": "Dosyayı kişisel adresime gönderip ertesi gün silerim.",
 "s155": "İş cihazı ve onaylı erişim yoluyla açarım, sorun sürerse destek isterim.",
 "s156": "Raporu kişisel bulutuma taşıyıp bağlantıyı kendime gönderirim.",
 "s157": "Sınava başla",
 "s158": "Adını ve soyadını yazıp sınava geçebilirsin. Sertifikanda burada girdiğin ad kullanılır.",
 "s159": "Sınav bilgileri",
 "s160": "Soru",
 "s161": "Süre",
 "s162": "45 dk.",
 "s163": "Başarı eşiği",
 "s164": "Ad soyad",
 "s165": "Örn. Deniz Yılmaz",
 "s166": "Siontek çalışanıyım",
 "s167": "Eğitmen: Aykan İnal",
 "s168": "Sınavın 45 dakika sürdüğünü ve başladıktan sonra sayacın işlemeye devam edeceğini biliyorum.",
 "s169": "Sınava Başla",
 "s170": "Sertifika almaya hak kazandığında adın ve yanıtların kontrol için kayıt hizmetine gönderilir. Adın, sınav puanın, sertifika numaran ve veriliş tarihi kaydedilir. QR kodu veya sertifika numarasını bilen kişiler bu bilgileri görebilir.",
 "s171": "Sertifika numarasıyla doğrula",
 "s172": "Sınav sonucuma dön",
 "s173": "Bu eğitim ve sınav için tarayıcında JavaScript’i etkinleştir.",
 "s174": "Bilgi güvenliği sınavı",
 "s175": "1. Bilgisayarını kendi PIN’inle açtın. Teams neden tekrar parola sormamış olabilir?",
 "s176": "Teams, hesabım yerine aynı kablosuz ağdaki birinin oturumunu kullanmıştır.",
 "s177": "PIN’im bütün Microsoft 365 uygulamalarında internet parolası olarak kullanılır.",
 "s178": "İş bilgisayarımda zaten kendi hesabımla giriş yaptığım için Teams beni tanımış olabilir.",
 "s179": "Teams açıldıysa artık telefonla giriş onayı gerekmez.",
 "s180": "2. Giriş yapmıyorsun ama telefonun iki kez giriş onayı istedi. Ne yaparsın?",
 "s181": "Bildirimler kesilsin diye sonuncusunu onaylarım.",
 "s182": "Telefonun sesini kapatır, kimsenin erişemeyeceğini varsayarım.",
 "s183": "Ekip sohbetine sayıyı yazıp kime ait olduğunu sorarım.",
 "s184": "İsteği reddeder, olayı şirketin bilinen BT destek kanalına bildiririm.",
 "s185": "3. Bir tedarikçi e-postayla yeni banka hesabı bildirdi. Ödeme yapmadan önce nasıl kontrol edersin?",
 "s186": "Tedarikçiyi önceden kayıtlı ve doğrulanmış telefon numarasından ararım.",
 "s187": "E-postanın sonundaki yeni cep numarasını ararım.",
 "s188": "Aynı e-postaya cevap verip bir kez daha onay isterim.",
 "s189": "Önce küçük bir tutar yollar, ödemenin ulaşıp ulaşmadığını sorarım.",
 "s190": "4. Teams’te tanımadığın biri bilgisayarını kontrol etmek istiyor. “Teknik destektenim” diyor. Önce ne yaparsın?",
 "s191": "Kurum logosunu görürsem kontrolü veririm.",
 "s192": "Her zaman kullandığım numaradan teknik desteği arayıp sorarım.",
 "s193": "Önce ekranımı paylaşır, kimliğini görüşme sırasında sorarım.",
 "s194": "Gönderen Teams üzerinden yazabildiğine göre talebi kabul ederim.",
 "s195": "5. Bir dosyayı sadece Ece okuyacak. Hangi paylaşım ayarını seçersin?",
 "s196": "Bağlantıyı bilen herkes okuyabilir seçeneğini kullanıp bağlantıyı yalnızca Ece’ye yollarım.",
 "s197": "Kuruluşta bağlantıya sahip herkes görüntüleyebilir.",
 "s198": "Yalnızca Ece’nin hesabı düzenleyebilir.",
 "s199": "Ece’nin doğrulanmış iş adresi için görüntüleme izni veririm.",
 "s200": "6. Yarın izindesin. Ekip arkadaşların listeyi güncellemeye devam edecek. Dosyayı nereye kaydedersin?",
 "s201": "Ekibin erişebildiği ortak SharePoint klasörüne kaydederim.",
 "s202": "Kendi OneDrive’ımda tutup her gün bir kopyasını e-postayla göndererek.",
 "s203": "Dosyayı kişisel bulut hesabıma koyup ekibe oradan erişim veririm.",
 "s204": "Masaüstümde tutup değişiklik oldukça Teams sohbetine yükleyerek.",
 "s205": "7. Bir arkadaşının iş sitesine girmesi gerekiyor. Ona kendi hesabıyla erişim verebiliyorsun. Ne yaparsın?",
 "s206": "Parolayı Teams’ten yollar, giriş yaptıktan sonra mesajı silerim.",
 "s207": "Ekran görüntüsünü yalnızca bir kez görüntülenecek mesaj olarak yollarım.",
 "s208": "Kendi hesabına sadece işi için gereken izni veririm.",
 "s209": "Kasada kayıtlı bütün ekip parolalarını içeren klasörü paylaşırım.",
 "s210": "8. Şüpheli bir siteye parolanı yazdın. Telefona gelen giriş isteğini reddettin. Şimdi ne yaparsın?",
 "s211": "Bir sonraki girişte sorun çıkarsa destek kaydı açarım.",
 "s212": "Telefonda reddettiğim için başka bir şey yapmam.",
 "s213": "Ekip sohbetinde parolamı paylaşarak kimin değiştirebileceğini sorarım.",
 "s214": "Teknik desteğe hemen bildirir, her zamanki iş sitemi açıp parolamı değiştiririm.",
 "s215": "9. Kapıya kargo geldi. Bilgisayarında bir dosya açık. Masadan kalkmadan önce ne yaparsın?",
 "s216": "Teams durumumu “Dışarıda” yaparım.",
 "s217": "Ekranın parlaklığını azaltırım.",
 "s218": "Açık belgeleri küçültür, bilgisayarı oturum açık bırakırım.",
 "s219": "Windows tuşu + L ile oturumu kilitlerim.",
 "s220": "10. Hesabına girerken telefonundaki doğrulama uygulaması bir sayı istedi. Hangi sayıyı yazarsın?",
 "s221": "Kendi oturum açma ekranımda gösterilen sayıyı.",
 "s222": "Teams’te destek görevlisinin gönderdiği sayıyı.",
 "s223": "Şirket bilgisayarımın PIN’ini.",
 "s224": "Doğrulama isteğinin geldiği saatin son iki rakamını.",
 "s225": "11. Bir arkadaşın kendi bilgisayarını açamıyor. Senin PIN’ini istiyor. Ne yaparsın?",
 "s226": "Yalnızca telefonda söylerim.",
 "s227": "Kendi hesabı için BT desteğine yönlendiririm ve PIN’imi gizli tutarım.",
 "s228": "PIN’imi kullanabilmesi için bilgisayarımı ödünç veririm.",
 "s229": "Bir kereliğine denemesine izin veririm.",
 "s230": "12. Müşteri sadece sunumu görsün istiyorsun. Toplantıda neyi paylaşırsın?",
 "s231": "Sunumun açık olduğu pencereyi seçerim.",
 "s232": "Önce tüm ekranı paylaşır, açık pencereleri sunum sırasında kapatırım.",
 "s233": "Tüm masaüstünü paylaşırım.",
 "s234": "Bilgisayarımın kontrolünü katılımcılara veririm.",
 "s235": "13. Dosyanı yanlış kişiyle paylaştın. İlk ne yaparsın?",
 "s236": "Dosyayı kendi bilgisayarımda yeniden adlandırırım.",
 "s237": "Teams’teki gönderiyi silerim.",
 "s238": "Dosyayı bilgisayarımdaki başka bir klasöre kopyalarım.",
 "s239": "Dosyanın erişimini kontrol eder, yanlış izni kaldırır veya sahibinden kaldırmasını isterim.",
 "s240": "14. Bir belgeyi sadece insan kaynakları görmeli. Klasöre koymadan önce neye bakarsın?",
 "s241": "Belge adında “gizli” ifadesinin bulunup bulunmadığını.",
 "s242": "Kanalın adında “İK” yazıp yazmadığını.",
 "s243": "Seçtiğim alana hangi kişi ve grupların erişebildiğini.",
 "s244": "Dosya adının yeterince açıklayıcı olup olmadığını.",
 "s245": "15. Yeni bir hesap açıyorsun. Nasıl bir parola seçersin?",
 "s246": "Başka bir iş parolamın sonuna yılı eklerim.",
 "s247": "Ekibin hatırladığı ortak bir kelime seçerim.",
 "s248": "Bu hizmet için uzun ve benzersiz bir parola oluşturur, kurumun onayladığı yöntemle saklarım.",
 "s249": "Aynı parolayı kullanır, farklı bir kullanıcı adı seçerim.",
 "s250": "16. Yeni çalışan, ekibin hesabını kullanacak. Ona erişim verme yetkin yok. Ne yaparsın?",
 "s251": "Hesabı yöneten kişiden veya teknik destekten yardım isterim.",
 "s252": "Parolayı yeni bir kayıt olarak kopyalayıp paylaşırım.",
 "s253": "Parolayı özel sohbetten iletirim.",
 "s254": "Ekip klasörünün bağlantısını gönderip erişim denemesini isterim.",
 "s255": "17. Ekranını toplantıda herkes görüyor. Kayıtlı parolalarına bakman gerekiyor. İlk ne yaparsın?",
 "s256": "Parolayı hızlıca kopyalarım.",
 "s257": "Önce ekran paylaşımını durdururum, sonra parolaları açarım.",
 "s258": "Toplantı mikrofonunu kapatırım.",
 "s259": "Toplantı kamerasını kapatıp kasayı açarım.",
 "s260": "18. “Hesabın kapanacak, buradan giriş yap” diye e-posta geldi. Ne yaparsın?",
 "s261": "Bağlantının açıldığı sayfada kurum logosunu ararım.",
 "s262": "İletideki bağlantıyı gizli pencerede açıp iş hesabımla giriş yaparım.",
 "s263": "E-postayı yanıtlayıp gerçek olup olmadığını sorarım.",
 "s264": "İş sitemi her zamanki adresten açar, e-postayı teknik desteğe bildiririm.",
 "s265": "19. Telefonda yanlışlıkla bir girişe onay verdin. Teknik desteğe ne söylersin?",
 "s266": "Yaklaşık saat, etkilenen iş hesabı ve onayladığım işlem.",
 "s267": "O sırada kullandığım parola ve Windows PIN’i.",
 "s268": "Hesabımın kurtarma kodları ve güvenlik sorularımın yanıtları.",
 "s269": "Bir sonraki Authenticator doğrulama kodu.",
 "s270": "20. Ekibin raporun farklı kopyalarını değiştiriyor. Herkesin aynı raporda çalışmasını nasıl sağlarsın?",
 "s271": "Her gün tarih eklenmiş yeni bir kopya oluşturup sohbet grubuna gönderirim.",
 "s272": "Herkesten raporun yeni kopyasını e-postayla göndermesini isterim.",
 "s273": "Ekibin açıp düzenleyebildiği tek bir raporun bağlantısını gönderirim.",
 "s274": "Raporu kişisel bulut hesabımdan herkese açarım.",
 "s275": "21. Paket beklerken “Teslimat için küçük bir ücret öde” mesajı geldi. İlk ne yaparsın?",
 "s276": "Mesajdaki takip numarasını kullanıp aynı bağlantıdan ödeme yaparım.",
 "s277": "Tutar düşük olduğu için sanal kartımla öderim.",
 "s278": "Kargo şirketinin bildiğim uygulamasını veya sitesini kendim açıp gönderiyi kontrol ederim.",
 "s279": "SMS’i yanıtlayarak kart bilgilerimi nereye gireceğimi sorarım.",
 "s280": "22. Trenden indin. İş bilgisayarın çantanda yok. İlk ne yaparsın?",
 "s281": "Kayıp eşya bürosundan haber gelene kadar beklerim.",
 "s282": "PIN olduğu için yalnızca ertesi gün yöneticime söylerim.",
 "s283": "Mesai sonunda sadece oturum parolamı değiştiririm.",
 "s284": "Durumu hemen BT’ye bildirir, cihazı en son nerede ve ne zaman gördüğümü söylerim.",
 "s285": "23. Ortak yazıcıdan bir çalışan listesi çıkaracaksın. Sayfaları nasıl korursun?",
 "s286": "Raporu yazıcının başındayken çıkarır ve tüm sayfaları hemen alırım.",
 "s287": "Raporu kuyruğa gönderip toplantıdan sonra alırım.",
 "s288": "Dosyaya “Gizli” adını verip çıktıyı yazıcıda bırakırım.",
 "s289": "Raporu ortak alandaki birinden benim yerime almasını isterim.",
 "s290": "24. Müşteri listesini özetlemek istiyorsun. İş yerin bu liste için kullanacağın yapay zekâ aracına izin vermiyor. Ne yaparsın?",
 "s291": "Listeyi yükler, sonuç geldikten sonra sohbeti silerim.",
 "s292": "Listeyi yüklemeden bu iş için onaylanmış aracı veya yöntemi öğrenirim.",
 "s293": "Sadece müşteri adlarını siler, e-posta ve telefonları listede bırakırım.",
 "s294": "Kişisel hesabımdan giriş yaparak listeyi yüklerim.",
 "s295": "25. Masada “Sunum” yazan bir USB bellek buldun. Kimin bıraktığını bilmiyorsun. Ne yaparsın?",
 "s296": "Sahibini bulmak için iş bilgisayarımda dosya adlarına bakarım.",
 "s297": "Önce ev bilgisayarımda açarım.",
 "s298": "Virüs koruması açık bir cihazda sunumu kontrol ederim.",
 "s299": "Herhangi bir cihaza takmadan BT’ye veya yetkili görevliye teslim ederim.",
 "s300": "26. Kafedesin. Müşteri arayıp ödeme bilgilerini sordu. Nerede konuşursun?",
 "s301": "Özel bir yere geçerim veya görüşmeyi uygun bir saate planlarım.",
 "s302": "Kulaklık takar, masamda aynı sesle konuşmaya devam ederim.",
 "s303": "Müşterinin adını söylemeden tüm ödeme ayrıntılarını okurum.",
 "s304": "Kamerayı kapatıp sözleşmedeki bilgileri sesli tekrarlarım.",
 "s305": "27. Paylaşacağın fotoğrafta arka ekrandaki müşteri bilgileri okunuyor. Ne yaparsın?",
 "s306": "Görüntüyü yalnızca bağlantılarım görecek şekilde paylaşırım.",
 "s307": "Müşteri adını metinde anmadan fotoğrafı paylaşırım.",
 "s308": "Kaydı kapatıp fotoğrafı yeniden çeker, görünen bilgileri kontrol ederim.",
 "s309": "Fotoğrafın açıklamasına bilgilerin gizli olduğunu yazarım.",
 "s310": "28. Bir haber sitesinde “Tarayıcını güncelle, buraya tıkla” uyarısı çıktı. Ne yaparsın?",
 "s311": "İndirilen dosyayı açıp yayıncı logosuna bakarım.",
 "s312": "Pencereyi kapatıp güncellemeyi tarayıcının kendi menüsünden veya şirketin yazılım merkezinden kontrol ederim.",
 "s313": "Dosyayı bir arkadaşıma gönderip önce onun denemesini isterim.",
 "s314": "Sayfayı yenilerim, bildirim tekrar çıkarsa indiririm.",
 "s315": "29. Etkinlik programı için QR kodu okuttun. Sayfa iş parolanı istiyor. Ne yaparsın?",
 "s316": "Etkinlikte dağıtıldığı için hesabımla giriş yaparım.",
 "s317": "Adres çubuğundaki kilidi görünce parolamı girerim.",
 "s318": "Gizli sekme açıp aynı sayfada oturum açarım.",
 "s319": "Bilgi girmeden sayfayı kapatır, programın adresini organizatörün resmi kanalından doğrularım.",
 "s320": "30. Ev bilgisayarında iş raporu açılmıyor. Evden çalışmaya nasıl devam edersin?",
 "s321": "Dosyayı kişisel e-postama artık işim bittiğinde silmek üzere gönderirim.",
 "s322": "Raporu evde yazdırmak için kişisel bulut hesabıma yüklerim.",
 "s323": "Şirketin onayladığı cihazı ve erişim yöntemini kullanır, gerekirse BT’den yardım isterim.",
 "s324": "Belgeyi telefonumla fotoğraflayıp kendime mesajla yollarım.",
 "s325": "← Önceki soru",
 "s326": "⚐ İşaretle",
 "s327": "Sonraki soru →",
 "s328": "Sınav ilerlemesi",
 "s329": "Yanıtlanan sorular",
 "s330": "Soru seçimi",
 "s331": "Soru durumları",
 "s332": "Cevaplı",
 "s333": "İşaretli",
 "s334": "Şu an",
 "s335": "Sınavı bitir",
 "s336": "Sınavı bitirmek istiyor musunuz?",
 "s337": "Tamam",
 "s338": "İptal",
 "s339": "Sınav sonucun",
 "s340": "Paylaş",
 "s341": "LinkedIn’de paylaş",
 "s342": "LinkedIn profilime sertifika ekle",
 "s343": "Instagram’da paylaş",
 "s344": "X’te paylaş",
 "s345": "WhatsApp’ta paylaş",
 "s346": "Görselli e-posta taslağını indir",
 "s347": "Sertifikayı yazdır",
 "s348": "Sertifikayı PDF olarak kaydet",
 "s349": "Sınav süresi doldu. Süre içinde verdiğin yanıtlar değerlendirildi.",
 "s350": "Paylaşılan bağlantıyı açanlar adını, sınav puanını ve sertifikanı görebilir.",
 "s351": "Gönderini yayımladın mı?",
 "s352": "İstersen bu eğitimi LinkedIn profilindeki Kurslar bölümüne de ekleyebilirsin.",
 "s353": "Profilinde “Profil bölümü ekle → Önerilen → Kurs ekle” yolunu izle. Kurs adını girip Kaydet’e bas.",
 "s354": "Paylaştım, kursu ekle",
 "s355": "Şimdi değil",
 "s356": "Başarı sertifikan",
 "s357": "Bu sertifika, katılımcının Bilgi Güvenliği Farkındalık Eğitimi sınavını başarıyla tamamladığını gösterir. Akredite personel belgelendirmesi bu eğitimin kapsamı dışındadır.",
 "s358": "Sertifikadaki QR kodu okutabilir veya",
 "s359": "doğrulama kaydını açabilirsin",
 "s360": "LinkedIn seçenekleri",
 "s361": "PNG indir",
 "s362": "Sertifika kaydını yeniden dene",
 "s363": "Yeni katılımcıyla başla",
 "s364": "Cevap incelemesi",
 "s365": "Yeniden dene",
 "s366": "Eğitmen · Aykan İnal",
 "s367": "Sertifika doğrulama · Aykan İnal",
 "s368": "Sertifika doğrulama",
 "s369": "Sertifikadaki numarayı girerek kaydı sorgulayabilirsiniz.",
 "s370": "Sertifika numarası",
 "s371": "Doğrula",
 "s372": "Kaydı sorgulamak için tarayıcınızda JavaScript’i etkinleştirin.",
 "s373": "Sertifika doğrulandı",
 "s374": "Aşağıdaki kayıtlı bilgileri elinizdeki sertifika ile karşılaştırın.",
 "s375": "Eğitim",
 "s376": "Eğitmen",
 "s377": "Sertifika veriliş tarihi",
 "s378": "Sınav sonucu",
 "s379": "Eğitime dön",
 "s380": "İş bilgisayarına girdiğinde bazı uygulamalar seni otomatik tanır. Teams bu yüzden yeniden parola sormayabilir.",
 "s381": "Sen giriş yapmıyorsan başka biri hesabını açmaya çalışıyor olabilir. İsteği reddet ve teknik desteğe bildir.",
 "s382": "E-postayı yazan kişi imzayı da telefon numarasını da değiştirebilir. Önceden bildiğin numarayı bu yüzden ara.",
 "s383": "Herkes tanıdık bir ad veya logo kullanabilir. Kontrol vermeden önce kendi teknik destek ekibini ara.",
 "s384": "Ece dosyayı sadece okuyacak. Kendi adresini seçip okuma izni vermen yeterli.",
 "s385": "Dosya ortak klasördeyse sen yokken de ekip aynı listeyi güncelleyebilir.",
 "s386": "Arkadaşın kendi hesabıyla çalışırsa senin parolana ihtiyacı olmaz. Ona sadece işi için gereken izni ver.",
 "s387": "Girişi reddetsen de siteye yazdığın parola başkasının eline geçmiş olabilir. Teknik desteğe haber ver ve parolanı değiştir.",
 "s388": "Ekranı kilitleyince yanından geçen biri açık dosyalarını kullanamaz. Döndüğünde işine devam edebilirsin.",
 "s389": "Sayıyı kendi açtığın giriş ekranından oku. Başkasının gönderdiği sayıyı girersen onun girişini onaylayabilirsin.",
 "s390": "PIN senin bilgisayarın ve hesabın içindir. Arkadaşın kendi hesabı için destek istemeli.",
 "s391": "Sunum penceresini seçersen diğer açık dosyaların ekrana gelmez.",
 "s392": "Yanlış kişiyi dosyanın paylaşım ayarlarından çıkar. Ona yolladığın mesajı silmek erişimini kaldırmaz.",
 "s393": "Klasörün adı “İK” olsa bile başka kişiler açabilir. Dosyayı eklemeden önce kimlerin erişebildiğini kontrol et.",
 "s394": "Her hesapta farklı parola kullanırsan bir parolanı öğrenen kişi öteki hesaplarına aynı parolayla giremez.",
 "s395": "Bir hesabı kullanabilmen, ona başkasını ekleyebileceğin anlamına gelmez. Yetkili kişiden veya teknik destekten yardım iste.",
 "s396": "Paylaşımı durdurduğunda toplantıdaki kişiler parolalarını göremez.",
 "s397": "Korkutan bir mesaj acele ettirebilir. Hesabını kontrol etmek için her zamanki adresi kendin aç.",
 "s398": "Desteğe neyi, hangi hesapta, ne zaman onayladığını anlat. Parolanı veya doğrulama kodunu paylaşma.",
 "s399": "Tek bağlantı gönderirsen herkes aynı dosyayı açar. Kimin düzenleyebildiğini de kontrol et.",
 "s400": "Oltalama",
 "s401": "Gerçekten paket bekliyor olsan bile mesaj sahte olabilir. Ücreti kargo şirketinin kendi uygulamasından kontrol et.",
 "s402": "Fiziksel güvenlik",
 "s403": "Erken haber verirsen teknik destek cihazı ve hesabını korumak için daha çabuk harekete geçebilir.",
 "s404": "Yazıcıda kalan kâğıdı oradan geçen herkes okuyabilir. Çıkan sayfaların hepsini yanında götür.",
 "s405": "Veri koruma",
 "s406": "Listeyi yüklediğinde müşteri bilgilerini o araçla paylaşmış olursun. Önce iş yerinin hangi araca izin verdiğini öğren.",
 "s407": "Cihaz güvenliği",
 "s408": "Üzerindeki etiket, belleğin güvenli olduğunu göstermez. Bulduğun belleği takmadan teslim et.",
 "s409": "Uzaktan çalışma",
 "s410": "Kulaklıkla müşterinin sesini sadece sen duyarsın. Yan masadakiler senin söylediklerini yine duyabilir.",
 "s411": "Fotoğrafı gören kişi arka plandaki yazıları da okuyabilir. Paylaşmadan önce ekranı ve masayı kontrol et.",
 "s412": "Web sayfasındaki uyarıyı herkes hazırlayabilir. Gerçek güncellemeyi tarayıcının kendi menüsünden kontrol et.",
 "s413": "QR kod seni herhangi bir siteye götürebilir. Programı almak için iş parolanı vermeden düzenleyene sor.",
 "s414": "Kişisel hesabına yolladığın kopyayı iş yeri artık yönetemez. İş hesabından açmak için yardım iste.",
 "s415": "Siontek Bilgi Teknolojileri Ltd. Şti.",
 "s416": "Sertifikayı veren:",
 "s417": "Eğitmen:",
 "s418": "Bilgi Güvenliği Farkındalık Eğitimi",
 "s419": "modüllük",
 "s420": "tarafından hazırlanan",
 "s421": "’nin değerlendirme sınavını",
 "s422": "tarihinde başarıyla tamamlayarak bu sertifikayı almaya hak kazandınız.",
 "s423": "Sizi tebrik eder, gelişim yolculuğunuzda başarılar dileriz.",
 "s424": "Tebrikler, sınavı geçtin!",
 "s425": "Sertifika için başarı barajına ulaşamadın.",
 "s426": "doğru · Başarı barajı %80 (",
 "s427": "doğru).",
 "s428": "Konulara göre doğru yanıt sayıları",
 "s429": "yanlış ·",
 "s430": "boş. Aşağıda her soru için doğru yanıtı ve nedenini bulabilirsin.",
 "s431": "Tüm soruları doğru yanıtladın.",
 "s432": "Cevabın:",
 "s433": "Boş bırakıldı",
 "s434": "Doğru cevap:",
 "s435": "İlgili eğitimi aç",
 "s436": "Sertifikayı doğrulamak için",
 "s437": "SERTİFİKAYI VEREN",
 "s438": "Sınav sonucu  ·",
 "s439": "Sınav yanıtların kontrol ediliyor ve sertifika kaydın oluşturuluyor…",
 "s440": "Kayıt hizmeti başarı barajını doğrulayamadı.",
 "s441": "Sertifika kaydı şu anda oluşturulamadı.",
 "s442": "Kayıt bilgileri sınav sonucuyla eşleşmedi.",
 "s443": "Kayıt",
 "s444": "Sertifika kaydına ulaşılamadı.",
 "s445": "Yanıtların bu sekmede saklanıyor. Yeniden deneyebilirsin.",
 "s446": "Başarı Sertifikası. Sayın",
 "s447": ". Eğitmen:",
 "s448": "(A. İ. parafı).",
 "s449": "doğru. Sertifika numarası:",
 "s450": "PDF hazırlanamadı. Yazdır düğmesinden “PDF olarak kaydet”i seçebilirsin.",
 "s451": "Görsel oluşturulamadı. Sayfayı güncel bir tarayıcıda yeniden aç.",
 "s452": "Sertifika görseli hazırlanıyor…",
 "s453": "Sertifika görseli yüklenemedi. Lütfen sayfayı yenile.",
 "s454": "cevaplandı ·",
 "s455": "soru kaldı",
 "s456": "⚑ İşareti kaldır",
 "s457": ", yanıtlandı",
 "s458": ", boş",
 "s459": ", işaretli",
 "s460": "Ana içeriğe geç",
 "s461": "Lütfen adını ve soyadını birlikte yaz.",
 "s462": "modül tamamlandı.",
 "s463": "Doğru yanıt. Modülü tamamladın.",
 "s464": "✓ Tamamlandı",
 "s465": "Senaryoyu gözden geçirip yeniden dene.",
 "s466": "soruyu boş bıraktın. Bitirirsen bu sorulardan puan alamayacaksın.",
 "s467": "Sertifikayı",
 "s468": "kapsamında sınavı",
 "s469": "doğruyla tamamladım.",
 "s470": "Belge değişti.",
 "s471": "Görsel hazırlanamadı.",
 "s472": "Paylaşım bağlantısı oluşturulamadı.",
 "s473": "Geçersiz paylaşım bağlantısı.",
 "s474": "Sertifika görseli paylaşım için hazırlanıyor…",
 "s475": "Sertifikayı profiline eklemek için LinkedIn formunda Kaydet’i seç.",
 "s476": "Sertifika bağlantısı hazır.",
 "s477": "Paylaşım penceresi kapatıldı.",
 "s478": "LinkedIn’de gönderini yayımladıktan sonra bu sayfaya dönebilirsin.",
 "s479": "Görselli bağlantı hazırlanamadı. Yeniden deneyebilir veya sertifikanın altındaki PNG indir bağlantısını kullanabilirsin.",
 "s480": "Dosya cihazın paylaşım menüsüne iletildi. Instagram açıklaması:",
 "s481": "Sertifika indiriliyor. Instagram gönderine bu PNG’yi ekleyebilirsin.",
 "s482": "Instagram’da açılan gönderiye indirilen sertifika PNG’sini ekle.",
 "s483": "Açıklama metni panoya kopyalandı.",
 "s484": "Açıklama:",
 "s485": "Yeni katılımcıya geçmeden önce sertifikanı indirdin mi? Devam edersen bu sekmedeki sonuç temizlenecek.",
 "s486": "Sertifika kaydı sorgulanıyor…",
 "s487": "Bu numara için doğrulama kaydı bulunamadı. Numarayı kontrol edin. QR uygulamasından önce verilen sertifikalar kayıtlı olmayabilir.",
 "s488": "Kayıt bulundu.",
 "s489": "Doğrulama hizmetine şu anda ulaşılamıyor. Bağlantınızı kontrol edip Doğrula düğmesine tekrar basın.",
 "course": "Bilgi Güvenliği Farkındalık Eğitimi",
 "certTitle": "Başarı Sertifikası",
 "certID": "Sertifika numarası",
 "certDear": "Sayın",
 "trainer": "Eğitmen",
 "dateLabel": "Veriliş tarihi",
 "scan1": "Sertifikayı doğrulamak için",
 "scan2": "QR kodu okutun.",
 "statement1": "Aykan İnal tarafından hazırlanan {n} modüllük",
 "statement2": "Bilgi Güvenliği Farkındalık Eğitimi’nin değerlendirme sınavını",
 "statement3": "{date} tarihinde başarıyla tamamlayarak bu sertifikayı almaya hak kazandınız.",
 "statement4": "Sizi tebrik eder, gelişim yolculuğunuzda başarılar dileriz.",
 "resultLine": "{total} soruda {score} doğru, {wrong} yanlış, {blank} boş. Başarı barajı %80 ({pass} doğru).",
 "reviewLine": "Yanlış: {wrong} · Boş: {blank}. Doğru yanıtları ve açıklamaları aşağıda bulabilirsin.",
 "answeredLine": "Yanıtlanan soru sayısı: {count} · Kalan: {left}",
 "moduleLine": "{count} / {total} modül tamamlandı.",
 "positionLine": "Soru {i} / {total}",
 "jumpLine": "Soru {i}",
 "finishLine": "Boş bırakılan soru sayısı: {n}. Bu sorulardan puan alamayacaksın.",
 "captionLine": "Bilgi Güvenliği Farkındalık Eğitimi sınavını {score}/{total} doğruyla tamamladım.",
 "certScore": "Sınav sonucu",
 "saveAs": "Sertifikayı {format} olarak kaydet",
 "yourAnswer": "Cevabın",
 "rightAnswer": "Doğru cevap",
 "yourNumber": "Sertifika numaram",
 "issuer": "Sertifikayı veren",
 "greeting": "Merhaba,",
 "language": "Dil",
 "nativeNameHelp": "Sertifikada yer alacak adını gir.",
 "entry": "Eğitime başla"
};
  const sourceKeys = new Map(Object.entries(original).filter(([key]) => /^s\d+$/.test(key)).map(([key, value]) => [value, key]));
  const names = {tr:'Türkçe', en:'English', de:'Deutsch', az:'Azərbaycanca', ru:'Русский', 'zh-Hans':'简体中文'};
  const chooserTitles = {tr:'Dil seçimi', en:'Choose your language', de:'Sprache wählen', az:'Dil seçimi', ru:'Выберите язык', 'zh-Hans':'选择语言'};
  const failure = {tr:'Dil dosyası yüklenemedi. Tekrar seçin.',en:'The language file could not be loaded. Select a language to retry.',de:'Das Sprachpaket konnte nicht geladen werden. Bitte wählen Sie erneut.',az:'Dil faylı yüklənmədi. Yenidən seçin.',ru:'Не удалось загрузить язык. Выберите язык ещё раз.','zh-Hans':'语言文件未能加载。请重新选择语言。'};
  const url = new URL(location.href);
  const requested = url.searchParams.get('lang');
  const supports = lang => Object.hasOwn(names, lang);
  const storage = 'aykan-inal-course-language';
  function previous() {
    try { return localStorage.getItem(storage); } catch { return null; }
  }
  function remember(lang) {
    try { localStorage.setItem(storage,lang); } catch { /* The URL retains the choice. */ }
  }
  function browserPreference() {
    const language = (navigator.language || '').split('-')[0];
    return language === 'zh' ? 'zh-Hans' : supports(language) ? language : 'tr';
  }
  function change(lang) {
    const next = new URL(location.href);
    next.searchParams.set('lang',lang);
    remember(lang);
    if (next.href === location.href) location.reload();
    else location.assign(next.href);
  }
  function pick(preferred, required, message = '') {
    const dialog = document.getElementById('language-dialog');
    const title = dialog.querySelector('h1');
    const available = dialog.querySelector('.language-options');
    title.textContent = chooserTitles[preferred];
    title.lang = preferred;
    const subtitle = dialog.querySelector('.language-subtitle');
    subtitle.textContent = preferred === 'en' ? 'Dil seçimi' : 'Choose your language';
    subtitle.lang = preferred === 'en' ? 'tr' : 'en';
    const hint = dialog.querySelector('[role="status"]');
    hint.textContent = message;
    dialog.oncancel = event => { if(required) event.preventDefault(); };
    const close = dialog.querySelector('.language-close');
    close.setAttribute('aria-label',({tr:'Kapat',en:'Close',de:'Schließen',az:'Bağla',ru:'Закрыть','zh-Hans':'关闭'})[preferred]);
    close.hidden = required;
    dialog.querySelector('.language-close').onclick = () => dialog.close();
    available.replaceChildren();
    for (const [code,name] of Object.entries(names)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.lang = code;
      button.textContent = name;
      if (code === preferred) button.className = 'preferred';
      button.onclick = () => change(code);
      available.append(button);
    }
    if (!dialog.open) dialog.showModal();
    title.focus();
  }
  function translateMarkup(messages) {
    const text = node => {
      const value = node.nodeValue.trim(), key = sourceKeys.get(value);
      if (key) node.nodeValue = node.nodeValue.replace(value, () => messages[key]);
    };
    const walker = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{
      acceptNode: node => node.parentElement?.closest('script,style,svg,noscript,#language-dialog,#language-toggle')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    while (walker.nextNode()) text(walker.currentNode);
    for(const el of document.querySelectorAll('[title],[aria-label],[placeholder]')) {
      for (const attr of ['title','aria-label','placeholder']) {
        const key = sourceKeys.get(el.getAttribute(attr));
        if(key) el.setAttribute(attr,messages[key]);
      }
    }
    const titleKey = sourceKeys.get(document.title);
    if(titleKey) document.title = messages[titleKey];
    const desc = document.querySelector('meta[name=description]');
    if(desc) desc.content = messages.s005;
  }
  async function start(page) {
    const preferred = supports(previous()) ? previous() : browserPreference();
    let lang = supports(requested) ? requested : null;
    // Existing deep links and certificates issued before language selection are Turkish.
    if (!lang && page === 'verify') lang = 'tr';
    if (!lang && page === 'course') {
      let saved;
      try { saved = JSON.parse(sessionStorage.getItem('siontek-20-30min-v1:'+location.pathname)); } catch {}
      if (saved && ['exam','passed','failed'].includes(saved.phase)) lang = supports(saved.language) ? saved.language : 'tr';
    }
    if (!lang) { pick(preferred,true); return null; }
    let messages = original;
    if (lang !== 'tr') {
      try {
        const res = await fetch('./locale-'+lang+'.json?v=everyday-security-1');
        if (!res.ok) throw Error('language');
        messages = await res.json();
        if(Object.keys(original).some(key=>typeof messages[key]!=='string')) throw Error('language');
      } catch {
        pick(lang,true,failure[lang]); return null;
      }
      translateMarkup(messages);
    }
    document.documentElement.lang = lang;
    document.documentElement.removeAttribute('data-language-pending');
    const toggle = document.getElementById('language-toggle');
    toggle.lang = lang;
    toggle.textContent = names[lang] + ' ▾';
    toggle.setAttribute('aria-label',chooserTitles[lang]+' · '+names[lang]);
    toggle.onclick = () => pick(lang,false);
    function t(key, values = {}) {
      return messages[key].replace(/\{(\w+)\}/g,(match,token)=>Object.hasOwn(values,token)?String(values[token]):match);
    }
    function formatDate(value, certificate = false) {
      const date = new Date(value);
      const zone = {timeZone:'Europe/Istanbul'};
      // Some browsers return an ISO-style M11 placeholder for Azerbaijani months.
      if (lang==='az') {
        const months = ['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
        const fields = new Intl.DateTimeFormat('en-GB',{...zone,day:'numeric',month:'numeric',year:'numeric'}).formatToParts(date);
        const parts = Object.fromEntries(fields.map(({type,value})=>[type,value]));
        return Number(parts.day)+' '+months[Number(parts.month)-1]+' '+parts.year;
      }
      if (lang==='tr' && certificate)
        return new Intl.DateTimeFormat('en-GB',{...zone,day:'2-digit',month:'2-digit',year:'numeric'}).format(date);
      return new Intl.DateTimeFormat(lang,{...zone,day:'numeric',month:'long',year:'numeric'}).format(date);
    }
    return {lang,t,formatDate};
  }
  return {start};
})();
