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
  kk: { 'Live Bazar': 'Тікелей базар', 'Pro Originals': 'Pro ойындары', 'Classic Casino': 'Классикалық казино', 'System': 'Жүйе', 'My Statistics': 'Статистикам', 'Ledger': 'Транзакциялар', 'Fairness': 'Әділдік', 'Pit Boss': 'Әкімші', 'Secure Node': 'Қауіпсіз түйін', 'Matka Wallet': 'Әмиян', 'Refill': 'Толтыру' },
  ru: { 'Live Bazar': 'Живой базар', 'Pro Originals': 'Pro игры', 'Classic Casino': 'Классическое казино', 'System': 'Система', 'My Statistics': 'Моя статистика', 'Ledger': 'Операции', 'Fairness': 'Честность', 'Pit Boss': 'Администратор', 'Secure Node': 'Защищённый узел', 'Matka Wallet': 'Кошелёк', 'Refill': 'Пополнить' },
  en: {},
  ky: { 'Live Bazar': 'Түз эфир базары', 'Pro Originals': 'Pro оюндары', 'Classic Casino': 'Классикалык казино', 'System': 'Система', 'My Statistics': 'Статистикам', 'Ledger': 'Операциялар', 'Fairness': 'Адилеттүүлүк', 'Pit Boss': 'Администратор', 'Secure Node': 'Коопсуз түйүн', 'Matka Wallet': 'Капчык', 'Refill': 'Толуктоо' },
  uz: { 'Live Bazar': 'Jonli bozor', 'Pro Originals': 'Pro oʻyinlari', 'Classic Casino': 'Klassik kazino', 'System': 'Tizim', 'My Statistics': 'Statistikam', 'Ledger': 'Amaliyotlar', 'Fairness': 'Halollik', 'Pit Boss': 'Administrator', 'Secure Node': 'Himoyalangan tugun', 'Matka Wallet': 'Hamyon', 'Refill': 'Toʻldirish' },
};
export const t = (value: string): string => translations[getLanguage()]?.[value] || value;
