import type { Language } from './types';

export const translations = {
  ja: {
    title: '地域探検リストメーカー',
    subtitle: 'AIがあなたにピッタリの場所をリストアップします',
    regionPlaceholder: '例: 渋谷',
    placeTypePlaceholder: '例: 隠れ家カフェ',
    keywordPlaceholder: 'キーワードで絞り込み (例: 作業しやすい)',
    buttonText: 'リストを作成',
    buttonTextLoading: '作成中...',
    welcomeTitle: 'ようこそ！',
    welcomeMessage: '上部のフォームに「東京」「カフェ」「読書ができる」のように入力して、あなただけのお出かけリストを作成しましょう。',
    loadingTitle: 'AIがリストを作成中...',
    loadingMessage: '最高の場所を探しています。少々お待ちください。',
    errorTitle: 'エラー:',
    errorMessageDefault: 'リストの作成に失敗しました。しばらくしてからもう一度お試しください。',
    errorRequirement: '地域名と場所の種類、両方を入力してください。',
    poweredBy: 'Powered by Google Gemini API'
  },
  en: {
    title: 'Local Discovery List Maker',
    subtitle: 'AI will list up the perfect places for you',
    regionPlaceholder: 'e.g., Shibuya',
    placeTypePlaceholder: 'e.g., cozy cafe',
    keywordPlaceholder: 'Filter by keyword (e.g., good for work)',
    buttonText: 'Create List',
    buttonTextLoading: 'Creating...',
    welcomeTitle: 'Welcome!',
    welcomeMessage: 'Enter details like "Tokyo", "cafe", and "good for reading" in the form above to create your unique outing list.',
    loadingTitle: 'AI is creating your list...',
    loadingMessage: 'Searching for the best places. Please wait a moment.',
    errorTitle: 'Error:',
    errorMessageDefault: 'Failed to create the list. Please try again later.',
    errorRequirement: 'Please enter both a region and a place type.',
    poweredBy: 'Powered by Google Gemini API'
  },
  zh: {
    title: '区域探索清单制作器',
    subtitle: 'AI将为您列出最适合的地点',
    regionPlaceholder: '例如：涩谷',
    placeTypePlaceholder: '例如：隐蔽的咖啡馆',
    keywordPlaceholder: '按关键词筛选（例如：适合工作）',
    buttonText: '创建清单',
    buttonTextLoading: '创建中...',
    welcomeTitle: '欢迎！',
    welcomeMessage: '在上面的表格中输入“东京”、“咖啡馆”、“适合阅读”等信息，创建您专属的外出清单。',
    loadingTitle: 'AI正在创建您的清单...',
    loadingMessage: '正在寻找最佳地点，请稍候。',
    errorTitle: '错误:',
    errorMessageDefault: '创建清单失败。请稍后再试。',
    errorRequirement: '请输入地区名称和地点类型。',
    poweredBy: '由 Google Gemini API 驱动'
  },
  ko: {
    title: '지역 탐험 리스트 메이커',
    subtitle: 'AI가 당신에게 딱 맞는 장소를 추천해 드립니다',
    regionPlaceholder: '예: 시부야',
    placeTypePlaceholder: '예: 아늑한 카페',
    keywordPlaceholder: '키워드로 필터링 (예: 일하기 좋은)',
    buttonText: '리스트 만들기',
    buttonTextLoading: '만드는 중...',
    welcomeTitle: '환영합니다!',
    welcomeMessage: '상단 양식에 "도쿄", "카페", "독서하기 좋은"과 같이 입력하여 당신만의 외출 리스트를 만들어 보세요.',
    loadingTitle: 'AI가 리스트를 만들고 있습니다...',
    loadingMessage: '최고의 장소를 찾고 있습니다. 잠시만 기다려 주세요.',
    errorTitle: '오류:',
    errorMessageDefault: '리스트를 만드는 데 실패했습니다. 나중에 다시 시도해 주세요.',
    errorRequirement: '지역명과 장소 종류를 모두 입력해 주세요.',
    poweredBy: 'Google Gemini API 제공'
  },
};

export const getPrompt = (language: Language, region: string, placeType: string, keyword: string): string => {
  const langDetails = {
    ja: { name: 'Japanese', instruction: '結果は必ず指定したJSONスキーマに従ってください。' },
    en: { name: 'English', instruction: 'Please make sure to follow the specified JSON schema.' },
    zh: { name: 'Chinese', instruction: '请务必遵循指定的JSON模式。' },
    ko: { name: 'Korean', instruction: '지정된 JSON 스키마를 반드시 준수해 주세요.' },
  };

  const keywordInstruction = keyword 
    ? {
        ja: `さらに、「${keyword}」というキーワードに合致する場所を優先してください。`,
        en: `Also, please prioritize places that match the keyword "${keyword}".`,
        zh: `另外，请优先考虑符合关键词“${keyword}”的地点。`,
        ko: `또한 "${keyword}" 키워드와 일치하는 장소를 우선적으로 고려해 주세요.`,
      }[language]
    : '';
  
  const promptTemplates = {
    ja: `日本の「${region}」周辺にある、おすすめの「${placeType}」を5つ提案してください。${keywordInstruction}それぞれの場所について、名前、簡単な説明、最も特徴的な点、そして緯度と経度を教えてください。${langDetails[language].instruction} レスポンスは必ず${langDetails[language].name}でお願いします。`,
    en: `Please suggest 5 recommended "${placeType}"s around "${region}" in Japan. ${keywordInstruction} For each place, please provide its name, a brief description, its most attractive feature, and its latitude and longitude. ${langDetails[language].instruction} Please respond in ${langDetails[language].name}.`,
    zh: `请推荐5个在日本“${region}”周边的“${placeType}”。${keywordInstruction} 对于每个地方，请提供其名称、简要描述、最吸引人的特点，以及其纬度和经度。${langDetails[language].instruction} 请用${langDetails[language].name}回应。`,
    ko: `일본 "${region}" 주변의 추천 "${placeType}" 5곳을 제안해 주세요. ${keywordInstruction} 각 장소에 대해 이름, 간단한 설명, 가장 매력적인 특징, 그리고 위도와 경도를 알려주세요. ${langDetails[language].instruction} ${langDetails[language].name}로 응답해 주세요.`,
  };

  return promptTemplates[language];
};
