(async () => {
    const locale = await CourseLanguage.start('course');
    if (!locale) return;
    const {lang,t,formatDate} = locale;
    document.getElementById('pass-fact').textContent = '24 / 30 (' + new Intl.NumberFormat(lang,{style:'percent'}).format(0.8) + ')';
    const questionBank = [
  {
    "name": "windows",
    "answer": "1",
    "topic": "Bilgisayar kilidi",
    "explanation": "İş bilgisayarına girdiğinde bazı uygulamalar seni otomatik tanır. Teams bu yüzden yeniden parola sormayabilir.",
    "lesson": "windows"
  },
  {
    "name": "mfa",
    "answer": "2",
    "topic": "Telefonda giriş onayı",
    "explanation": "Sen giriş yapmıyorsan başka biri hesabını açmaya çalışıyor olabilir. İsteği reddet ve teknik desteğe bildir.",
    "lesson": "mfa"
  },
  {
    "name": "outlook",
    "answer": "0",
    "topic": "Şüpheli e-postalar",
    "explanation": "E-postayı yazan kişi imzayı da telefon numarasını da değiştirebilir. Önceden bildiğin numarayı bu yüzden ara.",
    "lesson": "outlook"
  },
  {
    "name": "teams",
    "answer": "1",
    "topic": "Ekran paylaşımı",
    "explanation": "Herkes tanıdık bir ad veya logo kullanabilir. Kontrol vermeden önce kendi teknik destek ekibini ara.",
    "lesson": "teams"
  },
  {
    "name": "onedrive",
    "answer": "2",
    "topic": "Dosya gönderme",
    "explanation": "Ece dosyayı sadece okuyacak. Kendi adresini seçip okuma izni vermen yeterli.",
    "lesson": "onedrive"
  },
  {
    "name": "sharepoint",
    "answer": "0",
    "topic": "Ortak dosyalar",
    "explanation": "Dosya ortak klasördeyse sen yokken de ekip aynı listeyi güncelleyebilir.",
    "lesson": "sharepoint"
  },
  {
    "name": "passbolt",
    "answer": "1",
    "topic": "Parola güvenliği",
    "explanation": "Arkadaşın kendi hesabıyla çalışırsa senin parolana ihtiyacı olmaz. Ona sadece işi için gereken izni ver.",
    "lesson": "passbolt"
  },
  {
    "name": "bildirim",
    "answer": "2",
    "topic": "Teknik destek",
    "explanation": "Girişi reddetsen de siteye yazdığın parola başkasının eline geçmiş olabilir. Teknik desteğe haber ver ve parolanı değiştir.",
    "lesson": "bildirim"
  },
  {
    "name": "kilit",
    "answer": "2",
    "topic": "Bilgisayar kilidi",
    "lesson": "windows",
    "explanation": "Ekranı kilitleyince yanından geçen biri açık dosyalarını kullanamaz. Döndüğünde işine devam edebilirsin."
  },
  {
    "name": "eslestirme",
    "answer": "0",
    "topic": "Telefonda giriş onayı",
    "lesson": "mfa",
    "explanation": "Sayıyı kendi açtığın giriş ekranından oku. Başkasının gönderdiği sayıyı girersen onun girişini onaylayabilirsin."
  },
  {
    "name": "pin-paylasimi",
    "answer": "1",
    "topic": "Bilgisayar kilidi",
    "lesson": "windows",
    "explanation": "PIN senin bilgisayarın ve hesabın içindir. Arkadaşın kendi hesabı için destek istemeli."
  },
  {
    "name": "sunum",
    "answer": "0",
    "topic": "Ekran paylaşımı",
    "lesson": "teams",
    "explanation": "Sunum penceresini seçersen diğer açık dosyaların ekrana gelmez."
  },
  {
    "name": "yanlis-alici",
    "answer": "2",
    "topic": "Dosya gönderme",
    "lesson": "onedrive",
    "explanation": "Yanlış kişiyi dosyanın paylaşım ayarlarından çıkar. Ona yolladığın mesajı silmek erişimini kaldırmaz."
  },
  {
    "name": "kanal-uyeleri",
    "answer": "1",
    "topic": "Ortak dosyalar",
    "lesson": "sharepoint",
    "explanation": "Klasörün adı “İK” olsa bile başka kişiler açabilir. Dosyayı eklemeden önce kimlerin erişebildiğini kontrol et."
  },
  {
    "name": "yeni-parola",
    "answer": "2",
    "topic": "Parola güvenliği",
    "lesson": "passbolt",
    "explanation": "Her hesapta farklı parola kullanırsan bir parolanı öğrenen kişi öteki hesaplarına aynı parolayla giremez."
  },
  {
    "name": "okuma-izni",
    "answer": "0",
    "topic": "Parola güvenliği",
    "lesson": "passbolt",
    "explanation": "Bir hesabı kullanabilmen, ona başkasını ekleyebileceğin anlamına gelmez. Yetkili kişiden veya teknik destekten yardım iste."
  },
  {
    "name": "kasa-ekrani",
    "answer": "1",
    "topic": "Ekran paylaşımı",
    "lesson": "teams",
    "explanation": "Paylaşımı durdurduğunda toplantıdaki kişiler parolalarını göremez."
  },
  {
    "name": "iletisim",
    "answer": "2",
    "topic": "Şüpheli e-postalar",
    "lesson": "outlook",
    "explanation": "Korkutan bir mesaj acele ettirebilir. Hesabını kontrol etmek için her zamanki adresi kendin aç."
  },
  {
    "name": "olay-kaydi",
    "answer": "0",
    "topic": "Teknik destek",
    "lesson": "bildirim",
    "explanation": "Desteğe neyi, hangi hesapta, ne zaman onayladığını anlat. Parolanı veya doğrulama kodunu paylaşma."
  },
  {
    "name": "dosya-surumu",
    "answer": "1",
    "topic": "Ortak dosyalar",
    "lesson": "sharepoint",
    "explanation": "Tek bağlantı gönderirsen herkes aynı dosyayı açar. Kimin düzenleyebildiğini de kontrol et."
  },
  {
    "name": "kargo-sms",
    "answer": "2",
    "topic": "Oltalama",
    "lesson": "sms-qr",
    "explanation": "Gerçekten paket bekliyor olsan bile mesaj sahte olabilir. Ücreti kargo şirketinin kendi uygulamasından kontrol et."
  },
  {
    "name": "kayip-cihaz",
    "answer": "3",
    "topic": "Fiziksel güvenlik",
    "lesson": "cihaz-kayip",
    "explanation": "Erken haber verirsen teknik destek cihazı ve hesabını korumak için daha çabuk harekete geçebilir."
  },
  {
    "name": "ortak-yazici",
    "answer": "0",
    "topic": "Fiziksel güvenlik",
    "lesson": "ortak-ortam",
    "explanation": "Yazıcıda kalan kâğıdı oradan geçen herkes okuyabilir. Çıkan sayfaların hepsini yanında götür."
  },
  {
    "name": "yapay-zeka",
    "answer": "1",
    "topic": "Veri koruma",
    "lesson": "yapay-zeka",
    "explanation": "Listeyi yüklediğinde müşteri bilgilerini o araçla paylaşmış olursun. Önce iş yerinin hangi araca izin verdiğini öğren."
  },
  {
    "name": "usb-bellek",
    "answer": "3",
    "topic": "Cihaz güvenliği",
    "lesson": "cihaz-kayip",
    "explanation": "Üzerindeki etiket, belleğin güvenli olduğunu göstermez. Bulduğun belleği takmadan teslim et."
  },
  {
    "name": "kafe-gorusme",
    "answer": "0",
    "topic": "Uzaktan çalışma",
    "lesson": "ortak-ortam",
    "explanation": "Kulaklıkla müşterinin sesini sadece sen duyarsın. Yan masadakiler senin söylediklerini yine duyabilir."
  },
  {
    "name": "ekran-fotografi",
    "answer": "2",
    "topic": "Veri koruma",
    "lesson": "sosyal-medya",
    "explanation": "Fotoğrafı gören kişi arka plandaki yazıları da okuyabilir. Paylaşmadan önce ekranı ve masayı kontrol et."
  },
  {
    "name": "sahte-guncelleme",
    "answer": "1",
    "topic": "Cihaz güvenliği",
    "lesson": "guncelleme",
    "explanation": "Web sayfasındaki uyarıyı herkes hazırlayabilir. Gerçek güncellemeyi tarayıcının kendi menüsünden kontrol et."
  },
  {
    "name": "qr-menu",
    "answer": "3",
    "topic": "Oltalama",
    "lesson": "sms-qr",
    "explanation": "QR kod seni herhangi bir siteye götürebilir. Programı almak için iş parolanı vermeden düzenleyene sor."
  },
  {
    "name": "kisisel-posta",
    "answer": "2",
    "topic": "Veri koruma",
    "lesson": "is-ve-kisisel",
    "explanation": "Kişisel hesabına yolladığın kopyayı iş yeri artık yönetemez. İş hesabından açmak için yardım iste."
  }
];
    const topicKeys = ["s008", "s019", "s028", "s038", "s048", "s058", "s068", "s077", "s008", "s019", "s008", "s038", "s048", "s058", "s068", "s068", "s038", "s028", "s077", "s058", "s400", "s402", "s402", "s405", "s407", "s409", "s405", "s407", "s400", "s405"];
    const explanationKeys = ["s380", "s381", "s382", "s383", "s384", "s385", "s386", "s387", "s388", "s389", "s390", "s391", "s392", "s393", "s394", "s395", "s396", "s397", "s398", "s399", "s401", "s403", "s404", "s406", "s408", "s410", "s411", "s412", "s413", "s414"];
    questionBank.forEach((q,i) => { q.topic=t(topicKeys[i]); q.explanation=t(explanationKeys[i]); });
    let questions = questionBank;
    let passMark = 24;
    const duration = 45 * 60 * 1000;
    const storageKey = 'siontek-20-30min-v1:' + location.pathname;
    const byId = id => document.getElementById(id);
    const quiz = byId('quiz');
    const finishDialog = byId('finish-dialog');
    const allFields = Array.from(quiz.querySelectorAll('fieldset'));
    let fields = allFields;
    const instructor = 'Aykan İnal';
    const personalIssuer = {name:null, logo:null, website:'www.aykaninal.com.tr'};
    const companyIssuer = {name:'Siontek Bilgi Teknolojileri Ltd. Şti.', logo:byId('siontek-brand'), website:'www.siontek.io'};
    function issuerFor(isEmployee) {
      return isEmployee ? companyIssuer : personalIssuer;
    }
    function employeeOptionSelected() {
      const option = byId('siontek-employee');
      return !option.closest('label').hidden && option.checked;
    }
    const courseTitle = t('course');
    function certificateStatement(date, moduleCount) {
      if (lang==='tr' && moduleCount) {
        return [instructor+' tarafından hazırlanan '+moduleCount+' modüllük '+courseTitle+'’nin',
          'değerlendirme sınavını '+date+' tarihinde başarıyla tamamlayarak',
          'bu sertifikayı almaya hak kazandınız.'];
      }
      if (!moduleCount && lang==='tr') {
        return [instructor + ' ' + t('s420'),courseTitle + t('s421'),
          date + ' ' + t('s422')];
      }
      if (!moduleCount) return [courseTitle, t('certTitle'), t('dateLabel') + ' · ' + date];
      return [t('statement1',{n:moduleCount}),t('statement2'),t('statement3',{date})];
    }
    let attempt = null;
    let timer = null;
    let pdfObjectURL = null;
    let pngObjectURL = null;
    let draftURL = null;
    let shareCaption = '', photoCaption = '';
    let certificatePNG = null;
    let publicCard = null;
    const cardOrigin = 'https://aykaninal-sertifika-paylasim.aykaninal.chatgpt.site';
    function saveAttempt() {
      try { sessionStorage.setItem(storageKey, JSON.stringify(attempt)); }
      catch (error) { /* A session can also run in memory. */ }
    }
    function dateParts(date) {
      const format = new Intl.DateTimeFormat('en-GB', {
        timeZone:'Europe/Istanbul', year:'numeric', day:'2-digit', month:'2-digit',
        hour:'2-digit', minute:'2-digit', hour12:false
      });
      const parts = {};
      format.formatToParts(date).forEach(part => { parts[part.type] = part.value; });
      return parts.year + parts.day + parts.month + parts.hour + parts.minute;
    }
    const awardIdPattern = /^(?:(?:AYKN|[BCÇDFGĞHJKLMNPQRSŞTVWXYZ]{1,100})-)?\d{12}-[A-F0-9]{8}$/u;
    function issueAward(name) {
      const firstName = name.trim().split(/\s+/u)[0].normalize('NFC').toLocaleUpperCase('tr-TR');
      const prefix = firstName.normalize('NFD').replace(/[^BCDFGHJKLMNPQRSTVWXYZ]/g,'').slice(0,100);
      const now = new Date();
      const bytes = new Uint8Array(4);
      crypto.getRandomValues(bytes);
      const suffix = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase();
      return { id:[prefix,dateParts(now),suffix].filter(Boolean).join('-'), date:now.toISOString(), moduleCount:practiceForms.length };
    }
    function missedQuestions() {
      return questions.filter(q => attempt.answers[q.name] !== q.answer);
    }
    function showFeedback(missed) {
      const total = questions.length, score = total - missed.length;
      const blank = missed.filter(q => attempt.answers[q.name] === undefined).length;
      const wrong = missed.length - blank;
      const result = byId('result'), review = byId('review');
      const passed = score >= passMark;
      function element(tag, text, className) {
        const node = document.createElement(tag);
        node.textContent = text;
        if (className) node.className = className;
        return node;
      }
      const overview = element('div','','score-overview' + (passed ? '' : ' below-target'));
      const percent = element('span',new Intl.NumberFormat(lang,{style:'percent',maximumFractionDigits:0}).format(score/total),'score-percent');
      const message = element('div','');
      message.append(element('strong',passed ? t('s424') : t('s425')),
        element('p',t('resultLine',{score,total,wrong,blank,pass:passMark})));
      overview.append(percent,message);
      const topics = new Map();
      questions.forEach(q => {
        const counts = topics.get(q.topic) || {right:0,total:0};
        counts.total++;
        if (attempt.answers[q.name] === q.answer) counts.right++;
        topics.set(q.topic,counts);
      });
      const list = element('ul','','topic-scores');
      list.setAttribute('aria-label',t('s428'));
      topics.forEach((counts,topic) => list.append(element('li',topic + ' · ' + counts.right + '/' + counts.total)));
      result.textContent = '';
      result.append(overview,list);
      review.textContent = '';
      byId('review-summary').textContent = missed.length
        ? t('reviewLine',{wrong,blank})
        : t('s431');
      missed.forEach(q => {
        const field = fields[questions.indexOf(q)];
        const selected = attempt.answers[q.name];
        function optionText(value) {
          const label = field.querySelector('input[value="'+value+'"]').parentElement;
          return label.querySelector('.letter').textContent + ') ' + label.lastElementChild.textContent;
        }
        const item = element('article','',selected === undefined ? 'unanswered' : '');
        item.append(element('h3',field.querySelector('legend').textContent),
          element('p',t('yourAnswer') + ' · ' + (selected === undefined ? t('s433') : optionText(selected)),'selected-answer'),
          element('p',t('rightAnswer') + ' · ' + optionText(q.answer),'correct-answer'),
          element('p',q.explanation,'explanation'));
        const lesson = byId('konu-' + q.lesson);
        const link = element('a',t('s435'));
        link.href = '#' + lesson.id;
        link.addEventListener('click', event => {
          event.preventDefault();
          goTo('egitim');
          lesson.open = true;
          lesson.querySelector('summary').focus();
        });
        item.append(link);
        review.append(item);
      });
    }
    function certificateScore(award) {
      return award.registered ? award.score : questions.length - missedQuestions().length;
    }
    function certificateLookupURL(id) {
      const url = new URL('./dogrula.html',location.href);
      url.searchParams.set('id',id);
      url.searchParams.set('lang',lang);
      return url.href;
    }
    function drawVerificationQR(ctx,url) {
      const qr = qrcode(0,'M');
      qr.addData(url,'Byte');
      qr.make();
      const modules = qr.getModuleCount(), quiet = 4, side = 211;
      // Use the full print area at every QR density. Shared pixel edges keep
      // adjacent modules sharp, including in downsampled PDF previews.
      const grid = Array.from({length:modules+1}, (_,i) =>
        Math.round((quiet+i)*side/(modules+2*quiet)));
      ctx.save();
      ctx.setTransform(1,0,0,1,0,0);
      ctx.translate(1590,88);
      ctx.fillStyle = '#fff';
      ctx.fillRect(0,0,side,side);
      ctx.fillStyle = '#000';
      for(let row=0;row<modules;row++) {
        for(let col=0;col<modules;col++) {
          if(qr.isDark(row,col)) ctx.fillRect(grid[col],grid[row],
            grid[col+1]-grid[col],grid[row+1]-grid[row]);
        }
      }
      ctx.restore();
    }
    function certificateImage(name, score, id, statement, issuer, lookupURL) {
      const canvas = document.createElement('canvas');
      canvas.width = 2000;
      canvas.height = 1414;
      const ctx = canvas.getContext('2d');
      ctx.scale(2,2);
      const frame = byId('certificate-frame');
      const burgundy = '#720c2c', ink = '#262023', gold = '#ac812f';
      ctx.fillStyle = '#fefbf9';
      ctx.fillRect(0,0,1000,707);
      if (frame.complete && frame.naturalWidth) ctx.drawImage(frame,0,0,1000,707);
      else {
        ctx.strokeStyle = burgundy;
        ctx.strokeRect(14,14,972,679);
        ctx.strokeRect(22,22,956,663);
      }
      const serif = lang==='zh-Hans' ? '"Course Han","Songti SC",serif' :
        'Georgia,"Times New Roman","DejaVu Serif",serif';
      const display = lang==='ru' ? serif : '"Certificate Display",Georgia,"DejaVu Serif","Course Han",serif';
      const sans = lang==='ru' ? 'Arial,"DejaVu Sans",sans-serif' :
        '"Certificate Sans",Arial,"DejaVu Sans","Course Han","Microsoft YaHei",sans-serif';

      function label(value,x,y,size,family,style,color,maxWidth,align='center') {
        ctx.font = style+' '+size+'px '+family;
        const width = ctx.measureText(value).width;
        if (width>maxWidth) ctx.font = style+' '+size*maxWidth/width+'px '+family;
        ctx.textAlign = align;
        ctx.fillStyle = color;
        ctx.fillText(value,x,y);
        return ctx.measureText(value).width;
      }
      function rule(x1,x2,y,color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1,y);
        ctx.lineTo(x2,y);
        ctx.stroke();
      }
      function flanks(width,y,reach,gap) {
        const offset = width/2+gap;
        rule(500-offset-reach,500-offset,y,gold);
        rule(500+offset,500+offset+reach,y,gold);
      }
      function logoAt(x,y,maxWidth,maxHeight) {
        const logo = issuer.logo;
        if (!logo.complete || !logo.naturalWidth) return;
        const scale = Math.min(maxWidth/logo.naturalWidth,maxHeight/logo.naturalHeight);
        const w = logo.naturalWidth*scale, h = logo.naturalHeight*scale;
        ctx.drawImage(logo,x-w/2,y-h/2,w,h);
      }
      label(t('certID'),82,65,16,serif,'italic',ink,282,'left');
      label(id,82,86,14,sans,'400',ink,330,'left');
      if (lookupURL) {
        drawVerificationQR(ctx,lookupURL);
        label(t('scan1'),783,91,12,sans,'400',ink,155,'right');
        label(t('scan2'),783,108,12,sans,'400',ink,155,'right');
      }

      label(t('certTitle').toLocaleUpperCase(lang),500,222,64,display,'700',burgundy,816);
      const courseWidth = label(courseTitle,500,260,32,serif,'600',ink,710);
      flanks(courseWidth,250,50,19);
      const dearWidth = label(t('certDear'),500,314,20,serif,'italic',ink,390);
      flanks(dearWidth,308,95,23);

      const words = name.trim().split(/\s+/u);
      ctx.font = '700 56px '+display;
      if (ctx.measureText(name).width<=1270 || words.length<2) {
        label(name,500,376,56,display,'700',burgundy,834);
      } else {
        let split = 1, smallest = Infinity;
        for(let i=1;i<words.length;i++) {
          const width = Math.max(ctx.measureText(words.slice(0,i).join(' ')).width,
                                 ctx.measureText(words.slice(i).join(' ')).width);
          if(width<smallest) { smallest=width; split=i; }
        }
        label(words.slice(0,split).join(' '),500,354,27,display,'700',burgundy,834);
        label(words.slice(split).join(' '),500,384,27,display,'700',burgundy,834);
      }
      rule(278,722,398,burgundy);
      ctx.font = '400 21px '+serif;
      const widestLine = Math.max(...statement.map(line=>ctx.measureText(line).width));
      const bodySize = 21*Math.min(1,822/Math.max(1,widestLine));
      statement.forEach((line,index) => label(line,500,427+index*27,bodySize,serif,'400',ink,822));

      if (issuer.name) {
        label(t('issuer'),216,520,14,serif,'italic',ink,260);
        logoAt(216,551,164,38);
        label(issuer.name,216,588,15,serif,'600',ink,265);
        label(t('certScore')+' · '+score+'/'+questions.length,216,620,15,serif,'italic',ink,265);
      } else {
        label(t('certScore'),216,534,18,serif,'italic',ink,230);
        label(score+' / '+questions.length,216,574,29,display,'700',burgundy,230);
      }
      label(t('trainer'),782,534,18,serif,'italic',ink,220);
      label(instructor,782,574,29,display,'700',burgundy,248);
      label(issuer.website,500,689,16,sans,'400',burgundy,137);
      return canvas;
    }
    function certificatePDF(canvas) {
      // Embed the same certificate artwork in a single landscape A4 page.
      const encoded = canvas.toDataURL('image/jpeg',0.96).split(',')[1];
      const jpeg = Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
      const encoder = new TextEncoder();
      const parts = [];
      const offsets = [0];
      let size = 0;
      function append(value) {
        const bytes = typeof value === 'string' ? encoder.encode(value) : value;
        parts.push(bytes);
        size += bytes.byteLength;
      }
      function startObject(number) {
        offsets[number] = size;
        append(number + ' 0 obj\n');
      }
      append('%PDF-1.4\n');
      append(Uint8Array.of(37,226,227,207,211,10));
      startObject(1);
      append('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
      startObject(2);
      append('<< /Type /Pages /Count 1 /Kids [3 0 R] >>\nendobj\n');
      startObject(3);
      append('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 841.89 595.28] /Resources << /XObject << /Art 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');
      startObject(4);
      append('<< /Type /XObject /Subtype /Image /Width ' + canvas.width + ' /Height ' + canvas.height +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.length + ' >>\nstream\n');
      append(jpeg);
      append('\nendstream\nendobj\n');
      startObject(5);
      const width = 813.89;
      const height = width * canvas.height / canvas.width;
      const bottom = (595.28 - height) / 2;
      const draw = 'q\n' + width + ' 0 0 ' + height.toFixed(3) + ' 14 ' + bottom.toFixed(3) + ' cm\n/Art Do\nQ\n';
      append('<< /Length ' + draw.length + ' >>\nstream\n' + draw + 'endstream\nendobj\n');
      const crossReference = size;
      append('xref\n0 6\n0000000000 65535 f \n');
      offsets.slice(1).forEach(offset => append(String(offset).padStart(10,'0') + ' 00000 n \n'));
      append('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + crossReference + '\n%%EOF\n');
      return new Blob(parts,{type:'application/pdf'});
    }
    const recoveryText = {
      tr: ['Sınav sonucumu yedekle', 'Yedek dosyası adını ve yanıtlarını içerir. Sertifikanı daha sonra almak için dosyayı eğitim girişinde açabilirsin.', 'Yedeklenmiş sınav sonucunu aç', 'Dosya bu sınava ait geçerli bir başarı sonucu içermiyor.'],
      en: ['Back up my exam result', 'The backup contains your name and answers. Open it on the course start page to claim your certificate later.', 'Open a saved exam result', 'This file does not contain a valid passing result for this exam.'],
      de: ['Prüfungsergebnis sichern', 'Die Sicherung enthält deinen Namen und deine Antworten. Öffne sie später auf der Startseite des Kurses, um dein Zertifikat abzurufen.', 'Gesichertes Prüfungsergebnis öffnen', 'Diese Datei enthält kein gültiges bestandenes Ergebnis für diese Prüfung.'],
      az: ['İmtahan nəticəmin ehtiyat nüsxəsini saxla', 'Faylda adın və cavabların var. Sertifikatını sonra əldə etmək üçün faylı təlimin giriş səhifəsində aç.', 'Saxlanmış imtahan nəticəsini aç', 'Bu faylda imtahandan keçdiyini göstərən etibarlı nəticə yoxdur.'],
      ru: ['Сохранить копию результата', 'В файле будут ваше имя и ответы. Откройте его на начальной странице курса, чтобы получить сертификат позже.', 'Открыть сохранённый результат', 'В этом файле нет действительного результата об успешной сдаче экзамена.'],
      'zh-Hans': ['备份考试成绩', '备份文件包含你的姓名和答案。稍后可在课程首页打开该文件并领取证书。', '打开已备份的考试成绩', '此文件不包含本次考试的有效合格成绩。']
    };
    const [backupLabel, backupHelp, restoreLabel, invalidBackup] = recoveryText[lang];
    byId('backup-save').textContent = backupLabel;
    byId('backup-help').textContent = backupHelp;
    byId('backup-open').textContent = restoreLabel;
    byId('backup-open').addEventListener('click', () => byId('backup-file').click());
    function submission(current) {
      return {version:'bgf-30-v1', lang:current.language || 'tr', requestId:current.requestId, name:current.name, answers:current.answers};
    }
    byId('backup-save').addEventListener('click', () => {
      if (!attempt || attempt.phase!=='passed' || !attempt.requestId) return;
      const file = new Blob([JSON.stringify({...submission(attempt),isEmployee:attempt.isEmployee===true})], {type:'application/json'});
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'exam-result-' + attempt.requestId + '.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    });
    byId('backup-file').addEventListener('change', async event => {
      const file = event.target.files[0];
      event.target.value = '';
      if (!file || attempt) return;
      try {
        if (file.size>8192) throw Error();
        const data = JSON.parse(await file.text());
        if (attempt) return;
        if (data?.version!=='bgf-30-v1' || !Object.prototype.hasOwnProperty.call(recoveryText,data.lang) ||
            typeof data.name!=='string' || data.name.length>100 || !completeName(data.name) ||
            typeof data.requestId!=='string' || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/.test(data.requestId) ||
            !data.answers || Array.isArray(data.answers) || typeof data.answers!=='object' ||
            !Object.entries(data.answers).every(([key,value]) => questionBank.some(q=>q.name===key) && ['0','1','2','3'].includes(value)) ||
            questionBank.filter(q=>data.answers[q.name]===q.answer).length<24) throw Error();
        const restored = newAttempt(data.name, data.isEmployee===true);
        Object.assign(restored,{phase:'passed',language:data.lang,requestId:data.requestId,answers:data.answers});
        attempt = restored;
        saveAttempt();
        goTo('sonuc');
      } catch {
        byId('backup-error').textContent = invalidBackup;
      }
    });
    let registering = null;
    async function registerCertificate() {
      const current = attempt;
      if (!current?.requestId || current.award || registering===current) return;
      registering = current;
      byId('backup-actions').hidden = false;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25000);
      byId('certificate').hidden = false;
      byId('art').hidden = true;
      byId('retry-issue').hidden = true;
      byId('render-status').textContent = t('s439');
      try {
        const response = await fetch(new URL('/api/issue',cardOrigin), {
          method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
          body:JSON.stringify(submission(current))
        });
        if (!response.ok) throw Error(response.status===422 ? t('s440') : t('s441'));
        const award = await response.json();
        if (!awardIdPattern.test(award.id) || award.registered!==true || award.name!==current.name.normalize('NFC') ||
            !Number.isFinite(Date.parse(award.date)) || award.total!==questions.length || award.score!==questions.length-missedQuestions().length)
          throw Error(t('s442'));
        if (attempt!==current) return;
        current.award = award;
        saveAttempt();
        if (activePage()==='sonuc') presentCertificate();
      } catch (error) {
        if (attempt!==current) return;
        byId('render-status').textContent = ([t('s440'),t('s441'),t('s442')].includes(error.message) ? error.message : t('s444')) + ' ' + t('s445');
        byId('retry-issue').hidden = false;
      } finally {
        clearTimeout(timeout);
        if (registering===current) registering = null;
      }
    }
    byId('retry-issue').addEventListener('click',registerCertificate);
    function presentCertificate() {
      if (!attempt.award) { byId('certificate').hidden = false; registerCertificate(); return; }
      byId('backup-actions').hidden = true;
      const award = attempt.award;
      const lookupURL = award.registered ? certificateLookupURL(award.id) : '';
      const score = certificateScore(award);
      const date = formatDate(award.date,true);
      const issuer = issuerFor(attempt.isEmployee);
      const brand = issuer.logo;
      const frame = byId('certificate-frame');
      const cert = byId('certificate');
      const img = byId('art');
      function render() {
        if (!attempt || attempt.award !== award || cert.hidden || activePage() !== 'sonuc') return;
        try {
          const statement = certificateStatement(date, award.moduleCount);
          const canvas = certificateImage(attempt.name, score, award.id, statement, issuer, lookupURL);
          const url = canvas.toDataURL('image/png');
          img.src = url;
          img.hidden = false;
          if (lookupURL) {
            byId('verify-link').href = lookupURL;
            byId('verify-note').hidden = false;
          }
          img.alt = [t('certTitle'),attempt.name,statement.join(lang==='zh-Hans' ? '' : ' '),issuer.name,issuer.website,t('trainer')+' · '+instructor,
            t('certScore')+' · '+score+'/'+questions.length,t('certID')+' · '+award.id].filter(Boolean).join(' — ');
          const pngData = Uint8Array.from(atob(url.slice(url.indexOf(',')+1)), char => char.charCodeAt(0));
          const fileName = award.id + '.png';
          const pngBlob = new Blob([pngData],{type:'image/png'});
          certificatePNG = pngBlob;
          pngObjectURL = URL.createObjectURL(pngBlob);
          byId('png').href = pngObjectURL;
          byId('png').download = fileName;
          prepareShareLinks(issuer.name, score, award);
          byId('social').hidden = false;
          byId('public-share-note').hidden = false;
          byId('certificate-links').hidden = false;
          byId('print').disabled = false;
          try {
            pdfObjectURL = URL.createObjectURL(certificatePDF(canvas));
            setSaveLink(pdfObjectURL,award.id + '.pdf','PDF');
            byId('render-status').textContent = '';
          } catch (error) {
            setSaveLink(pngObjectURL,fileName,'PNG');
            byId('render-status').textContent = t('s450');
          }
        } catch (error) {
          byId('render-status').textContent = t('s451');
        }
      }
      resetSharing();
      byId('retry-issue').hidden = true;
      byId('print').disabled = true;
      cert.hidden = false;
      document.body.classList.add('has-certificate');
      byId('render-status').textContent = t('s452');
      const fonts = ['700 61px "Certificate Display"', '400 16px "Certificate Sans"', '600 16px "Certificate Sans"'];
      if (lang==='zh-Hans') fonts.push('400 16px "Course Han"');
      const sample = attempt.name+' '+t('certTitle')+t('statement2');
      const fontsReady = document.fonts ? Promise.all(fonts.map(font => document.fonts.load(font,sample).catch(() => []))) : Promise.resolve();
      const assets = [frame,brand].filter(Boolean).map(image => image.decode ? image.decode().catch(() => {}) : Promise.resolve());
      let assetTimeout;
      const limit = new Promise(resolve => { assetTimeout = setTimeout(resolve,8000); });
      Promise.race([Promise.all([...assets,fontsReady]),limit]).then(render).finally(() => clearTimeout(assetTimeout));

    }
    let jumpButtons = [];
    function configureExam(total) {
      const legacy = total === 20;
      questions = legacy ? questionBank.slice(0,20) : questionBank;
      passMark = legacy ? 16 : 24;
      fields = allFields.slice(0,questions.length);
      byId('meter').max = questions.length;
      byId('jumps').textContent = '';
      allFields.forEach((field,index) => {
        field.hidden = true;
        let letter = 0;
        field.querySelectorAll('label').forEach(label => {
          label.hidden = legacy && (index >= 20 || label.querySelector('input').value === '3');
          if (!label.hidden) label.querySelector('.letter').textContent = 'ABCD'[letter++];
        });
      });
      jumpButtons = questions.map((question,index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.addEventListener('click', () => move(index));
        byId('jumps').appendChild(button);
        return button;
      });
    }
    function updateQuestion() {
      const index = attempt.index;
      const count = Object.keys(attempt.answers).length;
      byId('position').textContent = t('positionLine',{i:index+1,total:questions.length});
      byId('category').textContent = questions[index].topic;
      byId('progress').textContent = t('answeredLine',{count,total:questions.length,left:questions.length-count});
      byId('meter').value = count;
      fields.forEach((field,i) => { field.hidden = i!==index; field.querySelectorAll('input').forEach(input => input.parentElement.classList.toggle('selected',input.checked)); });
      byId('prev').disabled = index===0;
      byId('next').disabled = index===questions.length-1;
      byId('mark').setAttribute('aria-pressed',String(attempt.flags.includes(index)));
      byId('mark').textContent = attempt.flags.includes(index) ? t('s456') : t('s326');
      jumpButtons.forEach((button,i) => {
        const answered = attempt.answers[questions[i].name] !== undefined;
        const flagged = attempt.flags.includes(i);
        button.textContent = String(i+1);
        button.classList.toggle('answered',answered);
        button.classList.toggle('flagged',flagged);
        button.setAttribute('aria-current',String(i===index));
        button.setAttribute('aria-label',t('jumpLine',{i:i+1}) + (answered ? t('s457') : t('s458')) + (flagged ? t('s459') : ''));
      });
    }
    function move(index) {
      if (!attempt || attempt.phase!=='exam' || tick()) return;
      attempt.index = Math.max(0,Math.min(questions.length-1,index));
      saveAttempt();
      updateQuestion();
      fields[attempt.index].querySelector('legend').focus();
    }
    function activePage() {
      const requested = location.hash.slice(1);
      if (!attempt) return requested==='egitim' ? 'egitim' : 'giris';
      if (attempt.phase==='exam') return 'sinav';
      if (requested==='egitim') return 'egitim';
      if (attempt.phase==='passed' || attempt.phase==='failed') {
        if (!requested || requested==='giris') return 'giris';
        return 'sonuc';
      }
      return requested==='giris' ? 'giris' : 'egitim';
    }
    function goTo(page) {
      if (location.hash!=='#'+page) history.pushState(null,'','#'+page);
      route();
    }
    function route() {
      const page = activePage();
      if (location.hash!=='#'+page) history.replaceState(null,'','#'+page);
      byId('backup-import').hidden = !!attempt || page!=='giris';
      byId('entry-page').hidden = page!=='giris' && page!=='egitim';
      byId('exam-page').hidden = page!=='sinav';
      byId('results-page').hidden = page!=='sonuc';
      byId('answer-review').hidden = page!=='sonuc';
      byId('course-offer').hidden = true;
      byId('certificate').hidden = true;
      byId('social').hidden = true;
      byId('public-share-note').hidden = true;
      document.body.classList.remove('has-certificate');
      document.body.classList.toggle('exam-open',page==='sinav');
      clearInterval(timer);
      const headings = {giris:'training-title',egitim:'training-title',sinav:'sinav',sonuc:'results-title'};
      const skip = document.querySelector('.skip');
      skip.href = '#'+headings[page];
      skip.onclick = event => { event.preventDefault(); byId(headings[page]).focus(); };
      skip.textContent = t('s460');
      if (page==='sinav') {
        if (tick()) return;
        timer = setInterval(tick,500);
        updateQuestion();

      } else if (page==='sonuc') {
        const missed = missedQuestions();
        showFeedback(missed);
        byId('result-person').textContent = attempt.name;
        byId('timeout-notice').hidden = !attempt.expired;
        byId('retry').hidden = attempt.phase!=='failed';
        if (attempt.phase==='passed') presentCertificate();
      } else if (attempt) {
        byId('full-name').value = page==='giris' && attempt.phase==='passed' ? '' : attempt.name;
        if (page==='giris') byId('time-consent').checked=false;
        byId('siontek-employee').checked = attempt.isEmployee;
      }
      if (page==='giris' || page==='egitim') {
        const reviewing = page==='egitim' && attempt && (attempt.phase==='passed' || attempt.phase==='failed');
        byId('back-to-result').hidden = !(attempt && ['passed','failed'].includes(attempt.phase));
        byId('start-form').hidden = !!reviewing;
        byId('mobile-entry-actions').hidden = !!reviewing;
        updateLearning();
        updateStartButton();
      }
      if(page!=='giris' || attempt) byId(headings[page]).focus();
      window.scrollTo(0,0);
      showCourseOffer(true);
    }
    function completeName(name) {
      return /\S+\s+\S+/u.test(name) || /^\p{Script=Han}{2,}$/u.test(name.trim());
    }
    function getName() {
      const input = byId('full-name');
      const name = input.value.trim().replace(/\s+/g,' ');
      input.setCustomValidity(completeName(name) ? '' : t('s461'));
      if (!input.reportValidity()) return '';
      return name;
    }
    function newAttempt(name, isEmployee) {
      return {name,isEmployee,language:lang,total:questions.length,phase:'learning',answers:{},flags:[],index:0,endsAt:0,expired:false,award:null};
    }
    function completeExam(expired) {
      if (!attempt || attempt.phase!=='exam') return;
      if (finishDialog.open) finishDialog.close();
      clearInterval(timer);
      attempt.expired = expired;
      const passed = questions.length - missedQuestions().length >= passMark;
      attempt.phase = passed ? 'passed' : 'failed';
      if (passed && !attempt.requestId) attempt.award = issueAward(attempt.name);
      saveAttempt();
      goTo('sonuc');
    }
    function tick() {
      if (!attempt || attempt.phase!=='exam') return false;
      const seconds = Math.max(0,Math.ceil((attempt.endsAt-Date.now())/1000));
      byId('clock').textContent = String(Math.floor(seconds/60)).padStart(2,'0') + ':' + String(seconds%60).padStart(2,'0');
      if (seconds>0) return false;
      completeExam(true);
      return true;
    }
    const practiceForms = Array.from(document.querySelectorAll('.practice'));
    const completedModules = new Set();
    const learningKey = storageKey + ':modules';
    function saveLearning() {
      try { sessionStorage.setItem(learningKey,JSON.stringify(Array.from(completedModules))); }
      catch (error) { /* In-memory progress still works. */ }
    }
    function restoreLearning() {
      try {
        const saved = JSON.parse(sessionStorage.getItem(learningKey));
        if (Array.isArray(saved)) practiceForms.forEach(form => {
          if (saved.includes(form.dataset.key)) completedModules.add(form.dataset.key);
        });
      } catch (error) { /* Start with an empty module list. */ }
    }
    function updateStartButton() {
      const name = byId('full-name').value.trim();
      byId('start-exam').disabled = !(completeName(name) && byId('time-consent').checked);
    }
    function updateLearning() {
      const count = completedModules.size;
      const total = practiceForms.length;
      byId('jump-learning').textContent = t(count === total ? 's493' : count ? 's492' : 's490');
      const progressText = t('moduleLine',{count,total});
      byId('learning-meter').max = total;
      byId('learning-meter').value = count;
      byId('learning-label').textContent = progressText;
      practiceForms.forEach(form => {
        const done = completedModules.has(form.dataset.key);
        form.querySelector('fieldset').disabled = done;
        form.querySelector('button').hidden = done;
        const summary = form.closest('details').querySelector('summary');
        let badge = summary.querySelector('.lesson-complete');
        if (done) {
          form.querySelector('input[value="' + form.dataset.answer + '"]').checked = true;
          form.querySelector('[role=status]').textContent = t('s463');
          if (!badge) {
            badge = document.createElement('span');
            badge.className = 'lesson-complete';
            badge.textContent = t('s464');
            summary.appendChild(badge);
          }
        } else if (badge) badge.remove();
      });
    }
    byId('jump-learning').addEventListener('click', () => {
      const next = practiceForms.find(form => !completedModules.has(form.dataset.key)) || practiceForms[0];
      const lesson = next.closest('details');
      lesson.open = true;
      const summary = lesson.querySelector('summary');
      summary.focus({preventScroll:true});
      summary.scrollIntoView({block:'start'});
    });
    byId('jump-intake').addEventListener('click', () => {
      byId('identity-title').focus({preventScroll:true});
      byId('intake').scrollIntoView({block:'start'});
    });
    practiceForms.forEach(form => {
      const feedback = form.querySelector('[role=status]');
      form.addEventListener('change', () => { feedback.textContent = ''; });
      form.addEventListener('submit',event => {
        event.preventDefault();
        if (completedModules.has(form.dataset.key)) return;
        const choice = form.querySelector('input:checked');
        if (!choice || choice.value !== form.dataset.answer) {
          feedback.textContent = t(choice?.dataset.hint || 's465');
          return;
        }
        completedModules.add(form.dataset.key);
        saveLearning();
        updateLearning();

      });
    });
    byId('full-name').addEventListener('input',e => { e.target.setCustomValidity(''); updateStartButton(); });
    byId('time-consent').addEventListener('change',updateStartButton);
    byId('back-to-result').addEventListener('click',() => goTo('sonuc'));
    byId('start-form').addEventListener('submit',event => {
      event.preventDefault();
      const name = getName();
      if (!name || !byId('time-consent').checked) return;
      configureExam(questionBank.length);
      attempt = newAttempt(name, employeeOptionSelected());
      attempt.requestId = crypto.randomUUID();
      attempt.phase = 'exam';
      attempt.endsAt = Date.now() + duration;
      quiz.reset();
      byId('exam-note').textContent = '';
      saveAttempt();
      goTo('sinav');
    });
    allFields.forEach(field => { field.querySelector('legend').tabIndex=-1; });
    quiz.addEventListener('change',event => {
      if (!attempt || attempt.phase!=='exam' || tick()) return;
      const input = event.target;
      if (input.type!=='radio' || !input.checked) return;
      attempt.answers[input.name] = input.value;
      byId('exam-note').textContent='';
      saveAttempt();
      updateQuestion();
    });
    byId('prev').addEventListener('click',() => move(attempt.index-1));
    byId('next').addEventListener('click',() => move(attempt.index+1));
    byId('mark').addEventListener('click',() => {
      if (!attempt || attempt.phase!=='exam' || tick()) return;
      const i=attempt.index;
      if (attempt.flags.includes(i)) attempt.flags=attempt.flags.filter(index=>index!==i);
      else attempt.flags.push(i);
      saveAttempt();
      updateQuestion();
    });
    quiz.addEventListener('submit',event => {
      event.preventDefault();
      if (!attempt || attempt.phase!=='exam' || tick()) return;
      const remaining=questions.length-Object.keys(attempt.answers).length;
      const warning = byId('finish-remaining');
      warning.hidden = !remaining;
      warning.textContent = remaining ? t('finishLine',{n:remaining}) : '';
      if (!finishDialog.open) finishDialog.showModal();
    });
    byId('confirm-finish').addEventListener('click',() => {
      if (finishDialog.open && !tick()) completeExam(false);
    });
    byId('retry').addEventListener('click',() => {
      byId('time-consent').checked=false;
      goTo('giris');
    });
    function restore() {
      let raw;
      try {raw=JSON.parse(sessionStorage.getItem(storageKey));} catch(error){return;}
      if (!raw || typeof raw.name!=='string' || !raw.name.trim() || !['learning','exam','passed','failed'].includes(raw.phase)) return;
      if (raw.phase==='exam' && !Number.isFinite(raw.endsAt)) return;
      // Certificates issued before the affiliation choice used the company logo.
      configureExam(raw.total ?? 20);
      const legacyCompanyAward = raw.isEmployee === undefined && raw.phase === 'passed';
      attempt = newAttempt(raw.name, raw.isEmployee === true || legacyCompanyAward);
      attempt.phase=raw.phase;
      attempt.language=raw.language || 'tr';
      if (typeof raw.requestId==='string' && /^[a-f0-9-]{36}$/.test(raw.requestId)) attempt.requestId=raw.requestId;
      attempt.endsAt=raw.endsAt;
      attempt.index=Number.isInteger(raw.index) && raw.index>=0 && raw.index<questions.length ? raw.index : 0;
      attempt.flags=Array.isArray(raw.flags) ? raw.flags.filter(i=>Number.isInteger(i)&&i>=0&&i<questions.length) : [];
      attempt.expired=raw.expired===true;
      fields.forEach(field=>field.querySelectorAll('input').forEach(input=>{
        input.checked=Boolean(raw.answers && raw.answers[input.name]===input.value);
        if(input.checked) attempt.answers[input.name]=input.value;
      }));
      if(raw.phase==='passed') {
        const score = questions.length - missedQuestions().length;
        const award = raw.award;
        if (score<passMark) { attempt.phase='failed'; return; }
        const matches = award && (!award.registered || (award.score===score && award.total===questions.length && award.name===attempt.name.normalize('NFC')));
        if(matches && awardIdPattern.test(award.id) && Number.isFinite(Date.parse(award.date))) {
          attempt.award=raw.award;
          if (raw.linkedinCourse==='pending') attempt.linkedinCourse='pending';
        }
        else if (!attempt.requestId) attempt.phase='learning';
      }
    }

    function resetSharing() {
      byId('photo-draft').hidden = true;
      byId('photo-preview').removeAttribute('src');
      byId('photo-caption').value = '';
      byId('photo-save').removeAttribute('href');
      [pngObjectURL,pdfObjectURL,draftURL].forEach(url => { if (url) URL.revokeObjectURL(url); });
      pngObjectURL = pdfObjectURL = draftURL = certificatePNG = null;
      shareCaption = photoCaption = '';
      publicCard = null;
      ['png','save-file','eml','profile-add','share-profile','share-instagram'].forEach(id => byId(id).removeAttribute('href'));
      ['social','public-share-note','certificate-links','verify-note','retry-issue'].forEach(id => byId(id).hidden = true);
      byId('share-status').textContent = '';
    }
    function setSaveLink(url,filename,format) {
      const link = byId('save-file');
      link.href = url;
      link.download = filename;
      link.title = t('saveAs',{format});
      link.setAttribute('aria-label',link.title);
    }
    let linkedinEnabled = false;
    const publishLabels = {tr:'LinkedIn’de herkese açık paylaş',en:'Share publicly on LinkedIn',
      de:'Öffentlich auf LinkedIn teilen',az:'LinkedIn-də hamı ilə paylaş',
      ru:'Опубликовать для всех в LinkedIn','zh-Hans':'在领英公开分享'};
    function checkLinkedIn() {
      fetch(new URL('/api/linkedin/status',cardOrigin),{cache:'no-store',credentials:'omit'})
        .then(response=>response.ok ? response.json() : null)
        .then(config=>{
          linkedinEnabled = config?.enabled===true;
          if (!linkedinEnabled) return;
          const label = publishLabels[lang] || publishLabels.tr;
          for (const id of ['share-linkedin','certificate-post']) {
            byId(id).title = label;
            byId(id).setAttribute('aria-label',label);
          }
          byId('certificate-post').textContent = label;
        }).catch(()=>{linkedinEnabled=false;});
    }
    async function publishLinkedIn() {
      if (sharingPhoto || !certificatePNG || !attempt?.award) return;
      sharingPhoto = true;
      const image = certificatePNG, status = byId('share-status');
      status.textContent = t('s474');
      try {
        if (!publicCard) publicCard = uploadCard(attempt.award,certificateScore(attempt.award),attempt.isEmployee);
        const link = new URL(await publicCard);
        if (image!==certificatePNG) return;
        const endpoint = new URL('/linkedin/start',cardOrigin);
        endpoint.searchParams.set('c',link.pathname.split('/').pop());
        const form = document.createElement('form');
        form.method = 'post';
        form.action = endpoint.href;
        document.body.append(form);
        form.submit();
        form.remove();
      } catch {
        if (image===certificatePNG) {
          publicCard=null;
          sharingPhoto=false;
          void sharePhoto('linkedin',false,true);
        }
      } finally { sharingPhoto=false; }
    }
    function prepareShareLinks(issuer, score, award) {
      checkLinkedIn();
      const summary = t('captionLine',{score,total:questions.length});
      const details = (issuer ? t('issuer')+' · '+issuer : t('s167')) + '\n' + t('yourNumber') + ' · ' + award.id;
      shareCaption = summary + '\n' + details + '\n#BilgiGüvenliği #Microsoft365 @aykaninal';
      photoCaption = t('photoSuccess',{score,total:questions.length}) + '\n' + details + '\n#BilgiGüvenliği #Microsoft365 @aykaninal';
      byId('share-instagram').href = 'https://www.instagram.com/';
      draftURL = URL.createObjectURL(emailDraft(t('greeting') + '\n\n' + shareCaption + '\n\n' + attempt.name));
      byId('eml').href = draftURL;
      byId('eml').download = award.id + '.eml';
      const parts = dateParts(new Date(award.date));
      const query = new URLSearchParams({
        startTask:'CERTIFICATION_NAME', name:courseTitle,
        issueYear:parts.slice(0,4), issueMonth:String(Number(parts.slice(6,8))), certId:award.id
      });
      query.set('organizationName',issuer || instructor);
      if (award.registered) query.set('certUrl',certificateLookupURL(award.id));
      setProfileLink('https://www.linkedin.com/profile/add?' + query);
    }
    function emailDraft(text) {
      const wrapped = base64 => base64.match(/.{1,76}/g).join('\r\n');
      const encode = value => btoa(Array.from(new TextEncoder().encode(value), x => String.fromCharCode(x)).join(''));
      const safe = text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\n/g,'<br>');
      const id = attempt.award.id;
      const mimeId = id.split('-').slice(-2).join('-');
      const related = 'cert-' + mimeId, alternative = 'text-' + mimeId;
      const cid = mimeId + '@sertifika';
      const fileName = "UTF-8''" + encodeURIComponent(id + '.png');
      const html = '<html><body><p>' + safe + '</p><img src="cid:' + cid + '" alt="' + t('certTitle') + '" width="720" style="max-width:100%;height:auto"></body></html>';
      const mime = [
        'X-Unsent: 1','MIME-Version: 1.0','Subject: =?UTF-8?B?' + encode(courseTitle) + '?=',
        'Content-Type: multipart/related; boundary="' + related + '"','',
        '--' + related,'Content-Type: multipart/alternative; boundary="' + alternative + '"','',
        '--' + alternative,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',wrapped(encode(text)),
        '--' + alternative,'Content-Type: text/html; charset=UTF-8','Content-Transfer-Encoding: base64','',wrapped(encode(html)),
        '--' + alternative + '--','--' + related,'Content-Type: image/png; name*=' + fileName,
        'Content-Transfer-Encoding: base64','Content-Disposition: inline; filename*=' + fileName,
        'Content-ID: <' + cid + '>','',wrapped(byId('art').src.split(',')[1]),'--' + related + '--',''
      ].join('\r\n');
      return new Blob([mime],{type:'message/rfc822'});
    }
    async function uploadCard(award,score,company) {
      const art = byId('art');
      await art.decode();
      if (!attempt || attempt.award!==award) throw Error(t('s470'));
      const card = document.createElement('canvas');
      card.width = 2292;
      card.height = 1200;
      const ctx = card.getContext('2d');
      ctx.fillStyle = '#f8f6f2';
      ctx.fillRect(0,0,card.width,card.height);
      const scale = Math.min(card.width / art.naturalWidth, card.height / art.naturalHeight);
      const width = art.naturalWidth * scale, height = art.naturalHeight * scale;
      ctx.drawImage(art,(card.width-width)/2,(card.height-height)/2,width,height);
      const png = await new Promise(resolve => card.toBlob(resolve,'image/png'));
      if (!png) throw Error(t('s471'));
      const url = new URL('/api/share',cardOrigin);
      url.search = new URLSearchParams({id:award.id,score:String(score),total:String(questions.length),issuer:company?'siontek':'aykan',lang});
      const controller = new AbortController();
      const deadline = setTimeout(() => controller.abort(),20000);
      try {
        const res = await fetch(url,{method:'POST',body:png,signal:controller.signal,credentials:'omit'});
        if (!res.ok) throw Error(t('s472'));
        const result = new URL((await res.json()).url);
        if (result.origin!==cardOrigin || !/^\/c\/[0-9a-f]{64}$/.test(result.pathname)) throw Error(t('s473'));
        return result.href;
      } finally { clearTimeout(deadline); }
    }

    function showCourseOffer(focusTitle = false) {
      const offer = byId('course-offer');
      if (byId('results-page').hidden || !offer.hidden ||
          attempt?.phase!=='passed' || attempt.linkedinCourse!=='pending') return;
      offer.hidden = false;
      if (focusTitle && !document.hidden) byId('course-offer-title').focus();
    }
    function dismissCourseOffer() {
      delete attempt.linkedinCourse;
      saveAttempt();
      byId('course-offer').hidden = true;
      byId('share-linkedin').focus();
    }
    byId('skip-course').addEventListener('click',dismissCourseOffer);
    byId('accept-course').addEventListener('click',() => {
      dismissCourseOffer();
      try { navigator.clipboard?.writeText(courseTitle).catch(()=>{}); } catch (_) {}
    });
    window.addEventListener('pageshow',() => showCourseOffer(true));

    const photoPlatforms = {linkedin:'LinkedIn',instagram:'Instagram',x:'X'};
    let selectedPlatform = null, sharingPhoto = false;
    function offerCourseAfterSharing() {
      attempt.linkedinCourse = 'pending';
      saveAttempt();
      showCourseOffer();
    }
    function photoFile() {
      if (!certificatePNG || typeof File !== 'function') return null;
      return new File([certificatePNG],byId('png').download,{type:'image/png'});
    }
    function mobileShareAvailable() {
      const mobile = navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
      return Boolean(mobile && navigator.share && navigator.canShare);
    }
    function mobilePhotoSharing(file) {
      return Boolean(file && mobileShareAvailable() && navigator.canShare({files:[file]}));
    }
    async function shareDestination(award,score,company) {
      if (!publicCard) publicCard = uploadCard(award,score,company);
      try { return await publicCard; }
      catch (error) {
        if (attempt?.award!==award) throw error;
        publicCard=null;
        if (award.registered) return certificateLookupURL(award.id);
        throw error;
      }
    }
    function linkedComposer(pageURL) {
      const url = new URL('https://www.linkedin.com/sharing/share-offsite/');
      url.searchParams.set('url',pageURL);
      return url.href;
    }
    function xComposer(caption,cardURL) {
      const url = new URL('https://x.com/intent/tweet');
      url.searchParams.set('text',caption);
      if (cardURL) url.searchParams.set('url',cardURL);
      return url.href;
    }
    function setupCourseSharing() {
      const shareURL = new URL('paylas-' + lang + '.html', location.href).href;
      const courseURL = new URL('./', location.href);
      courseURL.searchParams.set('lang',lang);
      courseURL.hash = 'giris';
      const imageURL = new URL('egitim-' + lang + '.png', courseURL);
      const caption = t('courseInvite') + '\n\n' + courseURL.href;
      const dialog = byId('invite-dialog');
      const native = byId('invite-native');
      const mainText = byId('invite-text');
      const dialogText = byId('invite-caption');
      let imageFile;
      byId('invite-linkedin').href = linkedComposer(shareURL);
      byId('invite-x').href = xComposer(t('courseInviteShort'),shareURL);
      const whatsapp = new URL('https://wa.me/');
      whatsapp.searchParams.set('text',t('courseInvite') + '\n\n' + shareURL);
      byId('invite-whatsapp').href = whatsapp.href;
      mainText.value = dialogText.value = caption;
      mainText.setAttribute('aria-label',t('photoCaption'));
      byId('invite-copy').textContent = t('recCopy');
      byId('invite-copy-caption').textContent = t('photoCopy');
      byId('invite-caption-label').textContent = t('photoCaption');
      byId('invite-open').textContent = t('igFeedOpen');
      byId('invite-download').href = imageURL.href;
      byId('invite-download').download = 'egitim-' + lang + '.png';
      byId('invite-instructions').textContent = t('igCourseHelp');
      native.textContent = t('igSendImage');

      async function copyCaption(field,status,selectOnFailure,successKey = 'recCopied') {
        try {
          await navigator.clipboard.writeText(caption);
          status.textContent = t(successKey);
        } catch {
          if (selectOnFailure) {
            field.hidden = false;
            field.focus();
            field.select();
            status.textContent = t('recSelect');
          }
        }
      }
      byId('invite-copy').onclick = () => copyCaption(mainText,byId('invite-status'),true);
      byId('invite-copy-caption').onclick = () => copyCaption(dialogText,byId('invite-dialog-status'),true);
      byId('invite-linkedin').addEventListener('click',() => copyCaption(mainText,byId('invite-status'),false,'recLinkedIn'));

      async function sendImage() {
        const files = [imageFile];
        const data = {files,text:caption};
        try {
          await navigator.share(navigator.canShare(data) ? data : {files});
        } catch (error) {
          if (error.name !== 'AbortError') byId('invite-instructions').textContent = t('igCourseHelp');
        }
      }
      byId('invite-instagram').onclick = () => {
        byId('invite-dialog-status').textContent = '';
        dialog.showModal();
        byId('invite-dialog-title').focus();
        if (imageFile) sendImage();
      };
      native.onclick = sendImage;
      // Prepare the file before the tap; the OS share sheet needs fresh user activation.
      if (typeof File === 'function' && mobileShareAvailable()) {
        fetch(imageURL).then(async response => {
          if (!response.ok) return;
          const blob = await response.blob();
          if (blob.type !== 'image/png') return;
          const file = new File([blob],'egitim-' + lang + '.png',{type:'image/png'});
          if (!mobilePhotoSharing(file)) return;
          imageFile = file;
          native.hidden = false;
          byId('invite-instructions').textContent = t('igCourseNative');
        }).catch(() => { /* The download link and caption stay available. */ });
      }
    }
    setupCourseSharing();
    async function openXDraft(award,score,company,caption,link) {
      // Open during the button click, before preparing the public certificate image.
      const tab = window.open('about:blank','_blank');
      if (tab) {
        tab.opener = null;
        tab.document.title = 'X';
        tab.document.body.textContent = t('s474');
      }
      sharingPhoto = true;
      byId('photo-feedback').textContent = t('s474');
      try {
        const card = await shareDestination(award,score,company);
        if (award!==attempt?.award) { tab?.close(); return; }
        link.href = xComposer(caption,card);
        byId('photo-feedback').textContent = '';
        if (tab && !tab.closed) tab.location.replace(link.href);
      } catch {
        tab?.close();
        publicCard = null;
        if (award===attempt?.award) byId('photo-feedback').textContent = t('s479');
      } finally { sharingPhoto = false; }
    }
    async function sharePhoto(platform,onlyFile=false,linkOnly=false) {
      if (platform==='linkedin' && linkedinEnabled && !onlyFile && !linkOnly) return publishLinkedIn();
      if (sharingPhoto || !certificatePNG || !attempt?.award) return;
      const image = certificatePNG, name = photoPlatforms[platform], file = photoFile();
      const native = !linkOnly && mobilePhotoSharing(file);
      const award = attempt.award;
      const score = certificateScore(award);
      const verifiedURL = award.registered ? certificateLookupURL(award.id) : '';
      const caption = platform==='x' ? t('photoSuccess',{score,total:questions.length})+'\n#BilgiGüvenliği #Microsoft365 @aykaninal' : photoCaption;
      const link = byId('photo-open'), save = byId('photo-save');
      selectedPlatform = platform;
      byId('photo-title').textContent = t('photoTitle',{platform:name});
      byId('photo-preview').src = pngObjectURL;
      byId('photo-preview').alt = byId('art').alt || t('certTitle');
      byId('photo-label').textContent = t('photoCaption');
      byId('photo-caption').value = caption;
      byId('photo-copy').textContent = t('photoCopy');
      byId('photo-feedback').textContent = '';
      save.href = pngObjectURL;
      save.download = byId('png').download;
      link.textContent = platform==='instagram' ? t('igFeedOpen') : t('photoOpen',{platform:name});
      link.href = platform==='linkedin' ? (verifiedURL ? linkedComposer(verifiedURL) : 'https://www.linkedin.com/feed/?shareActive=true') :
        platform==='instagram' ? byId('share-instagram').href : xComposer(caption,verifiedURL);
      byId('photo-only').hidden = !native;
      byId('photo-only').textContent = t('photoOnly');
      byId('photo-help').textContent = t(platform==='instagram'?(native?'igFeedHelp':'igDesktopHelp'):native?'photoChoose':'photoHelp',{platform:name});
      byId('photo-draft').hidden = false;
      byId('photo-title').focus();
      if (!native) {
        if (platform==='x') await openXDraft(award,score,attempt.isEmployee,caption,link);
        if (platform==='linkedin' && !linkOnly) {
          try {
            const url = await shareDestination(award,score,attempt.isEmployee);
            if (attempt?.award===award && selectedPlatform==='linkedin') link.href = linkedComposer(url);
          } catch { /* The photo, caption and composer remain available. */ }
        }
        return;
      }
      const files = [file], data = {files,text:caption};
      sharingPhoto = true;
      try {
        await navigator.share(!onlyFile && navigator.canShare(data)?data:{files});
        if (image===certificatePNG && platform==='linkedin') offerCourseAfterSharing();
      } catch (err) {
        if (image===certificatePNG && err.name!=='AbortError') byId('photo-help').textContent = t('photoHelp',{platform:name});
      } finally { sharingPhoto = false; }
    }
    byId('photo-copy').addEventListener('click',async () => {
      const field = byId('photo-caption');
      try {
        await navigator.clipboard.writeText(field.value);
        byId('photo-feedback').textContent = t('s483');
      } catch {
        field.focus();
        field.select();
      }
    });
    byId('photo-only').addEventListener('click',() => sharePhoto(selectedPlatform,true));
    byId('photo-open').addEventListener('click',() => {
      if (selectedPlatform==='linkedin' && attempt?.award) offerCourseAfterSharing();
    });
    byId('certificate-post').addEventListener('click',() => sharePhoto('linkedin'));
    Object.keys(photoPlatforms).forEach(platform => {
      byId('share-'+platform).addEventListener('click',event => {
        event.preventDefault();
        sharePhoto(platform);
      });
    });
    function setProfileLink(url) {
      byId('profile-add').href = url;
      byId('share-profile').href = url;
    }
    function openProfile(event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (attempt?.award?.registered) return;
      event.preventDefault();
      shareCard('profile');
    }
    byId('profile-add').addEventListener('click',openProfile);
    byId('share-profile').addEventListener('click',openProfile);
    async function shareCard(platform) {
      if (!certificatePNG || !attempt?.award) return;
      const image = certificatePNG, caption = shareCaption, status = byId('share-status');
      const shareTab = window.open('about:blank','_blank');
      if (shareTab) {
        shareTab.opener = null;
        shareTab.document.title = platform==='profile' ? 'LinkedIn' : 'WhatsApp';
        shareTab.document.body.textContent = t('s474');
      }
      status.textContent = t('s474');
      const buttons = ['share-whatsapp'].map(byId);
      buttons.forEach(b => b.disabled = true);
      try {
        const link = await shareDestination(attempt.award,certificateScore(attempt.award),attempt.isEmployee);
        if (certificatePNG!==image) { shareTab?.close(); return; }
        const profile = new URL(byId('profile-add').href);
        profile.searchParams.set('certUrl',attempt.award.registered ? certificateLookupURL(attempt.award.id) : link);
        setProfileLink(profile.href);
        if (platform === 'profile') {
          if (shareTab?.closed) return;
          if (shareTab) shareTab.location.replace(profile.href);
          else window.location.assign(profile.href);
          status.textContent = t('s475');
          return;
        }
        status.textContent = t('s476');
        const whatsapp = new URL('https://wa.me/');
        whatsapp.searchParams.set('text',caption+'\n'+link);
        const open = document.createElement('a');
        open.href=whatsapp.href;
        open.target='_blank';
        open.rel='noopener noreferrer';
        open.textContent=byId('share-whatsapp').getAttribute('aria-label');
        status.append(' ',open);
        if (shareTab && !shareTab.closed) shareTab.location.replace(open.href);
      } catch (_) {
        shareTab?.close();
        if (certificatePNG!==image) return;
        publicCard = null;
        status.textContent = t('s479');
      } finally { buttons.forEach(b => b.disabled = false); }
    }
    byId('share-whatsapp').addEventListener('click',() => shareCard('whatsapp'));
    byId('print').addEventListener('click',() => window.print());
    byId('restart').addEventListener('click',() => {
      if (!window.confirm(t('s485'))) return;
      attempt = null;
      completedModules.clear();
      saveLearning();
      practiceForms.forEach(form => {form.reset(); form.querySelector('[role=status]').textContent='';});
      saveAttempt();
      byId('start-form').reset();
      quiz.reset();
      byId('art').removeAttribute('src');
      resetSharing();
      const next = new URL(location.href);
      next.searchParams.delete('lang');
      next.hash = 'giris';
      location.assign(next.href);
    });
    const verifyEntry = document.querySelector('a[href="./dogrula.html"]');
    if (verifyEntry) verifyEntry.href='./dogrula.html?lang='+encodeURIComponent(lang);
    document.querySelectorAll('.source a').forEach(link => {
      if (lang!=='tr' && /^(learn|support)\.microsoft\.com$/.test(link.hostname)) {
        const helpLang={en:'en-us',de:'de-de',az:'en-us',ru:'ru-ru','zh-Hans':'zh-cn'}[lang];
        link.pathname=link.pathname.replace('/tr-tr/','/'+helpLang+'/');
      }
    });
    configureExam(questionBank.length);
    restore();
    restoreLearning();
    route();
    window.addEventListener('hashchange',route);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && attempt && attempt.phase === 'exam') tick();
    });
    })();
