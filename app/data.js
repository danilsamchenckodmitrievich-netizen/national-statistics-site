// All figures for the National Statistics of Aurelia (invented country).
// One source of truth: every page reads from these tables, so figures agree
// across Home, Population, Economy, Labour, Prices, Health and Regions.
// Years 2019-2025. Money in Aurelian crowns (AUR); 1 AUR ≈ 1 unit here.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
export const LATEST_YEAR = 2025;

export const KEY = {
  // year: { population (millions), gdpPerCapita (AUR), unemployment (%), inflation (%), lifeExpectancy (years), gdpGrowth (%) }
  2019: { population: 8.02, gdpPerCapita: 41200, unemployment: 5.8, inflation: 1.9, lifeExpectancy: 80.1, gdpGrowth: 2.4 },
  2020: { population: 8.07, gdpPerCapita: 39800, unemployment: 7.1, inflation: 0.8, lifeExpectancy: 79.8, gdpGrowth: -3.1 },
  2021: { population: 8.14, gdpPerCapita: 42100, unemployment: 6.4, inflation: 2.6, lifeExpectancy: 80.4, gdpGrowth: 4.2 },
  2022: { population: 8.22, gdpPerCapita: 44800, unemployment: 5.5, inflation: 6.1, lifeExpectancy: 80.9, gdpGrowth: 3.0 },
  2023: { population: 8.31, gdpPerCapita: 46900, unemployment: 5.0, inflation: 3.4, lifeExpectancy: 81.3, gdpGrowth: 2.1 },
  2024: { population: 8.37, gdpPerCapita: 48600, unemployment: 4.6, inflation: 2.2, lifeExpectancy: 81.6, gdpGrowth: 1.8 },
  2025: { population: 8.42, gdpPerCapita: 50400, unemployment: 4.2, inflation: 1.9, lifeExpectancy: 81.9, gdpGrowth: 2.3 },
};

export const POPULATION = {
  ageGroups: [
    { group: '0–14 years', share2025: 16.8, count2025: 1.41 },
    { group: '15–24 years', share2025: 11.9, count2025: 1.00 },
    { group: '25–54 years', share2025: 41.2, count2025: 3.47 },
    { group: '55–64 years', share2025: 13.4, count2025: 1.13 },
    { group: '65+ years', share2025: 16.7, count2025: 1.41 },
  ],
  byYear: [
    { year: 2019, total: 8.02, births: 78.4, deaths: 71.2, netMigration: 12.6, medianAge: 41.2 },
    { year: 2020, total: 8.07, births: 76.1, deaths: 76.8, netMigration: 4.1, medianAge: 41.5 },
    { year: 2021, total: 8.14, births: 77.8, deaths: 73.5, netMigration: 15.2, medianAge: 41.7 },
    { year: 2022, total: 8.22, births: 79.3, deaths: 70.9, netMigration: 18.4, medianAge: 41.9 },
    { year: 2023, total: 8.31, births: 80.1, deaths: 69.8, netMigration: 21.0, medianAge: 42.1 },
    { year: 2024, total: 8.37, births: 79.6, deaths: 70.4, netMigration: 16.8, medianAge: 42.3 },
    { year: 2025, total: 8.42, births: 80.9, deaths: 70.1, netMigration: 17.5, medianAge: 42.5 },
  ],
};

export const ECONOMY = {
  gdpByYear: [
    { year: 2019, gdp: 330.4, growth: 2.4, perCapita: 41200 },
    { year: 2020, gdp: 321.2, growth: -3.1, perCapita: 39800 },
    { year: 2021, gdp: 342.7, growth: 4.2, perCapita: 42100 },
    { year: 2022, gdp: 368.3, growth: 3.0, perCapita: 44800 },
    { year: 2023, gdp: 389.7, growth: 2.1, perCapita: 46900 },
    { year: 2024, gdp: 406.8, growth: 1.8, perCapita: 48600 },
    { year: 2025, gdp: 424.4, growth: 2.3, perCapita: 50400 },
  ],
  sectors2025: [
    { sector: 'Services', share: 68.4, jobs: 2.91 },
    { sector: 'Industry', share: 21.3, jobs: 0.98 },
    { sector: 'Construction', share: 6.1, jobs: 0.31 },
    { sector: 'Agriculture & fishing', share: 4.2, jobs: 0.19 },
  ],
};

export const LABOUR = {
  byYear: [
    { year: 2019, employmentRate: 71.2, unemployment: 5.8, youthUnemployment: 12.4, vacancies: 68 },
    { year: 2020, employmentRate: 69.1, unemployment: 7.1, youthUnemployment: 16.8, vacancies: 41 },
    { year: 2021, employmentRate: 70.4, unemployment: 6.4, youthUnemployment: 14.9, vacancies: 59 },
    { year: 2022, employmentRate: 72.0, unemployment: 5.5, youthUnemployment: 12.1, vacancies: 84 },
    { year: 2023, employmentRate: 72.8, unemployment: 5.0, youthUnemployment: 10.8, vacancies: 92 },
    { year: 2024, employmentRate: 73.4, unemployment: 4.6, youthUnemployment: 9.7, vacancies: 97 },
    { year: 2025, employmentRate: 74.1, unemployment: 4.2, youthUnemployment: 9.1, vacancies: 104 },
  ],
  bySector2025: [
    { sector: 'Health & social care', employed: 612, medianWage: 3850 },
    { sector: 'Trade & retail', employed: 588, medianWage: 2940 },
    { sector: 'Manufacturing', employed: 471, medianWage: 3620 },
    { sector: 'Education', employed: 389, medianWage: 3410 },
    { sector: 'IT & communications', employed: 302, medianWage: 5210 },
    { sector: 'Transport & storage', employed: 268, medianWage: 3180 },
    { sector: 'Construction', employed: 251, medianWage: 3490 },
    { sector: 'Hospitality & food', employed: 214, medianWage: 2410 },
  ],
};

export const PRICES = {
  cpiByYear: [
    { year: 2019, cpi: 104.2, inflation: 1.9 },
    { year: 2020, cpi: 105.0, inflation: 0.8 },
    { year: 2021, cpi: 107.7, inflation: 2.6 },
    { year: 2022, cpi: 114.3, inflation: 6.1 },
    { year: 2023, cpi: 118.2, inflation: 3.4 },
    { year: 2024, cpi: 120.8, inflation: 2.2 },
    { year: 2025, cpi: 123.1, inflation: 1.9 },
  ],
  basket2025: [
    { item: 'Food & non-alcoholic drinks', weight: 18.2, change: 2.4 },
    { item: 'Housing, water & energy', weight: 24.6, change: 1.1 },
    { item: 'Transport', weight: 13.8, change: 0.9 },
    { item: 'Health', weight: 5.4, change: 3.1 },
    { item: 'Education', weight: 3.1, change: 2.8 },
    { item: 'Restaurants & hotels', weight: 8.9, change: 3.6 },
    { item: 'Clothing & footwear', weight: 4.7, change: -0.4 },
    { item: 'Recreation & culture', weight: 9.3, change: 1.7 },
    { item: 'Other goods & services', weight: 12.0, change: 2.0 },
  ],
};

export const HEALTH = {
  byYear: [
    { year: 2019, lifeExpectancy: 80.1, infantMortality: 3.4, doctorsPer1000: 4.1, hospitalBeds: 3.2, healthSpendPctGdp: 9.1 },
    { year: 2020, lifeExpectancy: 79.8, infantMortality: 3.5, doctorsPer1000: 4.2, hospitalBeds: 3.1, healthSpendPctGdp: 10.2 },
    { year: 2021, lifeExpectancy: 80.4, infantMortality: 3.2, doctorsPer1000: 4.3, hospitalBeds: 3.1, healthSpendPctGdp: 9.8 },
    { year: 2022, lifeExpectancy: 80.9, infantMortality: 3.1, doctorsPer1000: 4.4, hospitalBeds: 3.0, healthSpendPctGdp: 9.5 },
    { year: 2023, lifeExpectancy: 81.3, infantMortality: 2.9, doctorsPer1000: 4.5, hospitalBeds: 3.0, healthSpendPctGdp: 9.4 },
    { year: 2024, lifeExpectancy: 81.6, infantMortality: 2.8, doctorsPer1000: 4.6, hospitalBeds: 2.9, healthSpendPctGdp: 9.3 },
    { year: 2025, lifeExpectancy: 81.9, infantMortality: 2.7, doctorsPer1000: 4.7, hospitalBeds: 2.9, healthSpendPctGdp: 9.2 },
  ],
  causes2025: [
    { cause: 'Heart & circulatory disease', share: 31.2 },
    { cause: 'Cancer', share: 26.8 },
    { cause: 'Respiratory disease', share: 9.4 },
    { cause: 'Accidents & injuries', share: 6.1 },
    { cause: 'Other causes', share: 26.5 },
  ],
};

export const REGIONS = [
  { name: 'Port Aurelia', capital: 'Port Aurelia', population: 2.31, gdpPerCapita: 58900, unemployment: 3.8, lifeExpectancy: 82.4 },
  { name: 'Northvale', capital: 'Kestrel', population: 1.42, gdpPerCapita: 47200, unemployment: 4.6, lifeExpectancy: 81.7 },
  { name: 'Eastport', capital: 'Marlin Bay', population: 1.18, gdpPerCapita: 44800, unemployment: 4.9, lifeExpectancy: 81.2 },
  { name: 'Central', capital: 'Aurelia City', population: 1.64, gdpPerCapita: 52100, unemployment: 4.0, lifeExpectancy: 82.1 },
  { name: 'Southmere', capital: 'Dunlow', population: 1.05, gdpPerCapita: 41900, unemployment: 5.1, lifeExpectancy: 80.8 },
  { name: 'Highland', capital: 'Bracken', population: 0.82, gdpPerCapita: 39800, unemployment: 5.4, lifeExpectancy: 80.5 },
];

export const RELEASES = [
  { date: '12 Nov 2025', title: 'Population & Economy 2025', note: 'Population 8.42m; GDP per capita 50,400 AUR.' },
  { date: '28 Oct 2025', title: 'Labour market, September 2025', note: 'Unemployment 4.2%; 104,000 vacancies.' },
  { date: '15 Oct 2025', title: 'Consumer prices, September 2025', note: 'Inflation 1.9% year on year.' },
  { date: '02 Oct 2025', title: 'Health indicators 2025', note: 'Life expectancy 81.9 years.' },
];
