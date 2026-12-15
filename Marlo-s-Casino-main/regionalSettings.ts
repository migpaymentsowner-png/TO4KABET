export type CurrencyCode = 'KZ' | 'RUB' | 'USD' | 'SOM' | 'USZ';
export type LanguageCode = 'kk' | 'ru' | 'en' | 'ky' | 'uz';

export const CURRENCIES: { code: CurrencyCode; label: string; symbol: string }[] = [
  { code: 'KZ', label: 'KZ · Қазақстан теңгесі', symbol: '₸' },
  { code: 'RUB', label: 'RUB · Российский рубль', symbol: '₽' },
  { code: 'USD', label: 'USD · US Dollar', symbol: '$' },
  { code: 'SOM', label: 'SOM · Кыргыз сом', symbol: 'сом' },
  { code: 'USZ', label: 'USZ · Oʻzbek soʻmi', symbol: 'soʻm' },
];

export const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: 'kk', label: 'Қазақша' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
  { code: 'ky', label: 'Кыргызча' },
  { code: 'uz', label: 'Oʻzbekcha' },
];

export const getCurrency = (): CurrencyCode =>
  (localStorage.getItem('to4kabet-currency') as CurrencyCode) || 'KZ';
export const getLanguage = (): LanguageCode =>
  (localStorage.getItem('to4kabet-language') as LanguageCode) || 'ru';
export const getCurrencySymbol = (): string =>
  CURRENCIES.find(c => c.code === getCurrency())?.symbol || '₸';
export const setRegionalSetting = (key: 'currency' | 'language', value: string) => {
  localStorage.setItem(`to4kabet-${key}`, value);
  window.dispatchEvent(new CustomEvent('to4kabet-settings-change'));
};

const translations: Record<LanguageCode, Record<string, string>> = {
  kk: { 'Добро пожаловать в TO4KABET': 'TO4KABET-ке қош келдіңіз', 'ИГРАЙ': 'ОЙНА', 'С УДОВОЛЬСТВИЕМ': 'РАХАТТАНЫП', 'Игровая платформа с демо-режимом: баккара, матка и быстрые игры.': 'Баккара, матка және жылдам ойындары бар демо-платформа.', 'Матка': 'Матка', 'Авиатор': 'Авиатор', 'Все игры': 'Барлық ойындар', 'Демонстрационная версия': 'Демо-нұсқа', 'игроков': 'ойыншы', 'Live Bazar': 'Тікелей базар', 'Pro Originals': 'Pro ойындары', 'Classic Casino': 'Классикалық казино', 'System': 'Жүйе', 'My Statistics': 'Статистикам', 'Ledger': 'Транзакциялар', 'Fairness': 'Әділдік', 'Pit Boss': 'Әкімші', 'Secure Node': 'Қауіпсіз түйін', 'Matka Wallet': 'Әмиян', 'Refill': 'Толтыру' },
  ru: { 'Live Bazar': 'Игровой раздел', 'Pro Originals': 'Авторские игры', 'Classic Casino': 'Классическое казино', 'System': 'Система', 'My Statistics': 'Моя статистика', 'Ledger': 'История операций', 'Fairness': 'Честность игры', 'Pit Boss': 'Администратор', 'Secure Node': 'Защищённый узел', 'Matka Wallet': 'Кошелёк', 'Refill': 'Пополнить', 'Market Lobby': 'Главная', 'Kalyan Matka': 'Матка', 'Teen Patti': 'Тин-патти', 'Baccarat': 'Баккара', 'Aviator': 'Авиатор', 'Mines': 'Мины', 'Plinko': 'Плинко', 'Dice': 'Кости', 'Wheel': 'Колесо', 'Keno': 'Кено', 'Coinflip': 'Монетка', 'Slots': 'Слоты', 'Roulette': 'Рулетка', 'Blackjack': 'Блэкджек', 'Игровой раздел': 'Игровой раздел', 'Добро пожаловать в TO4KABET': 'Добро пожаловать в TO4KABET', 'ИГРАЙ': 'ИГРАЙ', 'С УДОВОЛЬСТВИЕМ': 'С УДОВОЛЬСТВИЕМ', 'Игровая платформа с демо-режимом: баккара, матка и быстрые игры.': 'Игровая платформа в демо-режиме: баккара, матка и быстрые игры.', 'Матка': 'Матка', 'Авиатор': 'Авиатор', 'Все игры': 'Все игры', 'Демонстрационная версия': 'Демонстрационная версия', 'игроков': 'игроков', 'Matka': 'Матка', 'Aviator': 'Авиатор', 'Baccarat': 'Баккара', 'Keno': 'Кено', 'Teen Patti': 'Тин-патти', 'Slots': 'Слоты', 'Wheel': 'Колесо', 'Mines': 'Мины', 'Direct Panna & Ank Fix': 'Прямые ставки и результаты', 'High-Speed Multiplier Flight': 'Игра с растущим множителем', 'Elite Banker vs Player': 'Банкир против игрока', '40-Ball High Odds Draw': 'Розыгрыш чисел', 'Classic 3-Card Legend': 'Карточная игра на троих', 'Diamond 777 Reels': 'Игровые барабаны 777', 'Big Multiplier Spin': 'Колесо множителей', 'Strategic Mines Grid': 'Поиск безопасных клеток'  },
  en: { 'Добро пожаловать в TO4KABET': 'Welcome to TO4KABET', 'ИГРАЙ': 'PLAY', 'С УДОВОЛЬСТВИЕМ': 'FOR FUN', 'Игровая платформа с демо-режимом: баккара, матка и быстрые игры.': 'A demo gaming platform with baccarat, matka and quick games.', 'Матка': 'Matka', 'Авиатор': 'Aviator', 'Все игры': 'All games', 'Демонстрационная версия': 'Demo version', 'игроков': 'players', 'ОТКРЫТИЕ РЫНКА': 'MARKET OPEN', 'ДНЕВНОЙ РЫНОК': 'DAY MARKET', 'ГЛАВНЫЙ РЫНОК': 'MAIN MARKET', 'ЗАФИКСИРОВАНО': 'FIXED', 'В ЭФИРЕ': 'LIVE', 'ОФИС': 'OFFICE' },
  ky: { 'Добро пожаловать в TO4KABET': 'TO4KABETке кош келиңиз', 'ИГРАЙ': 'ОЙНО', 'С УДОВОЛЬСТВИЕМ': 'ЫРАХАТТАНЫП', 'Игровая платформа с демо-режимом: баккара, матка и быстрые игры.': 'Баккара, матка жана тез оюндар менен демо-платформа.', 'Матка': 'Матка', 'Авиатор': 'Авиатор', 'Все игры': 'Бардык оюндар', 'Демонстрационная версия': 'Демо версия', 'игроков': 'оюнчу', 'Live Bazar': 'Түз эфир базары', 'Pro Originals': 'Pro оюндары', 'Classic Casino': 'Классикалык казино', 'System': 'Система', 'My Statistics': 'Статистикам', 'Ledger': 'Операциялар', 'Fairness': 'Адилеттүүлүк', 'Pit Boss': 'Администратор', 'Secure Node': 'Коопсуз түйүн', 'Matka Wallet': 'Капчык', 'Refill': 'Толуктоо' },
  uz: { 'Добро пожаловать в TO4KABET': 'TO4KABETga xush kelibsiz', 'ИГРАЙ': 'OʻYNA', 'С УДОВОЛЬСТВИЕМ': 'MAROQ BILAN', 'Игровая платформа с демо-режимом: баккара, матка и быстрые игры.': 'Bakkara, matka va tezkor oʻyinlardan iborat demo platforma.', 'Матка': 'Matka', 'Авиатор': 'Aviator', 'Все игры': 'Barcha oʻyinlar', 'Демонстрационная версия': 'Demo versiya', 'игроков': 'oʻyinchi', 'Live Bazar': 'Jonli bozor', 'Pro Originals': 'Pro oʻyinlari', 'Classic Casino': 'Klassik kazino', 'System': 'Tizim', 'My Statistics': 'Statistikam', 'Ledger': 'Amaliyotlar', 'Fairness': 'Halollik', 'Pit Boss': 'Administrator', 'Secure Node': 'Himoyalangan tugun', 'Matka Wallet': 'Hamyon', 'Refill': 'Toʻldirish' },
};
export const t = (value: string): string => translations[getLanguage()]?.[value] || value;
