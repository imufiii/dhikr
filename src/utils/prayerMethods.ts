// Prayer calculation methods available to users. Each community uses different methods.
export type PrayerMethod = 'mwl' | 'isna' | 'umm-al-qura' | 'karachi' | 'kuwait';

export const PRAYER_METHODS: Record<PrayerMethod, string> = {
  mwl: 'Muslim World League',
  isna: 'ISNA (North America)',
  'umm-al-qura': 'Umm al-Qura (Saudi Arabia)',
  karachi: 'Karachi (Pakistan)',
  kuwait: 'Kuwait',
};

export function getCalculationMethod(method: PrayerMethod) {
  const { CalculationMethod } = require('adhan');

  switch (method) {
    case 'isna': return CalculationMethod.ISNA();
    case 'umm-al-qura': return CalculationMethod.UmmAlQura();
    case 'karachi': return CalculationMethod.Karachi();
    case 'kuwait': return CalculationMethod.Kuwait();
    case 'mwl':
    default: return CalculationMethod.MuslimWorldLeague();
  }
}
