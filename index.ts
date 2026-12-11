const BIRTH_DATE = new Date(2006, 4, 4);
const EXPECTED_YEARS_TO_LIVE = 90;

const expectedDeath = new Date(BIRTH_DATE);
expectedDeath.setFullYear(BIRTH_DATE.getFullYear() + EXPECTED_YEARS_TO_LIVE);

const now = new Date();
const livedMs = now.getTime() - BIRTH_DATE.getTime();
const expectedToLiveMs = expectedDeath.getTime() - BIRTH_DATE.getTime();
const progress = livedMs / expectedToLiveMs;

console.log(BIRTH_DATE.toDateString());
console.log(expectedDeath.toDateString());
console.log(progress);
// console.log(livedMs / 1000 / 60 / 60 / 24 / 365);
