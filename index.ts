const BIRTH_DATE = new Date(2006, 4, 4);
const EXPECTED_YEARS_TO_LIVE = 90;

const expectedDeath = new Date(BIRTH_DATE);
expectedDeath.setFullYear(BIRTH_DATE.getFullYear() + EXPECTED_YEARS_TO_LIVE);

console.log(BIRTH_DATE.toDateString());
console.log(expectedDeath.toDateString());

