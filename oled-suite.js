/* Lampa OLED Suite v1.5.1 | Samsung TV / Tizen | Generated via npm run build */

(function () {

  'use strict';

  /* ========== 00_core.js ========== */
  var VERSION = '1.5.1';
  var NS = 'oled_suite';

  var SCRIPT_ORIGIN = '';
  try {
    if (typeof document !== 'undefined' && document.currentScript && document.currentScript.src) {
      var mOrigin = String(document.currentScript.src).match(/^(https?:\/\/[^\/]+)/i);
      if (mOrigin && !/(?:github\.io|githubusercontent\.com|jsdelivr\.net|unpkg\.com)$/i.test(mOrigin[1])) {
        SCRIPT_ORIGIN = mOrigin[1];
      }
    }
  } catch (e) {}

  var Suite = (typeof window !== 'undefined' ? (window.LampaOledSuite = window.LampaOledSuite || {}) : {});
  Suite.version = VERSION;
  Suite.ns = NS;
  Suite.scriptOrigin = SCRIPT_ORIGIN;

  var I18N = {
    ru: {
      plugin_name: 'OLED Suite',
      plugin_desc: 'Пакет для Samsung OLED (Tizen): умный анализ торрентов, прямой UA Онлайн (HLS) и персональный Gemini AI кино-консьерж.',
      set_torrents_on: 'Анализ торрентов для Samsung OLED',
      set_torrents_on_desc: 'Метки качества и рисков. На выделенной раздаче видны дорожки и кодеки.',
      set_smart_sort: 'Пункт «OLED Smart» в сортировке',
      set_smart_sort_desc: 'Выберите с пульта для текущего списка. Для возврата выберите любую обычную сортировку.',
      set_quality_mode: 'Приоритет качества OLED Smart',
      set_quality_mode_desc: 'Топ-раздачи по убыванию (Remux → BDRip → WEB-DL) или баланс до 45 ГБ для слабого Wi-Fi',
      quality_modes: { max: 'Макс. качество (Remux → BDRip → WEB-DL)', balanced: 'Баланс для Wi-Fi (10–45 ГБ выше Remux)' },
      set_priority: 'Приоритет звука',
      set_priority_desc: 'Только для ранжирования. Звуковую дорожку выбирайте в плеере.',
      priorities: { ru: 'Русский', uk: 'Украинский', ru_uk: 'Русский + Украинский', original: 'Оригинал', any: 'Любая совместимая' },
      set_multi_search: 'Мульти-поиск по всем названиям',
      set_multi_search_desc: 'Параллельно ищет по RU, EN и UA названиям (спасает аниме и сериалы) и собирает топ без дублей',
      set_max_results: 'Лимит раздач на странице',
      set_max_results_desc: 'При большом числе раздач оставляет топ лучших, чтобы телевизор не тормозил',
      max_results_options: { '50': 'Топ 50 (макс. плавность)', '80': 'Топ 80 (Рекомендуется)', '120': 'Топ 120', '0': 'Без лимита' },
      multi_search_done: 'Мульти-поиск: {q} назв. · топ {kept} из {total}',
      multi_search_added: 'Мульти-поиск: {q} назв. · +{added} доп. раздач',
      set_extra_torrents: 'Доп. торренты (Torrentio + Knaben)',
      set_extra_torrents_desc: 'Добавлять быстрые раздачи с RuTracker, Rutor, TorrentGalaxy, 1337x и Knaben в общий список торрентов',
      set_fav_studios: 'Любимые студии озвучки',
      set_fav_studios_desc: 'Через запятую: мягко поднимает эти студии в торрентах (при совместимом звуке) и автовыбирает в UA Онлайн',
      btn_top3_oled: '⚡ Топ-3 OLED',
      top3_loading: 'Подбираем Топ-3 раздачи для OLED...',
      top3_title: '⚡ Топ-3 для Samsung OLED',
      top3_open_all: 'Открыть все торренты...',
      top3_empty: 'Подходящих торрентов не найдено',
      set_ua_on: 'Источник «UA Онлайн» (прямой HLS)',
      set_ua_on_desc: 'Добавляет кнопку «UA Онлайн» в карточку фильма (Eneyida, UASerials, UASerial.tv) — прямой поток без проксирования видео',
      set_backend_url: 'URL бэкенда (Worker / Cloud Run)',
      set_backend_url_desc: 'Адрес вашего Cloudflare Worker или Google Cloud Run (например https://lampa-oled.your-name.workers.dev)',
      set_access_token: 'Токен доступа (ACCESS_TOKEN)',
      set_access_token_desc: 'Защищает ваш Cloudflare Worker от посторонних запросов (передаётся в заголовке X-OLED-Token)',
      set_dimmer: 'OLED-затемнение на паузе',
      set_dimmer_desc: 'Защита матрицы от выгорания: мягко затемняет экран на паузе, снимается любой кнопкой пульта',
      dimmer_options: { '0': 'Выкл', '2': 'Через 2 мин', '3': 'Через 3 мин', '5': 'Через 5 мин', '10': 'Через 10 мин' },
      set_release_radar: 'Релиз-радар качества на карточке',
      set_release_radar_desc: 'Показывает на карточке фильма, вышел ли он в 4K HDR / 1080p или пока только экранка (TS/CAM)',
      radar_4k_hdr: '✓ Доступен в 4K HDR',
      radar_4k: '✓ Доступен в 4K',
      radar_1080: '✓ Доступен в 1080p',
      radar_hd: '✓ Доступен в HD',
      radar_cam: '⚠️ Пока экранка (TS/CAM)',
      radar_none: '⏳ Цифрового релиза ещё нет',
      dimmer_hint: 'OLED защита · нажмите любую кнопку',
      diag_title: '🩺 Диагностика OLED Suite',
      diag_running: 'Проверяем Worker, Gemini, Torrentio, Knaben и UA-источники...',
      diag_auth_fail: 'Неверный токен доступа (401)',
      diag_ok: 'OK',
      diag_fail: 'Ошибка',
      set_ai_on: 'Gemini AI Кино-консьерж',
      set_ai_on_desc: 'Добавляет «AI Совет» в карточку фильма и «AI Подбор» в боковое меню',
      set_gemini_key: 'Gemini API Key (опционально)',
      set_gemini_key_desc: 'Ключ доступен расширениям и может попасть в экспорт или синхронизацию Lampa. Удалите его перед передачей настроек.',
      set_share: 'Передавать историю и закладки в AI',
      set_share_desc: 'Разрешить отправку названий и годов в Google и, если используется, на ваш сервер при запросе совета или подбора.',
      set_gemini_model: 'Модель Gemini',
      set_gemini_model_desc: 'Доступность модели и квоты зависят от проекта Google.',
      set_exclude_ru: 'Исключать РФ и СССР в AI',
      set_exclude_ru_desc: 'Учитывать страну производства, если она известна TMDB, а не язык фильма.',
      set_test_btn: 'Проверить подключение',
      set_test_btn_desc: 'Проверить доступность бэкенда (UA Онлайн) и Gemini API',
      badge_best: '★ OLED BEST',
      badge_hdr10p: 'HDR10+',
      badge_ukr: 'UA',
      badge_rus: 'RU',
      badge_dts: 'DTS/TrueHD !',
      badge_track_risk: 'Риск звука',
      badge_other: 'Другой звук',
      badge_unknown: 'Звук ?',
      badge_dv: 'DV без HDR10',
      badge_dv_unknown: 'DV · HDR10 ?',
      badge_heavy: '>65 ГБ',
      badge_low_seeds: 'Мало сидов',
      detail_dv: 'Нет базового HDR10: риск искажения цветов',
      detail_fallback: 'Совместимый слой HDR10 не подтверждён',
      detail_risk: 'на ТВ может не быть звука',
      detail_unknown: 'Дорожки не подтверждены',
      btn_ua_online: 'UA Онлайн',
      btn_ai_advice: 'AI Совет',
      menu_ai_pick: 'AI Подбор',
      ua_no_backend: 'Укажите URL бэкенда (Cloudflare Worker / Cloud Run) в Настройки → OLED Suite',
      ua_searching: 'Поиск на украинских источниках...',
      ua_nothing: 'На украинских источниках ничего не найдено',
      ua_source_all: 'Все источники',
      ua_loading_streams: 'Загружаем прямые HLS-потоки...',
      ua_voice: 'Озвучка',
      ua_season: 'Сезон',
      ua_episode: 'Серия',
      ua_play_movie: 'Смотреть фильм',
      ua_err_network: 'Ошибка подключения к бэкенду UA Онлайн',
      ua_partial: 'Часть источников недоступна',
      ua_failed: 'Источники недоступны. Повторите позже.',
      ua_no_streams: 'Нет поддерживаемого потока. Выберите другой источник.',
      ua_retry: 'Повторить',
      ua_variant: 'Вариант',
      ua_missing_season: 'У этой озвучки нет выбранного сезона',
      ai_no_key: 'Укажите Gemini API Key или URL бэкенда в Настройки → OLED Suite',
      ai_thinking: 'Gemini анализирует фильм...',
      ai_picking: 'Gemini подбирает фильмы под ваш вкус...',
      ai_mood_title: 'Выберите настроение для AI-подбора',
      ai_mood_tonight: 'Что посмотреть сегодня',
      ai_mood_oled: 'Эталон для OLED 4K HDR (визуальный шедевр)',
      ai_mood_thriller: 'Напряжённый триллер / детектив',
      ai_mood_scifi: 'Сильная фантастика / антиутопия',
      ai_mood_comedy: 'Лёгкий вечер без груза',
      ai_mood_series: 'Затягивающий мини-сериал на выходные',
      ai_mood_custom: 'Свой запрос (ввести с пульта)...',
      ai_verdict_title: '✨ AI Совет',
      ai_audio_tip: 'OLED / Звук',
      ai_similar_title: 'Похожее (нажмите, чтобы открыть)',
      ai_err: 'Не удалось получить ответ Gemini',
      ai_invalid: 'Некорректный ответ Gemini',
      ai_taste_error: 'Не удалось прочитать часть закладок',
      ai_empty_tmdb: 'Не удалось сопоставить рекомендации с TMDB',
      test_ok_backend: 'Бэкенд OK',
      test_fail_backend: 'Бэкенд недоступен',
      test_ok_gemini: 'Gemini API OK',
      test_fail_gemini: 'Ошибка Gemini API',
      test_nothing_set: 'Сначала укажите URL бэкенда или Gemini API Key'
    },
    uk: {
      plugin_name: 'OLED Suite',
      plugin_desc: 'Пакет для Samsung OLED (Tizen): розумний аналіз торентів, прямий UA Онлайн (HLS) та персональний Gemini AI кіно-консьєрж.',
      set_torrents_on: 'Аналіз торентів для Samsung OLED',
      set_torrents_on_desc: 'Позначки якості та ризиків. У фокусі видно доріжки й кодеки.',
      set_smart_sort: 'Пункт «OLED Smart» у сортуванні',
      set_smart_sort_desc: 'Для поточного списку. Щоб повернутися, виберіть звичайне сортування.',
      set_quality_mode: 'Пріоритет якості OLED Smart',
      set_quality_mode_desc: 'Топ-роздачі за спаданням (Remux → BDRip → WEB-DL) або баланс до 45 ГБ для слабкого Wi-Fi',
      quality_modes: { max: 'Макс. якість (Remux → BDRip → WEB-DL)', balanced: 'Баланс для Wi-Fi (10–45 ГБ вище Remux)' },
      set_priority: 'Пріоритет звуку',
      set_priority_desc: 'Лише для сортування. Доріжку вибирайте у плеєрі.',
      priorities: { ru: 'Російська', uk: 'Українська', ru_uk: 'Російська + Українська', original: 'Оригінал', any: 'Будь-яка сумісна' },
      set_multi_search: 'Мульти-пошук за всіма назвами',
      set_multi_search_desc: 'Паралельно шукає за RU, EN та UA назвами (рятує аніме й серіали) і збирає топ без дублів',
      set_max_results: 'Ліміт роздач на сторінці',
      set_max_results_desc: 'Коли роздач забагато, залишає топ найкращих, щоб телевізор не гальмував',
      max_results_options: { '50': 'Топ 50 (макс. плавність)', '80': 'Топ 80 (Рекомендується)', '120': 'Топ 120', '0': 'Без ліміту' },
      multi_search_done: 'Мульти-пошук: {q} назв · топ {kept} із {total}',
      multi_search_added: 'Мульти-пошук: {q} назв · +{added} дод. роздач',
      set_extra_torrents: 'Дод. торенти (Torrentio + Knaben)',
      set_extra_torrents_desc: 'Додавати швидкі роздачі з RuTracker, Rutor, TorrentGalaxy, 1337x та Knaben у список торентів',
      set_fav_studios: 'Улюблені студії озвучки',
      set_fav_studios_desc: 'Через кому: підвищує ці студії в торентах (із сумісним звуком) та автовибирає в UA Онлайн',
      btn_top3_oled: '⚡ Топ-3 OLED',
      top3_loading: 'Підбираємо Топ-3 роздачі для OLED...',
      top3_title: '⚡ Топ-3 для Samsung OLED',
      top3_open_all: 'Відкрити всі торенти...',
      top3_empty: 'Відповідних торентів не знайдено',
      set_ua_on: 'Джерело «UA Онлайн» (прямий HLS)',
      set_ua_on_desc: 'Додає кнопку «UA Онлайн» у картку фільму (Eneyida, UASerials, UASerial.tv) — прямий потік на ТБ',
      set_backend_url: 'URL бекенду (Worker / Cloud Run)',
      set_backend_url_desc: 'Адреса вашого Cloudflare Worker або Google Cloud Run',
      set_access_token: 'Токен доступу (ACCESS_TOKEN)',
      set_access_token_desc: 'Захищає ваш Cloudflare Worker від сторонніх запитів (заголовок X-OLED-Token)',
      set_dimmer: 'OLED-затемнення на паузі',
      set_dimmer_desc: 'Захист матриці від вигорання: затемнює екран на паузі, знімається будь-якою кнопкою пульта',
      dimmer_options: { '0': 'Вимк', '2': 'Через 2 хв', '3': 'Через 3 хв', '5': 'Через 5 хв', '10': 'Через 10 хв' },
      set_release_radar: 'Реліз-радар якості на картці',
      set_release_radar_desc: 'Показує на картці фільму, чи вийшов він у 4K HDR / 1080p, чи поки лише екранка (TS/CAM)',
      radar_4k_hdr: '✓ Доступний у 4K HDR',
      radar_4k: '✓ Доступний у 4K',
      radar_1080: '✓ Доступний у 1080p',
      radar_hd: '✓ Доступний у HD',
      radar_cam: '⚠️ Поки екранка (TS/CAM)',
      radar_none: '⏳ Цифрового релізу ще немає',
      dimmer_hint: 'OLED захист · натисніть будь-яку кнопку',
      diag_title: '🩺 Діагностика OLED Suite',
      diag_running: 'Перевіряємо Worker, Gemini, Torrentio, Knaben та UA-джерела...',
      diag_auth_fail: 'Невірний токен доступу (401)',
      diag_ok: 'OK',
      diag_fail: 'Помилка',
      set_ai_on: 'Gemini AI Кіно-консьєрж',
      set_ai_on_desc: 'Додає «AI Порада» у картку фільму та «AI Підбір» у бокове меню',
      set_gemini_key: 'Gemini API Key (опціонально)',
      set_gemini_key_desc: 'Ключ доступний розширенням і може потрапити в експорт чи синхронізацію. Видаліть його перед передачею налаштувань.',
      set_share: 'Надсилати історію та закладки в AI',
      set_share_desc: 'Дозволити надсилання назв і років до Google та на ваш сервер, якщо він використовується.',
      set_gemini_model: 'Модель Gemini',
      set_gemini_model_desc: 'Рекомендовано gemini-3.8-flash або gemini-3.5-flash-lite',
      set_exclude_ru: 'Виключати РФ та СРСР в AI',
      set_exclude_ru_desc: 'Враховувати країну виробництва, якщо вона відома TMDB, а не мову фільму.',
      set_test_btn: 'Перевірити підключення',
      set_test_btn_desc: 'Перевірити доступність бекенду (UA Онлайн) та Gemini API',
      badge_best: '★ OLED BEST',
      badge_hdr10p: 'HDR10+',
      badge_track_risk: 'Ризик звуку',
      badge_other: 'Інший звук',
      badge_unknown: 'Звук ?',
      badge_heavy: '>65 ГБ',
      badge_low_seeds: 'Мало сідів',
      detail_dv: 'Немає базового HDR10: ризик спотворення кольорів',
      detail_fallback: 'Сумісний шар HDR10 не підтверджено',
      detail_risk: 'на ТВ може не бути звуку',
      detail_unknown: 'Доріжки не підтверджені',
      btn_ua_online: 'UA Онлайн',
      btn_ai_advice: 'AI Порада',
      menu_ai_pick: 'AI Підбір',
      ua_no_backend: 'Вкажіть URL бекенду (Cloudflare Worker / Cloud Run) у Налаштування → OLED Suite',
      ua_searching: 'Пошук на українських джерелах...',
      ua_nothing: 'На українських джерелах нічого не знайдено',
      ua_source_all: 'Усі джерела',
      ua_loading_streams: 'Завантажуємо прямі HLS-потоки...',
      ua_voice: 'Озвучка',
      ua_season: 'Сезон',
      ua_episode: 'Серія',
      ua_play_movie: 'Дивитися фільм',
      ua_err_network: 'Помилка підключення до бекенду UA Онлайн',
      ua_partial: 'Частина джерел недоступна',
      ua_failed: 'Джерела недоступні. Повторіть пізніше.',
      ua_no_streams: 'Немає підтримуваного потоку. Виберіть інше джерело.',
      ua_retry: 'Повторити',
      ua_variant: 'Варіант',
      ua_missing_season: 'У цієї озвучки немає вибраного сезону',
      ai_no_key: 'Вкажіть Gemini API Key або URL бекенду у Налаштування → OLED Suite',
      ai_thinking: 'Gemini аналізує фільм...',
      ai_picking: 'Gemini підбирає фільми під ваш смак...',
      ai_mood_title: 'Оберіть настрій для AI-підбору',
      ai_mood_tonight: 'Що подивитися сьогодні',
      ai_mood_oled: 'Еталон для OLED 4K HDR (візуальний шедевр)',
      ai_mood_thriller: 'Напружений трилер / детектив',
      ai_mood_scifi: 'Сильна фантастика / антиутопія',
      ai_mood_comedy: 'Легкий вечір без навантаження',
      ai_mood_series: 'Захопливий міні-серіал на вихідні',
      ai_mood_custom: 'Свій запит (ввести з пульта)...',
      ai_verdict_title: '✨ AI Порада',
      ai_audio_tip: 'OLED / Звук',
      ai_similar_title: 'Схоже (натисніть, щоб відкрити)',
      ai_err: 'Не вдалося отримати відповідь Gemini',
      ai_invalid: 'Некоректна відповідь Gemini',
      ai_taste_error: 'Не вдалося прочитати частину закладок',
      ai_empty_tmdb: 'Не вдалося знайти рекомендації у TMDB',
      test_ok_backend: 'Бекенд OK',
      test_fail_backend: 'Бекенд недоступний',
      test_ok_gemini: 'Gemini API OK',
      test_fail_gemini: 'Помилка Gemini API',
      test_nothing_set: 'Спочатку вкажіть URL бекенду або Gemini API Key'
    }
  };

  Suite.getLang = function () {
    try {
      var l = (window.Lampa && Lampa.Storage) ? String(Lampa.Storage.get('language', 'ru')) : 'ru';
      if (l === 'uk' || l === 'ua') return 'uk';
      return 'ru';
    } catch (e) {
      return 'ru';
    }
  };

  Suite.t = function (key) {
    var lang = Suite.getLang();
    var dict = I18N[lang] || I18N.ru;
    return dict[key] || I18N.ru[key] || key;
  };

  Suite.getPref = function (key, fallback) {
    try {
      if (window.Lampa && Lampa.Storage) {
        var val = Lampa.Storage.get(key, fallback);
        if (val === 'true') return true;
        if (val === 'false') return false;
        return val;
      }
    } catch (e) {}
    return fallback;
  };

  Suite.setPref = function (key, val) {
    try {
      if (window.Lampa && Lampa.Storage) {
        Lampa.Storage.set(key, val);
      }
    } catch (e) {}
  };

  Suite.getBackendUrl = function () {
    var raw = String(Suite.getPref('oled_backend_url', '') || '').trim();
    if (!raw && SCRIPT_ORIGIN) return SCRIPT_ORIGIN;
    if (!raw) return '';
    if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
    return raw.replace(/\/+$/, '');
  };

  Suite.getAccessToken = function () {
    return String(Suite.getPref('oled_access_token', '') || '').trim();
  };

  Suite.backendHeaders = function (extra) {
    var out = {};
    if (extra) {
      for (var k in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, k)) out[k] = extra[k];
      }
    }
    var tok = Suite.getAccessToken();
    if (tok) out['X-OLED-Token'] = tok;
    return out;
  };

  Suite.getGeminiKey = function () {
    return String(Suite.getPref('oled_gemini_key', '') || '').trim();
  };

  Suite.getGeminiModel = function () {
    return String(Suite.getPref('oled_gemini_model', 'gemini-3.5-flash-lite') || 'gemini-3.5-flash-lite').trim();
  };

  Suite.DEFAULT_STUDIOS = 'Дубляж, HDRezka, Jaskier, RHS, LostFilm, НеЗупиняйПродакшн, Цікава Ідея';

  Suite.getFavoriteStudios = function () {
    var raw = Suite.getPref('oled_fav_studios', Suite.DEFAULT_STUDIOS);
    if (raw == null) raw = Suite.DEFAULT_STUDIOS;
    var parts = String(raw).split(/[,;\n]+/);
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var s = parts[i].trim();
      if (s.length >= 2) out.push(s);
    }
    return out;
  };

  Suite.esc = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  Suite.notify = function (msg) {
    try {
      if (window.Lampa && Lampa.Noty && typeof Lampa.Noty.show === 'function') {
        Lampa.Noty.show(String(msg));
        return;
      }
    } catch (e) {}
    if (typeof console !== 'undefined') console.log('[OLED Suite]', msg);
  };

  Suite.requestJson = function (url, options, onSuccess, onError) {
    options = options || {};
    var method = options.method || 'GET';
    var headers = options.headers || {};
    var timeout = options.timeout || 20000;
    var body = options.body;

    if (typeof XMLHttpRequest !== 'undefined') {
      var xhr = new XMLHttpRequest();
      var done = false;
      var timer = setTimeout(function () {
        if (done) return;
        done = true;
        try { xhr.abort(); } catch (e) {}
        if (onError) onError(new Error('Request timeout'));
      }, timeout);

      try {
        xhr.open(method, url, true);
        for (var k in headers) {
          if (Object.prototype.hasOwnProperty.call(headers, k)) {
            xhr.setRequestHeader(k, headers[k]);
          }
        }
        xhr.onreadystatechange = function () {
          if (xhr.readyState !== 4 || done) return;
          done = true;
          clearTimeout(timer);
          if (xhr.status >= 200 && xhr.status < 300) {
            try {
              var parsed = JSON.parse(xhr.responseText);
            } catch (parseErr) {
              if (onError) onError(new Error('Invalid JSON response'));
              return;
            }
            if (onSuccess) onSuccess(parsed);
          } else {
            var errMsg = 'HTTP ' + xhr.status;
            try {
              var errJson = JSON.parse(xhr.responseText);
              if (errJson && errJson.error) {
                errMsg = typeof errJson.error === 'string'
                  ? errJson.error
                  : (errJson.error.message || errMsg);
              }
            } catch (e2) {}
            var error = new Error(errMsg);
            error.status = xhr.status;
            if (onError) onError(error);
          }
        };
        xhr.onerror = function () {
          if (done) return;
          done = true;
          clearTimeout(timer);
          if (onError) onError(new Error('Network error'));
        };
        xhr.onabort = function () {
          done = true;
          clearTimeout(timer);
        };
        xhr.send(body != null ? (typeof body === 'string' ? body : JSON.stringify(body)) : null);
      } catch (openErr) {
        done = true;
        clearTimeout(timer);
        if (onError) onError(openErr);
      }
      return xhr;
    }

    if (onError) onError(new Error('No HTTP client available'));
    return null;
  };

  Suite.injectStyles = function () {
    if (typeof document === 'undefined') return;
    if (document.getElementById('oled-suite-styles')) return;

    var css = [
      '.oled-badges { grid-column: 1 / -1; min-width: 0; display:flex; flex-wrap:wrap; pointer-events:none; }',
      '.oled-badge { margin:.3em .4em .1em 0; padding:.18em .5em; border-radius:.3em; font-size:1.04em; font-weight:700; line-height:1.25; white-space:nowrap; }',
      '.oled-detail { grid-column: 1 / -1; min-width: 0; display:none; overflow-wrap:break-word; line-height:1.35; margin-top:.3em; font-size:1em; white-space:normal; }',
      '.torrent-item.focus .oled-detail, .card.focus .oled-detail { display:block; }',
      '.card__view > .oled-poster { position:absolute; left:4%; bottom:18%; max-width:92%; box-sizing:border-box; z-index:2; padding:.25em .45em; background:rgba(10,14,23,.94); color:#ffe5a0; border-left:.18em solid #efbd62; font-size:1.04em; font-weight:700; pointer-events:none; }',
      '.card__view > .oled-poster--raised { bottom:32%; }',
      '.oled-poster .oled-detail { max-height:5.4em; overflow:hidden; color:white; font-size:.9em; }',
      '.oled-badge::before { content: none !important; display: none !important; }',
      '.oled-badge--best { background:linear-gradient(110deg,#ffe9a8,#d19b47); color:#16100a; }',
      '.oled-badge--hdr10p { background: rgba(255, 204, 0, 0.18); color: #ffd740; border: 1px solid rgba(255, 215, 64, 0.5); }',
      '.oled-badge--lang { background:#24374b; color:#fff; }',
      '.oled-badge--studio { background: rgba(56, 189, 248, 0.2); color: #7dd3fc; border: 1px solid rgba(56, 189, 248, 0.45); }',
      '.torrent-item.focus .oled-badge--studio { background: #0c2b44; color: #bae6fd; }',
      '.torrent-item.focus .oled-badge:not(.oled-badge--best) { background:#192331; }',
      '.oled-badge--danger { background: rgba(239, 68, 68, 0.22); color: #ff8a8a; border: 1px solid rgba(239, 68, 68, 0.55); }',
      '.oled-badge--warn { background: rgba(245, 158, 11, 0.22); color: #fcd34d; border: 1px solid rgba(245, 158, 11, 0.55); }',
      '.oled-badge--muted { background: rgba(255, 255, 255, 0.1); color: rgba(255, 255, 255, 0.72); border: 1px solid rgba(255, 255, 255, 0.18); }',
      '.torrent-item.oled-item--dim { opacity: 0.72; }',
      '.torrent-item.oled-item--dim.focus { opacity: 1; }',
      '.oled-online-list { padding: 0.5em 0 2em 0; }',
      '.oled-online-head { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6em; margin-bottom: 1.1em; }',
      '.oled-pill-btn { padding: 0.55em 1.05em; border-radius: 0.45em; background: rgba(255,255,255,0.09); color: #fff; font-size: 1.05em; cursor: pointer; border: 1px solid rgba(255,255,255,0.12); }',
      '.oled-pill-btn.focus { background: #fff; color: #000; border-color: #fff; }',
      '.oled-pill-btn.oled-pill-btn--active { border-color: #38bdf8; color: #7dd3fc; }',
      '.oled-pill-btn.oled-pill-btn--active.focus { background: #fff; color: #000; }',
      '.oled-ep-item { display: flex; align-items: center; justify-content: space-between; padding: 0.85em 1.1em; margin-bottom: 0.55em; border-radius: 0.55em; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08); }',
      '.oled-ep-item.focus { background: #fff; color: #000; }',
      '.oled-ep-item__title { font-size: 1.18em; font-weight: 600; }',
      '.oled-ep-item__meta { font-size: 0.92em; opacity: 0.75; margin-top: 0.2em; }',
      '.oled-ep-item__badge { padding: 0.2em 0.55em; border-radius: 0.35em; font-size: 0.85em; font-weight: 700; background: rgba(56, 189, 248, 0.2); color: #7dd3fc; }',
      '.oled-ep-item.focus .oled-ep-item__badge { background: #000; color: #fff; }',
      '.oled-ai-box { padding: 0.4em 0.2em; line-height: 1.5; }',
      '.oled-ai-summary { font-size: 1.15em; margin-bottom: 0.9em; color: rgba(255,255,255,0.95); }',
      '.oled-ai-tip { padding: 0.75em 1em; border-radius: 0.5em; background: rgba(56, 189, 248, 0.12); border: 1px solid rgba(56, 189, 248, 0.35); margin-bottom: 1.1em; font-size: 1.02em; }',
      '.oled-ai-section-title { font-size: 1.05em; font-weight: 700; opacity: 0.8; margin: 0.9em 0 0.6em 0; text-transform: uppercase; letter-spacing: 0.04em; }',
      '.oled-ai-rec { display: flex; align-items: center; gap: 0.9em; padding: 0.7em 0.95em; margin-bottom: 0.55em; border-radius: 0.55em; background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.08); }',
      '.oled-ai-rec.focus { background: #fff; color: #000; }',
      '.oled-ai-rec__poster { width: 3.1em; height: 4.5em; border-radius: 0.32em; object-fit: cover; background: rgba(255,255,255,0.08); flex-shrink: 0; }',
      '.oled-ai-rec__body { flex: 1; min-width: 0; }',
      '.oled-ai-rec__title { font-size: 1.12em; font-weight: 700; }',
      '.oled-ai-rec__reason { font-size: 0.94em; opacity: 0.82; margin-top: 0.2em; }',
      '.oled-ai-rec__score { font-size: 0.95em; font-weight: 700; padding: 0.2em 0.55em; border-radius: 0.35em; background: rgba(255, 215, 64, 0.18); color: #ffd740; flex-shrink: 0; }',
      '.oled-ai-rec.focus .oled-ai-rec__score { background: #000; color: #ffd740; }',
      '.oled-radar { display: inline-flex; align-items: center; gap: 0.4em; padding: 0.28em 0.72em; margin: 0.55em 0 0.15em 0; border-radius: 0.4em; font-size: 0.96em; font-weight: 700; letter-spacing: 0.01em; pointer-events: none; }',
      '.oled-radar--4k { background: rgba(16, 185, 129, 0.2); color: #6ee7b7; border: 1px solid rgba(16, 185, 129, 0.48); }',
      '.oled-radar--hd { background: rgba(56, 189, 248, 0.18); color: #7dd3fc; border: 1px solid rgba(56, 189, 248, 0.45); }',
      '.oled-radar--cam { background: rgba(245, 158, 11, 0.22); color: #fcd34d; border: 1px solid rgba(245, 158, 11, 0.55); }',
      '.oled-radar--none { background: rgba(255, 255, 255, 0.09); color: rgba(255, 255, 255, 0.75); border: 1px solid rgba(255, 255, 255, 0.2); }',
      '.oled-dimmer { position: fixed; left: 0; top: 0; right: 0; bottom: 0; background: #000000; opacity: 0; visibility: hidden; transition: opacity 0.6s ease, visibility 0.6s ease; pointer-events: none; z-index: 99999; }',
      '.oled-dimmer.oled-dimmer--on { opacity: 0.94; visibility: visible; }',
      '.oled-dimmer__hint { position: absolute; left: 6%; bottom: 7%; color: rgba(255, 255, 255, 0.24); font-size: 1.05em; font-weight: 600; letter-spacing: 0.03em; }',
      '.oled-diag-row { display: flex; align-items: center; justify-content: space-between; gap: 0.8em; padding: 0.62em 0.9em; margin-bottom: 0.45em; border-radius: 0.45em; background: rgba(255,255,255,0.06); font-size: 1.04em; }',
      '.oled-diag-row__name { font-weight: 700; }',
      '.oled-diag-row__meta { opacity: 0.78; font-size: 0.92em; margin-left: 0.5em; }',
      '.oled-diag-pill { padding: 0.16em 0.55em; border-radius: 0.32em; font-weight: 700; font-size: 0.9em; white-space: nowrap; }',
      '.oled-diag-pill--ok { background: rgba(16, 185, 129, 0.22); color: #6ee7b7; }',
      '.oled-diag-pill--fail { background: rgba(239, 68, 68, 0.22); color: #fca5a5; }',
      '.oled-empty { padding: 2em 1em; text-align: center; opacity: 0.75; font-size: 1.15em; }'
    ].join('\n');

    var style = document.createElement('style');
    style.id = 'oled-suite-styles';
    style.type = 'text/css';
    style.appendChild(document.createTextNode(css));
    (document.head || document.getElementsByTagName('head')[0]).appendChild(style);
  };

  /* ========== 05_settings.js ========== */
  Suite.initSettings = function () {
    if (!window.Lampa || !Lampa.SettingsApi) return;

    var icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 18v3"/><path d="M12 8l1.2 2.4L16 11l-2.8.6L12 14l-1.2-2.4L8 11l2.8-.6z"/></svg>';

    Lampa.SettingsApi.addComponent({
      component: NS,
      name: Suite.t('plugin_name'),
      icon: icon
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_torrents_enabled',
        type: 'trigger',
        'default': true
      },
      field: {
        name: Suite.t('set_torrents_on'),
        description: Suite.t('set_torrents_on_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_smart_sort',
        type: 'trigger',
        'default': true
      },
      field: {
        name: Suite.t('set_smart_sort'),
        description: Suite.t('set_smart_sort_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_quality_mode',
        type: 'select',
        values: Suite.t('quality_modes'),
        'default': 'max'
      },
      field: {
        name: Suite.t('set_quality_mode'),
        description: Suite.t('set_quality_mode_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_audio_priority',
        type: 'select',
        values: Suite.t('priorities'),
        'default': 'ru'
      },
      field: {
        name: Suite.t('set_priority'),
        description: Suite.t('set_priority_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_multi_search',
        type: 'trigger',
        'default': true
      },
      field: {
        name: Suite.t('set_multi_search'),
        description: Suite.t('set_multi_search_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_max_results',
        type: 'select',
        values: Suite.t('max_results_options'),
        'default': '80'
      },
      field: {
        name: Suite.t('set_max_results'),
        description: Suite.t('set_max_results_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_extra_torrents',
        type: 'trigger',
        'default': true
      },
      field: {
        name: Suite.t('set_extra_torrents'),
        description: Suite.t('set_extra_torrents_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_fav_studios',
        type: 'input',
        values: '',
        'default': Suite.DEFAULT_STUDIOS,
        placeholder: 'Дубляж, HDRezka, Jaskier, RHS, LostFilm'
      },
      field: {
        name: Suite.t('set_fav_studios'),
        description: Suite.t('set_fav_studios_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_release_radar',
        type: 'trigger',
        'default': true
      },
      field: {
        name: Suite.t('set_release_radar'),
        description: Suite.t('set_release_radar_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_dimmer_minutes',
        type: 'select',
        values: Suite.t('dimmer_options'),
        'default': '3'
      },
      field: {
        name: Suite.t('set_dimmer'),
        description: Suite.t('set_dimmer_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_ua_enabled',
        type: 'trigger',
        'default': false
      },
      field: {
        name: Suite.t('set_ua_on'),
        description: Suite.t('set_ua_on_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_backend_url',
        type: 'input',
        values: '',
        'default': '',
        placeholder: 'https://your-worker.workers.dev'
      },
      field: {
        name: Suite.t('set_backend_url'),
        description: Suite.t('set_backend_url_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_access_token',
        type: 'input',
        values: '',
        'default': '',
        placeholder: 'X-OLED-Token'
      },
      field: {
        name: Suite.t('set_access_token'),
        description: Suite.t('set_access_token_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_ai_enabled',
        type: 'trigger',
        'default': true
      },
      field: {
        name: Suite.t('set_ai_on'),
        description: Suite.t('set_ai_on_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_gemini_key',
        type: 'input',
        values: '',
        'default': '',
        placeholder: 'AIza...'
      },
      field: {
        name: Suite.t('set_gemini_key'),
        description: Suite.t('set_gemini_key_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_gemini_model',
        type: 'select',
        values: {
          'gemini-3.5-flash-lite': 'Gemini 3.5 Flash-Lite (Рекомендуется, быстро)',
          'gemini-3.8-flash': 'Gemini 3.8 Flash',
          'gemini-3.6-flash': 'Gemini 3.6 Flash'
        },
        'default': 'gemini-3.5-flash-lite'
      },
      field: {
        name: Suite.t('set_gemini_model'),
        description: Suite.t('set_gemini_model_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_share_taste',
        type: 'trigger',
        'default': true
      },
      field: {
        name: Suite.t('set_share'),
        description: Suite.t('set_share_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_exclude_ru',
        type: 'trigger',
        'default': true
      },
      field: {
        name: Suite.t('set_exclude_ru'),
        description: Suite.t('set_exclude_ru_desc')
      }
    });

    Lampa.SettingsApi.addParam({
      component: NS,
      param: {
        name: 'oled_test_connection',
        type: 'button'
      },
      field: {
        name: Suite.t('set_test_btn'),
        description: Suite.t('set_test_btn_desc')
      },
      onChange: function () {
        var backendUrl = Suite.getBackendUrl();
        var apiKey = Suite.getGeminiKey();
        var hasModal = Boolean(window.Lampa && Lampa.Modal && typeof Lampa.Modal.open === 'function' && typeof window.$ === 'function');
        var enabledCtrl = (window.Lampa && Lampa.Controller && Lampa.Controller.enabled && Lampa.Controller.enabled().name) || 'settings_component';
        var box = hasModal ? window.$('<div class="oled-ai-box"><div class="oled-empty">' + Suite.esc(Suite.t('diag_running')) + '</div></div>') : null;
        var closed = false;

        if (hasModal) {
          Lampa.Modal.open({
            title: Suite.t('diag_title'),
            html: box,
            size: 'medium',
            onBack: function () {
              closed = true;
              Lampa.Modal.close();
              if (Lampa.Controller) Lampa.Controller.toggle(enabledCtrl);
            }
          });
        }

        var rows = [];
        var pending = 0;

        function renderRows() {
          if (closed) return;
          if (!hasModal) {
            var line = [];
            for (var r = 0; r < rows.length; r++) {
              line.push(rows[r].name + ': ' + (rows[r].ok ? 'OK' : 'ERR'));
            }
            Suite.notify(line.join(' | '));
            return;
          }
          box.empty();
          for (var i = 0; i < rows.length; i++) {
            var row = rows[i];
            var badgeCls = row.ok ? 'oled-diag-pill--ok' : 'oled-diag-pill--fail';
            var statusTxt = (row.ok ? ('✓ ' + Suite.t('diag_ok')) : ('✗ ' + Suite.t('diag_fail'))) + (row.ms ? (' · ' + row.ms + ' мс') : '');
            box.append(
              '<div class="oled-diag-row">' +
                '<div><span class="oled-diag-row__name">' + Suite.esc(row.name) + '</span>' +
                  (row.detail ? '<span class="oled-diag-row__meta">' + Suite.esc(row.detail) + '</span>' : '') +
                '</div>' +
                '<div class="oled-diag-pill ' + badgeCls + '">' + Suite.esc(statusTxt) + '</div>' +
              '</div>'
            );
          }
          if (typeof Lampa.Modal.update === 'function') {
            try { Lampa.Modal.update(box); } catch (e) {}
          }
        }

        function finishOne() {
          pending--;
          if (pending <= 0) renderRows();
        }

        // 1. Plugin version info
        rows.push({ name: 'OLED Suite Plugin', ok: true, detail: 'v' + Suite.version, ms: 0 });

        // 2. Direct Torrentio check from TV
        pending++;
        var t0Tor = Date.now();
        Suite.requestJson('https://torrentio.strem.fun/manifest.json', { timeout: 6000 }, function (man) {
          rows.push({ name: 'Torrentio (Direct)', ok: true, detail: (man && man.version) ? ('v' + man.version) : 'OK', ms: Date.now() - t0Tor });
          finishOne();
        }, function (err) {
          rows.push({ name: 'Torrentio (Direct)', ok: false, detail: err.message, ms: Date.now() - t0Tor });
          finishOne();
        });

        // 3. Backend /api/diagnostics (checks Worker, Auth, Gemini, Knaben, Eneyida, UASerials, UASerial.tv)
        if (backendUrl) {
          pending++;
          var t0Bg = Date.now();
          Suite.requestJson(backendUrl + '/api/diagnostics', {
            timeout: 12000,
            headers: Suite.backendHeaders()
          }, function (data) {
            var bgMs = Date.now() - t0Bg;
            rows.push({
              name: 'Cloudflare Worker',
              ok: true,
              detail: 'v' + ((data && data.version) || '?') + (data && data.auth_required ? ' · Token OK' : ''),
              ms: bgMs
            });
            var checks = (data && Array.isArray(data.checks)) ? data.checks : [];
            for (var c = 0; c < checks.length; c++) {
              rows.push(checks[c]);
            }
            finishOne();
          }, function (err) {
            var detail = (err && err.status === 401) ? Suite.t('diag_auth_fail') : (err && err.message ? err.message : 'Network error');
            rows.push({ name: 'Cloudflare Worker', ok: false, detail: detail, ms: Date.now() - t0Bg });
            finishOne();
          });
        }

        // 4. Optional BYOK direct Gemini check
        if (apiKey) {
          pending++;
          var t0Gem = Date.now();
          var model = Suite.getGeminiModel();
          Suite.requestJson('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model), {
            timeout: 8000,
            headers: { 'x-goog-api-key': apiKey }
          }, function () {
            rows.push({ name: 'Gemini API (Direct)', ok: true, detail: model, ms: Date.now() - t0Gem });
            finishOne();
          }, function (err) {
            rows.push({ name: 'Gemini API (Direct)', ok: false, detail: err.message, ms: Date.now() - t0Gem });
            finishOne();
          });
        }

        if (pending === 0) renderRows();
      }
    });
  };

  /* ========== 10_torrent_analyzer.js ========== */
  function number(value) {
    var n = Number(value);
    return isFinite(n) && n > 0 ? n : 0;
  }

  function sizeInGB(el) {
    var raw = el.Size || el.size;
    if (number(raw)) return number(raw) / 1073741824;
    var m = String(raw || '').match(/([\d.,]+)\s*([тtгgмm])i?[bб]/i);
    return m ? number(m[1].replace(',', '.')) * (/[тt]/i.test(m[2]) ? 1024 : /[мm]/i.test(m[2]) ? 1 / 1024 : 1) : 0;
  }

  function language(code) {
    var key = String(code || '').trim().toLowerCase().split(/[-_]/)[0];
    if (!/^[a-z]{2,3}$/.test(key) || /^(und|mul|zxx|unk)$/.test(key)) return '';
    var aliases = {
      rus: 'ru', ukr: 'uk', ua: 'uk', eng: 'en', jpn: 'ja', kor: 'ko',
      fra: 'fr', fre: 'fr', deu: 'de', ger: 'de', spa: 'es', ita: 'it',
      chi: 'zh', zho: 'zh', pol: 'pl', por: 'pt', hin: 'hi', tur: 'tr'
    };
    return aliases[key] || key;
  }

  Suite.normalizeAudioLang = language;

  function audioInfo(streams, priority, original) {
    var tracks = [];
    var preferred = false;
    var safe = 0;
    var risky = 0;
    var hasUkr = false;
    var hasRus = false;
    var preferredRisk = false;
    for (var i = 0; i < streams.length; i++) {
      var st = streams[i];
      if (!st || st.codec_type !== 'audio') continue;
      var tags = st.tags || {};
      var lang = language(tags.language || tags.LANGUAGE || st.language);
      var codec = String(st.codec_name || '').toUpperCase().replace(/[-_ ]/g, '');
      if (codec === 'EC3') codec = 'EAC3';
      var ok = /^(AC3|EAC3|AAC|MP3)$/.test(codec);
      var risk = /^(DTS.*|DCA|TRUEHD|MLP)$/.test(codec);
      var match = priority === 'any' || (priority === 'ru_uk'
        ? (lang === 'ru' || lang === 'uk')
        : (priority === 'original'
          ? (original ? lang === original : Number((st.disposition || {}).original) === 1)
          : lang === priority));
      if (ok) safe++;
      if (risk) risky++;
      if (match && ok) preferred = true;
      if (match && risk) preferredRisk = true;
      if (lang === 'uk') hasUkr = true;
      if (lang === 'ru') hasRus = true;
      tracks.push({ language: lang, codec: codec, safe: ok, risk: risk, preferred: match });
    }
    var status = safe ? (risky ? 'mixed_ok' : 'ok') : (risky && risky === tracks.length ? 'silent' : 'unknown');
    return {
      tracks: tracks, status: status, safe: !!safe, preferred: preferred,
      preferredRisk: preferredRisk && !preferred, hasUkr: hasUkr, hasRus: hasRus
    };
  }

  var STUDIO_ALIASES = {
    rhs: ['rhs', 'red head sound', 'redheadsound'],
    'дубляж': ['дубляж', 'дубльований', 'dub', 'ліцензія', 'лицензия'],
    dub: ['dub', 'дубляж', 'дубльований'],
    hdrezka: ['hdrezka', 'rezka'],
    'цікава ідея': ['цікава ідея', 'tsikava ideya', 'цікава'],
    'незупиняйпродакшн': ['незупиняйпродакшн', 'незупинні', 'nzp'],
    'так треба': ['так треба', 'tak treba'],
    lostfilm: ['lostfilm', 'лостфильм'],
    jaskier: ['jaskier', 'ясскьер', 'яскьер']
  };

  function matchFavoriteStudio(el, streams, studios) {
    if (!studios || !studios.length) return '';
    var parts = [String(el.Title || el.title || '')];
    if (el.info && Array.isArray(el.info.voices)) parts.push(el.info.voices.join(' '));
    for (var s = 0; s < streams.length; s++) {
      var st = streams[s];
      if (st && st.codec_type === 'audio' && st.tags && st.tags.title) {
        parts.push(String(st.tags.title));
      }
    }
    var hay = parts.join(' ').toLowerCase();
    for (var i = 0; i < studios.length; i++) {
      var label = String(studios[i] || '').trim();
      if (label.length < 2) continue;
      var low = label.toLowerCase();
      var variants = STUDIO_ALIASES[low] || [low];
      for (var v = 0; v < variants.length; v++) {
        var needle = variants[v];
        if (!needle) continue;
        if (needle.length <= 3) {
          var re = new RegExp('(?:^|[^a-zа-яіїєґ0-9])' + needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?:$|[^a-zа-яіїєґ0-9])', 'i');
          if (re.test(hay)) return label;
        } else if (hay.indexOf(needle) !== -1) {
          return label;
        }
      }
    }
    return '';
  }

  function estimateBitrateMbps(el, streams, sizeGB, options) {
    var best = number(el.bitrate);
    var probe = el.ffprobe;
    if (probe && !Array.isArray(probe) && probe.format && number(probe.format.bit_rate)) {
      var fmtMbps = number(probe.format.bit_rate) / 1000000;
      if (fmtMbps > best) best = fmtMbps;
    }
    var sumBps = 0;
    var hasVideoBps = false;
    for (var i = 0; i < streams.length; i++) {
      var st = streams[i];
      if (!st) continue;
      var br = number(st.bit_rate) || number(st.tags && (st.tags.BPS || st.tags['BPS-eng']));
      if (br > 0) {
        sumBps += br;
        if (st.codec_type === 'video') hasVideoBps = true;
      }
    }
    if (hasVideoBps && sumBps > 500000) {
      var streamMbps = sumBps / 1000000;
      if (streamMbps > best) best = streamMbps;
    }
    if (!options.isSeries && sizeGB > 0) {
      var mins = number(options.runtimeMinutes) || (sizeGB >= 55 ? 120 : 0);
      if (mins >= 30 && mins <= 360) {
        var sizeMbps = (sizeGB * 8192) / (mins * 60);
        if (sizeMbps > best) best = sizeMbps;
      }
    }
    return best;
  }

  function resolution(el, title, video) {
    var width = number(video.width);
    var height = number(video.height);
    if (width || height) {
      if (width >= 3800 || height >= 2160) return 2160;
      if (width >= 1700 || height >= 1080) return 1080;
      return width >= 1100 || height >= 720 ? 720 : 0;
    }
    var hint = [(el.general || {}).resolution, (el.info || {}).quality, el.quality, el.release_quality, title].join(' ');
    if (/\b(2160p?|4k|uhd)\b/i.test(hint)) return 2160;
    if (/\b(1080p?|fhd|full\s*hd)\b/i.test(hint)) return 1080;
    return /\b(720p?|hd)\b/i.test(hint) ? 720 : 0;
  }

  function videoInfo(el, video, title) {
    var text = title + ' ' + (el.videotype || '');
    var transfer = String(video.color_transfer || '').toLowerCase();
    var pq = transfer === 'smpte2084';
    var dv = /dvhe|dvh1|dvav|dva1/i.test(video.codec_tag_string);
    var profile = number(video.dv_profile);
    var compatibility = number(video.dv_bl_signal_compatibility_id);
    var plus = false;
    var side = video.side_data_list || [];
    for (var i = 0; i < side.length; i++) {
      var item = side[i] || {};
      if (/dovi|dolby vision/i.test(item.side_data_type)) dv = true;
      if (/hdr10\+|smpte\s*(?:st\s*)?2094[- ]?40/i.test(item.side_data_type)) plus = true;
      if (item.dv_profile != null) profile = number(item.dv_profile);
      if (item.dv_bl_signal_compatibility_id != null) compatibility = number(item.dv_bl_signal_compatibility_id);
    }
    var dvHint = /\b(dv|dovi|dvhe|dvh1)\b|dolby[\s._-]*vision/i.test(text);
    var type = 'unknown';
    var confirmed = false;
    if (profile === 5) {
      type = 'dv_only';
      confirmed = true;
    } else if (dv || profile || dvHint) {
      // PQ alone also occurs in DV profile 5; it is not proof of an HDR10 base layer.
      if (compatibility === 1 || (profile === 7 && (compatibility === 6 || pq)) || plus) {
        type = 'hybrid';
        confirmed = true;
      } else {
        type = !profile && /profile\s*0?5\b|\bp5\b|dvhe\.05|dvh1\.05|\bdv\s*5\b/i.test(text) ? 'dv_only' : 'dv_unknown';
      }
    } else if (pq || plus) {
      type = plus ? 'hdr10plus' : 'hdr10';
      confirmed = true;
    } else if (transfer === 'arib-std-b67') {
      type = 'hlg';
      confirmed = true;
    } else if (/^(bt709|smpte170m|bt470bg)$/.test(transfer)) {
      type = 'sdr';
      confirmed = true;
    } else if (/hdr\s*10\s*(?:\+|plus)/i.test(text)) type = 'hdr10plus';
    else if (/\bhdr\s*10\b/i.test(text)) type = 'hdr10';
    else if (/\bhdr\b/i.test(text) || (el.general || {}).hdr) type = 'hdr';
    else if (/\bhlg\b/i.test(text)) type = 'hlg';
    return { type: type, confirmed: confirmed, profile: profile };
  }

  function sourceTier(el, title) {
    var hint = [title, (el.info || {}).type, el.quality, el.release_quality].join(' ');
    if (/\b(?:bd|uhd[\s._-]*)?remux\b/i.test(hint)) return 'remux';
    if (/\b(?:uhd[\s._-]*)?(?:bdrip|uhdrip|blu[\s._-]*ray|bdmv)\b/i.test(hint)) return 'bluray';
    if (/\bweb[\s._-]*dl\b/i.test(hint)) return 'webdl';
    if (/\b(?:web[\s._-]*rip|hdtv|hdrip)\b/i.test(hint)) return 'webrip';
    return '';
  }

  Suite.analyzeTorrent = function (el, options) {
    el = el || {};
    options = options || {};
    var priority = options.priority || (options.preferUkr === true ? 'uk' : 'ru');
    if (priority === 'ua') priority = 'uk';
    var qualityMode = options.qualityMode === 'balanced' ? 'balanced' : 'max';
    var title = String(el.Title || el.title || '');
    var probe = el.ffprobe || [];
    var streams = Array.isArray(probe) ? probe : (probe.streams || []);
    var video = {};
    for (var i = 0; i < streams.length; i++) {
      var st = streams[i];
      if (st && st.codec_type === 'video' && !Number((st.disposition || {}).attached_pic)) {
        video = st;
        break;
      }
    }
    var audio = audioInfo(streams, priority, language(options.originalLanguage || el.original_language));
    var hintLangs = Array.isArray(el._oledLangs) ? el._oledLangs : [];
    var hintHasRus = false;
    var hintHasUkr = false;
    var hintMatchesPriority = false;
    if (!audio.tracks.length && hintLangs.length) {
      for (var h = 0; h < hintLangs.length; h++) {
        var hl = language(hintLangs[h]);
        if (hl === 'ru') hintHasRus = true;
        if (hl === 'uk') hintHasUkr = true;
        if (priority === 'any' || (priority === 'ru_uk' ? (hl === 'ru' || hl === 'uk') : hl === priority)) hintMatchesPriority = true;
      }
    }
    var hdr = videoInfo(el, video, title);
    var res = resolution(el, title, video);
    var srcTier = sourceTier(el, title);
    var seeders = number(el.Seeders != null ? el.Seeders : el.seeders);
    var size = sizeInGB(el);
    var heavy = !options.isSeries && size > 65;
    var bitrateMbps = Math.round(estimateBitrateMbps(el, streams, size, options) * 10) / 10;
    var neededMbps = (!options.isSeries && bitrateMbps > 55) ? Math.round(bitrateMbps * 1.35) : 0;
    var cam = /\b(camrip|ts|telesync|hdcam|telecine|screener|workprint)\b/i.test(title);
    var dvRisk = hdr.type === 'dv_only' || hdr.type === 'dv_unknown';
    var hdrOk = hdr.confirmed && /^(hdr10plus|hdr10|hybrid)$/.test(hdr.type);
    var video4k = number(video.width) >= 3800 && number(video.width) <= 4096 &&
      number(video.height) > 1080 && number(video.height) <= 2160 && /^(hevc|vp9|av1)$/i.test(video.codec_name);
    var optimal = options.isSeries || (qualityMode === 'balanced'
      ? (size >= 10 && size <= 45)
      : (size >= 10 && (!heavy || seeders >= 10)));
    var best = !!(video4k && hdrOk && audio.preferred && !cam && seeders >= 8 && optimal);
    var matchedStudio = matchFavoriteStudio(el, streams, options.favoriteStudios);

    // 1. Hardware playability & preferred language audio tier (keeps full separation above video bonuses).
    var score = audio.preferred ? 2200 : audio.safe ? 1000 : audio.status === 'silent' ? -1200 : (hintMatchesPriority ? 450 : 0);

    // 2. Picture quality: resolution + OLED HDR format.
    score += res === 2160 ? 450 : res === 1080 ? 220 : res === 720 ? 80 : 0;
    if (hdrOk) score += hdr.type === 'hdr10plus' ? 200 : 150;
    else if (hdr.confirmed && hdr.type === 'hlg') score += 60;
    else if (!dvRisk && /^(hdr10plus|hdr10|hdr)$/.test(hdr.type)) score += hdr.type === 'hdr10plus' ? 110 : 85;
    else if (!dvRisk && hdr.type === 'hlg') score += 30;
    if (dvRisk) score -= hdr.type === 'dv_only' ? 1700 : 1100;
    if (cam) score -= 2200;

    // 3. Streamability / real playback reliability (seeders + heavy-file seeder floor).
    if (!seeders) score -= 2500;
    else if (seeders < 3) score -= 450;
    else if (seeders < 8) score += 15;
    else if (seeders < 30) score += 95;
    else if (seeders < 100) score += 135;
    else score += 165;
    if (heavy && seeders > 0 && seeders < 10) score -= seeders < 8 ? 140 : 70;
    score += Math.min(seeders, 999) * 0.01;

    // 4. Descending source & bitrate quality (Remux -> BDRip -> WEB-DL -> WEBRip).
    if (seeders >= 3 && !cam) {
      if (srcTier === 'remux') score += qualityMode === 'balanced' ? 50 : (seeders >= 10 ? 140 : 65);
      else if (srcTier === 'bluray') score += 90;
      else if (srcTier === 'webdl') score += 45;
      else if (srcTier === 'webrip') score += 15;
    }

    if (!options.isSeries && size) {
      if (qualityMode === 'balanced') {
        if (heavy) score -= 65;
        else if (res === 2160 && size >= 10 && size <= 45) score += 85;
        else if (res === 2160 && size < 6) score -= 50;
        else if (res === 1080 && size >= 4 && size <= 18) score += 45;
      } else {
        if (res === 2160 && size < 6) score -= 50;
        else if (bitrateMbps > 0) score += Math.min(bitrateMbps, 85) * 1.2;
        else if (res === 2160 && size >= 10) score += Math.min(size, 80) * 1.1;
        else if (res === 1080 && size >= 4) score += Math.min(size, 30);
      }
    }

    // 5. Favorite studio tie-breaker (only on playable, safe releases).
    if (matchedStudio && audio.status !== 'silent' && !dvRisk && !cam && seeders >= 3) score += 60;

    var badges = [];
    if (best) badges.push({ kind: 'best', key: 'badge_best' });
    if (dvRisk) badges.push({ kind: 'warn', key: hdr.confirmed ? 'badge_dv' : 'badge_dv_unknown' });
    if (audio.status === 'silent') badges.push({ kind: 'danger', key: 'badge_dts' });
    else if (audio.preferredRisk) badges.push({ kind: 'warn', key: 'badge_track_risk' });
    else if (!audio.safe) badges.push({ kind: 'muted', key: 'badge_unknown' });
    else if (!audio.preferred) badges.push({ kind: 'warn', key: 'badge_other' });
    if (hdr.type === 'hdr10plus' && hdr.confirmed) badges.push({ kind: 'hdr10p', key: 'badge_hdr10p' });
    if (audio.hasRus) badges.push({ kind: 'lang', key: 'badge_rus' });
    else if (hintHasRus) badges.push({ kind: 'muted', text: 'RU ?' });
    if (audio.hasUkr) badges.push({ kind: 'lang', key: 'badge_ukr' });
    else if (hintHasUkr) badges.push({ kind: 'muted', text: 'UA ?' });
    if (matchedStudio && audio.status !== 'silent' && !dvRisk) badges.push({ kind: 'studio', text: '🎙 ' + matchedStudio });
    if (neededMbps) badges.push({ kind: 'muted', text: '⚡ ~' + neededMbps + ' Мбит/с' });
    if (heavy) badges.push({ kind: 'muted', key: 'badge_heavy' });
    if (seeders < 3) badges.push({ kind: 'muted', key: 'badge_low_seeds' });

    return {
      score: Math.round(score * 100) / 100, resolution: res, sourceTier: srcTier, hdrType: hdr.type,
      hdrConfirmed: hdr.confirmed, dvProfile: hdr.profile, videoConfirmed: video4k && hdrOk,
      tracks: audio.tracks, audioStatus: audio.status, preferredSafe: audio.preferred,
      hasRus: audio.hasRus || hintHasRus, hasUkr: audio.hasUkr || hintHasUkr, matchedStudio: matchedStudio,
      bitrateMbps: bitrateMbps, neededMbps: neededMbps,
      seeders: seeders, sizeGB: Math.round(size * 100) / 100,
      isOledBest: best, isHeavy: heavy, dim: audio.status === 'silent' || dvRisk || cam || !seeders,
      badges: badges
    };
  };

  /* ========== 15_torrent_ui.js ========== */
  function torrentsEnabled() {
    return Suite.getPref('oled_torrents_enabled', true) !== false;
  }

  function smartEnabled() {
    return torrentsEnabled() && Suite.getPref('oled_smart_sort', true) !== false;
  }

  function torrentOptions(movie) {
    movie = movie || {};
    return {
      isSeries: !!(movie.number_of_seasons || movie.original_name || movie.media_type === 'tv'),
      originalLanguage: movie.original_language,
      runtimeMinutes: movie.runtime || 0,
      priority: Suite.getPref('oled_audio_priority', 'ru'),
      qualityMode: Suite.getPref('oled_quality_mode', 'max'),
      favoriteStudios: Suite.getFavoriteStudios()
    };
  }

  var TORRENTIO_CACHE = {};

  function getLatestSeason(movie) {
    if (!movie) return 1;
    var lastEp = movie.last_episode_to_air && Number(movie.last_episode_to_air.season_number);
    if (isFinite(lastEp) && lastEp > 0) return lastEp;
    var count = Number(movie.number_of_seasons);
    return (isFinite(count) && count > 0) ? count : 1;
  }

  function fetchTorrentioForMovie(movie, isSeries, onDone) {
    if (!movie || typeof XMLHttpRequest === 'undefined') {
      onDone([], 'error');
      return;
    }
    var latestSeason = isSeries ? getLatestSeason(movie) : 0;
    resolveImdbId(movie, isSeries, function (imdbId) {
      if (!imdbId) {
        onDone([], 'error');
        return;
      }
      var cacheKey = imdbId + ':' + (isSeries ? latestSeason : 'm');
      var cached = TORRENTIO_CACHE[cacheKey];
      if (cached && (Date.now() - cached.ts) < 600000) {
        onDone(cached.items.slice(), 'ok');
        return;
      }

      var providers = isSeries
        ? 'rutracker,rutor,torrentgalaxy,1337x,rarbg,eztv'
        : 'rutracker,rutor,torrentgalaxy,1337x,rarbg,yts';
      var urls = [];
      if (isSeries) {
        urls.push('https://torrentio.strem.fun/providers=' + providers + '|sort=seeders/stream/series/' + encodeURIComponent(imdbId) + ':1:1.json');
        if (latestSeason > 1) {
          urls.push('https://torrentio.strem.fun/providers=' + providers + '|sort=seeders/stream/series/' + encodeURIComponent(imdbId) + ':' + latestSeason + ':1.json');
        }
      } else {
        urls.push('https://torrentio.strem.fun/providers=' + providers + '|sort=seeders/stream/movie/' + encodeURIComponent(imdbId) + '.json');
      }

      var collected = [];
      var remaining = urls.length;
      var okCount = 0;
      for (var u = 0; u < urls.length; u++) {
        Suite.requestJson(urls[u], { timeout: 3000 }, function (json) {
          okCount++;
          var streams = (json && Array.isArray(json.streams)) ? json.streams : [];
          for (var i = 0; i < streams.length && i < 60; i++) {
            var item = parseTorrentioStream(streams[i]);
            if (item) collected.push(item);
          }
          remaining--;
          if (remaining <= 0) {
            if (okCount > 0) TORRENTIO_CACHE[cacheKey] = { ts: Date.now(), items: collected };
            onDone(collected.slice(), okCount > 0 ? 'ok' : 'error');
          }
        }, function () {
          remaining--;
          if (remaining <= 0) {
            if (okCount > 0) TORRENTIO_CACHE[cacheKey] = { ts: Date.now(), items: collected };
            onDone(collected.slice(), okCount > 0 ? 'ok' : 'error');
          }
        });
      }
    });
  }

  function classifyReleaseRadar(items) {
    if (!Array.isArray(items) || !items.length) {
      return { tier: 'none', css: 'none', key: 'radar_none' };
    }
    var has4kHdr = false;
    var has4k = false;
    var has1080 = false;
    var hasHd = false;
    var hasCam = false;
    var CAM_RE = /\b(camrip|cam|ts|telesync|hdcam|hdts|telecine|screener|workprint)\b/i;

    for (var i = 0; i < items.length; i++) {
      var t = String((items[i] && items[i].Title) || '');
      if (!t) continue;
      if (CAM_RE.test(t)) {
        hasCam = true;
        continue;
      }
      if (/\b(2160p?|4k|uhd)\b/i.test(t)) {
        has4k = true;
        if (/\b(hdr10\+?|hdr|dv|dovi|dolby[\s._-]*vision|hlg)\b/i.test(t)) has4kHdr = true;
      } else if (/\b(1080p?|fhd|full\s*hd)\b/i.test(t)) {
        has1080 = true;
      } else if (/\b(720p?|bdrip|remux|web-?dl|bluray|hdtv)\b/i.test(t)) {
        hasHd = true;
      }
    }

    if (has4kHdr) return { tier: '4k_hdr', css: '4k', key: 'radar_4k_hdr' };
    if (has4k) return { tier: '4k', css: '4k', key: 'radar_4k' };
    if (has1080) return { tier: '1080', css: 'hd', key: 'radar_1080' };
    if (hasHd) return { tier: 'hd', css: 'hd', key: 'radar_hd' };
    if (hasCam) return { tier: 'cam', css: 'cam', key: 'radar_cam' };
    return { tier: 'none', css: 'none', key: 'radar_none' };
  }

  Suite.classifyReleaseRadar = classifyReleaseRadar;

  function extraTorrentsEnabled() {
    return torrentsEnabled() && Suite.getPref('oled_extra_torrents', true) !== false;
  }

  function extractInfoHash(el) {
    if (!el) return '';
    var direct = String(el.infoHash || el.Hash || '').trim().toLowerCase();
    if (/^[a-f0-9]{40}$/.test(direct)) return direct;
    var raw = String(el.MagnetUri || el.Link || el.magnet || '');
    var m = raw.match(/btih:([a-f0-9]{40})/i);
    return m ? m[1].toLowerCase() : '';
  }

  function parseSizeBytesText(str) {
    var m = String(str || '').match(/([\d.,]+)\s*(tb|gb|mb)/i);
    if (!m) return 0;
    var n = parseFloat(m[1].replace(',', '.'));
    if (!isFinite(n) || n <= 0) return 0;
    var u = m[2].toLowerCase();
    if (u === 'tb') return Math.round(n * 1099511627776);
    if (u === 'gb') return Math.round(n * 1073741824);
    return Math.round(n * 1048576);
  }

  function parseTorrentioStream(st) {
    if (!st || !st.infoHash || !/^[a-f0-9]{40}$/i.test(st.infoHash)) return null;
    var rawTitle = String(st.title || '');
    var lines = rawTitle.split('\n');
    var nameLine = (lines[0] || '').trim();
    if (!nameLine) return null;

    var seedM = rawTitle.match(/👤\s*(\d+)/);
    var seeders = seedM ? parseInt(seedM[1], 10) : 0;
    if (seeders < 2) return null;

    var sizeM = rawTitle.match(/💾\s*([\d.,]+\s*(?:TB|GB|MB))/i);
    var sizeBytes = sizeM ? parseSizeBytesText(sizeM[1]) : 0;

    var trkM = rawTitle.match(/⚙️\s*([^\n/]+)/);
    var tracker = trkM ? trkM[1].trim() : 'Torrentio';

    var langs = [];
    if (/🇷🇺|\brus\b|дубляж|лицензия|\b(?:mvo|dvo|avo)\b/i.test(rawTitle)) langs.push('ru');
    if (/🇺🇦|\bukr\b|\bua\b|укр|україн|toloka|hurtom/i.test(rawTitle)) langs.push('uk');
    if (/🇬🇧|🇺🇸|\beng\b|\boriginal\b/i.test(rawTitle)) langs.push('en');

    var hash = String(st.infoHash).toLowerCase();
    var magnet = 'magnet:?xt=urn:btih:' + hash + '&dn=' + encodeURIComponent(nameLine);
    return {
      Title: nameLine,
      MagnetUri: magnet,
      Size: sizeBytes,
      Seeders: seeders,
      Peers: seeders,
      Tracker: tracker,
      PublishDate: '',
      infoHash: hash,
      _oledLangs: langs,
      _oledExtra: true
    };
  }

  function resolveImdbId(movie, isSeries, done) {
    if (movie && movie.imdb_id && /^tt\d+$/i.test(movie.imdb_id)) {
      done(movie.imdb_id);
      return;
    }
    if (!movie || !movie.id || !window.Lampa) {
      done('');
      return;
    }
    var srcTmdb = Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;
    var tmdb = (srcTmdb && (typeof srcTmdb.external_ids === 'function' || typeof srcTmdb.get === 'function'))
      ? srcTmdb
      : Lampa.TMDB;
    if (!tmdb) {
      done('');
      return;
    }

    var settled = false;
    var timer = setTimeout(function () {
      if (!settled) { settled = true; done(''); }
    }, 2000);
    function finish(res) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      var id = res && res.imdb_id ? String(res.imdb_id) : '';
      if (id) movie.imdb_id = id;
      done(id);
    }
    function fail() {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      done('');
    }

    var type = isSeries ? 'tv' : 'movie';
    if (typeof tmdb.external_ids === 'function') {
      tmdb.external_ids({ id: movie.id, type: type }, finish, fail);
    } else if (typeof tmdb.get === 'function') {
      tmdb.get(type + '/' + movie.id + '/external_ids', {}, finish, fail);
    } else {
      fail();
    }
  }

  var TMDB_TITLES_CACHE = {};

  function multiSearchEnabled() {
    return torrentsEnabled() && Suite.getPref('oled_multi_search', true) !== false;
  }

  function getMaxResultsLimit() {
    var raw = parseInt(String(Suite.getPref('oled_max_results', '80')), 10);
    return (isFinite(raw) && raw > 0) ? raw : 0;
  }

  function cleanQueryBase(str) {
    return String(str || '')
      .replace(/\s*\(\d{4}\)\s*$/g, '')
      .replace(/\s+(?:19|20)\d{2}\s*$/g, '')
      .replace(/\s+S\d{1,2}\s*$/i, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeQueryKey(str) {
    return String(str || '').toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
  }

  function hasSearchableScript(str) {
    return /[A-Za-zА-Яа-яЁёІіЇїЄєҐґ]/.test(String(str || ''));
  }

  function isLatinTitle(str) {
    var s = String(str || '');
    return /[A-Za-z]/.test(s) && !/[А-Яа-яЁёІіЇїЄєҐґ]/.test(s);
  }

  function isUkrainianTitle(str) {
    return /[ІіЇїЄєҐґ]/.test(String(str || ''));
  }

  function extractSyncTitles(params, movie) {
    var enList = [];
    var ruList = [];
    var ukList = [];
    var otherList = [];
    var seen = {};

    function pushBucket(bucket, raw) {
      var c = cleanQueryBase(raw);
      if (c.length < 2 || !hasSearchableScript(c)) return;
      var k = normalizeQueryKey(c);
      if (seen[k]) return;
      seen[k] = true;
      bucket.push(c);
    }

    var orig = movie.original_title || movie.original_name || (params && params.search_two) || '';
    var loc = movie.title || movie.name || (params && params.search_one) || '';

    if (isLatinTitle(orig)) pushBucket(enList, orig);
    else if (isUkrainianTitle(orig)) pushBucket(ukList, orig);
    else pushBucket(ruList, orig);

    if (isLatinTitle(loc)) pushBucket(enList, loc);
    else if (isUkrainianTitle(loc)) pushBucket(ukList, loc);
    else pushBucket(ruList, loc);

    if (params && params.search_two) {
      if (isLatinTitle(params.search_two)) pushBucket(enList, params.search_two);
      else pushBucket(otherList, params.search_two);
    }
    if (params && params.search_one) {
      if (isLatinTitle(params.search_one)) pushBucket(enList, params.search_one);
      else pushBucket(ruList, params.search_one);
    }

    var altObj = movie.alternative_titles || {};
    var altArr = [];
    if (Array.isArray(altObj.results)) altArr = altArr.concat(altObj.results);
    if (Array.isArray(altObj.titles)) altArr = altArr.concat(altObj.titles);
    for (var i = 0; i < altArr.length; i++) {
      var a = altArr[i];
      if (!a || !a.title) continue;
      var iso = String(a.iso_3166_1 || '').toUpperCase();
      if (iso === 'US' || iso === 'GB') pushBucket(enList, a.title);
      else if (iso === 'UA') pushBucket(ukList, a.title);
      else if (iso === 'RU') pushBucket(ruList, a.title);
    }

    if (Array.isArray(movie.names)) {
      for (var n = 0; n < movie.names.length; n++) {
        var nm = movie.names[n];
        if (isLatinTitle(nm)) pushBucket(enList, nm);
        else if (isUkrainianTitle(nm)) pushBucket(ukList, nm);
        else pushBucket(otherList, nm);
      }
    }

    var trArr = movie.translations && Array.isArray(movie.translations.translations)
      ? movie.translations.translations
      : (Array.isArray(movie.translations) ? movie.translations : []);
    for (var t = 0; t < trArr.length; t++) {
      var tr = trArr[t];
      var trName = tr && tr.data && (tr.data.title || tr.data.name);
      if (!trName) continue;
      var lang = String(tr.iso_639_1 || '').toLowerCase();
      if (lang === 'en') pushBucket(enList, trName);
      else if (lang === 'uk') pushBucket(ukList, trName);
      else if (lang === 'ru') pushBucket(ruList, trName);
    }

    return { en: enList, ru: ruList, uk: ukList, other: otherList };
  }

  function buildAlternativeQueriesFromBuckets(params, movie, buckets) {
    var isSeries = !!(movie.number_of_seasons || movie.original_name || movie.media_type === 'tv');
    var year = String(movie.first_air_date || movie.release_date || '').slice(0, 4);
    var validYear = /^(?:19|20)\d{2}$/.test(year) ? year : '';
    var nativeSearch = String((params && params.search) || '').trim();
    var seasonMatch = nativeSearch.match(/\s+(S\d{1,2})\s*$/i);
    var seasonSuffix = seasonMatch ? (' ' + seasonMatch[1].toUpperCase()) : '';
    var nativeNorm = normalizeQueryKey(nativeSearch);

    var ordered = [];
    if (buckets.en.length) ordered.push(buckets.en[0]);
    if (buckets.ru.length) ordered.push(buckets.ru[0]);
    if (buckets.uk.length) ordered.push(buckets.uk[0]);
    for (var o = 0; o < buckets.other.length; o++) ordered.push(buckets.other[o]);
    if (buckets.en.length > 1) ordered.push(buckets.en[1]);

    var queries = [];
    var used = {};
    if (nativeNorm) used[nativeNorm] = true;

    for (var i = 0; i < ordered.length && queries.length < 3; i++) {
      var base = ordered[i];
      if (!base) continue;
      var q = base;
      // For short single-word movies, include release year to prevent unrelated matches; never append first-air year for TV series.
      if (!isSeries && validYear && (base.length < 10 || base.indexOf(' ') === -1)) {
        q = base + ' ' + validYear;
      }
      if (seasonSuffix) q = q + seasonSuffix;
      var k = normalizeQueryKey(q);
      if (!k || used[k]) continue;
      used[k] = true;
      queries.push(q);
    }

    return {
      queries: queries,
      englishTitle: buckets.en.length ? buckets.en[0] : ''
    };
  }

  function resolveSearchQueries(params, movie, done) {
    movie = movie || {};
    var buckets = extractSyncTitles(params, movie);
    var isSeries = !!(movie.number_of_seasons || movie.original_name || movie.media_type === 'tv');
    var rawOrig = String(movie.original_title || movie.original_name || '');
    var origNonLatin = rawOrig.length > 0 && !hasSearchableScript(rawOrig);
    var needsTmdb = (!buckets.en.length || (origNonLatin && !buckets.uk.length)) && movie.id && window.Lampa;

    var srcTmdb = window.Lampa && Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;
    var tmdb = (srcTmdb && typeof srcTmdb.get === 'function') ? srcTmdb : (window.Lampa && Lampa.TMDB);
    if (!needsTmdb || !tmdb || typeof tmdb.get !== 'function') {
      done(buildAlternativeQueriesFromBuckets(params, movie, buckets));
      return;
    }

    var type = isSeries ? 'tv' : 'movie';
    var cacheKey = type + ':' + movie.id;
    var cached = TMDB_TITLES_CACHE[cacheKey];
    if (cached) {
      if (cached.en && buckets.en.indexOf(cached.en) === -1) buckets.en.unshift(cached.en);
      if (cached.uk && buckets.uk.indexOf(cached.uk) === -1) buckets.uk.unshift(cached.uk);
      if (cached.ru && buckets.ru.indexOf(cached.ru) === -1) buckets.ru.push(cached.ru);
      done(buildAlternativeQueriesFromBuckets(params, movie, buckets));
      return;
    }

    var settled = false;
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      done(buildAlternativeQueriesFromBuckets(params, movie, buckets));
    }, 1200);

    function finish(res) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      var entry = { en: '', uk: '', ru: '' };
      var list = res && Array.isArray(res.translations) ? res.translations : [];
      for (var i = 0; i < list.length; i++) {
        var tr = list[i];
        var nm = cleanQueryBase(tr && tr.data && (tr.data.title || tr.data.name));
        if (!nm || !hasSearchableScript(nm)) continue;
        var lang = String(tr.iso_639_1 || '').toLowerCase();
        if (lang === 'en' && !entry.en && isLatinTitle(nm)) entry.en = nm;
        else if (lang === 'uk' && !entry.uk) entry.uk = nm;
        else if (lang === 'ru' && !entry.ru) entry.ru = nm;
      }
      TMDB_TITLES_CACHE[cacheKey] = entry;
      if (entry.en && buckets.en.indexOf(entry.en) === -1) buckets.en.unshift(entry.en);
      if (entry.uk && buckets.uk.indexOf(entry.uk) === -1) buckets.uk.unshift(entry.uk);
      if (entry.ru && buckets.ru.indexOf(entry.ru) === -1) buckets.ru.push(entry.ru);
      done(buildAlternativeQueriesFromBuckets(params, movie, buckets));
    }

    tmdb.get(type + '/' + movie.id + '/translations', {}, finish, function () { finish(null); });
  }

  function fetchExtraTorrents(movie, onDone, preferredEnglish) {
    if (!extraTorrentsEnabled() || !movie || typeof XMLHttpRequest === 'undefined') {
      onDone([]);
      return;
    }
    var isSeries = !!(movie.number_of_seasons || movie.original_name || movie.media_type === 'tv');
    var backend = Suite.getBackendUrl();
    var rawOrig = String(movie.original_title || movie.original_name || movie.title || movie.name || '').trim();
    var orig = String(preferredEnglish || (hasSearchableScript(rawOrig) ? rawOrig : (movie.title || movie.name || rawOrig))).trim();
    var year = String(movie.release_date || movie.first_air_date || '').slice(0, 4);
    var wantsKnaben = Boolean(backend && orig && hasSearchableScript(orig));

    // Pre-calculate pending count before starting either request so synchronous cache hits never drop Knaben
    var collected = [];
    var pending = 1 + (wantsKnaben ? 1 : 0);
    var finished = false;
    var capTimer = setTimeout(function () {
      if (finished) return;
      finished = true;
      onDone(collected);
    }, 3400);

    function finishOne() {
      pending--;
      if (pending <= 0 && !finished) {
        finished = true;
        clearTimeout(capTimer);
        onDone(collected);
      }
    }

    // 1. Torrentio (direct CORS from TV — S1 + latest season for series, cached for instant reuse)
    fetchTorrentioForMovie(movie, isSeries, function (items) {
      for (var i = 0; i < items.length; i++) collected.push(items[i]);
      finishOne();
    });

    // 2. Knaben via Cloudflare Worker (global 4K HDR10+ / Remux high-seed releases)
    if (wantsKnaben) {
      var kUrl = backend + '/api/torrents/knaben?orig=' + encodeURIComponent(orig) + '&year=' + encodeURIComponent(isSeries ? '' : year);
      Suite.requestJson(kUrl, { timeout: 3000, headers: Suite.backendHeaders() }, function (json) {
        var items = (json && Array.isArray(json.results)) ? json.results : [];
        for (var j = 0; j < items.length; j++) {
          if (items[j] && items[j].Title && items[j].MagnetUri) {
            items[j]._oledExtra = true;
            collected.push(items[j]);
          }
        }
        finishOne();
      }, function () {
        finishOne();
      });
    }
  }

  function formatBytesSize(bytes) {
    var b = Number(bytes) || 0;
    if (!b) return '';
    if (window.Lampa && Lampa.Utils && typeof Lampa.Utils.bytesToSize === 'function') {
      return Lampa.Utils.bytesToSize(b);
    }
    if (b >= 1073741824) return (b / 1073741824).toFixed(2) + ' ГБ';
    if (b >= 1048576) return Math.round(b / 1048576) + ' МБ';
    return b + ' Б';
  }

  function hydrateExtraItem(ex) {
    if (!ex) return ex;
    var title = String(ex.Title || '');
    var U = window.Lampa && Lampa.Utils;
    if (!ex.PublishDate) ex.PublishDate = '';
    ex.PublisTime = (U && typeof U.strToTime === 'function' && ex.PublishDate) ? U.strToTime(ex.PublishDate) : 0;
    if (!ex.hash) ex.hash = (U && typeof U.hash === 'function') ? U.hash(title) : title;
    var viewedList = (window.Lampa && Lampa.Storage && typeof Lampa.Storage.cache === 'function')
      ? Lampa.Storage.cache('torrents_view', 5000, [])
      : [];
    ex.viewed = Array.isArray(viewedList) && viewedList.indexOf(ex.hash) !== -1;
    if (!ex.size) ex.size = formatBytesSize(ex.Size);
    ex.checked_at = Date.now();
    if (typeof ex.source_rank !== 'number') ex.source_rank = 1;
    return ex;
  }

  function torrentDedupeKey(item) {
    var h = extractInfoHash(item);
    if (h) return 'h:' + h;
    var t = String((item && item.Title) || '').toLowerCase().replace(/[^a-z0-9а-яёіїєґ]+/gi, ' ').trim();
    if (!t) return '';
    var mb = Math.round((Number(item.Size) || 0) / 1048576);
    return 't:' + t + '|' + mb;
  }

  function hasFfprobe(item) {
    if (!item || !item.ffprobe) return false;
    return Array.isArray(item.ffprobe) ? item.ffprobe.length > 0 : Array.isArray(item.ffprobe.streams) && item.ffprobe.streams.length > 0;
  }

  function normalizeFfprobe(item) {
    if (item && item.ffprobe && Array.isArray(item.ffprobe.streams)) item.ffprobe = item.ffprobe.streams;
    return item;
  }

  function enrichItemLanguages(item) {
    if (!item) return item;
    normalizeFfprobe(item);
    var norm = typeof Suite.normalizeAudioLang === 'function'
      ? Suite.normalizeAudioLang
      : function (v) { return String(v || '').trim().toLowerCase().slice(0, 2); };

    var found = [];
    var seen2 = {};
    var existing = Array.isArray(item.languages) ? item.languages : null;
    if (existing) {
      for (var e = 0; e < existing.length; e++) {
        var ec = norm(existing[e]);
        if (ec && !seen2[ec.slice(0, 2)]) {
          seen2[ec.slice(0, 2)] = true;
          found.push(ec);
        }
      }
    }

    var probe = Array.isArray(item.ffprobe) ? item.ffprobe : [];
    for (var i = 0; i < probe.length; i++) {
      var st = probe[i];
      if (!st || st.codec_type !== 'audio') continue;
      var tags = st.tags || {};
      var code = norm(tags.language || tags.LANGUAGE || st.language);
      if (code && !seen2[code.slice(0, 2)]) {
        seen2[code.slice(0, 2)] = true;
        found.push(code);
      }
    }

    var hints = Array.isArray(item._oledLangs) ? item._oledLangs : [];
    for (var h = 0; h < hints.length; h++) {
      var hc = norm(hints[h]);
      if (hc && !seen2[hc.slice(0, 2)]) {
        seen2[hc.slice(0, 2)] = true;
        found.push(hc);
      }
    }

    // Only set item.languages when non-empty so Lampa's title fallback still works on unprobed items.
    if (found.length) {
      item.languages = found;
    } else if (existing && !existing.length) {
      delete item.languages;
    }
    return item;
  }

  function isBetterDuplicate(candidate, existing) {
    var candProbe = hasFfprobe(candidate);
    var existProbe = hasFfprobe(existing);
    if (candProbe !== existProbe) return candProbe;
    var candExtra = !!(candidate && candidate._oledExtra);
    var existExtra = !!(existing && existing._oledExtra);
    if (candExtra !== existExtra) return !candExtra;
    return (Number(candidate && candidate.Seeders) || 0) > (Number(existing && existing.Seeders) || 0);
  }

  function mergeExtraTorrents(results, extras) {
    if (!Array.isArray(results) || !Array.isArray(extras) || !extras.length) return 0;
    var byKey = {};
    for (var i = 0; i < results.length; i++) {
      enrichItemLanguages(results[i]);
      var k = torrentDedupeKey(results[i]);
      if (k && !(k in byKey)) byKey[k] = i;
    }
    var added = 0;
    var uniqueExtras = [];
    for (var j = 0; j < extras.length; j++) {
      var ex = enrichItemLanguages(extras[j]);
      var ek = torrentDedupeKey(ex);
      if (!ek) continue;
      if (ek in byKey) {
        var idx = byKey[ek];
        if (isBetterDuplicate(ex, results[idx])) {
          results[idx] = ex._oledExtra ? hydrateExtraItem(ex) : ex;
        }
        continue;
      }
      byKey[ek] = -1;
      uniqueExtras.push(ex._oledExtra ? hydrateExtraItem(ex) : ex);
    }
    uniqueExtras.sort(function (a, b) { return (Number(b.Seeders) || 0) - (Number(a.Seeders) || 0); });
    for (var u = 0; u < uniqueExtras.length; u++) {
      if (uniqueExtras[u]._oledExtra && added >= 45) continue;
      results.push(uniqueExtras[u]);
      added++;
    }
    return added;
  }

  function lastNumber(value) {
    return parseInt(String(value || '').split('-').pop(), 10) || 0;
  }

  function detectSeason(el) {
    var general = (el && el.general) || {};
    var s = lastNumber(general.season);
    if (s) return s;
    var title = String((el && el.Title) || '');
    var m = title.match(/(?:сезон|season|тв)[\s._-]*(\d{1,2})/i) ||
      title.match(/(\d{1,2})\s*(?:сезон|season)/i) ||
      title.match(/\bS(\d{1,2})(?:E\d{1,3}|\b)/i);
    return m ? (parseInt(m[1], 10) || 0) : 0;
  }

  function detectEpisode(el) {
    var general = (el && el.general) || {};
    var ep = lastNumber(general.episodes);
    if (ep) return ep;
    var title = String((el && el.Title) || '');
    var m = title.match(/(?:серії|серии|серій|серий|эпиз(?:од(?:ы|ов)?)?|ep\.?)\s*(?:\d+\s*[-–]\s*)?(\d{1,3})/i) ||
      title.match(/\bS\d{1,2}E(?:\d+\s*[-–]\s*)?(\d{1,3})\b/i);
    return m ? (parseInt(m[1], 10) || 0) : 0;
  }

  function capTopTorrents(results, movie, maxResults) {
    if (!Array.isArray(results) || !maxResults || results.length <= maxResults) return results;
    var options = torrentOptions(movie);
    var scored = results.map(function (el, index) {
      var meta = Suite.analyzeTorrent(el, options);
      return {
        el: el,
        index: index,
        score: meta.score,
        seeders: meta.seeders,
        hasRus: meta.hasRus,
        hasUkr: meta.hasUkr,
        season: options.isSeries ? detectSeason(el) : 0,
        episode: options.isSeries ? detectEpisode(el) : 0
      };
    });

    scored.sort(function (a, b) {
      if (options.isSeries && (b.season !== a.season || b.episode !== a.episode)) {
        return (b.season - a.season) || (b.score - a.score) || (b.episode - a.episode);
      }
      return (b.score - a.score) || (b.seeders - a.seeders) || (a.index - b.index);
    });

    var picked = [];
    var chosenIdx = {};
    function take(entry) {
      if (!entry || chosenIdx[entry.index] || picked.length >= maxResults) return false;
      chosenIdx[entry.index] = true;
      picked.push(entry);
      return true;
    }

    // Reserve balanced top slots for UA and RU so language filters keep strong options after capping.
    var langReserve = Math.min(18, Math.floor(maxResults * 0.25));
    var uaTaken = 0;
    var ruTaken = 0;
    for (var i = 0; i < scored.length && (uaTaken < langReserve || ruTaken < langReserve); i++) {
      var it = scored[i];
      if (it.hasUkr && uaTaken < langReserve && take(it)) uaTaken++;
      else if (it.hasRus && ruTaken < langReserve && take(it)) ruTaken++;
    }

    // For series, ensure every discovered season keeps its top releases before filling remaining slots.
    if (options.isSeries) {
      var bySeason = {};
      var seasons = [];
      for (var s = 0; s < scored.length; s++) {
        var sk = String(scored[s].season);
        if (!bySeason[sk]) {
          bySeason[sk] = [];
          seasons.push(scored[s].season);
        }
        bySeason[sk].push(scored[s]);
      }
      seasons.sort(function (a, b) { return b - a; });
      var perSeason = Math.max(4, Math.floor((maxResults - picked.length) / Math.max(seasons.length, 1)));
      for (var si = 0; si < seasons.length && picked.length < maxResults; si++) {
        var bucket = bySeason[String(seasons[si])];
        var tookHere = 0;
        for (var bi = 0; bi < bucket.length && tookHere < perSeason && picked.length < maxResults; bi++) {
          if (take(bucket[bi])) tookHere++;
        }
      }
    }

    // Fill remaining slots strictly by highest score.
    for (var f = 0; f < scored.length && picked.length < maxResults; f++) {
      take(scored[f]);
    }

    picked.sort(function (a, b) {
      return (options.isSeries && (b.season - a.season || b.episode - a.episode)) ||
        (b.score - a.score) || (a.index - b.index);
    });

    results.length = 0;
    for (var p = 0; p < picked.length; p++) results.push(picked[p].el);
    return results;
  }

  Suite.parseTorrentioStream = parseTorrentioStream;
  Suite.mergeExtraTorrents = mergeExtraTorrents;
  Suite.resolveImdbId = resolveImdbId;
  Suite.fetchTorrentioForMovie = fetchTorrentioForMovie;
  Suite.fetchExtraTorrents = fetchExtraTorrents;
  Suite.resolveSearchQueries = resolveSearchQueries;
  Suite.capTopTorrents = capTopTorrents;
  Suite.enrichItemLanguages = enrichItemLanguages;

  function sortSmart(items, movie) {
    var options = torrentOptions(movie);
    var ranked = items.map(function (el, index) {
      return {
        el: el, index: index, score: Suite.analyzeTorrent(el, options).score,
        season: options.isSeries ? detectSeason(el) : 0,
        episode: options.isSeries ? detectEpisode(el) : 0
      };
    });
    ranked.sort(function (a, b) {
      return (options.isSeries && (b.season - a.season || b.episode - a.episode)) ||
        b.score - a.score || a.index - b.index;
    });
    for (var i = 0; i < items.length; i++) items[i] = ranked[i].el;
  }

  function attachSort(component, data, movie) {
    if (!component || !data || !Array.isArray(data.Results) ||
        typeof component.sortResults !== 'function' || typeof component.applyFilter !== 'function' ||
        typeof component.start !== 'function') return;
    if (component._oledSort) {
      component._oledSort.reset(data);
      return;
    }
    var nativeSort = component.sortResults;
    var nativeLabel = component.selectedSort;
    var previous = null;
    var state = component._oledSort = {
      reset: function (next) { data = next; previous = null; },
      active: function () { return !!previous; },
      select: function (persist) {
        if (!smartEnabled() || !data.Results.length) return;
        if (persist !== false) Suite.setPref('oled_sort_active', true);
        if (!previous) previous = data.Results.slice();
        sortSmart(data.Results, movie);
        component.applyFilter();
        component.start();
      }
    };

    // Lampa replaces Results in sortWithViewed. Keep its container, not the initial array.
    component.sortResults = function () {
      if (previous) {
        data.Results = previous;
        previous = null;
        Suite.setPref('oled_sort_active', false);
      }
      return nativeSort.apply(this, arguments);
    };
    if (typeof nativeLabel === 'function') {
      component.selectedSort = function () {
        var result = nativeLabel.apply(this, arguments);
        if (state.active() && typeof this.render === 'function') {
          this.render().find('.filter--sort > div').text('OLED Smart');
        }
        return result;
      };
    }
  }

  function cloneShallow(obj) {
    var out = {};
    if (!obj) return out;
    var keys = Object.keys(obj);
    for (var i = 0; i < keys.length; i++) out[keys[i]] = obj[keys[i]];
    return out;
  }

  function initSmartSort() {
    if (!Lampa.Parser || typeof Lampa.Parser.get !== 'function' ||
        !Lampa.Select || typeof Lampa.Select.show !== 'function' || !Lampa.Activity) return;
    var get = Lampa.Parser.get;
    Lampa.Parser.get = function (params, complete, onerror) {
      if (params && params._oledMulti) {
        return get.apply(this, arguments);
      }
      var parserCtx = this;
      var slide = params && params.activity;
      var movie = params && params.movie;
      var isTorrentScreen = !!(params && (params.component === 'torrents' || params._oledTop3));
      var wantsExtra = !!(isTorrentScreen && movie && extraTorrentsEnabled() && typeof XMLHttpRequest !== 'undefined');
      var wantsMulti = !!(isTorrentScreen && movie && multiSearchEnabled() &&
        !params.clarification && !params.from_search && typeof XMLHttpRequest !== 'undefined');

      if (isTorrentScreen && typeof complete === 'function') {
        var auxReady = !(wantsExtra || wantsMulti);
        var altItems = [];
        var extraItems = [];
        var altQueriesCount = 0;
        var nativeDone = false;
        var nativeData = null;
        var nativeFailed = false;
        var nativeErrArgs = null;
        var delivered = false;
        var origComplete = complete;
        var origError = onerror;

        function finalize() {
          if (delivered || !nativeDone || !auxReady) return;
          delivered = true;
          var hasAux = altItems.length > 0 || extraItems.length > 0;
          if (nativeFailed) {
            if (hasAux) {
              var fallbackData = { Results: [] };
              mergeExtraTorrents(fallbackData.Results, altItems);
              mergeExtraTorrents(fallbackData.Results, extraItems);
              var fbTotal = fallbackData.Results.length;
              var fbLimit = getMaxResultsLimit();
              if (fbLimit) capTopTorrents(fallbackData.Results, movie, fbLimit);
              if (slide && slide.component) attachSort(slide.component, fallbackData, movie);
              origComplete.call(null, fallbackData);
              if (slide && slide.component && smartEnabled() && Suite.getPref('oled_sort_active', false) === true &&
                  slide.component._oledSort && !slide.component._oledSort.active()) {
                slide.component._oledSort.select(false);
              }
              if (altQueriesCount > 0 && !params._oledTop3 && fallbackData.Results.length) {
                Suite.notify(Suite.t(fbTotal > fallbackData.Results.length ? 'multi_search_done' : 'multi_search_added')
                  .replace('{q}', String(altQueriesCount + 1))
                  .replace('{kept}', String(fallbackData.Results.length))
                  .replace('{total}', String(fbTotal))
                  .replace('{added}', String(fallbackData.Results.length)));
              }
              return;
            }
            if (typeof origError === 'function') origError.apply(null, nativeErrArgs || []);
            return;
          }

          var addedAlt = 0;
          var addedExtra = 0;
          var totalBeforeCap = 0;
          if (nativeData && Array.isArray(nativeData.Results)) {
            nativeData.Results.forEach(enrichItemLanguages);
            if (altItems.length) addedAlt = mergeExtraTorrents(nativeData.Results, altItems);
            if (extraItems.length) addedExtra = mergeExtraTorrents(nativeData.Results, extraItems);
            totalBeforeCap = nativeData.Results.length;
            var maxLim = getMaxResultsLimit();
            if (maxLim && totalBeforeCap > maxLim) {
              capTopTorrents(nativeData.Results, movie, maxLim);
            }
          }
          if (slide && slide.component) attachSort(slide.component, nativeData, movie);
          var res = origComplete.call(null, nativeData);
          if (slide && slide.component && smartEnabled() && Suite.getPref('oled_sort_active', false) === true &&
              slide.component._oledSort && !slide.component._oledSort.active()) {
            slide.component._oledSort.select(false);
          }
          if (!params._oledTop3 && nativeData && Array.isArray(nativeData.Results)) {
            var kept = nativeData.Results.length;
            if (totalBeforeCap > kept && kept > 0) {
              Suite.notify(Suite.t('multi_search_done')
                .replace('{q}', String(altQueriesCount + 1))
                .replace('{kept}', String(kept))
                .replace('{total}', String(totalBeforeCap)));
            } else if (altQueriesCount > 0 && (addedAlt + addedExtra) > 0) {
              Suite.notify(Suite.t('multi_search_added')
                .replace('{q}', String(altQueriesCount + 1))
                .replace('{added}', String(addedAlt + addedExtra)));
            }
          }
          return res;
        }

        if (wantsExtra || wantsMulti) {
          var auxDone = false;
          var auxCapTimer = setTimeout(function () {
            if (auxDone) return;
            auxDone = true;
            auxReady = true;
            finalize();
          }, 3800);

          function completeAux() {
            if (auxDone) return;
            auxDone = true;
            clearTimeout(auxCapTimer);
            auxReady = true;
            finalize();
          }

          var startAux = function (resolved) {
            var altQueries = (wantsMulti && resolved && Array.isArray(resolved.queries)) ? resolved.queries : [];
            var englishTitle = (resolved && resolved.englishTitle) || '';
            altQueriesCount = altQueries.length;
            var pendingAux = (wantsExtra ? 1 : 0) + altQueries.length;
            if (pendingAux <= 0) {
              completeAux();
              return;
            }
            function stepAux() {
              pendingAux--;
              if (pendingAux <= 0) completeAux();
            }

            if (wantsExtra) {
              fetchExtraTorrents(movie, function (items) {
                extraItems = items || [];
                stepAux();
              }, englishTitle);
            }

            for (var aq = 0; aq < altQueries.length; aq++) {
              var altParams = cloneShallow(params);
              altParams.search = altQueries[aq];
              altParams.clarification = true;
              altParams._oledMulti = true;
              try {
                get.call(parserCtx, altParams, function (altData) {
                  if (altData && Array.isArray(altData.Results)) {
                    for (var r = 0; r < altData.Results.length; r++) altItems.push(altData.Results[r]);
                  }
                  stepAux();
                }, function () {
                  stepAux();
                });
              } catch (err) {
                stepAux();
              }
            }
          };

          if (wantsMulti) {
            resolveSearchQueries(params, movie, startAux);
          } else {
            startAux({ queries: [], englishTitle: '' });
          }
        }

        arguments[1] = function (data) {
          nativeDone = true;
          nativeData = data;
          return finalize();
        };
        if (typeof origError === 'function') {
          arguments[2] = function () {
            nativeDone = true;
            nativeFailed = true;
            nativeErrArgs = arguments;
            finalize();
          };
        }
      }
      return get.apply(this, arguments);
    };
    function extendMenu(menu) {
      var items = menu && menu.items;
      if (Array.isArray(items) && items[0] && items[0].sort === 'popular' && typeof menu.onSelect === 'function' &&
          items.some(function (item) { return item && item.sort === 'Seeders'; }) && smartEnabled()) {
        var active = Lampa.Activity.active();
        var component = active && active.component === 'torrents' && active.activity && active.activity.component;
        var sort = component && component._oledSort;
        if (sort) {
          // Use copies so Back and the native selected flags remain untouched.
          var select = menu.onSelect;
          menu.items = items.map(function (item) {
            var copy = {};
            Object.keys(item).forEach(function (key) { copy[key] = item[key]; });
            copy.selected = !sort.active() && !!item.selected;
            return copy;
          });
          var smart = { title: 'OLED Smart', selected: sort.active() };
          menu.items.unshift(smart);
          menu.onSelect = function (chosen) {
            if (chosen === smart) return sort.select();
            arguments[0] = items[menu.items.indexOf(chosen) - 1] || chosen;
            return select.apply(this, arguments);
          };
        }
      }
    }
    if (Lampa.Select.listener && Lampa.Select.listener.follow) {
      Lampa.Select.listener.follow('preshow', function (e) { extendMenu(e.active); });
    } else {
      var show = Lampa.Select.show;
      Lampa.Select.show = function (menu) {
        extendMenu(menu);
        return show.apply(this, arguments);
      };
    }
  }

  function detailText(meta) {
    var parts = [];
    if (meta.resolution) parts.push(meta.resolution === 2160 ? '4K' : meta.resolution + 'p');
    if (meta.hdrType !== 'unknown') {
      var hdr = { dv_only: 'DV', dv_unknown: 'DV', hybrid: 'DV + HDR10', hdr10plus: 'HDR10+' }[meta.hdrType];
      parts.push((hdr || meta.hdrType.toUpperCase()) + (meta.dvProfile ? ' P' + meta.dvProfile : '') +
        (meta.hdrConfirmed ? '' : ' ?'));
    }
    if (/^dv_/.test(meta.hdrType)) parts.push(Suite.t(meta.hdrConfirmed ? 'detail_dv' : 'detail_fallback'));
    if (!meta.tracks.length) parts.push(Suite.t('detail_unknown'));
    var trackOrder = [];
    var trackCounts = {};
    for (var i = 0; i < meta.tracks.length; i++) {
      var track = meta.tracks[i];
      var lang = track.language === 'uk' ? 'UA' : track.language.toUpperCase();
      var label = (track.preferred && track.safe ? '✓ ' : '') + (lang || '?') + ' ' + (track.codec || '?') +
        (track.risk ? ' (' + Suite.t('detail_risk') + ')' : track.safe ? '' : ' ?');
      if (!trackCounts[label]) {
        trackCounts[label] = 1;
        trackOrder.push(label);
      } else {
        trackCounts[label]++;
      }
    }
    for (var j = 0; j < trackOrder.length; j++) {
      var tLabel = trackOrder[j];
      parts.push(trackCounts[tLabel] > 1 ? (tLabel + ' ×' + trackCounts[tLabel]) : tLabel);
    }
    if (meta.neededMbps) parts.push('⚡ ~' + meta.neededMbps + ' Мбит/с');
    if (meta.isHeavy) parts.push(Suite.t('badge_heavy'));
    return parts.join(' · ');
  }

  function renderTorrent(element, item) {
    if (!torrentsEnabled() || !element || !item) return;
    var row = item.jquery ? item : window.$(item);
    if (row.find('.oled-badges').length) return;
    var active = Lampa.Activity && Lampa.Activity.active();
    var meta = Suite.analyzeTorrent(element, torrentOptions(active && active.movie));
    var html = '<div class="oled-badges">';
    for (var i = 0; i < Math.min(meta.badges.length, 5); i++) {
      var badge = meta.badges[i];
      var labelText = badge.text || Suite.t(badge.key);
      html += '<span class="oled-badge oled-badge--' + badge.kind + '">' + Suite.esc(labelText) + '</span>';
    }
    html += '</div><div class="oled-detail">' + Suite.esc(detailText(meta)) + '</div>';
    if (meta.dim) row.addClass('oled-item--dim');
    row.find('.torrent-item__title').after(html);
  }

  function renderPoster(event) {
    var card = event.target;
    if (!card || !card.card_data || !card.querySelector || !torrentsEnabled()) return;
    var view = card.querySelector('.card__view');
    if (!view || view.querySelector('.oled-poster')) return;
    var data = card.card_data;
    var quality = String(data.quality || data.release_quality || '');
    if (!data.ffprobe && !quality && !data.videotype && !data.general && !(data.info && data.info.quality)) return;
    var meta = Suite.analyzeTorrent({
      Title: quality, ffprobe: data.ffprobe, videotype: data.videotype, general: data.general, info: data.info
    }, torrentOptions(data));
    var label = [];
    if (meta.resolution) label.push(meta.resolution === 2160 ? '4K' : meta.resolution + 'p');
    if (/^dv_/.test(meta.hdrType)) label.push('DV !');
    else if (/^hdr|hybrid/.test(meta.hdrType)) label.push((meta.hdrType === 'hdr10plus' ? 'HDR10+' : 'HDR') + (meta.hdrConfirmed ? '' : '?'));
    if (meta.audioStatus === 'silent') label.push(Suite.t('badge_dts'));
    else if (meta.preferredSafe) {
      var track = meta.tracks.filter(function (t) { return t.safe && t.preferred; })[0];
      if (track.language) label.push(track.language === 'uk' ? 'UA' : track.language.toUpperCase());
    }
    if (!label.length) return;
    var tag = document.createElement('div');
    tag.className = view.querySelector('.card__quality') ? 'oled-poster oled-poster--raised' : 'oled-poster';
    tag.textContent = label.join(' · ');
    if (meta.tracks.length) {
      var detail = document.createElement('div');
      detail.className = 'oled-detail';
      detail.textContent = detailText(meta);
      tag.appendChild(detail);
    }
    view.appendChild(tag);
  }

  function openTop3Picker(movie) {
    if (!window.Lampa || !Lampa.Parser || typeof Lampa.Parser.get !== 'function' || !Lampa.Select) return;
    var enabledCtrl = (Lampa.Controller && Lampa.Controller.enabled && Lampa.Controller.enabled().name) || 'content';
    var opts = torrentOptions(movie);
    var search = String(movie.original_title || movie.original_name || movie.title || movie.name || '');

    Suite.notify(Suite.t('top3_loading'));

    Lampa.Parser.get({
      search: search,
      movie: movie,
      page: 1,
      _oledTop3: true
    }, function (data) {
      var list = (data && Array.isArray(data.Results)) ? data.Results : [];
      if (!list.length) {
        Suite.notify(Suite.t('top3_empty'));
        return;
      }

      var scored = list.map(function (el, idx) {
        var m = Suite.analyzeTorrent(el, opts);
        return { el: el, meta: m, idx: idx };
      });
      scored.sort(function (a, b) {
        return b.meta.score - a.meta.score || a.idx - b.idx;
      });

      var safe = scored.filter(function (x) { return !x.meta.dim; });
      var pool = safe.length ? safe : scored;
      var top = pool.slice(0, 3);

      var items = [];
      for (var i = 0; i < top.length; i++) {
        var entry = top[i];
        var m = entry.meta;
        var resTag = m.resolution === 2160 ? '4K' : (m.resolution ? m.resolution + 'p' : '');
        var hdrTag = m.hdrType === 'hdr10plus' ? 'HDR10+' : (/^(hdr|hybrid)/.test(m.hdrType) ? 'HDR' : '');
        var sizeTag = m.sizeGB ? (m.sizeGB.toFixed(1) + ' ГБ') : '';
        var studioTag = m.matchedStudio ? ('🎙 ' + m.matchedStudio) : '';
        var headlineParts = ['#' + (i + 1)];
        if (resTag) headlineParts.push(resTag + (hdrTag ? ' ' + hdrTag : ''));
        if (sizeTag) headlineParts.push(sizeTag);
        if (m.seeders) headlineParts.push('↑' + m.seeders);
        if (studioTag) headlineParts.push(studioTag);

        var trk = entry.el.Tracker ? (' · ' + entry.el.Tracker) : '';
        var sub = detailText(m) + trk;
        items.push({
          title: Suite.esc(headlineParts.join(' · ')),
          subtitle: Suite.esc(sub + ' — ' + String(entry.el.Title || '').slice(0, 72)),
          torrent: entry.el
        });
      }

      items.push({
        title: Suite.esc(Suite.t('top3_open_all')),
        openAll: true
      });

      Lampa.Select.show({
        title: Suite.t('top3_title'),
        items: items,
        onSelect: function (chosen) {
          if (chosen.openAll) {
            Lampa.Activity.push({
              url: '',
              title: Lampa.Lang ? Lampa.Lang.translate('title_torrents') : 'Торренты',
              component: 'torrents',
              search: search,
              movie: movie,
              page: 1
            });
            return;
          }
          if (chosen.torrent && Lampa.Torrent && typeof Lampa.Torrent.start === 'function') {
            chosen.torrent.poster = movie.img;
            Lampa.Torrent.start(chosen.torrent, movie);
          }
        },
        onBack: function () {
          if (Lampa.Controller) Lampa.Controller.toggle(enabledCtrl);
        }
      });
    }, function () {
      Suite.notify(Suite.t('top3_empty'));
    });
  }

  function injectTop3Button(e) {
    if (!torrentsEnabled()) return;
    if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;

    var render = e.object && e.object.activity && typeof e.object.activity.render === 'function'
      ? e.object.activity.render()
      : null;
    if (!render) return;

    var buttons = render.find('.full-start-new__buttons');
    if (!buttons || !buttons.length) buttons = render.find('.full-start__buttons');
    if (!buttons || !buttons.length) return;
    if (buttons.find('.view--oled_top3').length) return;

    var movie = e.data.movie;
    var btn = window.$(
      '<div class="full-start__button selector view--oled_top3">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>' +
        '</svg>' +
        '<span>' + Suite.esc(Suite.t('btn_top3_oled')) + '</span>' +
      '</div>'
    );

    btn.on('hover:enter', function () {
      openTop3Picker(movie);
    });

    buttons.append(btn);
  }

  function injectReleaseRadar(e) {
    if (!torrentsEnabled() || Suite.getPref('oled_release_radar', true) === false) return;
    if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;
    if (typeof XMLHttpRequest === 'undefined') return;

    var render = e.object && e.object.activity && typeof e.object.activity.render === 'function'
      ? e.object.activity.render()
      : null;
    if (!render || render.find('.oled-radar').length) return;

    var buttons = render.find('.full-start-new__buttons');
    if (!buttons || !buttons.length) buttons = render.find('.full-start__buttons');
    if (!buttons || !buttons.length) return;

    var movie = e.data.movie;
    var isSeries = !!(movie.number_of_seasons || movie.original_name || movie.media_type === 'tv');

    fetchTorrentioForMovie(movie, isSeries, function (items, status) {
      if (status !== 'ok' || !render || render.find('.oled-radar').length) return;
      var radar = classifyReleaseRadar(items);
      // Only show "none yet" when Torrentio responded cleanly AND release is recent/upcoming
      if (radar.tier === 'none') {
        var yr = parseInt(String(movie.release_date || movie.first_air_date || '').slice(0, 4), 10);
        if (isFinite(yr) && yr < (new Date().getFullYear() - 1)) return;
      }
      var pill = window.$('<div class="oled-radar oled-radar--' + radar.css + '">' + Suite.esc(Suite.t(radar.key)) + '</div>');
      buttons.before(pill);
    });
  }

  Suite.initTorrents = function () {
    if (Lampa.Listener && Lampa.Listener.follow) {
      Lampa.Listener.follow('torrent', function (e) {
        if (e && e.type === 'render') renderTorrent(e.element, e.item);
      });
      Lampa.Listener.follow('full', injectTop3Button);
      Lampa.Listener.follow('full', injectReleaseRadar);
    }
    if (typeof document !== 'undefined' && document.addEventListener) {
      document.addEventListener('visible', renderPoster, true);
      document.addEventListener('hover:focus', renderPoster, true);
    }
    initSmartSort();
  };

  /* ========== 20_ua_online.js ========== */
  /* Module 1: UA Direct Online (Eneyida, UASerials, UASerial.tv, Kinotron/Ashdi -> Direct HLS for Tizen AVPlay) */

  var UA_COMPONENT = 'oled_ua_online';
  var UA_VOICE_STORE_KEY = 'oled_ua_voice_map';

  function getSavedVoice(movie) {
    if (!movie || !movie.id) return '';
    var map = Suite.getPref(UA_VOICE_STORE_KEY, {});
    if (!map || typeof map !== 'object') return '';
    return String(map[String(movie.id)] || '');
  }

  function saveVoiceChoice(movie, voiceTitle) {
    if (!movie || !movie.id || !voiceTitle) return;
    var map = Suite.getPref(UA_VOICE_STORE_KEY, {});
    if (!map || typeof map !== 'object' || Array.isArray(map)) map = {};
    var copy = {};
    var keys = Object.keys(map);
    var start = keys.length >= 100 ? keys.length - 99 : 0;
    for (var i = start; i < keys.length; i++) copy[keys[i]] = map[keys[i]];
    copy[String(movie.id)] = String(voiceTitle);
    Suite.setPref(UA_VOICE_STORE_KEY, copy);
  }

  function pickPreferredVoiceIndex(voices, movie) {
    if (!voices || !voices.length) return 0;
    var saved = getSavedVoice(movie).toLowerCase();
    var i;
    if (saved) {
      for (i = 0; i < voices.length; i++) {
        if (String(voices[i].title || '').toLowerCase() === saved) return i;
      }
    }
    var studios = Suite.getFavoriteStudios();
    for (var s = 0; s < studios.length; s++) {
      var needle = studios[s].toLowerCase();
      for (i = 0; i < voices.length; i++) {
        if (String(voices[i].title || '').toLowerCase().indexOf(needle) !== -1) return i;
      }
    }
    return 0;
  }

  function getMovieQuery(movie) {
    var title = String((movie && (movie.title || movie.name)) || '').trim();
    var orig = String((movie && (movie.original_title || movie.original_name)) || '').trim();
    var date = String((movie && (movie.release_date || movie.first_air_date)) || '');
    var year = date.length >= 4 ? date.slice(0, 4) : '';
    var isTv = movie.media_type ? movie.media_type === 'tv' : !!(movie.original_name || movie.number_of_seasons || movie.first_air_date);
    return { title: title, orig: orig, year: year, type: isTv ? 'tv' : 'movie' };
  }

  function timelineFor(movie, season, episode, voices) {
    var timeline = Lampa.Timeline;
    if (!timeline || !timeline.view || !Lampa.Utils || !Lampa.Utils.hash) return;
    var serial = season != null;
    var name = (serial && movie.original_name) || movie.original_title || movie.name || movie.title || movie.id;
    var key = serial ? [season, season > 10 ? ':' : '', episode, name].join('') : String(name);
    var meta = typeof timeline.link === 'function' ? timeline.link(movie, season, episode) : undefined;
    var current = timeline.view(Lampa.Utils.hash(key), meta);
    if (!current || current.time || current.percent || current.updated) return current;

    // Seed only the playback position; keep Lampa's new hash, profile and save handler.
    var base = movie.original_title || movie.original_name || movie.title || movie.name || movie.id;
    var prefix = (season ? season + ':' + episode + ':' : '') + base + ':';
    var names = ['Українська'];
    voices.forEach(function (voice, index) {
      names.push(voice.title || '');
      if (voices.length > 1) names.push('Українська #' + (index + 1));
    });
    var best;
    for (var i = 0; i < names.length; i++) {
      var old = timeline.view(Lampa.Utils.hash(prefix + names[i]));
      if (!serial && (!old || (!old.time && !old.percent))) {
        old = timeline.view(Lampa.Utils.hash('1:1:' + prefix + names[i]));
      }
      if (!old || (!old.time && !old.percent)) continue;
      if (!best || (old.updated || 0) > (best.updated || 0) ||
          ((old.updated || 0) === (best.updated || 0) && old.percent > best.percent)) best = old;
    }
    if (best) {
      current.time = best.time || 0;
      current.percent = best.percent || 0;
      current.duration = best.duration || 0;
    }
    return current;
  }

  function formatSubtitles(subs) {
    if (!subs || !subs.length) return [];
    var out = [];
    for (var i = 0; i < subs.length; i++) {
      if (subs[i] && subs[i].url) {
        out.push({
          label: subs[i].label || 'SUB',
          url: subs[i].url
        });
      }
    }
    return out;
  }

  function UaOnlineComponent(object) {
    var scroll = new Lampa.Scroll({ mask: true, over: true });
    var html = window.$('<div class="oled-online-list"></div>');
    var headEl = window.$('<div class="oled-online-head"></div>');
    var controlsEl = window.$('<div class="oled-online-head"></div>');
    var bodyEl = window.$('<div></div>');
    var lastFocus = null;
    var activeXhr = null;
    var destroyed = false;
    var started = false;
    var generation = 0;

    var state = {
      matches: [],
      selectedMatchIdx: 0,
      sourceFilter: 'all',
      streams: null,
      selectedVoiceIdx: 0,
      selectedSeason: null
    };

    var movie = object.movie || {};
    var query = getMovieQuery(movie);

    function abortActive() {
      generation++;
      if (activeXhr) {
        activeXhr.abort();
        activeXhr = null;
      }
    }

    function refreshController(force) {
      if (destroyed || !started) return;
      Lampa.Controller.add('content', {
        invisible: true,
        toggle: function () {
          Lampa.Controller.collectionSet(scroll.render());
          Lampa.Controller.collectionFocus(lastFocus || false, scroll.render());
        },
        left: function () {
          if (window.Navigator && Navigator.canmove('left')) Navigator.move('left');
          else Lampa.Controller.toggle('menu');
        },
        right: function () {
          if (window.Navigator) Navigator.move('right');
        },
        up: function () {
          if (window.Navigator && Navigator.canmove('up')) Navigator.move('up');
          else Lampa.Controller.toggle('head');
        },
        down: function () {
          if (window.Navigator) Navigator.move('down');
        },
        back: function () {
          started = false;
          abortActive();
          Lampa.Activity.backward();
        }
      });
      var enabled = Lampa.Controller.enabled && Lampa.Controller.enabled();
      if (force || !enabled || enabled.name === 'content') Lampa.Controller.toggle('content');
    }

    function showStatus(msg, retry) {
      bodyEl.html('<div class="oled-empty">' + Suite.esc(msg) + '</div>');
      lastFocus = null;
      if (retry) {
        var btn = window.$('<div class="oled-pill-btn selector">' + Suite.esc(Suite.t('ua_retry')) + '</div>');
        btn.on('hover:enter', retry);
        bodyEl.append(btn);
        lastFocus = btn[0];
      }
      refreshController();
    }

    function load(url, success, retry) {
      abortActive();
      var id = generation;
      activeXhr = Suite.requestJson(url, { timeout: 28000, headers: Suite.backendHeaders() }, function (data) {
        if (destroyed || id !== generation) return;
        activeXhr = null;
        if (data && data.status === 'partial') Suite.notify(Suite.t('ua_partial'));
        success(data);
      }, function (err) {
        if (destroyed || id !== generation) return;
        activeXhr = null;
        showStatus(Suite.t(err.status >= 500 ? 'ua_failed' : 'ua_err_network'), retry);
      });
    }

    function filteredMatches() {
      if (state.sourceFilter === 'all') return state.matches;
      var out = [];
      for (var i = 0; i < state.matches.length; i++) {
        if (state.matches[i].source === state.sourceFilter) out.push(state.matches[i]);
      }
      return out;
    }

    function renderSourceBar() {
      headEl.empty();
      var sources = [{ id: 'all', label: Suite.t('ua_source_all') }];
      var seen = {};
      for (var i = 0; i < state.matches.length; i++) {
        var m = state.matches[i];
        if (!seen[m.source]) {
          seen[m.source] = true;
          sources.push({ id: m.source, label: m.sourceName || m.source });
        }
      }

      for (var s = 0; s < sources.length; s++) {
        (function (src) {
          var cls = 'oled-pill-btn selector' + (state.sourceFilter === src.id ? ' oled-pill-btn--active' : '');
          var btn = window.$('<div class="' + cls + '">' + Suite.esc(src.label) + '</div>');
          btn.on('hover:enter', function () {
            state.sourceFilter = src.id;
            state.selectedMatchIdx = 0;
            renderSourceBar();
            loadSelectedMatchStreams();
          }).on('hover:focus', function () {
            lastFocus = btn[0];
            scroll.update(btn, true);
          });
          headEl.append(btn);
        })(sources[s]);
      }

      var list = filteredMatches();
      if (list.length > 1) {
        var cur = list[state.selectedMatchIdx] || list[0];
        var pickBtn = window.$('<div class="oled-pill-btn selector">' + Suite.esc((cur.title || 'Выбор') + (cur.year ? ' (' + cur.year + ')' : '')) + ' ▾</div>');
        pickBtn.on('hover:enter', function () {
          var selectItems = [];
          for (var j = 0; j < list.length; j++) {
            selectItems.push({
              title: Suite.esc((list[j].title || '') + (list[j].year ? ' (' + list[j].year + ')' : '')),
              subtitle: Suite.esc((list[j].sourceName || list[j].source) + (list[j].originalTitle ? ' · ' + list[j].originalTitle : '')),
              index: j,
              selected: j === state.selectedMatchIdx
            });
          }
          Lampa.Select.show({
            title: Suite.t('btn_ua_online'),
            items: selectItems,
            onSelect: function (a) {
              state.selectedMatchIdx = a.index;
              renderSourceBar();
              loadSelectedMatchStreams();
              refreshController(true);
            },
            onBack: function () {
              Lampa.Controller.toggle('content');
            }
          });
        }).on('hover:focus', function () {
          lastFocus = pickBtn[0];
          scroll.update(pickBtn, true);
        });
        headEl.append(pickBtn);
      }
    }

    function playEntry(entries, index, voiceTitle) {
      var playlist = [];
      for (var i = 0; i < entries.length; i++) {
        var ep = entries[i];
        var serial = query.type === 'tv' && Number(ep.episode) > 0;
        var season = serial ? Number(ep.season != null ? ep.season : state.selectedSeason) : undefined;
        var episode = serial ? Number(ep.episode) : undefined;
        var itemTitle = serial
          ? ((query.title || '') + ' — S' + season + 'E' + episode + (ep.title ? ' · ' + ep.title : ''))
          : ((query.title || ep.title || '') + (voiceTitle ? ' [' + voiceTitle + ']' : ''));
        playlist.push({
          title: itemTitle,
          url: ep.url,
          subtitles: formatSubtitles(ep.subtitles),
          card: movie,
          season: season,
          episode: episode,
          timeline: serial || query.type === 'movie' ? timelineFor(movie, season, episode, state.streams.voices) : undefined,
          poster: ep.poster || (movie.img || '')
        });
      }
      var target = playlist[index];
      if (!target || !/^https?:\/\//i.test(target.url)) {
        Suite.notify(Suite.t('ua_no_streams'));
        return;
      }

      Lampa.Player.play(target);
      if (query.type === 'tv' && playlist.length > 1 && typeof Lampa.Player.playlist === 'function') {
        Lampa.Player.playlist(playlist);
      }
    }

    function renderStreams(force) {
      controlsEl.empty();
      bodyEl.empty();

      var data = state.streams;
      if (!data || !data.voices || !data.voices.length) {
        showStatus(Suite.t('ua_no_streams'), loadSelectedMatchStreams);
        return;
      }

      if (state.selectedVoiceIdx >= data.voices.length) state.selectedVoiceIdx = 0;
      var voice = data.voices[state.selectedVoiceIdx];

      if (data.voices.length > 1) {
        var voiceBtn = window.$('<div class="oled-pill-btn oled-pill-btn--active selector">' + Suite.esc(Suite.t('ua_voice') + ': ' + (voice.title || Suite.t('ua_variant'))) + ' ▾</div>');
        voiceBtn.on('hover:enter', function () {
          var vItems = [];
          for (var v = 0; v < data.voices.length; v++) {
            vItems.push({
              title: Suite.esc(data.voices[v].title || Suite.t('ua_variant') + ' ' + (v + 1)),
              index: v,
              selected: v === state.selectedVoiceIdx
            });
          }
          Lampa.Select.show({
            title: Suite.t('ua_voice'),
            items: vItems,
            onSelect: function (a) {
              state.selectedVoiceIdx = a.index;
              if (data.voices[a.index] && data.voices[a.index].title) {
                saveVoiceChoice(movie, data.voices[a.index].title);
              }
              renderStreams(true);
            },
            onBack: function () {
              Lampa.Controller.toggle('content');
            }
          });
        }).on('hover:focus', function () {
          lastFocus = voiceBtn[0];
          scroll.update(voiceBtn, true);
        });
        controlsEl.append(voiceBtn);
      }

      var seasons = voice.seasons || [];
      var activeSeason = null;
      for (var n = 0; n < seasons.length; n++) {
        if (Number(seasons[n].season) === state.selectedSeason) activeSeason = seasons[n];
      }
      if (!activeSeason && seasons.length) {
        if (state.selectedSeason != null && query.type === 'tv') Suite.notify(Suite.t('ua_missing_season'));
        activeSeason = seasons[0];
        state.selectedSeason = Number(activeSeason.season);
      }
      if (query.type === 'tv' && seasons.length > 1) {
        for (var s = 0; s < seasons.length; s++) {
          (function (seasonObj) {
            var cls = 'oled-pill-btn selector' + (activeSeason === seasonObj ? ' oled-pill-btn--active' : '');
            var sBtn = window.$('<div class="' + cls + '">' + Suite.esc(seasonObj.title || (Suite.t('ua_season') + ' ' + seasonObj.season)) + '</div>');
            sBtn.on('hover:enter', function () {
              state.selectedSeason = Number(seasonObj.season);
              renderStreams();
            }).on('hover:focus', function () {
              lastFocus = sBtn[0];
              scroll.update(sBtn, true);
            });
            controlsEl.append(sBtn);
          })(seasons[s]);
        }
      }

      var episodes = (activeSeason && activeSeason.episodes) || [];
      if (!episodes.length) {
        showStatus(Suite.t('ua_no_streams'), loadSelectedMatchStreams);
        return;
      }

      var firstItemEl = null;
      for (var e = 0; e < episodes.length; e++) {
        (function (epIdx, ep) {
          var subNote = (ep.subtitles && ep.subtitles.length) ? ' · SUB' : '';
          var rowTitle = query.type === 'movie' ? Suite.t('ua_play_movie') + (episodes.length > 1 ? ' · ' + (ep.title || epIdx + 1) : '') :
            (ep.episode ? 'S' + state.selectedSeason + 'E' + ep.episode + ' · ' : '') + (ep.title || query.title);
          var rowMeta = (voice.title || Suite.t('ua_variant')) + (data.sourceName ? ' · ' + data.sourceName : '') + subNote;
          var hlsBadge = /\.m3u8(?:[?#]|$)/i.test(ep.url)
            ? '<div class="oled-ep-item__badge">HLS' + (voice.quality ? ' ' + Suite.esc(voice.quality) : '') + '</div>'
            : '';
          var row = window.$(
            '<div class="oled-ep-item selector">' +
              '<div>' +
                '<div class="oled-ep-item__title">' + Suite.esc(rowTitle) + '</div>' +
                '<div class="oled-ep-item__meta">' + Suite.esc(rowMeta) + '</div>' +
              '</div>' +
              hlsBadge +
            '</div>'
          );
          row.on('hover:enter', function () {
            playEntry(episodes, epIdx, voice.title);
          }).on('hover:focus', function () {
            lastFocus = row[0];
            scroll.update(row, true);
          });
          if (!firstItemEl) firstItemEl = row[0];
          bodyEl.append(row);
        })(e, episodes[e]);
      }

      lastFocus = firstItemEl;
      refreshController(force);
    }

    function loadSelectedMatchStreams() {
      var list = filteredMatches();
      if (!list.length) {
        controlsEl.empty();
        showStatus(Suite.t('ua_nothing'));
        return;
      }
      var match = list[state.selectedMatchIdx] || list[0];
      var backend = Suite.getBackendUrl();
      if (!backend) {
        showStatus(Suite.t('ua_no_backend'));
        return;
      }

      controlsEl.empty();
      showStatus(Suite.t('ua_loading_streams'));

      var url = backend + '/api/ua/streams?source=' + encodeURIComponent(match.source) +
        '&url=' + encodeURIComponent(match.url);

      load(url, function (data) {
        state.streams = data;
        state.selectedVoiceIdx = pickPreferredVoiceIndex(data && data.voices, movie);
        renderStreams();
      }, loadSelectedMatchStreams);
    }

    function startSearch() {
      var backend = Suite.getBackendUrl();
      if (!backend) {
        showStatus(Suite.t('ua_no_backend'));
        return;
      }
      showStatus(Suite.t('ua_searching'));

      var url = backend + '/api/ua/search?q=' + encodeURIComponent(query.title || query.orig) +
        '&orig=' + encodeURIComponent(query.orig) +
        '&year=' + encodeURIComponent(query.year) +
        '&type=' + encodeURIComponent(query.type);

      load(url, function (data) {
        state.matches = (data && data.results) || [];
        state.selectedMatchIdx = 0;
        if (!state.matches.length) {
          showStatus(Suite.t(data && data.status === 'partial' ? 'ua_partial' : 'ua_nothing'), startSearch);
          return;
        }
        renderSourceBar();
        loadSelectedMatchStreams();
      }, startSearch);
    }

    this.create = function () {
      html.append(headEl);
      html.append(controlsEl);
      html.append(bodyEl);
      scroll.minus();
      scroll.append(html[0]);
      startSearch();
      return this.render();
    };

    this.start = function () {
      started = true;
      if (movie && movie.backdrop_path && window.Lampa && Lampa.Background) {
        if (Lampa.Background.immediately && Lampa.Utils && Lampa.Utils.cardImgBackgroundBlur) {
          Lampa.Background.immediately(Lampa.Utils.cardImgBackgroundBlur(movie));
        }
      }
      refreshController(true);
    };

    this.pause = this.stop = function () { started = false; };
    this.render = function (js) {
      return scroll.render(js);
    };
    this.destroy = function () {
      destroyed = true;
      abortActive();
      scroll.destroy();
      html.remove();
    };
  }

  function injectUaButton(e) {
    if (Suite.getPref('oled_ua_enabled', false) !== true) return;
    if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;

    var render = e.object && e.object.activity && typeof e.object.activity.render === 'function'
      ? e.object.activity.render()
      : null;
    if (!render) return;

    var buttons = render.find('.full-start-new__buttons');
    if (!buttons || !buttons.length) buttons = render.find('.full-start__buttons');
    if (!buttons || !buttons.length) return;
    if (buttons.find('.view--oled_ua').length) return;

    var movie = e.data.movie;
    var btn = window.$(
      '<div class="full-start__button selector view--oled_ua">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<polygon points="6 4 20 12 6 20 6 4"/>' +
        '</svg>' +
        '<span>' + Suite.esc(Suite.t('btn_ua_online')) + '</span>' +
      '</div>'
    );

    btn.on('hover:enter', function () {
      if (!Suite.getBackendUrl()) {
        Suite.notify(Suite.t('ua_no_backend'));
        return;
      }
      Lampa.Activity.push({
        url: '',
        title: Suite.t('btn_ua_online') + ' — ' + (movie.title || movie.name || ''),
        component: UA_COMPONENT,
        movie: movie,
        page: 1
      });
    });

    var torrentBtn = render.find('.view--torrent');
    if (torrentBtn && torrentBtn.length) {
      torrentBtn.after(btn);
    } else {
      buttons.append(btn);
    }
  }

  Suite.initUaOnline = function () {
    if (!window.Lampa) return;
    if (Lampa.Component && typeof Lampa.Component.add === 'function') {
      Lampa.Component.add(UA_COMPONENT, UaOnlineComponent);
    }
    if (Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
      Lampa.Listener.follow('full', injectUaButton);
    }
  };

  /* ========== 25_oled_dimmer.js ========== */
  /* OLED Pause Dimmer (Samsung OLED burn-in protection while video is paused) */

  Suite.initDimmer = function () {
    if (typeof document === 'undefined' || !window.Lampa) return;
    if (window.__LAMPA_OLED_DIMMER_READY__) return;
    window.__LAMPA_OLED_DIMMER_READY__ = true;

    var overlay = null;
    var hintEl = null;
    var pauseTimer = null;
    var driftTimer = null;
    var dimmed = false;
    var paused = false;
    var driftPos = [
      { left: '6%', bottom: '7%' },
      { left: '66%', bottom: '8%' },
      { left: '62%', bottom: '84%' },
      { left: '7%', bottom: '82%' }
    ];
    var driftIdx = 0;

    function getDelayMs() {
      var mins = parseInt(String(Suite.getPref('oled_dimmer_minutes', '3') || '0'), 10);
      return (isFinite(mins) && mins > 0) ? mins * 60000 : 0;
    }

    function ensureOverlay() {
      if (overlay) return overlay;
      overlay = document.createElement('div');
      overlay.className = 'oled-dimmer';
      hintEl = document.createElement('div');
      hintEl.className = 'oled-dimmer__hint';
      hintEl.textContent = Suite.t('dimmer_hint');
      overlay.appendChild(hintEl);
      if (document.body) document.body.appendChild(overlay);
      return overlay;
    }

    function clearTimers() {
      if (pauseTimer) { clearTimeout(pauseTimer); pauseTimer = null; }
      if (driftTimer) { clearInterval(driftTimer); driftTimer = null; }
    }

    function hideDimmer() {
      clearTimers();
      if (dimmed && overlay) {
        overlay.className = 'oled-dimmer';
      }
      dimmed = false;
    }

    function showDimmer() {
      if (!paused) return;
      var el = ensureOverlay();
      if (!el) return;
      dimmed = true;
      el.className = 'oled-dimmer oled-dimmer--on';
      if (driftTimer) clearInterval(driftTimer);
      driftTimer = setInterval(function () {
        if (!dimmed || !hintEl) return;
        driftIdx = (driftIdx + 1) % driftPos.length;
        hintEl.style.left = driftPos[driftIdx].left;
        hintEl.style.bottom = driftPos[driftIdx].bottom;
      }, 60000);
    }

    function scheduleDimmer() {
      clearTimers();
      var ms = getDelayMs();
      if (!ms || !paused) return;
      pauseTimer = setTimeout(showDimmer, ms);
    }

    function onPause() {
      paused = true;
      scheduleDimmer();
    }

    function onActive() {
      paused = false;
      hideDimmer();
    }

    function onUserWake() {
      if (dimmed) {
        hideDimmer();
        if (paused) scheduleDimmer();
      } else if (paused) {
        scheduleDimmer();
      }
    }

    if (Lampa.PlayerVideo && Lampa.PlayerVideo.listener && typeof Lampa.PlayerVideo.listener.follow === 'function') {
      Lampa.PlayerVideo.listener.follow('pause', onPause);
      Lampa.PlayerVideo.listener.follow('play', onActive);
      Lampa.PlayerVideo.listener.follow('rewind', onActive);
      Lampa.PlayerVideo.listener.follow('destroy', onActive);
    }
    if (Lampa.Player && Lampa.Player.listener && typeof Lampa.Player.listener.follow === 'function') {
      Lampa.Player.listener.follow('destroy', onActive);
      Lampa.Player.listener.follow('close', onActive);
    }

    if (document.addEventListener) {
      document.addEventListener('keydown', onUserWake, true);
      document.addEventListener('mousedown', onUserWake, true);
      document.addEventListener('touchstart', onUserWake, true);
    }

    Suite._dimmer = {
      onPause: onPause,
      onActive: onActive,
      onWake: onUserWake,
      showNow: showDimmer,
      isDimmed: function () { return dimmed; }
    };
  };

  /* ========== 30_gemini_ai.js ========== */
  /* Module 3: Personal Gemini AI Movie Concierge (Direct BYOK CORS OR Backend Proxy) */

  var AI_PICKS_COMPONENT = 'oled_ai_picks';

  function collectUserTaste() {
    if (Suite.getPref('oled_share_taste', true) !== true) return null;
    var liked = [];
    var watched = [];
    var seen = {};

    function addFrom(type, target, limit) {
      try {
        if (!window.Lampa || !Lampa.Favorite || typeof Lampa.Favorite.get !== 'function') return;
        var list = Lampa.Favorite.get({ type: type }) || [];
        for (var i = 0; i < list.length && target.length < limit; i++) {
          var item = list[i];
          if (!item) continue;
          var title = String(item.original_title || item.original_name || item.title || item.name || '').trim();
          if (!title || seen[title.toLowerCase()]) continue;
          seen[title.toLowerCase()] = true;
          var yr = String(item.release_date || item.first_air_date || '').slice(0, 4);
          target.push(yr ? (title + ' (' + yr + ')') : title);
        }
      } catch (e) {
        Suite.notify(Suite.t('ai_taste_error'));
      }
    }

    addFrom('like', liked, 10);
    addFrom('wath', liked, 14);
    addFrom('history', watched, 16);
    return { liked: liked, watched: watched };
  }

  function isRussianCard(card) {
    if (!card) return false;
    var countries = card.origin_country || [];
    for (var i = 0; i < countries.length; i++) {
      var c = String(countries[i] || '').toUpperCase();
      if (c === 'RU' || c === 'SU') return true;
    }
    var prod = card.production_countries || [];
    for (var j = 0; j < prod.length; j++) {
      var iso = String((prod[j] && prod[j].iso_3166_1) || '').toUpperCase();
      if (iso === 'RU' || iso === 'SU') return true;
    }
    return false;
  }

  function parseGeminiJson(text) {
    var clean = String(text || '').trim();
    clean = clean.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    return JSON.parse(clean);
  }

  function callGeminiDirect(prompt, schema, onSuccess, onError) {
    var apiKey = Suite.getGeminiKey();
    var model = Suite.getGeminiModel();
    var url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';

    var payload = {
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: 'application/json'
      }
    };
    if (schema) {
      payload.generationConfig.responseSchema = schema;
    }

    return Suite.requestJson(url, {
      method: 'POST',
      timeout: 28000,
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: payload
    }, function (resp) {
      try {
        var candidates = resp && resp.candidates;
        var parts = candidates && candidates[0] && candidates[0].content && candidates[0].content.parts;
        var text = '';
        if (parts && parts.length) {
          for (var i = 0; i < parts.length; i++) {
            if (parts[i] && parts[i].text) text += parts[i].text;
          }
        }
        var json = parseGeminiJson(text);
      } catch (err) {
        onError(new Error(Suite.t('ai_invalid')));
        return;
      }
      onSuccess(json);
    }, onError);
  }

  function callAiEndpoint(kind, payload, directPrompt, directSchema, onSuccess, onError) {
    var apiKey = Suite.getGeminiKey();
    var backend = Suite.getBackendUrl();

    if (payload.taste) payload.share_taste = true;
    else delete payload.taste;

    if (apiKey) {
      return callGeminiDirect(directPrompt, directSchema, onSuccess, onError);
    }
    if (backend) {
      return Suite.requestJson(backend + '/api/ai/' + kind, {
        method: 'POST',
        timeout: 28000,
        headers: Suite.backendHeaders({ 'Content-Type': 'application/json' }),
        body: payload
      }, onSuccess, onError);
    }
    onError(new Error(Suite.t('ai_no_key')));
    return null;
  }

  function resolveTmdbItem(rec, excludeRu, done) {
    var tmdb = Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;
    if (!tmdb || typeof tmdb.get !== 'function') tmdb = Lampa.TMDB;
    if (!rec || !tmdb || typeof tmdb.get !== 'function') {
      done(null);
      return;
    }
    var isTv = rec.media_type === 'tv';
    var endpoint = isTv ? 'search/tv' : 'search/movie';
    var queryStr = rec.original_title || rec.title || '';
    if (!queryStr) {
      done(null);
      return;
    }

    function search(query, year) {
      var params = { query: encodeURIComponent(query), page: 1 };
      if (/^\d{4}$/.test(year)) {
        params.filter = {};
        params.filter[isTv ? 'first_air_date_year' : 'year'] = year;
      }
      tmdb.get(endpoint, params, function (json) {
        var list = (json && json.results) || [];
        for (var i = 0; i < list.length; i++) {
          var card = list[i];
          if (!card || !card.id || (excludeRu && isRussianCard(card))) continue;
          done({ card: card, media_type: isTv ? 'tv' : 'movie', reason: rec.reason || '' });
          return;
        }
        if (rec.title && rec.title !== query) search(rec.title);
        else done(null);
      }, function () { done(null); });
    }
    search(queryStr, rec.year);
  }

  function resolveTmdbBatch(recs, excludeRu, onComplete) {
    if (!Array.isArray(recs) || !recs.length) {
      onComplete([]);
      return;
    }
    recs = recs.slice(0, 8);
    var resolved = new Array(recs.length);
    var remaining = recs.length;
    var seenIds = {};

    for (var i = 0; i < recs.length; i++) {
      (function (idx, rec) {
        resolveTmdbItem(rec, excludeRu, function (res) {
          resolved[idx] = res;
          remaining--;
          if (remaining <= 0) {
            var clean = [];
            for (var j = 0; j < resolved.length; j++) {
              var entry = resolved[j];
              if (!entry || !entry.card) continue;
              var uid = entry.media_type + ':' + entry.card.id;
              if (seenIds[uid]) continue;
              seenIds[uid] = true;
              clean.push(entry);
            }
            onComplete(clean);
          }
        });
      })(i, recs[i]);
    }
  }

  function openMovieCard(entry) {
    if (!entry || !entry.card) return;
    var method = entry.media_type === 'tv' ? 'tv' : 'movie';
    Lampa.Activity.push({
      url: '',
      component: 'full',
      id: entry.card.id,
      method: method,
      card: entry.card,
      source: 'tmdb'
    });
  }

  function tmdbPoster(card) {
    if (!card || !card.poster_path) return '';
    if (Lampa.Api && typeof Lampa.Api.img === 'function') {
      return Lampa.Api.img(card.poster_path, 'w185');
    }
    return 'https://image.tmdb.org/t/p/w185' + card.poster_path;
  }

  function buildVerdictPrompt(movie, taste, lang, excludeRu) {
    var langName = lang === 'uk' ? 'Ukrainian' : 'Russian';
    var title = movie.title || movie.name || '';
    var orig = movie.original_title || movie.original_name || '';
    var year = String(movie.release_date || movie.first_air_date || '').slice(0, 4);
    var isTv = Boolean(movie.number_of_seasons || movie.first_air_date);

    return [
      'You are a concise cinema expert and Samsung OLED (4K HDR10/HDR10+, no Dolby Vision, no DTS) advisor.',
      'Respond ONLY in ' + langName + ' with valid JSON matching the schema.',
      'Target ' + (isTv ? 'TV series' : 'movie') + ': "' + title + '" (original: "' + orig + '", year: ' + year + ').',
      'Overview: ' + String(movie.overview || '').slice(0, 320),
      taste ? 'User favorites: ' + taste.liked.slice(0, 8).join(', ') : '',
      taste ? 'User recently watched: ' + taste.watched.slice(0, 10).join(', ') : '',
      'Requirements:',
      '- verdict: 2-3 crisp spoiler-free sentences on whether it is worth watching and how it fits their taste.',
      '- oled_tip: 1 practical sentence. Prefer AC3/EAC3 over DTS. Do not claim specific tracks or HDR are available.',
      '- similar: 5 great similar ' + (isTv ? 'series or movies' : 'movies') + ' NOT already in user history.',
      excludeRu ? '- STRICT: NEVER include any Russian or Soviet (RU/SU) movies or TV shows.' : ''
    ].join('\n');
  }

  var VERDICT_SCHEMA = {
    type: 'OBJECT',
    properties: {
      verdict: { type: 'STRING' },
      oled_tip: { type: 'STRING' },
      similar: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            title: { type: 'STRING' },
            original_title: { type: 'STRING' },
            year: { type: 'INTEGER' },
            media_type: { type: 'STRING' },
            reason: { type: 'STRING' }
          },
          required: ['title', 'original_title', 'year', 'media_type', 'reason']
        }
      }
    },
    required: ['verdict', 'oled_tip', 'similar']
  };

  function buildRecommendPrompt(moodText, taste, lang, excludeRu) {
    var langName = lang === 'uk' ? 'Ukrainian' : 'Russian';
    return [
      'Recommend movies for a Samsung OLED TV.',
      'Respond ONLY in ' + langName + ' with valid JSON matching the schema.',
      'User mood / request: "' + moodText + '".',
      taste ? 'User favorites: ' + taste.liked.slice(0, 10).join(', ') : '',
      taste ? 'User already watched (avoid): ' + taste.watched.slice(0, 16).join(', ') : '',
      'Recommend 8 strong, distinct titles (mix well-rated gems and visually stunning picks when relevant).',
      'Give exact English/original title in original_title and exact release year so TMDB lookup succeeds cleanly.',
      excludeRu ? 'STRICT RULE: ZERO Russian or Soviet (RU/SU) productions.' : ''
    ].join('\n');
  }

  var RECOMMEND_SCHEMA = {
    type: 'OBJECT',
    properties: {
      headline: { type: 'STRING' },
      items: {
        type: 'ARRAY',
        items: {
          type: 'OBJECT',
          properties: {
            title: { type: 'STRING' },
            original_title: { type: 'STRING' },
            year: { type: 'INTEGER' },
            media_type: { type: 'STRING' },
            reason: { type: 'STRING' }
          },
          required: ['title', 'original_title', 'year', 'media_type', 'reason']
        }
      }
    },
    required: ['headline', 'items']
  };

  function openVerdictModal(movie) {
    var closed = false;
    var enabledCtrl = Lampa.Controller.enabled().name;
    var box = window.$('<div class="oled-ai-box"><div class="oled-empty">' + Suite.esc(Suite.t('ai_thinking')) + '</div></div>');

    Lampa.Modal.open({
      title: Suite.t('ai_verdict_title') + ' — ' + (movie.title || movie.name || ''),
      html: box,
      size: 'medium',
      onBack: function () {
        closed = true;
        if (request) request.abort();
        Lampa.Modal.close();
        Lampa.Controller.toggle(enabledCtrl);
      }
    });

    var taste = collectUserTaste();
    var lang = Suite.getLang();
    var excludeRu = Suite.getPref('oled_exclude_ru', true) === true;
    var prompt = buildVerdictPrompt(movie, taste, lang, excludeRu);
    var request = null;

    function runRequest() {
      box.html('<div class="oled-empty">' + Suite.esc(Suite.t('ai_thinking')) + '</div>');
      request = callAiEndpoint('verdict', {
        movie: {
          title: movie.title || movie.name || '',
          original_title: movie.original_title || movie.original_name || '',
          year: String(movie.release_date || movie.first_air_date || '').slice(0, 4),
          overview: String(movie.overview || '').slice(0, 350),
          is_tv: Boolean(movie.number_of_seasons || movie.first_air_date)
        },
        taste: taste,
        lang: lang,
        exclude_ru: excludeRu,
        model: Suite.getGeminiModel()
      }, prompt, VERDICT_SCHEMA, function (res) {
        if (closed) return;
        if (!res || !res.verdict) {
          box.text(Suite.t('ai_invalid'));
          return;
        }
        var similar = res.similar || [];
        resolveTmdbBatch(similar, excludeRu, function (resolved) {
          if (closed) return;
          box.empty();
          box.append('<div class="oled-ai-summary">' + Suite.esc(res.verdict || '') + '</div>');
          if (res.oled_tip) {
            box.append('<div class="oled-ai-tip"><strong>' + Suite.esc(Suite.t('ai_audio_tip')) + ':</strong> ' + Suite.esc(res.oled_tip) + '</div>');
          }
          if (resolved.length) {
            box.append('<div class="oled-ai-section-title">' + Suite.esc(Suite.t('ai_similar_title')) + '</div>');
            for (var i = 0; i < resolved.length; i++) {
              (function (entry) {
                var c = entry.card;
                var t = c.title || c.name || '';
                var yr = String(c.release_date || c.first_air_date || '').slice(0, 4);
                var rating = c.vote_average ? Number(c.vote_average).toFixed(1) : '';
                var poster = tmdbPoster(c);
                var row = window.$(
                  '<div class="oled-ai-rec selector">' +
                    (poster ? '<img class="oled-ai-rec__poster" src="' + Suite.esc(poster) + '" alt="">' : '') +
                    '<div class="oled-ai-rec__body">' +
                      '<div class="oled-ai-rec__title">' + Suite.esc(t + (yr ? ' (' + yr + ')' : '')) + '</div>' +
                      '<div class="oled-ai-rec__reason">' + Suite.esc(entry.reason) + '</div>' +
                    '</div>' +
                    (rating ? '<div class="oled-ai-rec__score">★ ' + Suite.esc(rating) + '</div>' : '') +
                  '</div>'
                );
                row.on('hover:enter', function () {
                  Lampa.Modal.close();
                  openMovieCard(entry);
                });
                box.append(row);
              })(resolved[i]);
            }
          }
          if (typeof Lampa.Modal.update === 'function') {
            Lampa.Modal.update(box);
          }
        });
      }, function (err) {
        if (closed) return;
        box.empty();
        box.append('<div class="oled-empty">' + Suite.esc(Suite.t('ai_err') + ': ' + err.message) + '</div>');
        var retry = window.$('<div class="oled-pill-btn selector" style="display:inline-block;margin:0 auto">' + Suite.esc(Suite.t('ua_retry')) + '</div>');
        retry.on('hover:enter', runRequest);
        box.append(retry);
        if (typeof Lampa.Modal.update === 'function') {
          Lampa.Modal.update(box);
        }
      });
    }

    runRequest();
  }

  function AiPicksComponent(object) {
    var scroll = new Lampa.Scroll({ mask: true, over: true });
    var html = window.$('<div class="oled-online-list"></div>');
    var lastFocus = null;
    var destroyed = false;
    var started = false;
    var request;

    function refreshController(force) {
      if (destroyed || !started) return;
      Lampa.Controller.add('content', {
        invisible: true,
        toggle: function () {
          Lampa.Controller.collectionSet(scroll.render());
          Lampa.Controller.collectionFocus(lastFocus || false, scroll.render());
        },
        left: function () {
          Lampa.Controller.toggle('menu');
        },
        up: function () {
          if (window.Navigator && Navigator.canmove('up')) Navigator.move('up');
          else Lampa.Controller.toggle('head');
        },
        down: function () {
          if (window.Navigator) Navigator.move('down');
        },
        back: function () {
          Lampa.Activity.backward();
        }
      });
      var enabled = Lampa.Controller.enabled && Lampa.Controller.enabled();
      if (force || !enabled || enabled.name === 'content') Lampa.Controller.toggle('content');
    }

    function loadPicks() {
      html.html('<div class="oled-empty">' + Suite.esc(Suite.t('ai_picking')) + '</div>');
      refreshController();

      var taste = collectUserTaste();
      var lang = Suite.getLang();
      var excludeRu = Suite.getPref('oled_exclude_ru', true) === true;
      var moodText = object.mood || Suite.t('ai_mood_tonight');
      var prompt = buildRecommendPrompt(moodText, taste, lang, excludeRu);

      request = callAiEndpoint('recommend', {
        mood: moodText,
        taste: taste,
        lang: lang,
        exclude_ru: excludeRu,
        model: Suite.getGeminiModel()
      }, prompt, RECOMMEND_SCHEMA, function (res) {
        if (destroyed) return;
        var items = (res && res.items) || [];
        resolveTmdbBatch(items, excludeRu, function (resolved) {
          if (destroyed) return;
          html.empty();
          if (res && res.headline) {
            html.append('<div class="oled-ai-tip">' + Suite.esc(res.headline) + '</div>');
          }
          if (!resolved.length) {
            html.append('<div class="oled-empty">' + Suite.esc(Suite.t('ai_empty_tmdb')) + '</div>');
            refreshController();
            return;
          }
          var firstEl = null;
          for (var i = 0; i < resolved.length; i++) {
            (function (entry) {
              var c = entry.card;
              var t = c.title || c.name || '';
              var yr = String(c.release_date || c.first_air_date || '').slice(0, 4);
              var rating = c.vote_average ? Number(c.vote_average).toFixed(1) : '';
              var poster = tmdbPoster(c);
              var row = window.$(
                '<div class="oled-ai-rec selector">' +
                  (poster ? '<img class="oled-ai-rec__poster" src="' + Suite.esc(poster) + '" alt="">' : '') +
                  '<div class="oled-ai-rec__body">' +
                    '<div class="oled-ai-rec__title">' + Suite.esc(t + (yr ? ' (' + yr + ')' : '')) + '</div>' +
                    '<div class="oled-ai-rec__reason">' + Suite.esc(entry.reason) + '</div>' +
                  '</div>' +
                  (rating ? '<div class="oled-ai-rec__score">★ ' + Suite.esc(rating) + '</div>' : '') +
                '</div>'
              );
              row.on('hover:enter', function () {
                openMovieCard(entry);
              }).on('hover:focus', function () {
                lastFocus = row[0];
                scroll.update(row, true);
              });
              if (!firstEl) firstEl = row[0];
              html.append(row);
            })(resolved[i]);
          }
          lastFocus = firstEl;
          refreshController();
        });
      }, function (err) {
        if (destroyed) return;
        html.empty();
        html.append('<div class="oled-empty">' + Suite.esc(Suite.t('ai_err') + ': ' + err.message) + '</div>');
        var retry = window.$('<div class="oled-pill-btn selector">' + Suite.esc(Suite.t('ua_retry')) + '</div>');
        retry.on('hover:enter', loadPicks).on('hover:focus', function () {
          lastFocus = retry[0];
          scroll.update(retry, true);
        });
        html.append(retry);
        lastFocus = retry[0];
        refreshController();
      });
    }

    this.create = function () {
      scroll.minus();
      scroll.append(html[0]);
      loadPicks();
      return this.render();
    };
    this.start = function () {
      started = true;
      refreshController(true);
    };
    this.pause = this.stop = function () { started = false; };
    this.render = function (js) {
      return scroll.render(js);
    };
    this.destroy = function () {
      destroyed = true;
      if (request) request.abort();
      scroll.destroy();
      html.remove();
    };
  }

  function openMoodMenu() {
    if (!Suite.getGeminiKey() && !Suite.getBackendUrl()) {
      Suite.notify(Suite.t('ai_no_key'));
      return;
    }

    var moods = [
      { title: Suite.t('ai_mood_tonight'), mood: Suite.t('ai_mood_tonight') },
      { title: Suite.t('ai_mood_oled'), mood: 'Visually breathtaking 4K HDR10/HDR10+ reference movies for OLED TV with incredible contrast and atmosphere' },
      { title: Suite.t('ai_mood_thriller'), mood: Suite.t('ai_mood_thriller') },
      { title: Suite.t('ai_mood_scifi'), mood: Suite.t('ai_mood_scifi') },
      { title: Suite.t('ai_mood_comedy'), mood: Suite.t('ai_mood_comedy') },
      { title: Suite.t('ai_mood_series'), mood: Suite.t('ai_mood_series') },
      { title: Suite.t('ai_mood_custom'), custom: true }
    ];

    function pushMood(title, mood) {
      Lampa.Activity.push({
        url: '',
        title: Suite.t('menu_ai_pick') + ' — ' + title,
        component: AI_PICKS_COMPONENT,
        mood: mood,
        page: 1
      });
    }

    Lampa.Select.show({
      title: Suite.t('ai_mood_title'),
      items: moods,
      onSelect: function (item) {
        if (item.custom && window.Lampa && Lampa.Input && typeof Lampa.Input.edit === 'function') {
          Lampa.Input.edit({
            title: Suite.t('ai_mood_title'),
            value: '',
            free: true,
            nosave: true
          }, function (val) {
            var q = String(val || '').trim();
            if (q) pushMood(q, q);
            else Lampa.Controller.toggle('content');
          });
        } else {
          pushMood(item.title, item.mood);
        }
      },
      onBack: function () {
        Lampa.Controller.toggle('content');
      }
    });
  }

  function injectAiCardButton(e) {
    if (!Suite.getPref('oled_ai_enabled', true)) return;
    if (!e || e.type !== 'complite' || !e.data || !e.data.movie) return;

    var render = e.object && e.object.activity && typeof e.object.activity.render === 'function'
      ? e.object.activity.render()
      : null;
    if (!render) return;

    var buttons = render.find('.full-start-new__buttons');
    if (!buttons || !buttons.length) buttons = render.find('.full-start__buttons');
    if (!buttons || !buttons.length) return;
    if (buttons.find('.view--oled_ai').length) return;

    var movie = e.data.movie;
    var btn = window.$(
      '<div class="full-start__button selector view--oled_ai">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/>' +
          '<path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>' +
        '</svg>' +
        '<span>' + Suite.esc(Suite.t('btn_ai_advice')) + '</span>' +
      '</div>'
    );

    btn.on('hover:enter', function () {
      if (!Suite.getGeminiKey() && !Suite.getBackendUrl()) {
        Suite.notify(Suite.t('ai_no_key'));
        return;
      }
      openVerdictModal(movie);
    });

    buttons.append(btn);
  }

  Suite.initGeminiAi = function () {
    if (!window.Lampa) return;

    if (Lampa.Component && typeof Lampa.Component.add === 'function') {
      Lampa.Component.add(AI_PICKS_COMPONENT, AiPicksComponent);
    }

    if (Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
      Lampa.Listener.follow('full', injectAiCardButton);
    }

    if (Suite.getPref('oled_ai_enabled', true) && Lampa.Menu && typeof Lampa.Menu.addButton === 'function') {
      var sparkleIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></svg>';
      Lampa.Menu.addButton(sparkleIcon, Suite.t('menu_ai_pick'), openMoodMenu);
    }
  };

  /* ========== 99_init.js ========== */
  /* Bootstrap & Manifest Registration */

  function boot() {
    if (window.__LAMPA_OLED_SUITE_BOOTED__) return;
    window.__LAMPA_OLED_SUITE_BOOTED__ = true;

    if (window.Lampa && Lampa.Manifest) {
      Lampa.Manifest.plugins = {
        type: 'other',
        version: Suite.version,
        name: Suite.t('plugin_name'),
        description: Suite.t('plugin_desc'),
        component: NS
      };
    }

    Suite.injectStyles();
    Suite.initSettings();
    Suite.initTorrents();
    Suite.initUaOnline();
    if (typeof Suite.initDimmer === 'function') Suite.initDimmer();
    Suite.initGeminiAi();
  }

  Suite.boot = boot;

  if (typeof window !== 'undefined' && window.Lampa) {
    if (window.appready) {
      boot();
    } else if (Lampa.Listener && typeof Lampa.Listener.follow === 'function') {
      Lampa.Listener.follow('app', function (e) {
        if (e && e.type === 'ready') boot();
      });
    } else {
      setTimeout(boot, 500);
    }
  }

})();
