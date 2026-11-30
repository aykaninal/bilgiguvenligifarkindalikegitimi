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
 "s005": "Uzaktan çalışma ortamında hesaplarınızı, cihazlarınızı ve paylaştığınız dosyaları nasıl koruyacağınızı 15 kısa modülde öğrenebilirsiniz. Başlamak için bir konu seçin.",
 "s006": "Eğitim ilerlemen",
 "s007": "0 / 15 modül tamamlandı.",
 "s008": "Windows Hello",
 "s009": "İş bilgisayarını açarken",
 "s010": "Sabah şirket bilgisayarını açtın. Windows ekranında iş hesabın görünüyor. PIN’ini girdikten sonra Teams de açıldı.",
 "s011": "Windows oturumunu kendi iş hesabınla aç. Windows Hello PIN’i o cihazdaki oturum açma anahtarını kullanmanı sağlar. Kurumun ayarlarına bağlı olarak Teams ve diğer Microsoft 365 uygulamaları seni yeniden parola veya telefon onayı istemeden tanıyabilir.",
 "s012": "Evde de masadan kalkarken Windows tuşu + L ile ekranını kilitle. PIN’ini destek görüşmesinde, sohbette veya e-postada kimseye verme.",
 "s013": "Microsoft · Windows Hello",
 "s014": "Ortak yazıcıda hassas çıktıları hemen al. Tarayıcı güncellemelerini tarayıcının menüsünden veya kurumun yazılım merkezinden kontrol et.",
 "s015": "Evde masandan kalktığında açık oturumu nasıl korursun?",
 "s016": "Windows tuşu + L ile kilitlerim.",
 "s017": "Yalnızca monitörü kapatırım.",
 "s018": "Yanıtı kontrol et",
 "s019": "Microsoft Authenticator",
 "s020": "Telefona onay isteği geldiğinde",
 "s021": "Microsoft 365’i kendin açtın. Oturum açma ekranında bir sayı, telefonunda da Authenticator bildirimi göründü.",
 "s022": "Çok faktörlü kimlik doğrulama (MFA) istendiğinde, işlemi o anda senin başlattığını ve hesap bilgisini kontrol et. Sayı eşleştirme isteniyorsa kendi giriş ekranında gördüğün sayıyı Authenticator’a gir.",
 "s023": "Giriş başlatmadığın halde bildirim gelirse isteği reddet ve BT’ye bildir. Sana mesajla gönderilen bir sayıyı girme ve doğrulama kodunu paylaşma.",
 "s024": "Microsoft · Authenticator’da sayı eşleştirme",
 "s025": "Giriş yapmadığın sırada doğrulama bildirimi geldi. Ne yaparsın?",
 "s026": "Onaylayıp sonra BT’ye sorarım.",
 "s027": "Reddeder ve bilinen BT kanalına bildiririm.",
 "s028": "Outlook",
 "s029": "Gelen kutusundaki acil talep",
 "s030": "Bir tedarikçi, bugün yapılacak ödeme için yeni bir IBAN gönderdi. E-postanın altında tanıdığın kişinin imzası var.",
 "s031": "Ödemeyi beklet. Tedarikçiye, daha önce doğrulanmış telefon numarasından ulaş. E-postadaki yeni numarayı aramak veya aynı yazışmaya yanıt vermek talebin gerçekliğini doğrulamaz.",
 "s032": "Şüpheli iletiyi şirketinin bildirim süreciyle BT’ye ilet. Outlook’ta kimlik avı bildirme seçeneği açıksa onu kullanabilirsin.",
 "s033": "Microsoft · Kimlik avından korunma",
 "s034": "Kargo SMS’i veya QR kod iş hesabıyla giriş ya da ödeme istiyorsa, bağlantıdaki bilgileri kullanmadan resmi uygulamadan veya bilinen iletişim kanalından doğrula.",
 "s035": "Tedarikçinin IBAN değişikliğini hangi numaradan teyit edersin?",
 "s036": "Yeni e-postanın imzasındaki numaradan.",
 "s037": "Daha önce doğrulanmış kayıtlı numaradan.",
 "s038": "Teams",
 "s039": "Uzaktan destek isteyen kişi",
 "s040": "“BT Destek” adlı bir kişi Teams’ten yazdı. Kameranı düzeltmek için hemen aramaya katılmanı ve ekran kontrolünü vermeni istiyor. Sen destek kaydı açmadın.",
 "s041": "İsteği beklet. Şirketin bilinen destek portalını kendin aç veya rehberindeki BT numarasını ara. Talep ve kişi doğrulanana kadar bağlantıyı açma, ekranını paylaşma ve uzaktan kontrol verme.",
 "s042": "Doğrulanmış bir toplantıda yalnızca sunumu göstereceksen paylaşım menüsünden sunum penceresini seç. Şifre kasanı açman gerekirse önce paylaşımı durdur.",
 "s043": "Microsoft · Teams’te şüpheli sohbetler",
 "s044": "Kamusal alanlarda kulaklık taksan da söylediklerin duyulabilir. Gizli görüşmeleri özel bir yerde yap. Çalışma ortamının bir fotoğrafını paylaşmadan önce ekrandaki bilgileri kontrol et.",
 "s045": "Sunum yaparken müşterinin sadece sunumu görmesi için neyi paylaşırsın?",
 "s046": "Sunum penceresini.",
 "s047": "Masaüstünün tamamını.",
 "s048": "OneDrive",
 "s049": "Taslağı bir kişiyle paylaşırken",
 "s050": "Şirket OneDrive’ında hazırladığın teklif taslağını yalnızca Ece okuyacak. Adres defterinde aynı isimli iki kişi var.",
 "s051": "İş hesabındaki dosyanın paylaşım ayarlarını aç. Bağlantıyı belirli kişilerle sınırla, Ece’nin kurumsal adresini kontrol et ve görüntüleme izni ver. Göndermeden önce mevcut erişimleri de gözden geçir.",
 "s052": "Yanlış kişiye erişim verdiysen dosyadaki erişim ayarlarını hemen kontrol et. Yetkin varsa ilgili erişimi kaldır ve özellikle hassas bilgi söz konusuysa BT’ye bildir. Sohbet mesajını silmek dosya iznini kaldırmaz.",
 "s053": "Microsoft · Paylaşımı ve erişimi yönetme",
 "s054": "Müşteri verisini bir yapay zekâ aracında işlemeden önce o aracın bu veri türü için kurumca onaylandığını kontrol et.",
 "s055": "Bir kişi taslağı yalnızca okuyacak. Hangi izni seçersin?",
 "s056": "Alıcının doğrulanmış hesabı için görüntüleme.",
 "s057": "Kuruluşta bağlantıyı alan herkese düzenleme.",
 "s058": "SharePoint",
 "s059": "Ekibin ortak dosyasını güncellerken",
 "s060": "Haftalık vardiya çizelgesini ekip birlikte güncelliyor. Yarın izinlisin ve çalışma arkadaşların aynı dosyayla devam edecek.",
 "s061": "Çizelgeyi ilgili ekibin SharePoint belge kitaplığında tut. Teams’te ilgili kanalın dosyalar bölümünden de aynı belgeye ulaşabilirsiniz. Ekibe bağlantısını göndererek herkesin aynı dosyada çalışmasını sağla.",
 "s062": "Yayımlamadan önce site veya kanalın kimlere açık olduğunu kontrol et. Özel bir personel belgesi için yalnızca ilgili kişilerin erişebildiği alanı kullan.",
 "s063": "Microsoft · Teams, SharePoint ve OneDrive ile çalışma",
 "s064": "Evde bir dosyaya erişemediğinde şirketin onaylı cihazını ve erişim yöntemini kullan. Ekip belgesini kişisel posta veya bulut hesabına aktarmadan BT’den destek iste.",
 "s065": "Ekibin sen yokken de güncelleyeceği dosyayı nerede tutarsın?",
 "s066": "Kişisel masaüstümde.",
 "s067": "Uygun erişim izinleri olan ekip kitaplığında.",
 "s068": "Passbolt",
 "s069": "İş parolasını kullanırken ve paylaşırken",
 "s070": "Yeni bir iş uygulamasına hesap açıyorsun. Daha sonra bir ekip arkadaşın, ortak kullanılan tedarikçi portalına erişmesi gerektiğini söylüyor.",
 "s071": "Yeni hesap için Passbolt’ta o hizmete özel güçlü bir parola üret. Parolayı hizmette ayarladıktan sonra doğru adres ve kullanıcı adıyla şirket kasasına kaydet. Kaydı kullanırken uygulamanın adresini kontrol et.",
 "s072": "Kendi iş hesabının parolasını kendine sakla. Paylaşımı onaylı bir ekip hesabında kayıt sahibiysen Passbolt’tan yalnızca yetkili kişi veya gruba gereken izni ver. Yalnızca kullanacak biri için okuma izni yeterlidir. Paylaşma yetkin yoksa kayıt sahibinden erişim iste. Parolayı Teams’e, e-postaya veya destek kaydına yapıştırma.",
 "s073": "Passbolt · Kayıt paylaşımı ve izinler",
 "s074": "Bir arkadaşının ortak portal kaydına erişmesi gerekiyor. Hangi yolu kullanırsın?",
 "s075": "Parolayı Teams mesajına yapıştırırım.",
 "s076": "Yetkili kişiye Passbolt kaydında gereken erişimi veririm veya sahibinden isterim.",
 "s077": "BT destek",
 "s078": "Bir hata yaptıysan bildirirken",
 "s079": "Toplantı arasında açtığın sayfaya iş parolanı girdin. Ardından adresin her zaman kullandığın adresten farklı olduğunu fark ettin.",
 "s080": "Sayfayla etkileşimi kes. Şirketin bildiğin destek kanalından hemen BT’ye ulaş. Hangi iş hesabının etkilendiğini, yaklaşık saati, parolayı girdiğini ve varsa hangi onayı verdiğini söyle. Parolanı şirketin bilinen hesap yönetimi yolundan değiştir. BT ekibi etkin oturumları ve erişimleri de inceleyebilir.",
 "s081": "Örnek bildirim: “Saat 15.10 civarında Teams’ten gelen bir bağlantıya iş parolamı girdim. Authenticator isteğini reddettim.” Bildirime parolanı, PIN’ini veya tek kullanımlık kodunu yazma.",
 "s082": "Microsoft · Kimlik avı sonrasında yapılacaklar",
 "s083": "Kayıp iş cihazını, bulunmasını beklemeden BT’ye bildir. Kaynağı belirsiz USB belleği bilgisayara takmadan yetkili kişiye teslim et.",
 "s084": "BT’ye bir olay bildirirken hangi bilgileri eklersin?",
 "s085": "Olayın yaklaşık saati, ilgili iş hesabı ve yaptığım işlem.",
 "s086": "Parolam ve gelen tek kullanımlık doğrulama kodu.",
 "s087": "SMS ve QR kodları",
 "s088": "Telefonda bir bağlantı açarken",
 "s089": "Telefonuna “Paketin teslim edilemedi” mesajı geldi. Başka bir gün, katıldığın etkinliğin programını açan QR kod seni bir oturum açma sayfasına götürdü.",
 "s090": "Önce talebi düşün. Paket takibi ya da herkese açık bir program için senden hangi bilgiler isteniyor? Beklenmedik bir ödeme veya iş parolası talebi görürsen sayfayı kapat. Kargoyu zaten kullandığın uygulamadan, etkinlik programını organizatörün duyurduğu adresten kontrol et.",
 "s091": "QR kodun açacağı adresi önizle. Tanıdık bir logo veya adresin HTTPS ile başlaması, sayfayı kimin yönettiğini tek başına doğrulamaz.",
 "s092": "FTC · QR kodlarla gelen dolandırıcılık girişimleri",
 "s093": "Etkinlik afişindeki QR kod iş hesabınla giriş istiyor. Programı nasıl bulursun?",
 "s094": "Parolamı girdikten sonra adresi kontrol ederim.",
 "s095": "Organizatörün resmi duyurusundaki bağlantıyı kullanırım.",
 "s096": "Sayfada etkinliğin logosu varsa giriş yaparım.",
 "s097": "Kayıp cihaz ve USB bellek",
 "s098": "Sana ait bir cihaz kaybolduğunda veya bir bellek bulduğunda",
 "s099": "Trenden indikten sonra iş telefonunun yanında olmadığını fark ettin. Ofise vardığında ise toplantı masasının üzerinde sahipsiz bir USB bellek gördün.",
 "s100": "Kayıp iş cihazını fark ettiğin anda bilinen destek kanalından BT’ye bildir. Cihaz türünü, en son nerede ve ne zaman gördüğünü söyle. Kayıp eşya bürosuna da başvurabilirsin. Cihazın sonradan bulunursa aynı destek kaydını güncelle.",
 "s101": "Bulduğun belleği sahibini öğrenmek amacıyla bilgisayara takma. Bulunduğu yeri belirterek yetkili kişiye teslim et.",
 "s102": "NCSC · İş cihazlarını güvenli kullanma",
 "s103": "İş telefonun takside kalmış olabilir. Sürücüye ulaşmaya çalışırken ne yaparsın?",
 "s104": "Sürücü dönene kadar kurumla iletişime geçmem.",
 "s105": "Telefon kilitliyse ertesi günü beklerim.",
 "s106": "Kayıp cihazı hemen BT’ye bildirir, son gördüğüm yeri ve saati paylaşırım.",
 "s107": "Ortak çalışma alanları",
 "s108": "Ekranı, kâğıdı ve konuşmayı korurken",
 "s109": "Ortak ofiste bir çalışan listesi yazdırıyorsun. Yazıcı koridorun sonunda ve o sırada bir müşteri seni telefondan arıyor.",
 "s110": "Yazdırmayı cihazın başında başlat veya varsa kişisel kodla baskıyı serbest bırak. Sayfaları hemen al. Bilgisayarından ayrılırken ekranı kilitle. Dönüşte listenin ekranda oturduğun yerin arkasından okunup okunmadığına bak.",
 "s111": "Müşteri kişisel veya mali bilgileri görüşmek istiyorsa özel bir alana geç ya da görüşmeyi başka bir saate al. Kulaklığın olsa da çevredekiler senin söylediklerini duyabilir.",
 "s112": "NCSC · Ortak alanlarda iş cihazları",
 "s113": "Ortak masada otururken müşteri ödeme ayrıntılarını sordu. Nasıl yanıt verirsin?",
 "s114": "Özel bir alana geçince konuşmayı öneririm.",
 "s115": "Müşterinin adını söylemeden ödeme bilgilerini okurum.",
 "s116": "Kamerayı kapatıp aynı masada konuşurum.",
 "s117": "Yapay zekâ araçları",
 "s118": "İş belgesini bir araca yüklemeden önce",
 "s119": "Bir müşteri başvurusuna hızlıca cevap hazırlamak istiyorsun. Kullanacağın sohbet aracına başvuruyu olduğu gibi yapıştırmak işini kolaylaştıracak gibi görünüyor.",
 "s120": "Önce belgedeki adları, iletişim bilgilerini, müşteri numaralarını ve şirket içi ayrıntıları belirle. Kurumun bu araçta hangi bilgilerin kullanılmasına izin verdiğini kontrol et. Emin değilsen belgeyi yüklemeden sor.",
 "s121": "Yalnızca bir cevap taslağı istiyorsan gerçek kaydı paylaşmadan, uydurma bilgilerle benzer bir örnek yazabilirsin. Hazırlanan cevabı müşteriye göndermeden önce doğruluğunu kontrol et.",
 "s122": "ASD · Çevrim içi araçlarda bilgilerin korunması",
 "s123": "Yalnızca bir yanıt üslubu denemek istiyorsun. Hangi girdi uygundur?",
 "s124": "Adı silinmiş ama müşteri numarası görünen gerçek başvuru.",
 "s125": "Gerçek kişiye veya kuruma ait bilgi içermeyen örnek bir başvuru.",
 "s126": "Gerçek yazışmanın ekran görüntüsü.",
 "s127": "Sosyal medya",
 "s128": "Çalışma ortamından fotoğraf paylaşırken",
 "s129": "Ekibinle bir başarıyı kutluyorsun. Paylaşacağın fotoğrafta arka ekranda açık bir destek talebi, masada da ziyaretçi kartı görünüyor.",
 "s130": "Göndermeden önce fotoğrafı büyüt. Ekranları, beyaz tahtaları, kartları ve masadaki belgeleri kontrol et. Hassas içerik görünüyorsa kaldırıp temiz bir fotoğraf çek. Ekip arkadaşlarını veya şirket içi bilgileri paylaşırken ilgili izinleri gözet.",
 "s131": "Bir paylaşımın erişimini bağlantılarınla sınırlasan bile görüntü kaydedilebilir. Gönderiyi silsen bile başka kişilerde kayıtlı kopyalar kalabilir.",
 "s132": "ASD · Çevrim içi paylaşımlarda gizlilik",
 "s133": "Masa fotoğrafının köşesinde müşterinin adı okunuyor. En uygun seçim hangisi?",
 "s134": "Gönderiyi yalnızca yakın çevreme açmak.",
 "s135": "Fotoğrafın açıklamasında müşterinin adını anmamak.",
 "s136": "Belgeyi kaldırıp fotoğrafı yeniden çekmek ve yeni kareyi kontrol etmek.",
 "s137": "Yazılım güncellemeleri",
 "s138": "Gerçek güncelleme uyarısını ayırt ederken",
 "s139": "Bir haber sayfasını okurken tarayıcı logolu bir pencere açılıyor ve hemen bir kurulum dosyası indirmeni istiyor.",
 "s140": "Sayfadaki düğmeyi kullanmadan sekmeyi kapat. Tarayıcıyı kendi menüsünden kontrol et. Örneğin Edge’de Ayarlar ve diğer seçenekler → Yardım ve geri bildirim → Microsoft Edge hakkında yolunu açabilirsin. Yönetilen cihazlarda şirketinin belirlediği yazılım merkezini veya BT kanalını kullan.",
 "s141": "Dosyayı yanlışlıkla indirdiysen açma. Çalıştırdıysan neyi, ne zaman açtığını hemen BT’ye bildir. Kurulum sırasında güvenlik araçlarını kapatman istenirse işlemi durdur.",
 "s142": "Microsoft · Edge güncellemelerini kontrol etme",
 "s143": "İnternette gezinirken “Kuruluma devam etmek için korumayı kapat” mesajı çıktı. Ne yaparsın?",
 "s144": "İşlemi durdurur, güncelleme gereksinimini kurumun onaylı kanalından kontrol ederim.",
 "s145": "Korumayı yalnızca kurulum süresince kapatırım.",
 "s146": "Dosyayı ev bilgisayarımda çalıştırıp denerim.",
 "s147": "İş ve kişisel hesaplar",
 "s148": "Evden dosyalara erişirken",
 "s149": "Akşam bir raporu tamamlaman gerekiyor. Kişisel bilgisayarında rapor açılmıyor ve kendine e-postayla bir kopya göndermek aklına geliyor.",
 "s150": "Şirketin onayladığı cihazı, iş hesabını ve dosyanın bulunduğu ekip alanını kullan. İzin hatası görürsen belge sahibine veya BT’ye hangi dosyaya hangi iş için erişmen gerektiğini bildir. Bu sırada gereksiz kişisel bilgi göndermemeye dikkat et.",
 "s151": "Kişisel e-posta, mesajlaşma uygulaması veya bulut depolama yeni bir kopya oluşturur. Kurumsal belgedeki izin değişiklikleri böyle bir kopyaya otomatik uygulanmaz.",
 "s152": "Microsoft · OneDrive ve SharePoint paylaşım izinleri",
 "s153": "Ev bilgisayarında ekip bütçesini açamadın. Nasıl devam edersin?",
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
 "s175": "1. Bilgisayarına PIN ile girdin. Teams ek onay istemeden açıldı. Bu nasıl mümkün olur?",
 "s176": "Teams, hesabım yerine aynı kablosuz ağdaki birinin oturumunu kullanmıştır.",
 "s177": "PIN’im bütün Microsoft 365 uygulamalarında internet parolası olarak kullanılır.",
 "s178": "Kurumun ayarları, uygulamaların Windows’taki doğrulanmış iş oturumumu tanımasına izin verebilir.",
 "s179": "Teams açıldığına göre hesabımdaki MFA kapatılmıştır.",
 "s180": "2. Öğle molasındasın. Giriş başlatmadığın halde arka arkaya iki Authenticator bildirimi geldi. Ne yaparsın?",
 "s181": "Bildirimler kesilsin diye sonuncusunu onaylarım.",
 "s182": "Telefonun sesini kapatır, kimsenin erişemeyeceğini varsayarım.",
 "s183": "Ekip sohbetine sayıyı yazıp kime ait olduğunu sorarım.",
 "s184": "İsteği reddeder, olayı şirketin bilinen BT destek kanalına bildiririm.",
 "s185": "3. Tanıdık bir tedarikçinin imzasını taşıyan e-postada yeni ödeme bilgileri var. Nasıl teyit edersin?",
 "s186": "Tedarikçiyi önceden kayıtlı ve doğrulanmış telefon numarasından ararım.",
 "s187": "E-postanın sonundaki yeni cep numarasını ararım.",
 "s188": "Aynı e-postaya cevap verip bir kez daha onay isterim.",
 "s189": "Önce küçük bir tutar yollar, ödemenin ulaşıp ulaşmadığını sorarım.",
 "s190": "4. Teams’te kendisini BT çalışanı olarak tanıtan biri beklenmedik şekilde ekran kontrolü istiyor. İlk adımın ne olur?",
 "s191": "Kurum logosunu görürsem kontrolü veririm.",
 "s192": "Talebi şirketin bilinen destek kanalından bağımsız olarak doğrularım.",
 "s193": "Önce ekranımı paylaşır, kimliğini görüşme sırasında sorarım.",
 "s194": "Gönderen Teams üzerinden yazabildiğine göre talebi kabul ederim.",
 "s195": "5. Bir taslağı yalnızca Ece okuyacak. Dosya daha önce paylaşılmamış. Hangi ayarı seçersin?",
 "s196": "Bağlantıyı bilen herkes okuyabilir seçeneğini kullanıp bağlantıyı yalnızca Ece’ye yollarım.",
 "s197": "Kuruluşta bağlantıya sahip herkes görüntüleyebilir.",
 "s198": "Yalnızca Ece’nin hesabı düzenleyebilir.",
 "s199": "Ece’nin doğrulanmış iş adresi için görüntüleme izni veririm.",
 "s200": "6. Ekibin sen izindeyken de düzenleyeceği ortak çizelgeyi nerede tutarsın?",
 "s201": "İlgili ekibin SharePoint kitaplığında, ekip erişimini kontrol ederek.",
 "s202": "Kendi OneDrive’ımda tutup her gün bir kopyasını e-postayla göndererek.",
 "s203": "Dosyayı kişisel bulut hesabıma koyup ekibe oradan erişim veririm.",
 "s204": "Masaüstümde tutup değişiklik oldukça Teams sohbetine yükleyerek.",
 "s205": "7. Yetkili bir çalışma arkadaşın, ortak portal hesabını kullanacak. Passbolt kaydının sahibi sensin. Ne yaparsın?",
 "s206": "Parolayı Teams’ten yollar, giriş yaptıktan sonra mesajı silerim.",
 "s207": "Ekran görüntüsünü yalnızca bir kez görüntülenecek mesaj olarak yollarım.",
 "s208": "Passbolt’ta doğru kişiyi seçip yalnızca kullanması için okuma izni veririm.",
 "s209": "Kasada kayıtlı bütün ekip parolalarını içeren klasörü paylaşırım.",
 "s210": "8. Şüpheli bir sayfaya iş parolanı girdin. Ardından gelen MFA isteğini reddettin. Şimdi ne yaparsın?",
 "s211": "Bir sonraki girişte sorun çıkarsa destek kaydı açarım.",
 "s212": "MFA isteğini reddettiğim için başka bir işlem yapmam.",
 "s213": "Ekip sohbetinde parolamı paylaşarak kimin değiştirebileceğini sorarım.",
 "s214": "BT’ye hemen bildirir, parolamı şirketin bilinen hesap yönetimi yolundan değiştiririm.",
 "s215": "9. Bir kargo teslimi için masadan kalkıyorsun. Şirket bilgisayarındaki görüşme ve belgeler açık. Ne yaparsın?",
 "s216": "Teams durumumu “Dışarıda” yaparım.",
 "s217": "Ekranın parlaklığını azaltırım.",
 "s218": "Açık belgeleri küçültür, bilgisayarı oturum açık bırakırım.",
 "s219": "Windows tuşu + L ile oturumu kilitlerim.",
 "s220": "10. Kendin başlattığın girişte Authenticator bir sayı istiyor. Hangi sayıyı kullanırsın?",
 "s221": "Kendi oturum açma ekranımda gösterilen sayıyı.",
 "s222": "Teams’te destek görevlisinin gönderdiği sayıyı.",
 "s223": "Şirket bilgisayarımın PIN’ini.",
 "s224": "Doğrulama isteğinin geldiği saatin son iki rakamını.",
 "s225": "11. Bir çalışan aynı model bilgisayarda oturum açamadığını söylüyor ve senin Windows Hello PIN’ini istiyor. Ne yaparsın?",
 "s226": "Yalnızca telefonda söylerim.",
 "s227": "Kendi hesabı için BT desteğine yönlendiririm ve PIN’imi gizli tutarım.",
 "s228": "PIN’imi kullanabilmesi için bilgisayarımı ödünç veririm.",
 "s229": "Bir kereliğine denemesine izin veririm.",
 "s230": "12. Müşteri toplantısında yalnızca bir sunum göstereceksin. Hangi paylaşım seçeneğini kullanırsın?",
 "s231": "Sunumun açık olduğu pencereyi seçerim.",
 "s232": "Önce tüm ekranı paylaşır, açık pencereleri sunum sırasında kapatırım.",
 "s233": "Tüm masaüstünü paylaşırım.",
 "s234": "Bilgisayarımın kontrolünü katılımcılara veririm.",
 "s235": "13. Bir dosyaya yanlış çalışanın erişebildiğini fark ettin. İlk olarak ne yaparsın?",
 "s236": "Dosyayı kendi bilgisayarımda yeniden adlandırırım.",
 "s237": "Teams’teki gönderiyi silerim.",
 "s238": "Dosyanın adını değiştiririm.",
 "s239": "Dosyanın erişimini kontrol eder, yanlış izni kaldırır veya sahibinden kaldırmasını isterim.",
 "s240": "14. Sadece İK ekibinin görmesi gereken bir belgeyi yükleyeceksin. Önce neyi kontrol edersin?",
 "s241": "Belge adında “gizli” ifadesinin bulunup bulunmadığını.",
 "s242": "Kanalın adında “İK” yazıp yazmadığını.",
 "s243": "Seçtiğim alana hangi kişi ve grupların erişebildiğini.",
 "s244": "Dosya adının yeterince açıklayıcı olup olmadığını.",
 "s245": "15. Yeni bir iş uygulaması için hesap açarken parolayı nasıl oluşturursun?",
 "s246": "Başka bir iş parolamın sonuna yılı eklerim.",
 "s247": "Ekibin hatırladığı ortak bir kelime seçerim.",
 "s248": "Passbolt’ta bu hizmete özel güçlü bir parola üretir, hizmette ayarlayıp doğru kayda kaydederim.",
 "s249": "Aynı parolayı kullanır, farklı bir kullanıcı adı seçerim.",
 "s250": "16. Bir ekip parolasını Passbolt’ta okuyabiliyorsun. Yetkili yeni çalışan da erişim istedi. Kayıt üzerinde paylaşım yetkin yok. Ne yaparsın?",
 "s251": "Kayıt sahibinden yeni çalışana uygun izni vermesini isterim.",
 "s252": "Parolayı yeni bir kayıt olarak kopyalayıp paylaşırım.",
 "s253": "Parolayı özel sohbetten iletirim.",
 "s254": "Ekip klasörünün bağlantısını gönderip erişim denemesini isterim.",
 "s255": "17. Teams toplantısında tüm ekranın paylaşılırken Passbolt’tan bir parola alman gerekiyor. Önce ne yaparsın?",
 "s256": "Parolayı hızlıca kopyalarım.",
 "s257": "Ekran paylaşımını durdurur, ardından kasayı açarım.",
 "s258": "Toplantı mikrofonunu kapatırım.",
 "s259": "Toplantı kamerasını kapatıp kasayı açarım.",
 "s260": "18. “Hesabın kapanacak” diyen bir e-posta seni giriş bağlantısına yönlendiriyor. Ne yaparsın?",
 "s261": "Bağlantının açıldığı sayfada kurum logosunu ararım.",
 "s262": "İletideki bağlantıyı gizli pencerede açıp iş hesabımla giriş yaparım.",
 "s263": "E-postayı yanıtlayıp gerçek olup olmadığını sorarım.",
 "s264": "Şirketin bildiğim portalını kendim açar, şüpheli iletiyi bildiririm.",
 "s265": "19. Yanlışlıkla verdiğin bir oturum açma onayını BT’ye bildirirken hangi bilgi en yararlı olur?",
 "s266": "Yaklaşık saat, etkilenen iş hesabı ve onayladığım işlem.",
 "s267": "O sırada kullandığım parola ve Windows PIN’i.",
 "s268": "Passbolt kurtarma dosyam ve kişisel güvenlik sorularımın yanıtları.",
 "s269": "Bir sonraki Authenticator doğrulama kodu.",
 "s270": "20. Ekip arkadaşların aynı raporun farklı kopyalarını düzenlemeye başladı. Sonraki güncellemeleri nasıl toplarsın?",
 "s271": "Her gün tarih eklenmiş yeni bir kopya oluşturup sohbet grubuna gönderirim.",
 "s272": "Herkesten raporun yeni kopyasını e-postayla göndermesini isterim.",
 "s273": "Yetkileri uygun ortak SharePoint belgesinin bağlantısını paylaşırım.",
 "s274": "Raporu kişisel bulut hesabımdan herkese açarım.",
 "s275": "21. Telefonuna bir kargo SMS’i geldi. Paket bekliyorsun ama mesaj küçük bir ek ödeme istiyor. İlk ne yaparsın?",
 "s276": "Mesajdaki takip numarasını kullanıp aynı bağlantıdan ödeme yaparım.",
 "s277": "Tutar düşük olduğu için sanal kartımla öderim.",
 "s278": "Kargo şirketinin bildiğim uygulamasını veya sitesini kendim açıp gönderiyi kontrol ederim.",
 "s279": "SMS’i yanıtlayarak kart bilgilerimi nereye gireceğimi sorarım.",
 "s280": "22. Trenden indikten sonra iş bilgisayarının çantanda olmadığını fark ettin. İlk adımın ne olur?",
 "s281": "Kayıp eşya bürosundan haber gelene kadar beklerim.",
 "s282": "PIN olduğu için yalnızca ertesi gün yöneticime söylerim.",
 "s283": "Mesai sonunda sadece oturum parolamı değiştiririm.",
 "s284": "Durumu hemen BT’ye bildirir, cihazı en son nerede ve ne zaman gördüğümü söylerim.",
 "s285": "23. Ortak ofiste kişisel bilgiler içeren bir rapor yazdıracaksın. Çıktının başkasının eline geçmesini nasıl önlersin?",
 "s286": "Raporu yazıcının başındayken çıkarır ve tüm sayfaları hemen alırım.",
 "s287": "Raporu kuyruğa gönderip toplantıdan sonra alırım.",
 "s288": "Dosyaya “Gizli” adını verip çıktıyı yazıcıda bırakırım.",
 "s289": "Raporu ortak alandaki birinden benim yerime almasını isterim.",
 "s290": "24. Bir müşteri listesini özetlemen gerekiyor. Kullanmak istediğin yapay zekâ aracı bu veriler için şirketçe onaylanmamış. Ne yaparsın?",
 "s291": "Listeyi yükler, sonuç geldikten sonra sohbeti silerim.",
 "s292": "Listeyi yüklemeden bu iş için onaylanmış aracı veya yöntemi öğrenirim.",
 "s293": "Sadece müşteri adlarını siler, e-posta ve telefonları listede bırakırım.",
 "s294": "Kişisel hesabımdan giriş yaparak listeyi yüklerim.",
 "s295": "25. Toplantı odasında üzerinde “Sunum” yazan, kime ait olduğunu bilmediğin bir USB bellek buldun. Ne yaparsın?",
 "s296": "Sahibini bulmak için iş bilgisayarımda dosya adlarına bakarım.",
 "s297": "Önce ev bilgisayarımda açarım.",
 "s298": "Virüs koruması açık bir cihazda sunumu kontrol ederim.",
 "s299": "Herhangi bir cihaza takmadan BT’ye veya yetkili görevliye teslim ederim.",
 "s300": "26. Kafede çalışırken bir müşteri aradı. Sözleşme tutarını ve ödeme bilgilerini görüşmek istiyor. Ne yaparsın?",
 "s301": "Özel bir yere geçerim veya görüşmeyi uygun bir saate planlarım.",
 "s302": "Kulaklık takar, masamda aynı sesle konuşmaya devam ederim.",
 "s303": "Müşterinin adını söylemeden tüm ödeme ayrıntılarını okurum.",
 "s304": "Kamerayı kapatıp sözleşmedeki bilgileri sesli tekrarlarım.",
 "s305": "27. LinkedIn’de ev ofisinin fotoğrafını paylaşacaksın. Arkadaki ekranda bir destek kaydı açık. Nasıl ilerlersin?",
 "s306": "Görüntüyü yalnızca bağlantılarım görecek şekilde paylaşırım.",
 "s307": "Müşteri adını metinde anmadan fotoğrafı paylaşırım.",
 "s308": "Kaydı kapatıp fotoğrafı yeniden çeker, görünen bilgileri kontrol ederim.",
 "s309": "Fotoğrafın açıklamasına bilgilerin gizli olduğunu yazarım.",
 "s310": "28. Bir haber sitesinde “Tarayıcın eski, güncellemeyi indir” penceresi belirdi. Ne yaparsın?",
 "s311": "İndirilen dosyayı açıp yayıncı logosuna bakarım.",
 "s312": "Pencereyi kapatıp güncellemeyi tarayıcının kendi menüsünden veya şirketin yazılım merkezinden kontrol ederim.",
 "s313": "Dosyayı bir arkadaşıma gönderip önce onun denemesini isterim.",
 "s314": "Sayfayı yenilerim, bildirim tekrar çıkarsa indiririm.",
 "s315": "29. Bir etkinlikte programı görmek için QR kod okuttun. Açılan sayfa iş hesabının parolasını istiyor. Ne yaparsın?",
 "s316": "Etkinlikte dağıtıldığı için hesabımla giriş yaparım.",
 "s317": "Adres çubuğundaki kilidi görünce parolamı girerim.",
 "s318": "Gizli sekme açıp aynı sayfada oturum açarım.",
 "s319": "Bilgi girmeden sayfayı kapatır, programın adresini organizatörün resmi kanalından doğrularım.",
 "s320": "30. Evde rapora devam etmek istiyorsun, ancak kişisel bilgisayarından ekip dosyasına erişemiyorsun. Ne yaparsın?",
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
 "s380": "Windows Hello ile doğrulanan iş oturumun, kurumun ayarlarına bağlı olarak uygulamalarda da geçerli olabilir.",
 "s381": "Beklenmedik bir bildirimi onaylamak başka birinin girişine izin verebilir. İsteği reddet ve BT’ye bildir.",
 "s382": "Daha önce doğrulanmış bir numara, talebi e-postadan bağımsız bir yolla kontrol etmeni sağlar.",
 "s383": "Görünen ad ve logo, gönderenin kimliğini doğrulamaz. Kontrol vermeden önce bilinen destek kanalını kullan.",
 "s384": "Belirli alıcıyı seçmek erişimi sınırlar. Okuma işi için görüntüleme izni yeterlidir.",
 "s385": "Ekip kitaplığındaki tek dosya, üyelerin doğru izinlerle aynı kopya üzerinde çalışmasını sağlar.",
 "s386": "İlgili kaydı doğru kişiyle paylaşmak erişimi gerekli hesapla sınırlar. Parola sohbet geçmişine girmez.",
 "s387": "MFA isteğini reddetsen de parolan açığa çıkmış olabilir. Hızlı bildirim BT’nin hesap ve oturumları incelemesini sağlar.",
 "s388": "Ekranı kilitlemek, işlerini açık bırakırken oturumuna erişimi korur.",
 "s389": "Sayıyı kendi başlattığın giriş ekranından al. Beklenmedik istekleri reddet.",
 "s390": "PIN cihazına ve hesabına bağlıdır. Başka birinin oturum açma sorununu kendi hesabı üzerinden BT çözebilir.",
 "s391": "Pencere paylaşımı, ekrandaki diğer uygulamaların ve özel bilgilerin görünme riskini azaltır.",
 "s392": "Paylaşım izinleri dosya üzerinde yönetilir. Hassas bilgi açığa çıktıysa BT’ye de bildir.",
 "s393": "Bir alanın adı erişim kuralı değildir. Hedef konumun izinlerini ve üyelerini kontrol et.",
 "s394": "Her hizmete özgü parola, bir hesaptaki sızıntının diğer hesaplara etkisini sınırlar.",
 "s395": "Passbolt’ta kaydı paylaşma yetkisi sahibindedir. Erişimi kayıt sahibi üzerinden istemek mevcut izinleri korur.",
 "s396": "Paylaşımı durdurmak, kasadaki kayıtların ve hesap bilgilerinin toplantıda görünmesini önler.",
 "s397": "Şüpheli bağlantı yerine önceden bildiğin adresi kullan. Bildirim, BT’nin iletiyi incelemesini sağlar.",
 "s398": "Olayın zamanı ve yaptığın işlem incelemeyi kolaylaştırır. Gizli erişim bilgilerini destek kaydına ekleme.",
 "s399": "Ortak belge bağlantısı, ekibin aynı dosya üzerinde ve tanımlı izinlerle çalışmasını sağlar.",
 "s400": "Oltalama",
 "s401": "Paket bekliyor olmak mesajı doğrulamaz. Teslimat ve ücret bilgisini bağımsız bir kanaldan kontrol edebilirsin.",
 "s402": "Fiziksel güvenlik",
 "s403": "Erken bildirim BT’nin cihaz ve hesap için koruyucu işlem başlatmasını sağlar. Kayıp eşya başvurusunu da yapabilirsin.",
 "s404": "Ortak yazıcıdaki çıktı, dosyanın ekrandaki erişim izinlerinden yararlanmaz. Varsa kişisel kodla baskı seçeneğini kullanabilirsin.",
 "s405": "Veri koruma",
 "s406": "Bir dosyayı dış hizmete yüklemek içindeki bilgileri o hizmetle paylaşır. Aracın bu veri türü için kullanımına izin verilmiş olmalı.",
 "s407": "Cihaz güvenliği",
 "s408": "Etiket, belleğin kaynağını doğrulamaz. Sahibini bulmak için bile belleği kendin açman gerekmez.",
 "s409": "Uzaktan çalışma",
 "s410": "Kulaklık karşı tarafın sesini koruyabilir. Senin söylediklerini çevrendekiler yine duyabilir.",
 "s411": "Ekrandaki adlar, yazışmalar ve kayıt numaraları fotoğrafla birlikte paylaşılabilir. Gönderinin hedef kitlesi bu verilerin paylaşım iznini belirlemez.",
 "s412": "Bir web sayfası güncelleme uyarısını taklit edebilir. Tarayıcının yerleşik menüsü veya kurumun belirlediği kaynak üzerinden kontrol et.",
 "s413": "QR kod bir bağlantı açar. Şifreli bağlantı, sayfanın iş hesabını istemeye yetkili olduğunu göstermez.",
 "s414": "Kişisel posta veya buluta aktarılan kopyanın erişimi şirketin denetiminden çıkabilir. Sorunu onaylı erişim kanalı üzerinden çöz.",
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
  const names = {tr:'Türkçe', en:'English', de:'Deutsch', az:'Azərbaycan dili', ru:'Русский', 'zh-Hans':'简体中文'};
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
        const res = await fetch('./locale-'+lang+'.json?v=exam-result-2');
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
