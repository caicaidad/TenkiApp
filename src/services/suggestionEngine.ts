import type { CurrentWeather, WeatherSuggestion } from '../types/weather';

interface SuggestionRule {
  condition: (weather: CurrentWeather) => boolean;
  suggestions: Omit<WeatherSuggestion, 'type' | 'icon'>[];
}

const suggestionRules: SuggestionRule[] = [
  {
    condition: (w) => w.temp > 30,
    suggestions: [
      { title: '注意防晒', description: '紫外线强烈，建议涂抹SPF30+防晒霜' },
      { title: '穿着清凉', description: '建议穿着短袖、短裤等轻薄衣物' },
      { title: '补充水分', description: '多喝水，避免中暑' },
    ],
  },
  {
    condition: (w) => w.temp > 20 && w.temp <= 30,
    suggestions: [
      { title: '舒适穿搭', description: '薄外套或单衣即可，气温宜人' },
      { title: '适合外出', description: '天气不错，可以安排户外活动' },
    ],
  },
  {
    condition: (w) => w.temp > 10 && w.temp <= 20,
    suggestions: [
      { title: '添加衣物', description: '建议穿长袖或薄外套' },
      { title: '早晚温差', description: '注意早晚温差较大，适时添衣' },
    ],
  },
  {
    condition: (w) => w.temp <= 10,
    suggestions: [
      { title: '注意保暖', description: '天气寒冷，请穿着厚外套、羽绒服' },
      { title: '预防感冒', description: '气温较低，注意保暖预防感冒' },
    ],
  },
  {
    condition: (w) => w.weather.main.toLowerCase().includes('rain'),
    suggestions: [
      { title: '携带雨具', description: '记得带伞，出门注意安全' },
      { title: '路滑慢行', description: '雨天路滑，请注意交通安全' },
    ],
  },
  {
    condition: (w) => w.weather.main.toLowerCase().includes('snow'),
    suggestions: [
      { title: '注意防滑', description: '地面可能结冰，行走小心' },
      { title: '注意保暖', description: '雪天寒冷，注意添衣保暖' },
    ],
  },
  {
    condition: (w) => w.humidity > 70,
    suggestions: [
      { title: '注意防潮', description: '空气湿度大，注意物品防潮' },
    ],
  },
  {
    condition: (w) => w.wind_speed > 10,
    suggestions: [
      { title: '注意防风', description: '风力较大，注意防风' },
    ],
  },
];

export function generateSuggestions(weather: CurrentWeather): WeatherSuggestion[] {
  const suggestions: WeatherSuggestion[] = [];
  const addedTitles = new Set<string>();

  for (const rule of suggestionRules) {
    if (rule.condition(weather)) {
      for (const suggestion of rule.suggestions) {
        if (!addedTitles.has(suggestion.title)) {
          addedTitles.add(suggestion.title);
          suggestions.push({
            ...suggestion,
            type: 'general',
            icon: getSuggestionIcon(suggestion.title),
          });
        }
      }
    }
  }

  if (suggestions.length === 0) {
    suggestions.push({
      type: 'general',
      icon: 'sun',
      title: '天气不错',
      description: '今天天气状况良好，适合日常活动',
    });
  }

  return suggestions.slice(0, 4);
}

function getSuggestionIcon(title: string): string {
  if (title.includes('防晒') || title.includes('晒')) return 'sun';
  if (title.includes('雨') || title.includes('伞')) return 'cloud-rain';
  if (title.includes('雪') || title.includes('冰')) return 'cloud-snow';
  if (title.includes('暖') || title.includes('冷')) return 'thermometer';
  if (title.includes('风')) return 'wind';
  if (title.includes('湿') || title.includes('潮')) return 'droplets';
  return 'lightbulb';
}
