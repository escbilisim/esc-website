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
  /** Partner firma bilgisi (örn. Claude AI Eğitimi · Zamana) */
  partner?: {
    name: string;
    logoUrl: string;
    url: string;
    note: string;
  };
}

export const services: Service[] = [
  // 0 · Kurumsal E-posta (detail page) · ESC Network kapsamında kurulum
  {
    slug: 'kurumsal-eposta',
    title: 'Kurumsal E-posta',
    category: 'Konsolide Tedarik',
    shortDescription: 'Microsoft 365 veya Google Workspace · ESC Network ile kurulum.',
    heroDescription:
      'Şirket alan adınızla kurumsal e-posta · Microsoft 365 veya Google Workspace üzerinde. ESC Network kapsamında tüm kurulum, alan adı bağlama, kullanıcı oluşturma, e-posta güvenlik ayarları (SPF/DKIM/DMARC) ve mobil cihaz yapılandırması ücretsiz yapılır. Lisans bedelleri firmaya doğrudan faturalandırılır.',
    includes: [
      'Microsoft 365 veya Google Workspace seçeneği',
      'Alan adı (domain) bağlama ve doğrulama',
      'Kullanıcı hesaplarının oluşturulması, parola politikası',
      'E-posta güvenlik ayarları (SPF, DKIM, DMARC) yapılandırması',
      'Eski sistemden e-posta ve takvim göçü (gerektiğinde)',
      'Outlook, Gmail, mobil cihaz yapılandırması',
      'Ortak posta kutuları, dağıtım listeleri, takma adlar',
      'Lisans yenileme ve kullanıcı ekleme/çıkarma yönetimi',
    ],
    excludes: [
      'Lisans bedelleri (Microsoft / Google tarafına doğrudan ödenir)',
      'Web sitesi tasarımı (ayrı hizmet)',
      'Özel yazılım entegrasyonları (ayrı kapsam)',
      'Kullanıcı eğitimi (ayrı hizmet · Eğitim kategorisi)',
    ],
    whoFor: [
      'Bilgi-info uzantılı veya ücretsiz mail kullanan, kurumsal kimliğe geçmek isteyen firmalar',
      'Mevcut e-posta sisteminden Microsoft 365 veya Google Workspace\'e taşınmak isteyen ekipler',
      'Çalışan girişi/çıkışı sırasında lisans yönetiminde sorun yaşayan firmalar',
      'Kurumsal e-posta güvenliğini (SPF/DKIM/DMARC) tamamlamak isteyenler',
    ],
    process: [
      {
        num: '01',
        title: 'Platform seçimi',
        description: 'Çalışma alışkanlığınıza göre Microsoft 365 mi Google Workspace mi olacağına birlikte karar veririz.',
      },
      {
        num: '02',
        title: 'Alan adı ve plan',
        description: 'Domain bağlama, plan seçimi, kullanıcı sayısı belirleme. Lisanslar firmaya doğrudan faturalandırılır.',
      },
      {
        num: '03',
        title: 'Kurulum ve göç',
        description: 'Kullanıcılar, güvenlik ayarları, eski mail göçü, mobil ve masaüstü yapılandırma · ESC Network kapsamında ücretsiz.',
      },
      {
        num: '04',
        title: 'Yönetim',
        description: 'Kullanıcı ekleme/çıkarma, lisans yenileme, sorun çözüm. Aylık destek paketinizdeyseniz dahil.',
      },
    ],
    pricingApproach:
      'Lisans bedelleri (kullanıcı başı aylık) Microsoft veya Google tarafından firmaya doğrudan faturalandırılır. ESC Network kapsamında aylık üyelik gerektiren hizmetlerden (Microsoft 365, Google Workspace gibi) %10 ek hizmet bedeli alınmaz · kurulum, ayarlar ve kullanıcı oluşturma ücretsiz yapılır. Aylık ESC IT destek paketi alıyorsanız sonraki kullanıcı yönetimi de paket içine dahildir.',
    faq: [
      {
        q: 'Microsoft 365 mi Google Workspace mi?',
        a: 'Office dosyaları (Word, Excel, PowerPoint) ile yoğun çalışan ekipler için M365, web tabanlı işbirliği yoğun olan ekipler için Workspace genelde daha uygun. Ön görüşmede ekibinizin alışkanlıklarına göre karar veririz.',
      },
      {
        q: 'Lisanslar size mi yoksa bize mi faturalanıyor?',
        a: 'Doğrudan firmanıza. Microsoft veya Google fatura keser, bizim üzerinden geçmez. Aylık abonelik bedeli üzerine %10 hizmet bedeli alınmaz; kurulum ve yönetim ücretsizdir.',
      },
      {
        q: 'Mevcut e-postalarımız taşınır mı?',
        a: 'Evet. Eski sistemden (cPanel, Exchange, başka Workspace/M365 hesabı) e-posta, takvim ve kişiler göç ettirilir. Kullanıcı sayısına göre süre 1-3 gün arasında değişir.',
      },
      {
        q: 'SPF, DKIM, DMARC nedir, gerekli mi?',
        a: 'E-postalarınızın spam\'e düşmemesi ve sahte mail gönderilmesinin engellenmesi için DNS\'e eklenen güvenlik kayıtlarıdır. Kurulum sırasında biz yapılandırırız. Modern e-posta hijyeni için zorunludur.',
      },
    ],
    related: ['esc-network', 'destek-paketleri'],
    order: 2,
  },

  // 1 · ESC Network (external route) · Konsolide donanım+yazılım tedariği
  {
    slug: 'esc-network',
    title: 'ESC Network',
    category: 'Konsolide Tedarik',
    shortDescription: 'Donanım ve yazılımın bayilik fiyatına teslimi · sabit %10 hizmet bedeli.',
    heroDescription: '',
    includes: [],
    whoFor: [],
    process: [],
    pricingApproach: '',
    faq: [],
    related: [],
    order: 1,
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
    order: 2,
    externalRoute: '/destek-paketleri',
  },

  // 4 · Web Tasarımı (Yazılım kategorisi · ilk sıra)
  {
    slug: 'web-tasarim',
    title: 'Web Tasarımı',
    category: 'Yazılım',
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
      'Cloudflare koruma altyapısı ve hosting',
      'GitHub repository · güncel yedekleme, web sitenizin kontrolü sizde',
      'Yayın sonrası 3 ay boyunca güncellemeler ücretsiz',
      'ESC aylık destek paketi alanlara, paket süresince web sitesi güncellemeleri ücretsiz',
    ],
    excludes: [
      'E-ticaret platformu (ayrı proje)',
      'Custom yazılım geliştirme',
      'İçerik üretimi (ayrıca anlaşılır)',
      'E-posta hizmeti (ayrı kalem · Microsoft 365 / Google Workspace)',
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
      'Sabit fiyat: 50.000 ₺ + KDV. Aylık ESC IT destek paketi alan müşterilere %20 indirim uygulanır. Yayın sonrası 3 ay boyunca güncellemeler ücretsiz; destek paketi devam ettiği sürece güncellemeler ücretsiz olmaya devam eder.',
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
    order: 4,
  },

  // 5 · Office 365 Kurulum
  {
    slug: 'office-365-kurulum',
    title: 'Microsoft 365 Kurulum',
    category: 'Yazılım',
    shortDescription: 'Tenant açılışı, alan adı bağlama, kullanıcı ve güvenlik yapılandırması.',
    heroDescription:
      'Microsoft 365 kurulumunu uçtan uca yapıyoruz: tenant açılışı, alan adı doğrulama, kullanıcı oluşturma, e-posta güvenliği (SPF/DKIM/DMARC), Teams ve OneDrive yapılandırması, mobil cihaz entegrasyonu. ESC Network kapsamında lisans bedellerinin üstüne %10 hizmet bedeli alınmaz.',
    includes: [
      'Microsoft 365 tenant kurulumu ve plan seçimi',
      'Alan adı (domain) bağlama ve doğrulama',
      'Kullanıcı hesaplarının oluşturulması, parola politikası',
      'E-posta güvenliği · SPF, DKIM, DMARC yapılandırması',
      'Exchange Online kurulumu, ortak posta kutuları, dağıtım listeleri',
      'Teams · ekip ve kanal yapısı, yetkiler',
      'OneDrive ve SharePoint başlangıç yapılandırması',
      'Mobil cihaz (Outlook, Teams, OneDrive) yapılandırması',
      'Eski sistemden e-posta ve dosya göçü (gerektiğinde)',
    ],
    excludes: [
      'Microsoft 365 lisans bedelleri (firmaya doğrudan faturalandırılır)',
      'Kullanıcı eğitimi (ayrı hizmet · Microsoft 365 Eğitimi)',
      'Power Platform (Power Automate / Power BI) ayrı kapsam',
    ],
    whoFor: [
      'Microsoft 365\'e yeni geçen firmalar',
      'Mevcut sistemden M365\'e taşınmak isteyen ekipler',
      'Kurumsal e-posta güvenliğini SPF/DKIM/DMARC ile tamamlamak isteyenler',
      'Çalışan giriş/çıkış süreçlerinde lisans yönetimi sorunu yaşayan firmalar',
    ],
    process: [
      { num: '01', title: 'Plan seçimi', description: 'Kullanıcı sayısı, ihtiyaç duyulan uygulamalar, mevcut altyapı durumu.' },
      { num: '02', title: 'Tenant ve domain', description: 'M365 tenant kurulumu, alan adı doğrulama, plan aktivasyonu.' },
      { num: '03', title: 'Kurulum ve göç', description: 'Kullanıcılar, e-posta güvenliği, Teams/OneDrive yapılandırması, eski mail göçü.' },
      { num: '04', title: 'Devir', description: 'Yönetim panelinin kullanımı, kullanıcı ekleme/çıkarma rehberi, sorun çözüm noktaları.' },
    ],
    pricingApproach:
      'ESC Network kapsamında aylık abonelik gerektiren hizmetlerden (Microsoft 365 dahil) %10 ek hizmet bedeli alınmaz; kurulum, ayarlar ve kullanıcı oluşturma ücretsiz yapılır. Lisans bedelleri firmaya doğrudan faturalandırılır.',
    faq: [
      { q: 'Lisans size mi bana mı faturalanıyor?', a: 'Doğrudan firmanıza. Microsoft fatura keser, bizim üzerimizden geçmez.' },
      { q: 'Eski mailler taşınır mı?', a: 'Evet · Exchange, IMAP veya başka M365/Workspace hesaplarından göç yapıyoruz. Süre kullanıcı ve veri büyüklüğüne göre 1-3 gün.' },
      { q: 'Eğitim dahil mi?', a: 'Hayır, ayrı hizmettir · Microsoft 365 Eğitimi sayfasına bakabilirsiniz.' },
    ],
    related: ['office-365-egitimi', 'kurumsal-eposta', 'esc-network'],
    order: 5,
  },

  // 6 · Google Workspace Kurulum
  {
    slug: 'google-workspace-kurulum',
    title: 'Google Workspace Kurulum',
    category: 'Yazılım',
    shortDescription: 'Workspace tenant, domain doğrulama, kullanıcı ve güvenlik yapılandırması.',
    heroDescription:
      'Google Workspace kurulumunu uçtan uca yapıyoruz: tenant açılışı, alan adı doğrulama, Gmail / Drive / Meet / Calendar yapılandırması, e-posta güvenliği (SPF/DKIM/DMARC), mobil cihaz entegrasyonu. ESC Network kapsamında lisans bedellerinin üstüne %10 hizmet bedeli alınmaz.',
    includes: [
      'Google Workspace tenant kurulumu ve plan seçimi',
      'Alan adı (domain) bağlama ve doğrulama',
      'Kullanıcı hesaplarının oluşturulması, 2FA politikası',
      'E-posta güvenliği · SPF, DKIM, DMARC yapılandırması',
      'Gmail · ortak posta kutuları, dağıtım listeleri, takma adlar',
      'Drive ve ortak sürücüler · paylaşım izinleri, yapılandırma',
      'Meet ve Calendar başlangıç ayarları',
      'Mobil cihaz (Gmail, Drive, Meet) yapılandırması',
      'Eski sistemden e-posta ve dosya göçü (gerektiğinde)',
    ],
    excludes: [
      'Google Workspace lisans bedelleri (firmaya doğrudan faturalandırılır)',
      'Kullanıcı eğitimi (ayrı hizmet · Google Workspace Eğitimi)',
      'AppSheet / Apps Script özelleştirmeleri (ayrı kapsam)',
    ],
    whoFor: [
      'Google Workspace\'e yeni geçen firmalar',
      'Mevcut e-posta sisteminden Workspace\'e taşınmak isteyen ekipler',
      'Bulut tabanlı işbirliği yapısı kurmak isteyen şirketler',
      'Hibrit veya uzaktan çalışan ekipler için ortak araç dili oluşturmak isteyenler',
    ],
    process: [
      { num: '01', title: 'Plan seçimi', description: 'Kullanıcı sayısı, ihtiyaç duyulan uygulamalar, mevcut altyapı.' },
      { num: '02', title: 'Tenant ve domain', description: 'Workspace tenant kurulumu, alan adı doğrulama, plan aktivasyonu.' },
      { num: '03', title: 'Kurulum ve göç', description: 'Kullanıcılar, güvenlik kayıtları, Drive yapılandırması, eski sistem göçü.' },
      { num: '04', title: 'Devir', description: 'Yönetim konsolu eğitimi, kullanıcı yönetimi rehberi, sorun çözüm noktaları.' },
    ],
    pricingApproach:
      'ESC Network kapsamında aylık abonelik gerektiren hizmetlerden (Google Workspace dahil) %10 ek hizmet bedeli alınmaz; kurulum, ayarlar ve kullanıcı oluşturma ücretsiz yapılır. Lisans bedelleri firmaya doğrudan faturalandırılır.',
    faq: [
      { q: 'Lisans size mi bana mı faturalanıyor?', a: 'Doğrudan firmanıza. Google fatura keser, bizim üzerimizden geçmez.' },
      { q: 'Outlook\'tan Gmail\'e geçiş zor olur mu?', a: 'Mantık farklı (etiket vs klasör) ama göç süreci sorunsuz · veri kaybı olmadan taşıyoruz. Kullanıcı alışkanlığı için ayrı eğitim önerilir.' },
      { q: 'Eğitim dahil mi?', a: 'Hayır, ayrı hizmettir · Google Workspace Eğitimi sayfasına bakabilirsiniz.' },
    ],
    related: ['google-workspace-egitimi', 'kurumsal-eposta', 'esc-network'],
    order: 6,
  },

  // 7 · Custom Yazılım
  {
    slug: 'custom-yazilim',
    title: 'Custom Yazılım Geliştirme',
    category: 'Yazılım',
    shortDescription: 'Şirkete özel iç araçlar, otomasyonlar, web uygulamaları.',
    heroDescription:
      'Hazır yazılımın yetmediği yerde şirkete özel çözüm üretiyoruz: iç yönetim panelleri, süreç otomasyonları, müşteri portalları, raporlama araçları. Mevcut sistemlerinizle (ERP, CRM, e-posta, depolama) entegre çalışır.',
    includes: [
      'İhtiyaç analizi ve teknik spesifikasyon',
      'UI / UX tasarımı (gerektiğinde)',
      'Backend ve frontend geliştirme',
      'Veritabanı tasarımı',
      'Mevcut sistemlerle entegrasyon (REST API, webhook, SSO)',
      'Hosting ve deploy yapılandırması (Cloudflare, Vercel veya kendi sunucunuz)',
      'Kaynak kodu sizin · GitHub repo erişimi',
      'Yayın sonrası 30 gün hata düzeltme garantisi',
    ],
    excludes: [
      'Donanım maliyetleri (ESC Network kapsamında ayrı tedarik)',
      'Üçüncü parti yazılım lisansları (ayrı kalem)',
      'Sürekli bakım (aylık paket ayrı teklif edilir)',
    ],
    whoFor: [
      'Hazır yazılımın iş süreçlerini karşılayamadığı firmalar',
      'Excel ve manuel iş akışlarını otomatikleştirmek isteyen ekipler',
      'Müşteriye özel portal / hizmet sunmak isteyen şirketler',
      'Mevcut sistemler arası entegrasyon ihtiyacı olan kurumlar',
    ],
    process: [
      { num: '01', title: 'Keşif', description: 'İş süreci analizi, mevcut sistem haritası, problem ve hedef tanımı.' },
      { num: '02', title: 'Spesifikasyon', description: 'Kullanıcı senaryoları, ekran akışları, teknik mimari, sabit fiyat teklifi.' },
      { num: '03', title: 'Geliştirme', description: 'İki haftalık sprintlerle ilerleyen geliştirme, ara demolar, geri bildirim.' },
      { num: '04', title: 'Yayın ve devir', description: 'Test, deploy, kullanıcı eğitimi, kaynak kod devri, 30 gün hata düzeltme garantisi.' },
    ],
    pricingApproach:
      'Proje bazlı sabit fiyat. Spesifikasyon turu sonrası teklif veriyoruz; süre ve karmaşıklığa göre değişir. Aylık bakım anlaşması ayrıca yapılır. Detay için iletişime geçin.',
    faq: [
      { q: 'Hangi teknolojilerle çalışıyorsunuz?', a: 'Web için Next.js, Astro, Node.js / Python backend, PostgreSQL veya SQLite. Mobil için React Native veya native Swift/Kotlin. İhtiyaca göre seçiyoruz.' },
      { q: 'Kaynak kodu kimde kalıyor?', a: 'Sizde. GitHub repository\'si sizin hesabınız altında açılır, gerekli erişimi paylaşırsınız.' },
      { q: 'Bakım dahil mi?', a: 'Yayın sonrası 30 gün hata düzeltme garantisi dahil. Sonrası için aylık bakım paketi veya saat bazlı çalışma seçenekleri var.' },
    ],
    related: ['mobil-app', 'web-tasarim', 'destek-paketleri'],
    order: 7,
  },

  // 8 · Mobil App
  {
    slug: 'mobil-app',
    title: 'Mobil Uygulama Geliştirme',
    category: 'Yazılım',
    shortDescription: 'iOS ve Android için kurumsal mobil uygulamalar.',
    heroDescription:
      'iOS ve Android için kurumsal mobil uygulama geliştiriyoruz: müşteri uygulaması, saha ekibi aracı, iç süreç mobil portali. Tek kod tabanı (React Native) ile hem App Store hem Google Play\'de yayında.',
    includes: [
      'İhtiyaç analizi ve kullanıcı senaryoları',
      'UI / UX tasarımı, prototipleme',
      'React Native ile cross-platform geliştirme (iOS + Android)',
      'Backend API (REST veya GraphQL)',
      'Push notification entegrasyonu',
      'Authentication (e-posta, telefon, sosyal giriş)',
      'App Store ve Google Play yayın süreci',
      'Mevcut sistemlerle entegrasyon (CRM, ERP, e-posta)',
      'Yayın sonrası 30 gün hata düzeltme garantisi',
    ],
    excludes: [
      'App Store / Google Play geliştirici hesabı yıllık ücreti (firmaya ait)',
      'Üçüncü parti servis abonelikleri (push, analytics)',
      'Mağaza yayın sonrası içerik güncellemeleri (aylık bakım kapsamında)',
    ],
    whoFor: [
      'Müşteriye özel mobil uygulama sunmak isteyen firmalar',
      'Saha ekipleri için iç araç gereken kurumlar',
      'Mevcut web servisini mobil olarak da sunmak isteyen şirketler',
      'B2B veya B2C ürününü uygulama mağazasında konumlandırmak isteyenler',
    ],
    process: [
      { num: '01', title: 'Keşif', description: 'Kullanıcı senaryoları, platform kararı (iOS / Android / her ikisi), MVP kapsamı.' },
      { num: '02', title: 'Tasarım', description: 'UI/UX tasarımı, prototip, geri bildirim turu, sabit fiyat teklifi.' },
      { num: '03', title: 'Geliştirme', description: 'İki haftalık sprintlerle geliştirme, beta dağıtım (TestFlight, Firebase), test.' },
      { num: '04', title: 'Yayın', description: 'App Store ve Google Play başvurusu, onay süreci yönetimi, canlıya alma.' },
    ],
    pricingApproach:
      'Proje bazlı sabit fiyat. Spesifikasyon turu sonrası teklif veriyoruz; özellik kapsamı, platform sayısı ve süreye göre değişir. Aylık bakım anlaşması ayrıca yapılır. Detay için iletişime geçin.',
    faq: [
      { q: 'Native mi React Native mi?', a: 'Çoğu kurumsal senaryoda React Native yeterli ve maliyet etkin. Yoğun grafik / cihaz API\'si gereken durumlarda native (Swift / Kotlin) öneriyoruz.' },
      { q: 'Mağaza onay süreci ne kadar?', a: 'Apple App Store: 1-3 gün arası. Google Play: birkaç saat ile 1 gün arası. İlk yayında biraz daha uzayabilir.' },
      { q: 'Bakım ne kapsıyor?', a: 'OS güncellemeleri sonrası uyumluluk, güvenlik yamaları, küçük özellik geliştirme. Aylık paket veya saat bazlı opsiyonel.' },
    ],
    related: ['custom-yazilim', 'web-tasarim', 'destek-paketleri'],
    order: 8,
  },

  // 9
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
    order: 5,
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
    order: 6,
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
    order: 7,
  },

  // 8 · Office 365 Eğitimi
  {
    slug: 'office-365-egitimi',
    title: 'Microsoft 365 Eğitimi',
    category: 'Eğitim',
    shortDescription: 'Outlook, Teams, OneDrive, SharePoint · ekip için pratik kullanım.',
    heroDescription:
      'Microsoft 365 ekosistemini iş akışınıza yedirmek için kurumsal eğitim. Outlook, Teams, OneDrive, SharePoint ve Office uygulamalarını teorik değil, ekibinizin günlük işleri üzerinden öğretiyoruz.',
    includes: [
      'Outlook · ileti yönetimi, takvim, kurallar, imza ve hızlandırma',
      'Teams · kanal yapısı, toplantı, dosya paylaşımı, çağrı',
      'OneDrive ve SharePoint · paylaşım, sürüm yönetimi, izinler',
      'Word, Excel, PowerPoint pratik kullanım ipuçları',
      'OneNote ve Loop · not alma, ortak çalışma',
      'Mobil uygulama yapılandırması',
      'Eğitim sonrası 30 gün e-posta soru desteği',
    ],
    excludes: [
      'Microsoft 365 lisans bedelleri (kurulum ESC Network kapsamında)',
      'Power Platform (Power Automate / Power BI) ayrı eğitim',
      'Sertifika sınavı ücreti',
    ],
    whoFor: [
      'Microsoft 365\'e yeni geçen ekipler',
      'Outlook ve Teams\'i verimli kullanmak isteyen çalışanlar',
      'Yeni işe alımlar için kurumsal onboarding',
      'Dağınık dosya paylaşımını OneDrive/SharePoint\'te düzene sokmak isteyen firmalar',
    ],
    process: [
      { num: '01', title: 'İhtiyaç tespiti', description: 'Ekibin kullanım profili, kritik araçlar ve mevcut sürtünme noktaları.' },
      { num: '02', title: 'Müfredat', description: 'Departman bazlı modüller, süre planı, online/yerinde format kararı.' },
      { num: '03', title: 'Eğitim', description: 'Canlı oturumlar, gerçek senaryolarla uygulamalı çalışma, soru-cevap.' },
      { num: '04', title: 'Takip', description: 'Hatırlatıcı dokümanlar, 30 gün e-posta soru desteği, kullanım metriği.' },
    ],
    pricingApproach:
      'Fiyat: katılımcı sayısı, modül seçimi ve eğitim formatına (online / yerinde) göre teklif edilir. Detay için iletişime geçin.',
    faq: [
      { q: 'Eğitim online mı yerinde mi?', a: 'İkisi de mümkün. Online (Teams) için coğrafi sınır yok, yerinde için İstanbul ve çevresi öncelikli.' },
      { q: 'Süre ne kadar?', a: 'Standart kurumsal modül 8-16 saat arası. Ekibin profil ve seçilen modüllere göre değişir.' },
      { q: 'Sertifika veriyor musunuz?', a: 'ESC Bilişim katılım sertifikası verilir. Microsoft\'un resmi sınav sertifikaları ayrı süreçtir.' },
    ],
    related: ['google-workspace-egitimi', 'kurumsal-eposta', 'destek-paketleri'],
    order: 8,
  },

  // 9 · Google Workspace Eğitimi
  {
    slug: 'google-workspace-egitimi',
    title: 'Google Workspace Eğitimi',
    category: 'Eğitim',
    shortDescription: 'Gmail, Drive, Meet, Docs · işbirliği odaklı kullanım.',
    heroDescription:
      'Google Workspace ile bulut tabanlı işbirliğini ekibinize benimsetmek için pratik eğitim. Gmail, Drive, Meet, Docs/Sheets/Slides ve Calendar üzerinden gerçek kullanım senaryoları.',
    includes: [
      'Gmail · etiket, filtre, şablon, kısayollar',
      'Drive · paylaşım, izin yönetimi, ortak sürücüler',
      'Docs, Sheets, Slides · gerçek zamanlı işbirliği',
      'Meet · toplantı, kayıt, erişim güvenliği',
      'Calendar · randevu sayfası, oda rezervasyonu, zaman dilimi',
      'Keep ve Tasks · not ve görev akışı',
      'Eğitim sonrası 30 gün e-posta soru desteği',
    ],
    excludes: [
      'Google Workspace lisans bedelleri (kurulum ESC Network kapsamında)',
      'AppSheet / Apps Script özelleştirmeleri (ayrı kapsam)',
      'Sertifika sınavı ücreti',
    ],
    whoFor: [
      'Google Workspace\'e yeni geçen ekipler',
      'Bulut tabanlı işbirliği alışkanlığı kazanmak isteyen şirketler',
      'Outlook\'tan Gmail\'e geçen kullanıcılar',
      'Hibrit/uzaktan çalışan ekipler için ortak araç dili oluşturmak isteyen firmalar',
    ],
    process: [
      { num: '01', title: 'İhtiyaç tespiti', description: 'Mevcut kullanım, sürtünme noktaları, hedeflenen işbirliği seviyesi.' },
      { num: '02', title: 'Müfredat', description: 'Departman bazlı modüller, süre planı, eğitim formatı.' },
      { num: '03', title: 'Eğitim', description: 'Canlı oturumlar (Meet), uygulamalı çalışma, gerçek dosyalar üzerinden örnekler.' },
      { num: '04', title: 'Takip', description: 'Hatırlatıcı dokümanlar, 30 gün e-posta soru desteği.' },
    ],
    pricingApproach:
      'Fiyat: katılımcı sayısı, modül seçimi ve eğitim formatına (online / yerinde) göre teklif edilir. Detay için iletişime geçin.',
    faq: [
      { q: 'Outlook\'tan Gmail\'e geçiş zor mu?', a: 'Mantık farklı (etiket vs klasör) ama eğitimde bu farkları doğrudan eşleştirerek anlatıyoruz. 1-2 gün içinde alışılıyor.' },
      { q: 'Süre ne kadar?', a: 'Standart kurumsal modül 6-12 saat arası. Ekibin profil ve seçilen modüllere göre değişir.' },
      { q: 'Sertifika veriyor musunuz?', a: 'ESC Bilişim katılım sertifikası verilir. Google\'ın resmi sertifika programları ayrı süreçtir.' },
    ],
    related: ['office-365-egitimi', 'kurumsal-eposta', 'destek-paketleri'],
    order: 9,
  },

  // 10 · Kurumsal Bilgi Güvenliği
  {
    slug: 'kurumsal-bilgi-guvenligi',
    title: 'Kurumsal Bilgi Güvenliği',
    category: 'Eğitim',
    shortDescription: 'Phishing, parola, sosyal mühendislik · çalışan farkındalığı.',
    heroDescription:
      'En güçlü güvenlik duvarı bile yorgun bir çalışanın tıkladığı bağlantıdan kırılır. Kurumsal bilgi güvenliği eğitimi, ekibinizi olta saldırılarına, sosyal mühendisliğe ve günlük güvenlik hatalarına karşı bilinçlendirir.',
    includes: [
      'Phishing (olta) saldırıları · gerçek örneklerle teşhis',
      'Parola hijyeni ve parola yöneticisi kullanımı',
      'İki faktörlü kimlik doğrulama (2FA / MFA)',
      'Sosyal mühendislik senaryoları',
      'E-posta dolandırıcılığı (BEC, fatura sahteciliği)',
      'Mobil cihaz güvenliği · halka açık Wi-Fi, kayıp/çalıntı durumu',
      'USB ve fiziksel güvenlik',
      'Veri sızıntısı ve gizlilik',
      'Eğitim sonrası simülasyon saldırı testi (opsiyonel)',
    ],
    whoFor: [
      'Tüm çalışanlar (teknik / teknik olmayan ayrımı yok)',
      'Yeni işe alımlar için zorunlu güvenlik onboarding\'i kurmak isteyen firmalar',
      'Phishing saldırısına maruz kalan veya yakın geçmişte sızıntı yaşayan kurumlar',
      'ISO 27001 / KVKK uyum süreci içindeki şirketler',
    ],
    process: [
      { num: '01', title: 'Risk profili', description: 'Sektör, çalışan sayısı, kritik veri türleri, mevcut farkındalık seviyesi.' },
      { num: '02', title: 'Müfredat', description: 'Tehdit senaryoları seçimi, departman bazlı vurgular, süre planı.' },
      { num: '03', title: 'Eğitim', description: 'Gerçek örneklerle uygulamalı oturumlar, tartışma, mini quiz.' },
      { num: '04', title: 'Test ve takip', description: 'Opsiyonel phishing simülasyonu, sonuç raporu, tekrar eğitim önerisi.' },
    ],
    pricingApproach:
      'Fiyat: katılımcı sayısı, eğitim formatı ve simülasyon test seçeneğine göre teklif edilir. Detay için iletişime geçin.',
    faq: [
      { q: 'Eğitim ne sıklıkla tekrarlanmalı?', a: 'Yıllık tazeleme öneriyoruz. Tehditler ve yöntemler hızla değişiyor; bir kez verilen eğitim 6-12 ay sonra etkisini kaybediyor.' },
      { q: 'Phishing simülasyonu nedir?', a: 'Çalışanlara farkında olmadıkları sahte phishing e-postaları gönderiyoruz. Tıklama oranını ölçüyor, raporluyoruz. Yargılayıcı değil, bilinçlendirici.' },
      { q: 'KVKK eğitimi ile aynı mı?', a: 'Hayır. KVKK eğitimi yasal yükümlülükler ve kişisel veri işleme süreçleri. Bu eğitim ekibin günlük güvenlik refleksleri. İkisi tamamlayıcı.' },
    ],
    related: ['kvkk-egitimi', 'destek-paketleri', 'kurumsal-eposta'],
    order: 10,
  },

  // 11 · KVKK Eğitimi
  {
    slug: 'kvkk-egitimi',
    title: 'KVKK Eğitimi',
    category: 'Eğitim',
    shortDescription: 'Kişisel Verilerin Korunması Kanunu · ekip ve süreç farkındalığı.',
    heroDescription:
      'KVKK uyumu, hukuk masasında biten bir iş değil, sahadaki çalışanın günlük refleksleriyle yaşayan bir süreç. Bu eğitim ekibinize kişisel veri işleme prensiplerini, hak ve yükümlülükleri pratik örneklerle aktarır.',
    includes: [
      'KVKK temel kavramlar · kişisel veri, özel nitelikli veri, veri sorumlusu',
      'Veri işleme şartları ve hukuki dayanaklar',
      'Aydınlatma yükümlülüğü ve açık rıza',
      'Veri sorumlusu, veri işleyen, ilgili kişi rollerinin tanımı',
      'VERBİS kayıt yükümlülüğü',
      'İlgili kişi başvurularının yönetimi',
      'Veri ihlal bildirimleri ve süreçleri',
      'Departman bazlı pratik örnekler (İK, satış, pazarlama, müşteri hizmetleri)',
      'Eğitim sonrası soru-cevap dokümanı',
    ],
    whoFor: [
      'KVKK uyum sürecini başlatan firmalar',
      'Aydınlatma metni / açık rıza süreçlerini ekibe doğru anlatamayan kurumlar',
      'İK ve satış ekiplerine özel KVKK farkındalığı kazandırmak isteyen firmalar',
      'KVKK denetimi öncesi ekip hazırlığı yapmak isteyen şirketler',
    ],
    process: [
      { num: '01', title: 'Değerlendirme', description: 'Sektör, veri türleri, mevcut KVKK olgunluğu, hedef katılımcı profili.' },
      { num: '02', title: 'Müfredat', description: 'Genel modül + departman bazlı eklemeler, süre ve format kararı.' },
      { num: '03', title: 'Eğitim', description: 'Canlı oturumlar, gerçek senaryolar, vaka analizi.' },
      { num: '04', title: 'Doküman', description: 'Soru-cevap dokümanı, departman bazlı kontrol listesi, başvuru yönetimi rehberi.' },
    ],
    pricingApproach:
      'Fiyat: katılımcı sayısı, modül seçimi ve eğitim formatına göre teklif edilir. Detay için iletişime geçin.',
    faq: [
      { q: 'Bu eğitim hukuki danışmanlık yerine geçer mi?', a: 'Hayır. Eğitim ekip farkındalığı içindir. Kurumsal aydınlatma metni, sözleşme, VERBİS kaydı gibi konular için hukuki danışman gerekir.' },
      { q: 'Kim katılmalı?', a: 'Kişisel veriyle teması olan herkes · İK, satış, pazarlama, müşteri hizmetleri, IT, operasyon. Yöneticilerin de katılması önemli.' },
      { q: 'Bilgi güvenliği eğitimi ile aynı mı?', a: 'Hayır. KVKK kişisel veri işlemenin hukuki çerçevesi; bilgi güvenliği teknik tehditlere karşı pratik refleksler. İkisi birbirini tamamlar.' },
    ],
    related: ['kurumsal-bilgi-guvenligi', 'destek-paketleri'],
    order: 11,
  },

  // 12 · Claude AI Eğitimi · Zamana partner
  {
    slug: 'claude-ai-egitimi',
    title: 'Claude AI Eğitimi',
    category: 'Eğitim',
    shortDescription: 'Zamana iş birliğiyle 3 ayda Claude\'u şirketinize yerleştirme programı.',
    heroDescription:
      'Claude\'u demo aracı değil, gerçek bir iş ortağı haline getirmek için tasarlanmış 3 aylık dönüşüm programı. CLAUDE.md, prompt kütüphaneleri, MCP entegrasyonları ve gerçek iş senaryoları üzerinden öğretiyoruz · sertifika değil, ölçülebilir sonuç hedefleniyor.',
    includes: [
      'CLAUDE.md mimarisi · şirketinizin Claude\'a anlattığı bağlam',
      'Departman bazlı prompt kütüphaneleri (satış, hukuk, finans, İK, operasyon)',
      'MCP (Model Context Protocol) entegrasyonları',
      'İç şampiyon yetiştirme · ekipte sürdürülebilir bilgi',
      '3 ay açık telefon desteği · 30 dk yanıt garantisi',
      'Bireysel program · 3 haftalık birebir oturumlar',
      'Kurumsal program · 3 aylık dönüşüm, departman bazlı müfredat',
      'Ölçülebilir operasyonel çıktı (sertifika değil sonuç)',
    ],
    whoFor: [
      'Claude deneyimi olmayan teknik olmayan profesyoneller (CEO, satış, hukuk, finans, İK, operasyon)',
      'Freelancer ve bağımsız öğrenenler (Bireysel Program)',
      'KOBİ ve orta ölçekli firmalar · 6+ çalışan (Kurumsal Program)',
      'AI dönüşümünü gerçek operasyona yedirmek isteyen şirketler',
    ],
    process: [
      { num: '01', title: 'Tanışma', description: 'Mevcut iş süreçleri, Claude potansiyeli olan alanlar, hedef tanımı.' },
      { num: '02', title: 'CLAUDE.md ve prompt kütüphanesi', description: 'Şirket bağlamını yazıyoruz, departman bazlı prompt setlerini kuruyoruz.' },
      { num: '03', title: 'Uygulama ve şampiyon', description: 'Ekip Claude\'u günlük işlerinde kullanmaya başlar; iç şampiyon yetişir.' },
      { num: '04', title: 'Sonuç ve sürdürme', description: 'Ölçülebilir operasyonel çıktı raporu, 3 ay açık telefon desteği.' },
    ],
    pricingApproach:
      'Bireysel program (3 hafta birebir): placeholder · detay için iletişime geçin. Kurumsal program (3 aylık dönüşüm): placeholder · katılımcı sayısı, departman kapsamı ve müfredat detayına göre teklif edilir.',
    faq: [
      { q: 'Zamana ile ESC Bilişim ilişkisi nedir?', a: 'Zamana, Claude AI eğitimi konusunda ESC Bilişim\'in partner firmasıdır. Eğitim Zamana metodolojisi ve ekibiyle, ESC Bilişim koordinasyonunda gerçekleşir.' },
      { q: 'Teknik bilgim yok, anlayabilir miyim?', a: 'Program teknik olmayan profesyoneller için tasarlandı. Hedef kitle CEO, satış, hukuk, finans, İK ve operasyon ekipleri.' },
      { q: 'Sertifika veriyor musunuz?', a: 'Hedefimiz sertifika değil, Claude\'un günlük iş akışınıza yerleşmesi ve ölçülebilir operasyonel çıktı. Katılım dokümanı verilir.' },
      { q: '3 ay sonra ne oluyor?', a: 'İç şampiyon yetişmiş, prompt kütüphanesi şirketin malı olmuş, CLAUDE.md güncellenebilir hale gelmiş olur. İsterseniz devam eden destek ayrıca planlanır.' },
    ],
    related: ['kurumsal-bilgi-guvenligi', 'kvkk-egitimi'],
    order: 12,
    partner: {
      name: 'Zamana',
      logoUrl: '/zamana-logo.webp',
      url: 'https://zamana.com.tr',
      note: 'Bu program ESC Bilişim\'in partner firması Zamana metodolojisiyle ve ekibiyle gerçekleştirilir. Zamana\'nın sloganı: "Claude, doğru öğretildiğinde şirketinizi 3 ayda dönüştürür."',
    },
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
