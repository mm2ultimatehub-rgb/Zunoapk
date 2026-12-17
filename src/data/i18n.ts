import { ThemeSeedId } from '../utils/zunoTheme';

export type Locale = 'tr' | 'en';

export interface LyricLine {
  timeSec: number;
  original: string;
  translation: string;
}

export interface TrackItem {
  id: string;
  title: string;
  artist: string;
  album: string;
  durationSec: number;
  coverUrl: string;
  themeId: Exclude<ThemeSeedId, 'auto'>;
  freqs: [number, number, number];
  lyrics: LyricLine[];
}

export const DEMO_TRACKS: TrackItem[] = [
  {
    id: 'solstice',
    title: 'Basalt Horizon',
    artist: 'Mina Sol',
    album: 'Solstice Archive',
    durationSec: 188,
    coverUrl: '/src/assets/images/zuno_album_solstice_1797488287091.jpg',
    themeId: 'aqua',
    freqs: [164.81, 246.94, 329.63],
    lyrics: [
      { timeSec: 0, original: 'Bazalt sırtların üzerinde serin ufuk', translation: 'Cool horizon above dark basalt ridges' },
      { timeSec: 36, original: 'Uzak adımlardan kalan sakin yankı', translation: 'Calm echo carried from distant footsteps' },
      { timeSec: 78, original: 'Rüzgârın çizdiği dalgalar boyunca akış', translation: 'Flowing along waves drawn by the wind' },
      { timeSec: 120, original: 'Gece boyunca kesintisiz yankılanır', translation: 'Resonating seamlessly through the night' },
    ],
  },
  {
    id: 'nocturne',
    title: 'Amber Refraction',
    artist: 'Kaan Arda',
    album: 'Nocturne Sessions',
    durationSec: 214,
    coverUrl: '/src/assets/images/zuno_album_nocturne_1797488286976.jpg',
    themeId: 'amber',
    freqs: [146.83, 220.0, 293.66],
    lyrics: [
      { timeSec: 0, original: 'Camın ardında kırılan akşam ışığı', translation: 'Evening light refracting behind ribbed glass' },
      { timeSec: 40, original: 'Her frekansta yavaşça şekil değiştirir ses', translation: 'Sound shifts its shape across every frequency' },
      { timeSec: 84, original: 'Sessizlik ve ritim arasında ince bir iz', translation: 'A fine contour line between silence and pulse' },
      { timeSec: 128, original: 'Sıcak tungsten izinde derin bir nefes', translation: 'A deep breath along warm tungsten light' },
    ],
  },
  {
    id: 'kinetic',
    title: 'Anodized Pulse',
    artist: 'Rota Collective',
    album: 'Kinetic Mono',
    durationSec: 242,
    coverUrl: '/src/assets/images/zuno_album_kinetic_1797488287407.jpg',
    themeId: 'lavender',
    freqs: [130.81, 196.0, 261.63],
    lyrics: [
      { timeSec: 0, original: 'Metal yüzeyde parlayan tek bir çizgi', translation: 'A single beam across brushed metal grooves' },
      { timeSec: 45, original: 'Nabız gibi atan düşük bas darbesi', translation: 'Low bass pulse beating steadily beneath' },
      { timeSec: 95, original: 'Karanlık stüdyoda netleşen her ayrıntı', translation: 'Every detail sharpened inside the dark studio' },
    ],
  },
];

export const ZUNO_ECOSYSTEM_MODULES = [
  {
    name: 'ZUNO Core',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO-Core',
    roleTr: 'Çekirdek ses oynatma, çevrimiçi akış ve yerel kütüphane motoru',
    roleEn: 'Core playback pipeline, streaming, and local library engine',
  },
  {
    name: 'ZUNO Lyrics',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO-Lyrics',
    roleTr: 'Zaman senkronlu şarkı sözü, çeviri ve romanizasyon modülü',
    roleEn: 'Time-synced lyrics, line translation, and romanization module',
  },
  {
    name: 'ZUNO IconPack',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO-IconPack',
    roleTr: 'ZUNO Icon Store ile senkronize topluluk ikon paketi kataloğu',
    roleEn: 'Community icon pack catalog synced with ZUNO Icon Store',
  },
  {
    name: 'ZUNO Obfuscator',
    url: 'https://github.com/mm2ultimatehub-rgb/ZUNO-Obfuscator',
    roleTr: 'Release APK derlemeleri için özel güvenlik ve koruma katmanı',
    roleEn: 'Build-time hardening and protection layer for release APKs',
  },
] as const;

export interface AppScreenshotItem {
  id: string;
  src: string;
  accentHex: string;
  titleTr: string;
  titleEn: string;
  subtitleTr: string;
  subtitleEn: string;
  descTr: string;
  descEn: string;
  highlightsTr: [string, string, string];
  highlightsEn: [string, string, string];
}

export const APP_SCREENSHOTS: AppScreenshotItem[] = [
  {
    id: 'now-playing',
    src: '/assets/aistudio/Screenshot_2026-12-17-10-40-41-213_com.zuno.music_beac3078.jpg',
    accentHex: '#8FB2FF',
    titleTr: 'Şimdi Oynatılıyor',
    titleEn: 'Now Playing',
    subtitleTr: 'Organik Kapak & Dalgalı İlerleme Çubuğu',
    subtitleEn: 'Organic Cover & Wavy Seek Bar',
    descTr: 'Albüm kapağının baskın tonu tüm oynatıcı yüzeyini boyar; 6 silüet arasında şekil değiştiren kapak altında açılı senkronize söz akışı ve dalgalı ilerleme çubuğu yer alır.',
    descEn: 'Dominant artwork hues tint the entire player surface, pairing a 6-shape morphing cover with tilted synchronized lyrics and ZUNO’s signature wavy seek bar.',
    highlightsTr: ['Dinamik kapak renk çıkarma', 'Açılı satır içi söz önizlemesi', '6 ikonlu hızlı aksiyon iskelesi'],
    highlightsEn: ['Dynamic cover color extraction', 'Tilted inline lyric preview', '6-action bottom control dock'],
  },
  {
    id: 'home-zunox',
    src: '/assets/aistudio/Screenshot_2026-12-17-10-40-34-769_com.zuno.music_dcd4454c.jpg',
    accentHex: '#A3F0F0',
    titleTr: 'Ana Sayfa & Zunox',
    titleEn: 'Home & Zunox',
    subtitleTr: 'Akıllı Yol Arkadaşı ve Ruh Hali Akışı',
    subtitleEn: 'Smart Companion & Mood Feed',
    descTr: 'ZUNO açılış ekranında aktif parçayı takip ederken "Zunox ile tanış" kartı kişisel öneriler sunar; Enerjik, Keyifli ve Rahatlama filtreleriyle akışa tek dokunuşla geçersiniz.',
    descEn: 'Track active playback from the top card, launch Zunox your smart music companion, and filter quick picks with instant mood chips.',
    highlightsTr: ['Zunox akıllı müzik asistanı', 'Tek dokunuşlu ruh hali filtreleri', 'Halkalı yüzen mini oynatıcı'],
    highlightsEn: ['Zunox smart music companion', 'One-tap mood chips', 'Floating circular-progress mini player'],
  },
  {
    id: 'lyrics-romanization',
    src: '/assets/aistudio/Screenshot_2026-12-17-10-40-44-780_com.zuno.music_066c9d25.jpg',
    accentHex: '#93C5FD',
    titleTr: 'Sözler & Romanizasyon',
    titleEn: 'Lyrics & Romanization',
    subtitleTr: 'Zaman Senkronlu Çift Satır Görünüm',
    subtitleEn: 'Time-Synced Dual-Line View',
    descTr: 'ZUNO Lyrics motoru, yabancı parçalarda orijinal metnin hemen altında okunuş romanizasyonunu veya satır çevirisini odaklanmış tipografiyle senkronize biçimde kaydırır.',
    descEn: 'The ZUNO Lyrics engine scrolls original verses paired cleanly with romanization or line translation in high-contrast synchronized typography.',
    highlightsTr: ['Milisaniye hassaslığında satır takibi', 'Otomatik romanizasyon alt satırı', 'Satıra dokunarak zamana atlama'],
    highlightsEn: ['Millisecond-accurate line tracking', 'Automatic romanization subtitle', 'Tap any verse to seek'],
  },
  {
    id: 'discover',
    src: '/assets/aistudio/Screenshot_2026-12-17-10-40-52-601_com.zuno.music_ecc1f53a.jpg',
    accentHex: '#A3F0F0',
    titleTr: 'Müzik Keşfi',
    titleEn: 'Music Discovery',
    subtitleTr: 'YouTube Müzik Arama & Tür Kartları',
    subtitleEn: 'YouTube Music Search & Mood Grid',
    descTr: 'Yerel arşivinizin yanında çevrimiçi katalogda anında arama yapın; Önerilenler sekmesi ve Ruh Hali & Türler ızgarasıyla yeni listelere reklamsız ulaşın.',
    descEn: 'Search the online catalog alongside your local library and browse curated Mood & Genre cards through an uncluttered discovery interface.',
    highlightsTr: ['Doğrudan YouTube Müzik araması', 'Keşfet ve Önerilenler sekmeleri', 'Ruh Hali & Türler kart ızgarası'],
    highlightsEn: ['Direct YouTube Music search', 'Discover & Recommended tabs', 'Mood & Genre card grid'],
  },
  {
    id: 'library-bento',
    src: '/assets/aistudio/Screenshot_2026-12-17-10-40-59-483_com.zuno.music_5a532f2b.jpg',
    accentHex: '#7DE2D1',
    titleTr: 'Kütüphane Koleksiyonu',
    titleEn: 'Music Library',
    subtitleTr: 'Bento Kartları & Yerel Dosyalar',
    subtitleEn: 'Bento Tiles & Local Audio',
    descTr: 'Beğenilen şarkılar, çevrimdışı indirilenler, anında çalınan önbellek ve cihazınızdaki yerel ses dosyaları tek bir Bento düzeninde düzenli biçimde gruplanır.',
    descEn: 'Liked songs, offline downloads, instant cache, Top 50, and local device audio tracks live cleanly inside an interactive Bento library layout.',
    highlightsTr: ['Yerel cihaz dosyaları tarayıcısı', 'Çevrimdışı indirilenler ve önbellek', 'En Çok Çalınan & Üstüm 50'],
    highlightsEn: ['Local audio file scanner', 'Offline downloads & instant cache', 'Most Played & Top 50'],
  },
  {
    id: 'control-center',
    src: '/assets/aistudio/Screenshot_2026-12-17-10-40-56-342_com.zuno.music_ce67a67a.jpg',
    accentHex: '#9CD9D9',
    titleTr: 'Kontrol Merkezi',
    titleEn: 'Control Center',
    subtitleTr: 'Görünüm, Hesap & Tema Ayarları',
    subtitleEn: 'Appearance & Account Hub',
    descTr: 'ZUNO Kontrol Merkezi çalma, görünüm ve hesap ayarlarını temiz kartlar içinde toplar; organik profil çerçevesi ve alttaki yüzen oynatıcı kesintisiz eşlik eder.',
    descEn: 'Centralized playback, appearance, and account controls featuring organic avatar silhouettes and ZUNO’s persistent floating mini player.',
    highlightsTr: ['ZUNO dalga formu kimlik başlığı', 'Organik şekilli profil çerçevesi', 'Yüzen kontrol & alt navigasyon'],
    highlightsEn: ['ZUNO waveform header card', 'Organic avatar frame', 'Floating mini player & nav dock'],
  },
  {
    id: 'quick-picks',
    src: '/assets/aistudio/Screenshot_2026-12-17-10-40-38-255_com.zuno.music_1393b53c.jpg',
    accentHex: '#A3F0F0',
    titleTr: 'Hızlı Seçimler',
    titleEn: 'Quick Picks',
    subtitleTr: 'Kesintisiz Devam Etme & Yüzen İskele',
    subtitleEn: 'Continue Listening & Glass Dock',
    descTr: 'Dikey vurgu çizgili bölüm başlıkları, büyük oynat tuşlu öne çıkan karusel ve yarı saydam yüzen mini oynatıcı ile tek elle hızlı kontrol sağlar.',
    descEn: 'Section accent bars, prominent carousel cards, and a translucent bottom player dock built for effortless one-handed browsing.',
    highlightsTr: ['Akua vurgulu bölüm çizgileri', 'Tek dokunuşlu öne çıkan oynatıcı', 'Yarı saydam yüzen alt navigasyon'],
    highlightsEn: ['Aqua-accented section dividers', 'Large one-tap featured play action', 'Translucent floating navigation bar'],
  },
];

export const COPY = {
  tr: {
    nav: {
      screens: 'Ekranlar',
      equalizer: 'Ses Stüdyosu',
      ecosystem: 'Ekosistem',
      install: 'İndir & Kur',
      downloadCta: 'APK İndir',
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
    },
    hero: {
      metaVersion: 'v16.0.43',
      metaPackage: 'com.zuno.music',
      metaTech: 'Kotlin · Jetpack Compose',
      headline: 'Kişiselleştirilebilir, organik ve akıcı Android müzik deneyimi.',
      subheadline:
        'ZUNO; çevrimiçi keşif ile yerel müzik kütüphanesini, albüm kapağına göre renklenen Material 3 Expressive arayüzü, şekil değiştiren organik oynatıcıyı ve senkronize şarkı sözlerini bir araya getirir.',
      primaryCta: 'APK İndir (arm64 · v16.0.43)',
      copyLink: 'Bağlantıyı Kopyala',
      copiedLink: 'Bağlantı Kopyalandı',
      githubLink: 'GitHub Deposu',
      iconStoreLink: 'ZUNO Icon Store',
      metrics: [
        { value: 'v16.0.43', label: 'İmzalı Release' },
        { value: '6 APK', label: 'arm64 · FOSS · TV' },
        { value: 'API 26+', label: 'Android 8.0 ve üzeri' },
      ],
      playerTabCover: 'Oynatıcı',
      playerTabLyrics: 'Sözler',
      playerTabAod: 'AOD',
      playLabel: 'Oynat',
      pauseLabel: 'Duraklat',
      prevLabel: 'Önceki parça',
      nextLabel: 'Sonraki parça',
      morphShapeLabel: 'Form Değiştir',
      muteAudioLabel: 'Önizleme sesini kapat',
      enableAudioLabel: 'Önizleme sesini aç',
      audioHintOn: 'Sentez açık',
      audioHintOff: 'Sessiz mod',
      aodSubtitle: 'ZUNO Always-On Display Modu',
      aodClockNote: 'AMOLED ekranlarda pil dostu dokunmatik kilitleme görünümü',
    },
    features: {
      sectionTitle: 'Ses ve Görünüm Stüdyosu',
      sectionDesc:
        'ZUNO sadece çalmaz; dinlediğiniz parçanın karakterine göre arayüzü ve ses hattını canlı olarak şekillendirir.',
      eqTitle: '01. Hassas 5 Bant Konsol Ekolayzırı',
      eqDesc:
        'Frekans sürgülerini sürükleyin veya hazır akustik profillerden birini seçin; ses eğrisi ve tonlama anında güncellenir.',
      presets: {
        flat: 'Doğal',
        vinyl: 'Sıcak Plak',
        bass: 'Derin Bas',
        vocal: 'Vokal Netliği',
        night: 'Gece Modu',
      },
      resetEq: 'Sıfırla',
      speedLabel: 'Oynatma Hızı',
      crossfadeLabel: 'Crossfade',
      themeStudioTitle: '02. Material 3 Theme Studio (Canlı Renk)',
      themeStudioDesc:
        'Kapaktan otomatik renk çıkarın veya ZUNO tema tohumlarından birini seçerek tüm arayüz vurgusunu anında değiştirin.',
      themeSeeds: {
        auto: 'Kapaktan Çek',
        aqua: 'Buz Akua',
        amber: 'Tungsten',
        sage: 'Adaçayı',
        lavender: 'Lavanta',
      },
      items: [
        {
          title: '03. Organik Kapak ve ZunoPulse',
          desc: 'Albüm kapağı çalma sırasında 6 organik silüet arasında akıcı biçimde dönüşür; çift ZunoPulse konturu ve dalgalı ilerleme çubuğu ritmi izler.',
          stat: 'ZunoNowPlayingVisuals · ZunoPulseVisualizer',
        },
        {
          title: '04. Senkronize Sözler ve Çeviri',
          desc: 'ZUNO Lyrics ile zaman senkronlu şarkı sözlerini, satır çevirilerini ve desteklenen parçalarda romanizasyon görünümünü anında takip edin.',
          stat: 'ZUNO-Lyrics · Çeviri & Romanizasyon',
        },
      ],
    },
    ecosystem: {
      sectionTitle: 'Açık Kaynak ZUNO Ekosistemi',
      sectionDesc:
        'ZUNO, bağımsız olarak sürdürülen modüler bir mimariye ve günlük ikon kataloğu senkronizasyonuna sahiptir.',
      iconStoreTitle: 'ZUNO Icon Store & Günlük Derleme',
      iconStoreDesc:
        'Topluluk ikon kataloğunda günlük 20 yeni ikon eşiği aşıldığında GitHub Actions otomatik senkronizasyon yapıp sürümü artırır ve yeni imzalı APK derler.',
      iconStoreCta: 'ZUNO Icon Store’u Aç',
      integrationsTitle: 'Yerleşik Sistem Entegrasyonları',
      integrations: [
        'Zunox Akıllı Yol Arkadaşı',
        'Android Auto',
        'Last.fm & ListenBrainz',
        'Discord Rich Presence',
        'AOD Dokunmatik Kilit',
        'Yedekleme & İçe Aktarma',
      ],
    },
    gallery: {
      sectionEyebrow: 'Gerçek Uygulama Arayüzü · com.zuno.music',
      sectionTitle: 'Doğrudan ZUNO İçinden Canlı Ekranlar',
      sectionDesc:
        'Tasarım maketleri değil, v16.0.43 Android sürümünden alınmış gerçek ekranlar. Kartlara tıklayarak veya oklarla geçiş yaparak her arayüz katmanını yakından inceleyin.',
      autoCycleOn: 'Otomatik Geçiş Açık',
      autoCycleOff: 'Otomatik Geçiş',
      zoomLabel: 'Tam Boyut İncele',
      closeLightbox: 'Görseli kapat',
      prevScreen: 'Önceki ekran',
      nextScreen: 'Sonraki ekran',
      screenListLabel: 'Uygulama ekranları',
    },
    install: {
      sectionTitle: 'Sürüm Paketleri ve Kurulum',
      sectionDesc:
        'Cihaz özelliklerinize uygun resmi v16.0.43 APK dosyasını otomatik belirleyin veya tüm mimari paketlerine tek listeden ulaşın.',
      checkerTitle: 'Cihazınıza Uygun APK Seçici',
      checkerDesc:
        'Android sürümünüzü, işlemci mimarinizi ve Google Play Servisleri durumunu seçin; en uygun v16.0.43 APK paketini hemen alın.',
      androidLabel: 'Android Sürümü',
      archLabel: 'İşlemci Mimarisi',
      gmsLabel: 'Google Servisleri (GMS / FOSS)',
      gmsYes: 'GMS Var (Standart Android)',
      gmsNo: 'GMS Yok (FOSS / Huawei / Özel ROM)',
      verdicts: {
        compatible_arm64_gms: {
          title: 'Önerilen Paket: GMS Mobile arm64-v8a',
          detail: 'Modern 64-bit Android cihazlar için optimize edilmiş standart sürüm: app-gms-mobile-arm64-release.apk (44.3 MB).',
        },
        compatible_foss: {
          title: 'Önerilen Paket: FOSS Universal (GMS Gerektirmez)',
          detail: 'Google Play Servisleri bulunmayan cihazlar ve özel ROM’lar için resmi FOSS derlemesi: app-foss-mobile-universal-release.apk (45.4 MB).',
        },
        compatible_alt_arch: {
          title: 'Önerilen Mimari Paketi Hazır',
          detail: 'Seçtiğiniz işlemci mimarisi için derlenen resmi v16.0.43 paketi doğrudan indirmeye hazırdır.',
        },
        unsupported_android: {
          title: 'Minimum Android 8.0 (API 26) Gerekli',
          detail: 'ZUNO (com.zuno.music), Jetpack Compose ve modern medya servisleri için en az Android 8.0 gerektirir.',
        },
      },
      downloadMatchedCta: 'Eşleşen APK İndir',
      allBuildsTitle: 'Tüm Resmi v16.0.43 Sürüm Dosyaları (6 Paket)',
      specsTitle: 'Uygulama Teknik Künyesi',
      specs: [
        { label: 'Uygulama Kimliği', value: 'com.zuno.music' },
        { label: 'Sürüm Etiketi', value: 'v16.0.43' },
        { label: 'Minimum Android', value: 'Android 8.0 (API 26)' },
        { label: 'Teknoloji', value: 'Kotlin · Jetpack Compose' },
        { label: 'Lisans & Köken', value: 'GPL-3.0 · ArchiveTune Fork' },
      ],
      stepsTitle: '3 Adımda APK Kurulumu',
      steps: [
        {
          title: '1. Uygun APK dosyasını indirin',
          desc: 'Cihazınız için önerilen APK paketini indirin (çoğu telefon için arm64 GMS).',
        },
        {
          title: '2. Kaynak iznini onaylayın',
          desc: 'Dosyayı açtığınızda tarayıcınız veya dosya yöneticiniz için "Bu kaynaktan izin ver" seçeneğini etkinleştirin.',
        },
        {
          title: '3. Yükleyin ve güncel tutun',
          desc: 'Mevcut ZUNO kurulumunu güncellerken aynı imzalı resmi GitHub Releases paketini üzerine kurmanız yeterlidir.',
        },
      ],
      faqTitle: 'Sık Sorulan Sorular',
      faqs: [
        {
          q: 'GMS ve FOSS sürümleri arasındaki fark nedir?',
          a: 'GMS sürümü Google Cast ve Google Play Servisleri entegrasyonunu içerir. FOSS sürümü ise Google bağımlılıkları olmadan tamamen açık kaynak bileşenlerle çalışır.',
        },
        {
          q: 'ZUNO Icon Store nasıl çalışır?',
          a: 'ZUNO Icon Store topluluk ikon kataloğuyla bağlantılıdır; günlük 20 yeni ikon eşiği aşıldığında GitHub Actions kataloğu senkronize edip yeni imzalı APK derlemesi başlatır.',
        },
        {
          q: 'Mevcut ZUNO kurulumunu güncellerken verilerim silinir mi?',
          a: 'Hayır. Aynı imzalama anahtarıyla üretilen resmi GitHub Releases APK paketlerini doğrudan mevcut uygulamanın üzerine kurabilirsiniz.',
        },
      ],
    },
    footer: {
      tagline: 'Kotlin & Jetpack Compose ile geliştirilen bağımsız Android müzik oynatıcısı.',
      directDownload: 'arm64 APK İndir',
      iconStore: 'ZUNO Icon Store',
      releaseNotes: 'GitHub v16.0.43',
      copyUrl: 'Bağlantıyı Kopyala',
      copyright: 'ZUNO · com.zuno.music · GPL-3.0 (ArchiveTune tabanlı bağımsız çatal)',
    },
  },
  en: {
    nav: {
      screens: 'Screens',
      equalizer: 'Audio Studio',
      ecosystem: 'Ecosystem',
      install: 'Install',
      downloadCta: 'Download APK',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      metaVersion: 'v16.0.43',
      metaPackage: 'com.zuno.music',
      metaTech: 'Kotlin · Jetpack Compose',
      headline: 'Customizable, organic, and expressive music playback for Android.',
      subheadline:
        'ZUNO unites online discovery and local audio playback with dynamic cover-extracted Material 3 Expressive colors, morphing organic visuals, and synchronized translated lyrics.',
      primaryCta: 'Download APK (arm64 · v16.0.43)',
      copyLink: 'Copy Download Link',
      copiedLink: 'Link Copied',
      githubLink: 'GitHub Repository',
      iconStoreLink: 'ZUNO Icon Store',
      metrics: [
        { value: 'v16.0.43', label: 'Signed Release' },
        { value: '6 APKs', label: 'arm64 · FOSS · TV' },
        { value: 'API 26+', label: 'Android 8.0 or newer' },
      ],
      playerTabCover: 'Player',
      playerTabLyrics: 'Lyrics',
      playerTabAod: 'AOD',
      playLabel: 'Play',
      pauseLabel: 'Pause',
      prevLabel: 'Previous track',
      nextLabel: 'Next track',
      morphShapeLabel: 'Morph Shape',
      muteAudioLabel: 'Mute synth preview',
      enableAudioLabel: 'Enable synth preview',
      audioHintOn: 'Synth on',
      audioHintOff: 'Visual mode',
      aodSubtitle: 'ZUNO Always-On Display Mode',
      aodClockNote: 'Battery-friendly AMOLED touch-lock view during playback',
    },
    features: {
      sectionTitle: 'Audio & Visual Studio',
      sectionDesc:
        'ZUNO adapts both sound shaping and dynamic surface color live to every track in your queue.',
      eqTitle: '01. Precision 5-Band Console Equalizer',
      eqDesc:
        'Drag the vertical console faders or pick an acoustic profile; the SVG frequency curve updates in real time.',
      presets: {
        flat: 'Flat',
        vinyl: 'Warm Vinyl',
        bass: 'Deep Bass',
        vocal: 'Vocal Clarity',
        night: 'Late Night',
      },
      resetEq: 'Reset',
      speedLabel: 'Playback Speed',
      crossfadeLabel: 'Crossfade',
      themeStudioTitle: '02. Material 3 Theme Studio (Live)',
      themeStudioDesc:
        'Extract palette colors dynamically from the active cover or lock in a custom ZUNO seed across the interface.',
      themeSeeds: {
        auto: 'Extract Cover',
        aqua: 'Ice Aqua',
        amber: 'Tungsten',
        sage: 'Sage',
        lavender: 'Lavender',
      },
      items: [
        {
          title: '03. Organic Cover & ZunoPulse',
          desc: 'Album artwork morphs smoothly across 6 organic silhouettes while playing, framed by dual ZunoPulse contour trails and a wavy seek path.',
          stat: 'ZunoNowPlayingVisuals · ZunoPulseVisualizer',
        },
        {
          title: '04. Synchronized Lyrics & Translation',
          desc: 'Follow time-synced lyrics powered by ZUNO Lyrics, with line-by-line translations and romanization support where available.',
          stat: 'ZUNO-Lyrics · Translation & Romanization',
        },
      ],
    },
    ecosystem: {
      sectionTitle: 'Open-Source ZUNO Ecosystem',
      sectionDesc:
        'Maintained with modular Kotlin libraries and automated daily ZUNO Icon Store synchronization.',
      iconStoreTitle: 'ZUNO Icon Store & Daily Builds',
      iconStoreDesc:
        'When 20+ new public icons arrive in the catalog, GitHub Actions syncs the icon pack, increments the version, and signs a fresh APK release.',
      iconStoreCta: 'Open ZUNO Icon Store',
      integrationsTitle: 'Built-In Integrations',
      integrations: [
        'Zunox Smart Companion',
        'Android Auto',
        'Last.fm & ListenBrainz',
        'Discord Rich Presence',
        'AOD Touch Lock',
        'Backup & Import',
      ],
    },
    gallery: {
      sectionEyebrow: 'Actual App Interface · com.zuno.music',
      sectionTitle: 'Real Screens Inside ZUNO',
      sectionDesc:
        'Authentic screenshots captured directly from ZUNO on Android. Click any screen or step through the stage to explore Now Playing, Zunox, Lyrics, Discovery, and Library.',
      autoCycleOn: 'Auto Cycle On',
      autoCycleOff: 'Auto Cycle',
      zoomLabel: 'Inspect Full View',
      closeLightbox: 'Close preview',
      prevScreen: 'Previous screen',
      nextScreen: 'Next screen',
      screenListLabel: 'App screenshots',
    },
    install: {
      sectionTitle: 'Release Builds & Installation',
      sectionDesc:
        'Identify the exact v16.0.43 APK built for your phone or browse every official release variant below.',
      checkerTitle: 'Device APK Matcher',
      checkerDesc:
        'Pick your Android version, CPU architecture, and Google Services setup to get the matching v16.0.43 APK.',
      androidLabel: 'Android Version',
      archLabel: 'CPU Architecture',
      gmsLabel: 'Google Services (GMS / FOSS)',
      gmsYes: 'GMS Included (Standard Android)',
      gmsNo: 'No GMS (FOSS / Huawei / Custom ROM)',
      verdicts: {
        compatible_arm64_gms: {
          title: 'Recommended Build: GMS Mobile arm64-v8a',
          detail: 'Optimized release package for modern 64-bit Android devices: app-gms-mobile-arm64-release.apk (44.3 MB).',
        },
        compatible_foss: {
          title: 'Recommended Build: FOSS Universal (No GMS)',
          detail: 'Official FOSS build for devices without Google Play Services: app-foss-mobile-universal-release.apk (45.4 MB).',
        },
        compatible_alt_arch: {
          title: 'Matched Architecture Build Ready',
          detail: 'Your selected CPU architecture has a dedicated v16.0.43 release APK ready to download.',
        },
        unsupported_android: {
          title: 'Android 8.0 (API 26) Minimum Required',
          detail: 'ZUNO (com.zuno.music) requires Android 8.0 or newer for Jetpack Compose and media services.',
        },
      },
      downloadMatchedCta: 'Download Matched APK',
      allBuildsTitle: 'All Official v16.0.43 Release APKs (6 Builds)',
      specsTitle: 'App Specification',
      specs: [
        { label: 'Application ID', value: 'com.zuno.music' },
        { label: 'Release Tag', value: 'v16.0.43' },
        { label: 'Minimum Android', value: 'Android 8.0 (API 26)' },
        { label: 'Tech Stack', value: 'Kotlin · Jetpack Compose' },
        { label: 'License & Fork', value: 'GPL-3.0 · ArchiveTune Fork' },
      ],
      stepsTitle: 'Install in 3 Steps',
      steps: [
        {
          title: '1. Download the matching APK',
          desc: 'Download the APK recommended for your device (arm64 GMS for most modern phones).',
        },
        {
          title: '2. Allow installation source',
          desc: 'When opening the file, grant your browser or file manager "Allow from this source" permission.',
        },
        {
          title: '3. Install & update cleanly',
          desc: 'To update an existing installation, install newer official signed APKs from GitHub Releases directly over it.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'What is the difference between GMS and FOSS builds?',
          a: 'The GMS build includes Google Cast and Play Services integrations, while the FOSS build runs purely on open-source components without Google dependencies.',
        },
        {
          q: 'How does the ZUNO Icon Store work?',
          a: 'ZUNO connects to the public ZUNO Icon Store catalog. GitHub Actions automatically syncs new icons and triggers a signed APK release build.',
        },
        {
          q: 'Will updating erase my playlists or settings?',
          a: 'No. Installing an official APK signed with the same release key updates ZUNO in place while preserving your data.',
        },
      ],
    },
    footer: {
      tagline: 'Independently maintained Android music player built with Kotlin & Jetpack Compose.',
      directDownload: 'Download arm64 APK',
      iconStore: 'ZUNO Icon Store',
      releaseNotes: 'GitHub v16.0.43',
      copyUrl: 'Copy Download Link',
      copyright: 'ZUNO · com.zuno.music · GPL-3.0 (Independent fork of ArchiveTune)',
    },
  },
} as const;
