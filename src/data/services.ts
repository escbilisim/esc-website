/**
 * ESC Bilişim · Hizmet veri kataloğu.
 * Tek kaynaktan beslenir: hizmet detay sayfaları, anasayfa servis grid'i, sitemap.
 *
 * Yeni hizmet eklemek için:
 *  1) Bu listeye yeni bir Service objesi ekleyin.
 *  2) sitemap.xml.ts'ye `/hizmetler/<slug>` satırını ekleyin.
 */

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Service {
  /** URL slug, örn: "donanim-tedarigi" */
  slug: string;
  /** Sayfa başlığı + nav etiketi */
  title: string;
  /** Kısa eyebrow / kategori (badge) */
  category: string;
  /** Anasayfa servis grid'inde 1 cümlelik özet */
  shortDescription: string;
  /** Detay sayfası hero alt metni (1-2 cümle) */
  heroDescription: string;
  /** Kapsam · neler dahil */
  includes: string[];
  /** Kapsam dışı (opsiyonel) */
  excludes?: string[];
  /** Kim için uygun */
  whoFor: string[];
  /** Süreç adımları */
  process: ProcessStep[];
  /** Fiyatlandırma yaklaşımı (paragraf) */
  pricingApproach: string;
  /** SSS */
  faq: FaqItem[];
  /** İlgili hizmetler · slug listesi (cross-sell) */
  related: string[];
  /** Sırada gösterilecek (anasayfa grid'i için) */
  order: number;
  /** Anasayfada öne çıkan kart mı? */
  featured?: boolean;
  /** Detay sayfası yerine başka URL'e mi yönleniyor? (örn. ESC Network) */
  externalRoute?: string;
}

export const services: Service[] = [
  // 1
  {
    slug: 'donanim-tedarigi',
    title: 'Donanım Tedariği',
    category: 'Tedarik',
    shortDescription: 'En iyi fiyat + sabit %10 hizmet bedeli.',
    heroDescription:
      'Bilgisayar, sunucu, ağ ekipmanı, yazıcı ve yedekleme cihazları için şeffaf tedarik. Donanımdan kâr etmiyoruz; en iyi piyasa fiyatını buluyor, üzerine sabit %10 hizmet bedeli ekliyoruz.',
    includes: [
      'Dizüstü, masaüstü ve iş istasyonları',
      'Sunucular ve depolama sistemleri',
      'Ağ ekipmanı (router, switch, access point, firewall)',
      'Yazıcılar ve çok fonksiyonlu cihazlar',
      'Yedekleme cihazları (NAS, harici disk)',
      'Aksesuar ve sarf malzemeleri',
      'Tedarikçi araştırma ve fiyat pazarlığı',
      'Garanti takibi ve servis koordinasyonu',
    ],
    excludes: [
      'Donanımın fiziksel kurulumu (ayrı hizmet)',
      'Yazılım lisansları (Yazılım Tedariği kapsamında)',
      'Özel mühendislik tasarımları',
    ],
    whoFor: [
      'Kurumsal alımlarda şeffaflık arayan firmalar',
      'IT departmanı olmayan veya kısıtlı kapasiteli ekipler',
      'Toplu donanım yenileme planı yapan şirketler',
      'ESC Network avantajından yararlanmak isteyenler',
    ],
    process: [
      {
        num: '01',
        title: 'İhtiyaç analizi',
        description: 'Kullanım senaryosuna göre uygun donanım kategorisini belirliyoruz.',
      },
      {
        num: '02',
        title: 'Tedarikçi araştırması',
        description: 'Birden fazla tedarikçiden teklif topluyor, ESC Network avantajını kullanıyoruz.',
      },
      {
        num: '03',
        title: 'Şeffaf teklif',
        description: 'En iyi fiyatı ve %10 hizmet bedelini ayrı kalemler halinde gösteriyoruz.',
      },
      {
        num: '04',
        title: 'Teslimat ve garanti',
        description: 'Sipariş, teslimat takibi ve garanti süresi boyunca servis koordinasyonu.',
      },
    ],
    pricingApproach:
      'En iyi piyasa fiyatı + sabit %10 hizmet bedeli. Klasik bayilik modelinde fiyatın üstüne %20-40 koyulurken biz tek kalem hizmet bedeliyle çalışıyoruz. Faturada her iki kalem ayrı görünür.',
    faq: [
      {
        q: 'Tek bir cihaz için de hizmet veriyor musunuz?',
        a: 'Evet, ancak ESC Network avantajı genellikle 5+ adet alımlarda belirgin olur. Tek cihaz için yine de en iyi piyasa fiyatını bulur ve şeffaf teklif sunarız.',
      },
      {
        q: 'Hangi markalarla çalışıyorsunuz?',
        a: 'Marka bağımsız çalışıyoruz. İhtiyaca en uygun marka ve modeli öneriyor, gerekçesini açıklıyoruz. HP, Dell, Lenovo, Apple, Cisco, Ubiquiti, Synology ve diğerleri.',
      },
      {
        q: 'Garanti süresinde sorun çıkarsa ne olur?',
        a: 'Garanti takibini biz yapıyoruz. Tedarikçi ve servis arasındaki koordinasyonu üstleniyor, sürecin sonuçlanmasını takip ediyoruz.',
      },
    ],
    related: ['esc-network', 'destek-paketleri', 'yazilim-tedarigi'],
    order: 1,
  },

  // 2
  {
    slug: 'yazilim-tedarigi',
    title: 'Yazılım Tedariği',
    category: 'Tedarik',
    shortDescription: 'Lisanslama, kurulum, yönetim.',
    heroDescription:
      'Microsoft 365, antivirüs, yedekleme yazılımları, ERP/CRM ve sektörel yazılımların lisanslanması, kurulumu ve yönetimi. Donanımda olduğu gibi şeffaf fiyatlandırma.',
    includes: [
      'Microsoft 365 / Google Workspace lisansları',
      'Antivirüs ve uç nokta güvenlik yazılımları',
      'Yedekleme yazılımları (Veeam, Acronis)',
      'ERP ve CRM lisansları',
      'Sektörel yazılım lisanslama',
      'Lisans yönetimi (yenileme, kullanıcı ekleme/çıkarma)',
      'Kurulum ve aktivasyon',
    ],
    excludes: [
      'Custom yazılım geliştirme (ayrı hizmet)',
      'Yazılım bakımı (Yazılım Desteği kapsamında)',
      'İçerik veya tasarım üretimi',
    ],
    whoFor: [
      'Lisans yönetimini dış kaynaklı tutmak isteyenler',
      'Yıllık lisans yenilemelerini takip edemeyen firmalar',
      'Microsoft 365 / Google Workspace geçişi planlayan ekipler',
      'Yedekleme ve güvenlik yazılımı arayan şirketler',
    ],
    process: [
      {
        num: '01',
        title: 'İhtiyaç tespiti',
        description: 'Kullanıcı sayısı, kullanım profili ve mevcut lisansların değerlendirilmesi.',
      },
      {
        num: '02',
        title: 'Plan ve fiyat',
        description: 'Aylık veya yıllık lisans seçenekleri, hacim indirimi pazarlığı.',
      },
      {
        num: '03',
        title: 'Kurulum',
        description: 'Lisans aktivasyonu, kullanıcı hesapları, başlangıç yapılandırması.',
      },
      {
        num: '04',
        title: 'Yönetim',
        description: 'Yıl boyu yenileme takibi, kullanıcı değişiklikleri, sürüm yükseltmeleri.',
      },
    ],
    pricingApproach:
      'Lisans listesi fiyatı + %10 hizmet bedeli. Hacimli alımlarda tedarikçiyle ek pazarlık avantajını size aktarıyoruz. Aylık abonelik veya yıllık ön ödeme seçenekleri.',
    faq: [
      {
        q: 'Mevcut lisanslarımı yönetebilir misiniz?',
        a: 'Evet. Daha önce başka bir tedarikçiden alınmış lisansları transfer ederek yönetimini üstlenebiliriz. İlk ay devir süreci nedeniyle ek koordinasyon olabilir.',
      },
      {
        q: 'Microsoft 365 mi Google Workspace mi?',
        a: 'Çalışma alışkanlığınıza göre değişir. Office dosyaları ile yoğun çalışan ekipler için M365, web tabanlı işbirliği yoğun olanlar için Workspace genelde daha uygun. Ön görüşmede karar veririz.',
      },
      {
        q: 'Antivirüs hangi marka önerirsiniz?',
        a: 'Kurumsal segmentte Bitdefender, ESET ve Sophos öne çıkar. Cihaz sayısı, sektörel gereksinim ve bütçeye göre öneri yaparız.',
      },
    ],
    related: ['donanim-tedarigi', 'yazilim-destegi', 'destek-paketleri'],
    order: 2,
  },

  // 3 · ESC Network (external route)
  {
    slug: 'esc-network',
    title: 'ESC Network',
    category: 'Kolektif Alım',
    shortDescription: 'Birleşik şirketlerin gücüyle alım.',
    heroDescription: '',
    includes: [],
    whoFor: [],
    process: [],
    pricingApproach: '',
    faq: [],
    related: [],
    order: 3,
    featured: true,
    externalRoute: '/esc-network',
  },

  // 4 · IT Destek (external route)
  {
    slug: 'destek-paketleri',
    title: 'IT Destek Paketleri',
    category: 'Aylık Destek',
    shortDescription: 'Aylık abonelik, kullanıcı odaklı.',
    heroDescription: '',
    includes: [],
    whoFor: [],
    process: [],
    pricingApproach: '',
    faq: [],
    related: [],
    order: 4,
    externalRoute: '/destek-paketleri',
  },

  // 5
  {
    slug: 'yazilim-destegi',
    title: 'Yazılım Desteği',
    category: 'Bakım',
    shortDescription: 'Bakım, sorun çözümü, güncelleme.',
    heroDescription:
      'Mevcut yazılımlarınızın günlük operasyonunu sürdürebilmesi için bakım, sürüm yönetimi, kullanıcı eğitimi ve sorun çözüm hizmetleri. Tek bir yazılıma odaklanabiliriz veya tüm yazılım yığınınızı yönetebiliriz.',
    includes: [
      'Yazılım sürüm yönetimi ve güncelleme',
      'Kullanıcı problemleri için yardım masası',
      'Veri yedekleme ve kurtarma',
      'Yapılandırma ve ayar yönetimi',
      'Kullanıcı eğitimi ve onboarding',
      'Performans izleme',
      'Tedarikçi destek hattıyla koordinasyon',
    ],
    whoFor: [
      'Mevcut yazılımının bakımını dış kaynaklı tutmak isteyen firmalar',
      'IT yöneticisinin günlük yazılım taleplerini hafifletmek isteyen şirketler',
      'Sektörel yazılım kullanan ve yetkin destek arayan ekipler',
    ],
    process: [
      {
        num: '01',
        title: 'Envanter çıkarma',
        description: 'Mevcut yazılımların listelenmesi, sürümleri ve sözleşme durumları.',
      },
      {
        num: '02',
        title: 'Destek planı',
        description: 'Hangi yazılımın hangi seviyede destekleneceği netleştirilir.',
      },
      {
        num: '03',
        title: 'Aktif destek',
        description: 'Çağrıların alınması, çözülmesi, kullanıcı eğitiminin verilmesi.',
      },
      {
        num: '04',
        title: 'Aylık raporlama',
        description: 'Açılan çağrı sayısı, çözüm süreleri, öneriler.',
      },
    ],
    pricingApproach:
      'IT Destek Paketi içinde temel yazılım desteği dahil. Sektörel veya özel yazılımlar için ayrı kapsam belirliyoruz. Saat bazlı veya aylık sabit ücret seçenekleri sunuyoruz.',
    faq: [
      {
        q: 'IT Destek Paketi ile farkı ne?',
        a: 'IT Destek Paketi genel kullanıcı problemlerini kapsar (ofis yazılımı, e-posta, ağ). Yazılım Desteği belirli bir uygulamanın (örn. ERP, sektörel yazılım) derinlemesine bakımı için.',
      },
      {
        q: 'Kullanıcı eğitimi nasıl veriliyor?',
        a: 'Yeni kullanıcılar için onboarding videoları, canlı online eğitim veya yerinde sınıf eğitimi seçenekleri var. İhtiyaca göre belirleriz.',
      },
    ],
    related: ['destek-paketleri', 'yazilim-tedarigi', 'donanim-tedarigi'],
    order: 5,
  },

  // 6
  {
    slug: 'web-tasarim',
    title: 'Web Tasarımı',
    category: 'Dijital',
    shortDescription: 'Tasarım, geliştirme, yayın.',
    heroDescription:
      'Kurumsal web sitesi, landing page veya bilgi sitesi. Modern, hızlı ve SEO uyumlu altyapıyla. Tasarımdan yayına kadar tek elden teslim ediyoruz.',
    includes: [
      'Marka kimliğine uygun tasarım',
      'Responsive (mobil uyumlu) geliştirme',
      'Hızlı yüklenen sayfalar (statik / Astro / Next.js)',
      'SEO temel kurulumu (meta, sitemap, schema)',
      'İletişim formu entegrasyonu',
      'Sosyal medya paylaşım optimizasyonu (OG)',
      'Çok dilli yapı (opsiyonel)',
      'KVKK uyumlu çerez/gizlilik altyapısı',
    ],
    excludes: [
      'E-ticaret platformu (ayrı proje)',
      'Custom yazılım geliştirme',
      'İçerik üretimi (ayrıca anlaşılır)',
    ],
    whoFor: [
      'Kurumsal kimliğini güncellemek isteyen firmalar',
      'Yeni ürün veya hizmet için landing page yapmak isteyenler',
      'Eski sitesini modern stack ile yenilemek isteyen ekipler',
      'Teknik altyapıdan kurtulup içeriğe odaklanmak isteyenler',
    ],
    process: [
      {
        num: '01',
        title: 'Brief',
        description: 'Hedef kitle, içerik mimarisi, marka kuralları, başarı kriterleri.',
      },
      {
        num: '02',
        title: 'Tasarım',
        description: 'Anasayfa ve örnek sayfa tasarımı, geri bildirim turu.',
      },
      {
        num: '03',
        title: 'Geliştirme',
        description: 'Kod yazımı, içerik yerleşimi, performans optimizasyonu.',
      },
      {
        num: '04',
        title: 'Yayın ve takip',
        description: 'Domain, hosting, sertifika, analytics. İlk ay içinde küçük revizyonlar dahil.',
      },
    ],
    pricingApproach:
      'Sayfa sayısı, özel geliştirme ihtiyacı ve teslim süresine göre proje bazlı sabit ücret. Aylık bakım ayrı kalem olarak teklif edilir.',
    faq: [
      {
        q: 'Hangi teknolojileri kullanıyorsunuz?',
        a: 'Statik içerik için Astro öncelikli. İnteraktif uygulama gerekirse Next.js. Hosting için Cloudflare Pages, Vercel veya Netlify.',
      },
      {
        q: 'Wordpress kullanıyor musunuz?',
        a: 'Müşteri tercih ederse evet, ancak modern statik site jeneratörlerini öneririz. Hız, güvenlik ve sürdürme maliyeti açısından avantajlı.',
      },
      {
        q: 'Yayın sonrası bakım dahil mi?',
        a: 'İlk 30 gün küçük revizyonlar dahil. Sonrası için aylık bakım paketi veya saat bazlı çalışma seçenekleri var.',
      },
    ],
    related: ['seo', 'dijital-pazarlama', 'sosyal-medya'],
    order: 6,
  },

  // 7
  {
    slug: 'seo',
    title: 'SEO',
    category: 'Dijital',
    shortDescription: 'Arama görünürlüğü ve organik trafik.',
    heroDescription:
      'Google ve diğer arama motorlarında doğru anahtar kelimelerde görünmek için teknik SEO, on-page optimizasyon ve içerik stratejisi. Reklam değil, kalıcı görünürlük.',
    includes: [
      'Anahtar kelime araştırması ve hedefleme',
      'Teknik SEO denetimi (site hızı, schema, sitemap)',
      'On-page optimizasyon (başlık, meta, içerik yapısı)',
      'İçerik stratejisi ve takvimi',
      'Backlink stratejisi',
      'Google Search Console kurulumu ve takibi',
      'Aylık raporlama (sıralama, trafik, dönüşüm)',
    ],
    whoFor: [
      'Mevcut sitesinden organik trafik almak isteyen firmalar',
      'Reklam bütçesini düşürmek için kalıcı görünürlük arayanlar',
      'Sektörel rekabette öne çıkmak isteyen şirketler',
      'Yeni site açan ve SEO temellerini doğru kurmak isteyen ekipler',
    ],
    process: [
      {
        num: '01',
        title: 'Mevcut durum',
        description: 'Site denetimi, mevcut sıralamalar, rakip analizi.',
      },
      {
        num: '02',
        title: 'Strateji',
        description: 'Anahtar kelime listesi, içerik takvimi, teknik düzeltme planı.',
      },
      {
        num: '03',
        title: 'Uygulama',
        description: 'Teknik düzeltmeler, içerik üretimi, on-page optimizasyon.',
      },
      {
        num: '04',
        title: 'Ölçüm ve iterasyon',
        description: 'Aylık rapor, sıralama takibi, içerik güncellemeleri.',
      },
    ],
    pricingApproach:
      'Aylık abonelik veya proje bazlı çalışıyoruz. SEO sonuçları 3-6 ay içinde belirginleşir, bu nedenle minimum 3 ay taahhüt öneriyoruz.',
    faq: [
      {
        q: 'Ne kadar sürede sonuç görürüm?',
        a: 'Teknik düzeltmeler 1-2 ay, içerik kaynaklı sıralama yükselişi 3-6 ay içinde belirginleşir. Rekabete ve mevcut duruma göre değişir.',
      },
      {
        q: 'İçerik üretimi dahil mi?',
        a: 'Strateji ve takvim dahil. İçeriğin yazımı için ayrı paket; veya sizin yazdıklarınızı SEO açısından optimize edebiliriz.',
      },
      {
        q: 'Backlink garantisi var mı?',
        a: 'Hayır. Kaliteli backlink doğal yollarla zaman içinde gelir. Spam backlink hizmeti vermiyoruz, çünkü uzun vadede zarar verir.',
      },
    ],
    related: ['web-tasarim', 'dijital-pazarlama', 'sosyal-medya'],
    order: 7,
  },

  // 8
  {
    slug: 'sosyal-medya',
    title: 'Sosyal Medya',
    category: 'Dijital',
    shortDescription: 'Profesyonel içerik ve yönetim.',
    heroDescription:
      'B2B firmalar için sosyal medya stratejisi, içerik üretimi ve yönetim. LinkedIn öncelikli, marka tonunuza uygun profesyonel iletişim.',
    includes: [
      'Marka tonuna uygun içerik stratejisi',
      'Aylık içerik takvimi',
      'Görsel ve metin üretimi',
      'Paylaşım yönetimi',
      'Topluluk yönetimi (yorum, mesaj yanıtlama)',
      'LinkedIn öncelikli, ihtiyaca göre Instagram/X',
      'Aylık performans raporu',
    ],
    whoFor: [
      'B2B müşteri kazanmak isteyen kurumsal firmalar',
      'Marka bilinirliği yaratmak isteyen şirketler',
      'İç ekipte sosyal medya kapasitesi olmayan firmalar',
      'Çalışan referansı ve işveren markası inşa etmek isteyenler',
    ],
    process: [
      {
        num: '01',
        title: 'Marka brief',
        description: 'Voice, hedef kitle, rakip analizi, kanal seçimi.',
      },
      {
        num: '02',
        title: 'İçerik takvimi',
        description: 'Aylık takvim, kategori dağılımı, ilk içerik prototipleri.',
      },
      {
        num: '03',
        title: 'Üretim ve yayın',
        description: 'Görsel, metin, paylaşım. Onayınızdan geçtikten sonra yayın.',
      },
      {
        num: '04',
        title: 'Topluluk ve rapor',
        description: 'Yorum yönetimi, mesaj yanıtlama, aylık metrik raporu.',
      },
    ],
    pricingApproach:
      'Aylık sabit paket. İçerik adedi (ay başına post sayısı), kanal sayısı ve üretim tipine göre ücret belirleniyor. Reklam bütçesi ayrıdır.',
    faq: [
      {
        q: 'Sadece LinkedIn de yapıyor musunuz?',
        a: 'Evet, B2B firmalar için en yüksek değeri LinkedIn üretiyor. Ek kanal isterseniz takvimi genişletiriz.',
      },
      {
        q: 'İçerikleri kim onaylar?',
        a: 'Aylık takvim onayınızdan geçer. Sonrasında bireysel paylaşımlar için onay gerekiyorsa süreç buna göre kurulur.',
      },
      {
        q: 'Reklam bütçesi dahil mi?',
        a: 'Hayır. Aylık paket organik içerik üretimi ve yönetimini kapsar. Reklam isterseniz Dijital Pazarlama hizmeti kapsamında ele alıyoruz.',
      },
    ],
    related: ['dijital-pazarlama', 'seo', 'web-tasarim'],
    order: 8,
  },

  // 9
  {
    slug: 'dijital-pazarlama',
    title: 'Dijital Pazarlama',
    category: 'Dijital',
    shortDescription: 'Reklam, dönüşüm, ölçüm.',
    heroDescription:
      'Google Ads, LinkedIn Ads ve Meta Ads üzerinden hedeflenmiş reklam kampanyaları. Doğru kişiye, doğru mesajla, ölçülebilir dönüşümle.',
    includes: [
      'Kanal stratejisi (Google, LinkedIn, Meta)',
      'Kampanya kurulumu ve hedefleme',
      'Reklam metni ve görsel üretimi',
      'Dönüşüm takibi (Google Tag Manager, Meta Pixel)',
      'A/B test yönetimi',
      'Bütçe optimizasyonu',
      'Aylık performans raporu',
    ],
    whoFor: [
      'Hızlı dönüşüm ve lead arayan B2B firmalar',
      'Yeni ürün lansmanı yapan şirketler',
      'SEO uzun vadeli olduğu için kısa vadede görünmek isteyenler',
      'Reklam bütçesini akıllı yönetilmesini isteyen ekipler',
    ],
    process: [
      {
        num: '01',
        title: 'Hedef tanımı',
        description: 'KPI, dönüşüm, hedef kitle, bütçe çerçevesi.',
      },
      {
        num: '02',
        title: 'Kurulum',
        description: 'Reklam hesapları, dönüşüm takibi, hedefleme parametreleri.',
      },
      {
        num: '03',
        title: 'Yayın ve optimizasyon',
        description: 'Reklamlar canlı, A/B test, günlük/haftalık ayarlama.',
      },
      {
        num: '04',
        title: 'Raporlama',
        description: 'Aylık metrik raporu, kazanılan dersler, sonraki ay önerileri.',
      },
    ],
    pricingApproach:
      'Aylık yönetim ücreti + reklam bütçesi (siz tedarikçiye doğrudan ödersiniz). Bütçe büyüklüğüne göre yönetim ücreti ölçeklenir, %15-20 yaygın oran.',
    faq: [
      {
        q: 'Minimum reklam bütçesi nedir?',
        a: 'Anlamlı sonuç için aylık 15.000 ₺ üzeri reklam bütçesi öneriyoruz. Daha düşük bütçelerde organik (SEO, sosyal medya) daha verimli olur.',
      },
      {
        q: 'Hangi kanal en iyisi?',
        a: 'B2B için LinkedIn Ads + Google Search Ads kombinasyonu çoğu zaman en verimli. Meta Ads bilinirlik için, ürün bağımlı olarak Google Display de devreye girebilir.',
      },
      {
        q: 'Reklam metnini kim yazıyor?',
        a: 'Biz yazıyoruz. Marka brief\'inize uygun, A/B test edilebilir varyantlar üretiyoruz.',
      },
    ],
    related: ['sosyal-medya', 'seo', 'web-tasarim'],
    order: 9,
  },
];

/** İlgili hizmet objelerini slug listesinden çekmek için yardımcı */
export function getRelated(slugs: string[]): Service[] {
  return slugs
    .map((s) => services.find((svc) => svc.slug === s))
    .filter((s): s is Service => Boolean(s));
}

/** Detay sayfası üretilmeyecek hizmetler (externalRoute olanlar) hariç */
export function getDetailServices(): Service[] {
  return services.filter((s) => !s.externalRoute);
}
