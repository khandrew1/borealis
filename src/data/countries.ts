import countries from "i18n-iso-countries";
import en from "i18n-iso-countries/langs/en.json";

countries.registerLocale(en); // required for names
export const COUNTRIES: string[] = Object.values(countries.getNames("en"));
