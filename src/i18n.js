export const DEFAULT_LANGUAGE = 'en';
export const LANGUAGE_STORAGE_KEY = 'little-star-days-language';

export const languageOptions = [
  { id: 'en', label: 'English', shortLabel: 'EN', htmlLang: 'en' },
  { id: 'zh-Hant', label: '繁體中文', shortLabel: '繁中', htmlLang: 'zh-Hant' },
];

export const messages = {
  en: {
    'app.title': 'Little Star Days',
    'app.eyebrow': 'Toddler activity planner',
    'app.badge': 'Play becomes a sky map',
    'language.label': 'Language',
    'aria.setup': 'Child and date setup',
    'aria.planner': 'Daily activity planner',
    'aria.skyPanel': 'Constellation and review',
    'setup.eyebrow': 'Setup',
    'setup.title': 'Child & day',
    'setup.addChild': 'Add child',
    'setup.close': 'Close',
    'setup.child': 'Child',
    'setup.activityDate': 'Activity date',
    'setup.needsValidAge': 'Needs valid age',
    'setup.medicalNote':
      'General activity guidance only. This app does not diagnose developmental delay.',
    'storage.warning':
      'Saved for this session only. Browser storage is unavailable.',
    'age.birthdayNeeded': 'Birthday is needed for suggestions.',
    'age.invalidDate': 'Use a valid birthday and date.',
    'age.outOfRange':
      'Activity suggestions support children from age 1 through 5.',
    'planner.title': 'Activity plan',
    'planner.filtersRelaxed':
      'Some filters were relaxed so you still have safe activities to choose from.',
    'planner.suggestions': 'Suggestions',
    'planner.selectedCount': '{count}/5 selected',
    'planner.selectedTitle': "Today's selected activities",
    'planner.chooseRange': 'Choose {range}',
    'planner.chooseThreeToFive': '3-5',
    'planner.chooseUpToFive': 'up to 5',
    'planner.minimumNotice':
      'Select at least 3 activities to make this a balanced daily plan.',
    'empty.pickStars': 'Pick a few stars for today',
    'empty.createProfile': 'Create a child profile to begin',
    'form.name': 'Name',
    'form.birthday': 'Birthday',
    'form.sex': 'Sex',
    'form.sexNotSpecified': 'Not specified',
    'form.sexFemale': 'Female',
    'form.sexMale': 'Male',
    'form.height': 'Height',
    'form.weight': 'Weight',
    'form.optional': 'Optional',
    'form.saveChild': 'Save child',
    'constraints.title': 'Constraints',
    'constraints.none': 'None',
    'activity.mayNotFit': 'May not fit: {items}',
    'activity.select': 'Select',
    'activity.remove': 'Remove',
    'activity.replace': 'Replace activity',
    'activity.statusLabel': '{title} status',
    'status.planned': 'planned',
    'status.completed': 'completed',
    'status.skipped': 'skipped',
    'record.notes': 'Notes',
    'record.notesPlaceholder': 'What did you notice?',
    'rating.enjoyment': 'Enjoyment',
    'rating.participation': 'Participation',
    'rating.low': 'Low',
    'rating.steady': 'Steady',
    'rating.high': 'High',
    'rating.notRecorded': 'Not recorded',
    'progress.aria': '{value}% complete',
    'constellation.title': 'Constellation',
    'constellation.starCount': '{count} stars',
    'constellation.svgTitle': 'Completed activities for {date}',
    'constellation.empty': 'Completed activities will appear as stars here.',
    'constellation.legendAria': 'Activity category colors',
    'streaks.title': 'Streaks',
    'streaks.newDay': 'New day',
    'streaks.days': '{count} days',
    'streaks.dayStreak': '{count} day streak',
    'streaks.activityStreak': '{count} day activity streak',
    'streaks.todayCount': '{completed}/{selected} today',
    'streaks.dayAbbrev': '{count}d',
    'streaks.empty': 'Complete activities to start category streaks.',
    'weekly.title': 'Weekly review',
    'weekly.range': '7 days',
    'weekly.completeCount': '{completed}/{selected} complete',
    'history.title': 'All history',
    'history.completedCount': '{count} completed',
    'history.svgTitle': 'All completed activity stars',
    'history.empty': 'Completed activities across all dates will appear here.',
    'history.dateCompleted': '{count} completed',
    'history.summary': '{label}: {count}',
    'history.recordMeta':
      '{category} - Enjoyment {enjoyment} - Participation {participation}',
    'tooltip.starAria': '{title}, {category}',
    'tooltip.historyStarAria': '{title}, {date}',
    'tooltip.enjoyment': 'Enjoyment: {value}',
    'tooltip.participation': 'Participation: {value}',
  },
  'zh-Hant': {
    'app.title': '小星星日常',
    'app.eyebrow': '幼兒活動規劃',
    'app.badge': '把每天的玩耍變成星圖',
    'language.label': '語言',
    'aria.setup': '孩子與日期設定',
    'aria.planner': '每日活動規劃',
    'aria.skyPanel': '星圖與回顧',
    'setup.eyebrow': '設定',
    'setup.title': '孩子與日期',
    'setup.addChild': '新增孩子',
    'setup.close': '關閉',
    'setup.child': '孩子',
    'setup.activityDate': '活動日期',
    'setup.needsValidAge': '需要有效年齡',
    'setup.medicalNote':
      '此 app 只提供一般活動建議，不用於診斷發展遲緩。',
    'storage.warning': '目前只會保存在本次使用階段，瀏覽器儲存空間無法使用。',
    'age.birthdayNeeded': '需要生日才能產生活動建議。',
    'age.invalidDate': '請使用有效的生日與日期。',
    'age.outOfRange': '活動建議支援 1 到 5 歲的孩子。',
    'planner.title': '活動計畫',
    'planner.filtersRelaxed':
      '部分篩選條件已放寬，讓你仍然有安全活動可以選擇。',
    'planner.suggestions': '建議活動',
    'planner.selectedCount': '已選 {count}/5',
    'planner.selectedTitle': '今天選擇的活動',
    'planner.chooseRange': '請選 {range}',
    'planner.chooseThreeToFive': '3 到 5 個',
    'planner.chooseUpToFive': '最多 5 個',
    'planner.minimumNotice': '請至少選 3 個活動，讓今天的計畫更平衡。',
    'empty.pickStars': '為今天挑幾顆星星',
    'empty.createProfile': '先建立孩子資料',
    'form.name': '姓名',
    'form.birthday': '生日',
    'form.sex': '性別',
    'form.sexNotSpecified': '不指定',
    'form.sexFemale': '女',
    'form.sexMale': '男',
    'form.height': '身高',
    'form.weight': '體重',
    'form.optional': '選填',
    'form.saveChild': '儲存孩子',
    'constraints.title': '限制條件',
    'constraints.none': '無',
    'activity.mayNotFit': '可能不符合：{items}',
    'activity.select': '選擇',
    'activity.remove': '移除',
    'activity.replace': '更換活動',
    'activity.statusLabel': '{title} 狀態',
    'status.planned': '已規劃',
    'status.completed': '已完成',
    'status.skipped': '略過',
    'record.notes': '紀錄',
    'record.notesPlaceholder': '你觀察到了什麼？',
    'rating.enjoyment': '喜歡程度',
    'rating.participation': '參與程度',
    'rating.low': '低',
    'rating.steady': '穩定',
    'rating.high': '高',
    'rating.notRecorded': '未記錄',
    'progress.aria': '完成 {value}%',
    'constellation.title': '星圖',
    'constellation.starCount': '{count} 顆星',
    'constellation.svgTitle': '{date} 完成的活動',
    'constellation.empty': '完成活動後，星星會出現在這裡。',
    'constellation.legendAria': '活動類別顏色',
    'streaks.title': '連續紀錄',
    'streaks.newDay': '新的開始',
    'streaks.days': '{count} 天',
    'streaks.dayStreak': '連續 {count} 天',
    'streaks.activityStreak': '活動連續 {count} 天',
    'streaks.todayCount': '今天 {completed}/{selected}',
    'streaks.dayAbbrev': '{count}天',
    'streaks.empty': '完成活動後會開始累積類別連續紀錄。',
    'weekly.title': '週回顧',
    'weekly.range': '7 天',
    'weekly.completeCount': '完成 {completed}/{selected}',
    'history.title': '完整歷史',
    'history.completedCount': '完成 {count} 個',
    'history.svgTitle': '所有已完成活動的星圖',
    'history.empty': '所有日期完成的活動會出現在這裡。',
    'history.dateCompleted': '完成 {count} 個',
    'history.summary': '{label}：{count}',
    'history.recordMeta':
      '{category} - 喜歡程度 {enjoyment} - 參與程度 {participation}',
    'tooltip.starAria': '{title}，{category}',
    'tooltip.historyStarAria': '{title}，{date}',
    'tooltip.enjoyment': '喜歡程度：{value}',
    'tooltip.participation': '參與程度：{value}',
  },
};

export const ageBandCopy = {
  'zh-Hant': {
    '1-2': '1 到 2 歲',
    '2-3': '2 到 3 歲',
    '3-5': '3 到 5 歲',
  },
};

export const categoryCopy = {
  'zh-Hant': {
    language: '語言與溝通',
    social: '社交與情緒',
    gross: '大肌肉動作',
    fine: '精細動作',
    cognitive: '認知與問題解決',
    sensory: '創意與感官',
    selfHelp: '自理與日常生活',
  },
};

export const constraintCopy = {
  'zh-Hant': {
    indoor: {
      label: '室內',
      description: '使用適合在室內進行的活動。',
    },
    'limited-space': {
      label: '空間有限',
      description: '避開需要大空間的活動。',
    },
    rainy: {
      label: '雨天',
      description: '讓計畫適合天氣狀況。',
    },
    'no-stairs': {
      label: '沒有樓梯',
      description: '避開階梯或攀爬相關活動。',
    },
    'language-support': {
      label: '語言支持',
      description: '優先選擇不造成口語壓力的活動。',
    },
    'low-mess': {
      label: '低髒亂',
      description: '避開水、顏料、沙子和黏性材料。',
    },
    'no-small-objects': {
      label: '不使用小物件',
      description: '避開小型零散物品。',
    },
  },
};

export const activityCopy = {
  'zh-Hant': {
    'picture-point-and-name': {
      title: '圖片指認與命名',
      materials: '硬頁書或大型圖片卡',
      description:
        '一次看一張圖片。照顧者說出簡單物品名稱，讓孩子依自己的步調指、摸或模仿聲音。',
      safety: '使用堅固的大型書本或卡片，保持活動輕鬆、沒有壓力。',
    },
    'soft-block-stack': {
      title: '軟積木堆疊',
      materials: '大型軟積木',
      description:
        '邀請孩子堆疊、推倒、重建和選顏色，照顧者示範「上、下、還要、完成」等簡單詞。',
      safety: '使用柔軟且尺寸較大的積木，並在地板上進行。',
    },
    'clap-copy-game': {
      title: '拍手模仿遊戲',
      materials: '不需材料',
      description:
        '照顧者做一個簡單動作，例如拍手、揮手或拍拍膝蓋，然後停下來等孩子模仿或回應。',
      safety: '動作保持溫和；孩子累了可以坐著進行。',
    },
    'hide-under-cup': {
      title: '杯子尋寶',
      materials: '兩個大杯子和一個大型軟玩具',
      description:
        '把大型軟物品藏在其中一個杯子下，慢慢交換杯子位置，邀請孩子找出來。',
      safety: '只使用大到無法整個放進孩子嘴裡的物品。',
    },
    'scarf-drop-box': {
      title: '絲巾投入盒',
      materials: '乾淨短絲巾和開口盒子',
      description:
        '讓孩子把柔軟絲巾投入盒子、再拉出來，照顧者描述顏色與觸感。',
      safety: '使用短絲巾，所有布料遊戲都要全程看顧。',
    },
    'tape-line-steps': {
      title: '膠帶線小步走',
      materials: '美紋膠帶',
      description:
        '在地板貼一小段線，邀請孩子沿線旁邊走、跨過線，或需要時牽著照顧者的手跟著走。',
      safety: '使用低黏性膠帶，地面需乾燥、平整且不滑。',
    },
    'wipe-helper': {
      title: '擦桌小幫手',
      materials: '乾布',
      description:
        '給孩子一條乾淨乾布，邀請他和照顧者一起擦拭桌面上的小範圍。',
      safety: '不要使用清潔劑、噴霧或濕滑表面。',
    },
    'color-basket-match': {
      title: '顏色籃配對',
      materials: '兩種顏色的大型安全物品',
      description:
        '準備兩個籃子和相同顏色的大型物品。孩子可在協助下依顏色分類。',
      safety: '只使用大型、輕量且沒有鬆脫零件的物品。',
    },
    'pretend-picnic': {
      title: '假裝野餐',
      materials: '玩具餐具、布、假食物大件',
      description:
        '布置一個假裝野餐，練習分享、輪流、端給別人和說出簡單選擇。',
      safety: '使用大型假食物，避免任何真實噎食風險。',
    },
    'name-and-age-song': {
      title: '名字與年齡歌',
      materials: '不需材料',
      description:
        '用孩子的名字和年齡唱一首短短重複的歌。孩子可以用詞語、手勢、拍手或微笑加入。',
      safety: '保持遊戲感，接受非語言回應。',
    },
    'follow-leader-parade': {
      title: '跟著隊長遊行',
      materials: '不需材料',
      description:
        '在清楚的路徑中一起走、踏步、踮腳、停下和開始，並輪流當隊長。',
      safety: '先清空地面，速度要慢到孩子能控制身體。',
    },
    'feelings-face-match': {
      title: '表情情緒配對',
      materials: '大型情緒臉卡或照顧者的臉部表情',
      description:
        '展示開心、疲倦、驚訝和難過的表情。孩子可以指、模仿，或選出符合小故事的表情。',
      safety: '不要強迫孩子貼標籤，只要溫和示範情緒詞。',
    },
    'big-paper-doodles': {
      title: '大紙塗鴉',
      materials: '大張紙和粗蠟筆',
      description:
        '把大張紙固定在桌上，邀請孩子用粗蠟筆畫線、圓圈和色塊。',
      safety: '使用可水洗粗蠟筆，提醒孩子蠟筆只畫在紙上。',
    },
    'clean-up-match': {
      title: '收拾配對',
      materials: '玩具收納籃或盒',
      description:
        '遊戲後邀請孩子依種類、顏色或房間，把玩具放回正確籃子。',
      safety: '使用輕量收納盒，避免裝得太滿。',
    },
    'soft-ball-roll': {
      title: '軟球滾進目標',
      materials: '軟球和洗衣籃',
      description:
        '坐著或站在籃子附近，把軟球滾向籃子，調整距離讓孩子容易成功。',
      safety: '只用滾的，不用丟的，並移開易碎物品。',
    },
    'story-sequence-cards': {
      title: '故事順序卡',
      materials: '三張大型圖片卡',
      description:
        '排出三張日常流程圖片，邀請孩子排列或描述先、再、最後發生什麼。',
      safety: '使用大型卡片，故事要簡單且熟悉。',
    },
    'shape-builder': {
      title: '形狀建造',
      materials: '大型木棒或泡棉形狀',
      description:
        '一起做出簡單形狀，再邀請孩子模仿、改變或說出形狀名稱。',
      safety: '使用鈍邊、尺寸較大的材料，避免木刺或尖角。',
    },
    'music-pattern-clap': {
      title: '音樂節奏拍手',
      materials: '不需材料',
      description:
        '做一個簡單節奏，例如拍手、拍手、停。孩子模仿後，也可以創造節奏讓照顧者模仿。',
      safety: '音量保持舒適；孩子覺得負擔時就停下。',
    },
    'pretend-cafe-turns': {
      title: '假裝咖啡店輪流玩',
      materials: '玩具杯、紙菜單、假食物大件',
      description:
        '輪流扮演客人和店員，練習詢問、選擇、等待和道謝。',
      safety: '使用大型零件，所有食物都保持假裝遊戲。',
    },
    'balance-freeze': {
      title: '平衡與定格',
      materials: '不需材料',
      description:
        '在清空的空間中做簡單姿勢，例如星星手、扶著支撐單腳停一下，以及音樂停止時定格。',
      safety: '使用清楚地面，不要從家具跳下，旁邊保留支撐。',
    },
    'button-zip-practice': {
      title: '扣子與拉鍊練習',
      materials: '有大扣子或拉鍊的孩子衣物',
      description:
        '把衣物放在桌上或腿上，練習打開與扣上大扣子，或拉開與拉上拉鍊。',
      safety: '只使用衣物，不使用袋子或繩帶。',
    },
    'weather-drawing': {
      title: '天氣畫畫',
      materials: '紙和粗蠟筆',
      description:
        '一起看看窗外，選一個天氣詞，畫簡單的太陽、雲、雨線或風的旋線。',
      safety: '使用可水洗材料，並在穩定桌面上畫畫。',
    },
    'memory-tray': {
      title: '記憶托盤',
      materials: '托盤和三個大型家用品',
      description:
        '把三個大型物品放在托盤上，蓋起來後拿走其中一個，邀請孩子觀察什麼改變了。',
      safety: '選擇柔軟、大型且不易破的物品。',
    },
  },
};

export function getInitialLanguage() {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (languageOptions.some((option) => option.id === stored)) {
      return stored;
    }
  } catch {
    // Ignore storage failures and fall back to browser language.
  }

  if (navigator.language?.toLowerCase().startsWith('zh')) {
    return 'zh-Hant';
  }
  return DEFAULT_LANGUAGE;
}

export function translate(language, key, values = {}) {
  const template = messages[language]?.[key] ?? messages[DEFAULT_LANGUAGE][key] ?? key;
  return Object.entries(values).reduce(
    (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
    template,
  );
}

export function localizeActivity(activity, language) {
  return {
    ...activity,
    ...(activityCopy[language]?.[activity.id] ?? {}),
  };
}

export function localizeCategory(categoryId, category, language) {
  return {
    ...category,
    label: categoryCopy[language]?.[categoryId] ?? category.label,
  };
}

export function localizeConstraint(option, language) {
  return {
    ...option,
    ...(constraintCopy[language]?.[option.id] ?? {}),
  };
}

export function getAgeBandLabel(ageBand, fallback, language) {
  return ageBandCopy[language]?.[ageBand] ?? fallback;
}

export function getHtmlLang(language) {
  return (
    languageOptions.find((option) => option.id === language)?.htmlLang ??
    languageOptions[0].htmlLang
  );
}
