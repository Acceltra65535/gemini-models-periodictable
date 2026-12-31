type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'reactive-nonmetal'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown';

type CategoryStyle = {
  readonly labelZh: string;
  readonly tileBgClass: string;
  readonly inkClass: string;
  readonly borderClass: string;
};

export const CATEGORY_ORDER: readonly ElementCategory[] = [
  'alkali-metal',
  'alkaline-earth',
  'transition-metal',
  'post-transition-metal',
  'metalloid',
  'reactive-nonmetal',
  'noble-gas',
  'lanthanide',
  'actinide',
  'unknown',
];

export const CATEGORY_STYLE: Record<ElementCategory, CategoryStyle> = {
  'alkali-metal': {
    labelZh: '碱金属',
    tileBgClass: 'bg-[#d9f6fe] dark:bg-[#132a34]',
    inkClass: 'text-[#1e687f] dark:text-[#7dd8f0]',
    borderClass: 'border-[#1e687f] dark:border-[#4ec3e0]',
  },
  'alkaline-earth': {
    labelZh: '碱土金属',
    tileBgClass: 'bg-[#fee9e8] dark:bg-[#2f191c]',
    inkClass: 'text-[#ca2228] dark:text-[#ff9494]',
    borderClass: 'border-[#ca2228] dark:border-[#f06568]',
  },
  'transition-metal': {
    labelZh: '过渡金属',
    tileBgClass: 'bg-[#f4e9fc] dark:bg-[#221a35]',
    inkClass: 'text-[#622ae5] dark:text-[#c4a7ff]',
    borderClass: 'border-[#622ae5] dark:border-[#9d74ff]',
  },
  'post-transition-metal': {
    labelZh: '后过渡金属',
    tileBgClass: 'bg-[#d9f8e8] dark:bg-[#132b20]',
    inkClass: 'text-[#022702] dark:text-[#7ee2a8]',
    borderClass: 'border-[#022702] dark:border-[#4cc982]',
  },
  metalloid: {
    labelZh: '类金属',
    tileBgClass: 'bg-[#fdf8e3] dark:bg-[#2c2514]',
    inkClass: 'text-[#854f13] dark:text-[#f3cc7a]',
    borderClass: 'border-[#854f13] dark:border-[#dba844]',
  },
  'reactive-nonmetal': {
    labelZh: '反应性非金属',
    tileBgClass: 'bg-[#e4edfe] dark:bg-[#18233d]',
    inkClass: 'text-[#3252ea] dark:text-[#93b4ff]',
    borderClass: 'border-[#3252ea] dark:border-[#5e8bff]',
  },
  'noble-gas': {
    labelZh: '稀有气体',
    tileBgClass: 'bg-[#fee9ec] dark:bg-[#301924]',
    inkClass: 'text-[#c12a55] dark:text-[#ff94b2]',
    borderClass: 'border-[#c12a55] dark:border-[#f2648d]',
  },
  lanthanide: {
    labelZh: '镧系元素',
    tileBgClass: 'bg-[#e4f3fe] dark:bg-[#152638]',
    inkClass: 'text-[#102c4a] dark:text-[#8cc8f8]',
    borderClass: 'border-[#102c4a] dark:border-[#56a5e6]',
  },
  actinide: {
    labelZh: '锕系元素',
    tileBgClass: 'bg-[#fde8d7] dark:bg-[#2f1f16]',
    inkClass: 'text-[#ba3617] dark:text-[#fbaa78]',
    borderClass: 'border-[#ba3617] dark:border-[#e88247]',
  },
  unknown: {
    labelZh: '未知化学性质',
    tileBgClass: 'bg-[#e6e6e9] dark:bg-[#21232c]',
    inkClass: 'text-[#383045] dark:text-[#b8bccf]',
    borderClass: 'border-[#383045] dark:border-[#7d839e]',
  },
};

export type ChemicalElement = {
  readonly number: number;
  readonly symbol: string;
  readonly nameZh: string;
  readonly nameEn: string;
  readonly atomicMass: string;
  readonly category: ElementCategory;
  readonly period: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  readonly group: number | null;
  readonly gridRow: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 9 | 10;
  readonly gridCol:
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18;
};

export const DEFAULT_SELECTED_ATOMIC_NUMBER = 10;

export const ELEMENTS: readonly ChemicalElement[] = [
  { number: 1, symbol: 'H', nameZh: '氢', nameEn: 'Hydrogen', atomicMass: '1.008', category: 'reactive-nonmetal', period: 1, group: 1, gridRow: 1, gridCol: 1 },
  { number: 2, symbol: 'He', nameZh: '氦', nameEn: 'Helium', atomicMass: '4.0026', category: 'noble-gas', period: 1, group: 18, gridRow: 1, gridCol: 18 },

  { number: 3, symbol: 'Li', nameZh: '锂', nameEn: 'Lithium', atomicMass: '6.94', category: 'alkali-metal', period: 2, group: 1, gridRow: 2, gridCol: 1 },
  { number: 4, symbol: 'Be', nameZh: '铍', nameEn: 'Beryllium', atomicMass: '9.0122', category: 'alkaline-earth', period: 2, group: 2, gridRow: 2, gridCol: 2 },
  { number: 5, symbol: 'B', nameZh: '硼', nameEn: 'Boron', atomicMass: '10.81', category: 'metalloid', period: 2, group: 13, gridRow: 2, gridCol: 13 },
  { number: 6, symbol: 'C', nameZh: '碳', nameEn: 'Carbon', atomicMass: '12.011', category: 'reactive-nonmetal', period: 2, group: 14, gridRow: 2, gridCol: 14 },
  { number: 7, symbol: 'N', nameZh: '氮', nameEn: 'Nitrogen', atomicMass: '14.007', category: 'reactive-nonmetal', period: 2, group: 15, gridRow: 2, gridCol: 15 },
  { number: 8, symbol: 'O', nameZh: '氧', nameEn: 'Oxygen', atomicMass: '15.999', category: 'reactive-nonmetal', period: 2, group: 16, gridRow: 2, gridCol: 16 },
  { number: 9, symbol: 'F', nameZh: '氟', nameEn: 'Fluorine', atomicMass: '18.998', category: 'reactive-nonmetal', period: 2, group: 17, gridRow: 2, gridCol: 17 },
  { number: 10, symbol: 'Ne', nameZh: '氖', nameEn: 'Neon', atomicMass: '20.180', category: 'noble-gas', period: 2, group: 18, gridRow: 2, gridCol: 18 },

  { number: 11, symbol: 'Na', nameZh: '钠', nameEn: 'Sodium', atomicMass: '22.990', category: 'alkali-metal', period: 3, group: 1, gridRow: 3, gridCol: 1 },
  { number: 12, symbol: 'Mg', nameZh: '镁', nameEn: 'Magnesium', atomicMass: '24.305', category: 'alkaline-earth', period: 3, group: 2, gridRow: 3, gridCol: 2 },
  { number: 13, symbol: 'Al', nameZh: '铝', nameEn: 'Aluminium', atomicMass: '26.982', category: 'post-transition-metal', period: 3, group: 13, gridRow: 3, gridCol: 13 },
  { number: 14, symbol: 'Si', nameZh: '硅', nameEn: 'Silicon', atomicMass: '28.085', category: 'metalloid', period: 3, group: 14, gridRow: 3, gridCol: 14 },
  { number: 15, symbol: 'P', nameZh: '磷', nameEn: 'Phosphorus', atomicMass: '30.974', category: 'reactive-nonmetal', period: 3, group: 15, gridRow: 3, gridCol: 15 },
  { number: 16, symbol: 'S', nameZh: '硫', nameEn: 'Sulfur', atomicMass: '32.06', category: 'reactive-nonmetal', period: 3, group: 16, gridRow: 3, gridCol: 16 },
  { number: 17, symbol: 'Cl', nameZh: '氯', nameEn: 'Chlorine', atomicMass: '35.45', category: 'reactive-nonmetal', period: 3, group: 17, gridRow: 3, gridCol: 17 },
  { number: 18, symbol: 'Ar', nameZh: '氩', nameEn: 'Argon', atomicMass: '39.948', category: 'noble-gas', period: 3, group: 18, gridRow: 3, gridCol: 18 },

  { number: 19, symbol: 'K', nameZh: '钾', nameEn: 'Potassium', atomicMass: '39.098', category: 'alkali-metal', period: 4, group: 1, gridRow: 4, gridCol: 1 },
  { number: 20, symbol: 'Ca', nameZh: '钙', nameEn: 'Calcium', atomicMass: '40.078', category: 'alkaline-earth', period: 4, group: 2, gridRow: 4, gridCol: 2 },
  { number: 21, symbol: 'Sc', nameZh: '钪', nameEn: 'Scandium', atomicMass: '44.956', category: 'transition-metal', period: 4, group: 3, gridRow: 4, gridCol: 3 },
  { number: 22, symbol: 'Ti', nameZh: '钛', nameEn: 'Titanium', atomicMass: '47.867', category: 'transition-metal', period: 4, group: 4, gridRow: 4, gridCol: 4 },
  { number: 23, symbol: 'V', nameZh: '钒', nameEn: 'Vanadium', atomicMass: '50.942', category: 'transition-metal', period: 4, group: 5, gridRow: 4, gridCol: 5 },
  { number: 24, symbol: 'Cr', nameZh: '铬', nameEn: 'Chromium', atomicMass: '51.996', category: 'transition-metal', period: 4, group: 6, gridRow: 4, gridCol: 6 },
  { number: 25, symbol: 'Mn', nameZh: '锰', nameEn: 'Manganese', atomicMass: '54.938', category: 'transition-metal', period: 4, group: 7, gridRow: 4, gridCol: 7 },
  { number: 26, symbol: 'Fe', nameZh: '铁', nameEn: 'Iron', atomicMass: '55.845', category: 'transition-metal', period: 4, group: 8, gridRow: 4, gridCol: 8 },
  { number: 27, symbol: 'Co', nameZh: '钴', nameEn: 'Cobalt', atomicMass: '58.933', category: 'transition-metal', period: 4, group: 9, gridRow: 4, gridCol: 9 },
  { number: 28, symbol: 'Ni', nameZh: '镍', nameEn: 'Nickel', atomicMass: '58.693', category: 'transition-metal', period: 4, group: 10, gridRow: 4, gridCol: 10 },
  { number: 29, symbol: 'Cu', nameZh: '铜', nameEn: 'Copper', atomicMass: '63.546', category: 'transition-metal', period: 4, group: 11, gridRow: 4, gridCol: 11 },
  { number: 30, symbol: 'Zn', nameZh: '锌', nameEn: 'Zinc', atomicMass: '65.38', category: 'transition-metal', period: 4, group: 12, gridRow: 4, gridCol: 12 },
  { number: 31, symbol: 'Ga', nameZh: '镓', nameEn: 'Gallium', atomicMass: '69.723', category: 'post-transition-metal', period: 4, group: 13, gridRow: 4, gridCol: 13 },
  { number: 32, symbol: 'Ge', nameZh: '锗', nameEn: 'Germanium', atomicMass: '72.630', category: 'metalloid', period: 4, group: 14, gridRow: 4, gridCol: 14 },
  { number: 33, symbol: 'As', nameZh: '砷', nameEn: 'Arsenic', atomicMass: '74.922', category: 'metalloid', period: 4, group: 15, gridRow: 4, gridCol: 15 },
  { number: 34, symbol: 'Se', nameZh: '硒', nameEn: 'Selenium', atomicMass: '78.971', category: 'reactive-nonmetal', period: 4, group: 16, gridRow: 4, gridCol: 16 },
  { number: 35, symbol: 'Br', nameZh: '溴', nameEn: 'Bromine', atomicMass: '79.904', category: 'reactive-nonmetal', period: 4, group: 17, gridRow: 4, gridCol: 17 },
  { number: 36, symbol: 'Kr', nameZh: '氪', nameEn: 'Krypton', atomicMass: '83.798', category: 'noble-gas', period: 4, group: 18, gridRow: 4, gridCol: 18 },

  { number: 37, symbol: 'Rb', nameZh: '铷', nameEn: 'Rubidium', atomicMass: '85.468', category: 'alkali-metal', period: 5, group: 1, gridRow: 5, gridCol: 1 },
  { number: 38, symbol: 'Sr', nameZh: '锶', nameEn: 'Strontium', atomicMass: '87.62', category: 'alkaline-earth', period: 5, group: 2, gridRow: 5, gridCol: 2 },
  { number: 39, symbol: 'Y', nameZh: '钇', nameEn: 'Yttrium', atomicMass: '88.906', category: 'transition-metal', period: 5, group: 3, gridRow: 5, gridCol: 3 },
  { number: 40, symbol: 'Zr', nameZh: '锆', nameEn: 'Zirconium', atomicMass: '91.224', category: 'transition-metal', period: 5, group: 4, gridRow: 5, gridCol: 4 },
  { number: 41, symbol: 'Nb', nameZh: '铌', nameEn: 'Niobium', atomicMass: '92.906', category: 'transition-metal', period: 5, group: 5, gridRow: 5, gridCol: 5 },
  { number: 42, symbol: 'Mo', nameZh: '钼', nameEn: 'Molybdenum', atomicMass: '95.95', category: 'transition-metal', period: 5, group: 6, gridRow: 5, gridCol: 6 },
  { number: 43, symbol: 'Tc', nameZh: '锝', nameEn: 'Technetium', atomicMass: '[98]', category: 'transition-metal', period: 5, group: 7, gridRow: 5, gridCol: 7 },
  { number: 44, symbol: 'Ru', nameZh: '钌', nameEn: 'Ruthenium', atomicMass: '101.07', category: 'transition-metal', period: 5, group: 8, gridRow: 5, gridCol: 8 },
  { number: 45, symbol: 'Rh', nameZh: '铑', nameEn: 'Rhodium', atomicMass: '102.91', category: 'transition-metal', period: 5, group: 9, gridRow: 5, gridCol: 9 },
  { number: 46, symbol: 'Pd', nameZh: '钯', nameEn: 'Palladium', atomicMass: '106.42', category: 'transition-metal', period: 5, group: 10, gridRow: 5, gridCol: 10 },
  { number: 47, symbol: 'Ag', nameZh: '银', nameEn: 'Silver', atomicMass: '107.87', category: 'transition-metal', period: 5, group: 11, gridRow: 5, gridCol: 11 },
  { number: 48, symbol: 'Cd', nameZh: '镉', nameEn: 'Cadmium', atomicMass: '112.41', category: 'transition-metal', period: 5, group: 12, gridRow: 5, gridCol: 12 },
  { number: 49, symbol: 'In', nameZh: '铟', nameEn: 'Indium', atomicMass: '114.82', category: 'post-transition-metal', period: 5, group: 13, gridRow: 5, gridCol: 13 },
  { number: 50, symbol: 'Sn', nameZh: '锡', nameEn: 'Tin', atomicMass: '118.71', category: 'post-transition-metal', period: 5, group: 14, gridRow: 5, gridCol: 14 },
  { number: 51, symbol: 'Sb', nameZh: '锑', nameEn: 'Antimony', atomicMass: '121.76', category: 'metalloid', period: 5, group: 15, gridRow: 5, gridCol: 15 },
  { number: 52, symbol: 'Te', nameZh: '碲', nameEn: 'Tellurium', atomicMass: '127.60', category: 'metalloid', period: 5, group: 16, gridRow: 5, gridCol: 16 },
  { number: 53, symbol: 'I', nameZh: '碘', nameEn: 'Iodine', atomicMass: '126.90', category: 'reactive-nonmetal', period: 5, group: 17, gridRow: 5, gridCol: 17 },
  { number: 54, symbol: 'Xe', nameZh: '氙', nameEn: 'Xenon', atomicMass: '131.29', category: 'noble-gas', period: 5, group: 18, gridRow: 5, gridCol: 18 },

  { number: 55, symbol: 'Cs', nameZh: '铯', nameEn: 'Cesium', atomicMass: '132.91', category: 'alkali-metal', period: 6, group: 1, gridRow: 6, gridCol: 1 },
  { number: 56, symbol: 'Ba', nameZh: '钡', nameEn: 'Barium', atomicMass: '137.33', category: 'alkaline-earth', period: 6, group: 2, gridRow: 6, gridCol: 2 },
  { number: 57, symbol: 'La', nameZh: '镧', nameEn: 'Lanthanum', atomicMass: '138.91', category: 'lanthanide', period: 6, group: 3, gridRow: 6, gridCol: 3 },
  { number: 58, symbol: 'Ce', nameZh: '铈', nameEn: 'Cerium', atomicMass: '140.12', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 4 },
  { number: 59, symbol: 'Pr', nameZh: '镨', nameEn: 'Praseodymium', atomicMass: '140.91', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 5 },
  { number: 60, symbol: 'Nd', nameZh: '钕', nameEn: 'Neodymium', atomicMass: '144.24', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 6 },
  { number: 61, symbol: 'Pm', nameZh: '钷', nameEn: 'Promethium', atomicMass: '[145]', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 7 },
  { number: 62, symbol: 'Sm', nameZh: '钐', nameEn: 'Samarium', atomicMass: '150.36', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 8 },
  { number: 63, symbol: 'Eu', nameZh: '铕', nameEn: 'Europium', atomicMass: '151.96', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 9 },
  { number: 64, symbol: 'Gd', nameZh: '钆', nameEn: 'Gadolinium', atomicMass: '157.25', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 10 },
  { number: 65, symbol: 'Tb', nameZh: '铽', nameEn: 'Terbium', atomicMass: '158.93', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 11 },
  { number: 66, symbol: 'Dy', nameZh: '镝', nameEn: 'Dysprosium', atomicMass: '162.50', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 12 },
  { number: 67, symbol: 'Ho', nameZh: '钬', nameEn: 'Holmium', atomicMass: '164.93', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 13 },
  { number: 68, symbol: 'Er', nameZh: '铒', nameEn: 'Erbium', atomicMass: '167.26', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 14 },
  { number: 69, symbol: 'Tm', nameZh: '铥', nameEn: 'Thulium', atomicMass: '168.93', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 15 },
  { number: 70, symbol: 'Yb', nameZh: '镱', nameEn: 'Ytterbium', atomicMass: '173.05', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 16 },
  { number: 71, symbol: 'Lu', nameZh: '镥', nameEn: 'Lutetium', atomicMass: '174.97', category: 'lanthanide', period: 6, group: null, gridRow: 9, gridCol: 17 },
  { number: 72, symbol: 'Hf', nameZh: '铪', nameEn: 'Hafnium', atomicMass: '178.49', category: 'transition-metal', period: 6, group: 4, gridRow: 6, gridCol: 4 },
  { number: 73, symbol: 'Ta', nameZh: '钽', nameEn: 'Tantalum', atomicMass: '180.95', category: 'transition-metal', period: 6, group: 5, gridRow: 6, gridCol: 5 },
  { number: 74, symbol: 'W', nameZh: '钨', nameEn: 'Tungsten', atomicMass: '183.84', category: 'transition-metal', period: 6, group: 6, gridRow: 6, gridCol: 6 },
  { number: 75, symbol: 'Re', nameZh: '铼', nameEn: 'Rhenium', atomicMass: '186.21', category: 'transition-metal', period: 6, group: 7, gridRow: 6, gridCol: 7 },
  { number: 76, symbol: 'Os', nameZh: '锇', nameEn: 'Osmium', atomicMass: '190.23', category: 'transition-metal', period: 6, group: 8, gridRow: 6, gridCol: 8 },
  { number: 77, symbol: 'Ir', nameZh: '铱', nameEn: 'Iridium', atomicMass: '192.22', category: 'transition-metal', period: 6, group: 9, gridRow: 6, gridCol: 9 },
  { number: 78, symbol: 'Pt', nameZh: '铂', nameEn: 'Platinum', atomicMass: '195.08', category: 'transition-metal', period: 6, group: 10, gridRow: 6, gridCol: 10 },
  { number: 79, symbol: 'Au', nameZh: '金', nameEn: 'Gold', atomicMass: '196.97', category: 'transition-metal', period: 6, group: 11, gridRow: 6, gridCol: 11 },
  { number: 80, symbol: 'Hg', nameZh: '汞', nameEn: 'Mercury', atomicMass: '200.59', category: 'transition-metal', period: 6, group: 12, gridRow: 6, gridCol: 12 },
  { number: 81, symbol: 'Tl', nameZh: '铊', nameEn: 'Thallium', atomicMass: '204.38', category: 'post-transition-metal', period: 6, group: 13, gridRow: 6, gridCol: 13 },
  { number: 82, symbol: 'Pb', nameZh: '铅', nameEn: 'Lead', atomicMass: '207.2', category: 'post-transition-metal', period: 6, group: 14, gridRow: 6, gridCol: 14 },
  { number: 83, symbol: 'Bi', nameZh: '铋', nameEn: 'Bismuth', atomicMass: '208.98', category: 'post-transition-metal', period: 6, group: 15, gridRow: 6, gridCol: 15 },
  { number: 84, symbol: 'Po', nameZh: '钋', nameEn: 'Polonium', atomicMass: '[209]', category: 'post-transition-metal', period: 6, group: 16, gridRow: 6, gridCol: 16 },
  { number: 85, symbol: 'At', nameZh: '砹', nameEn: 'Astatine', atomicMass: '[210]', category: 'post-transition-metal', period: 6, group: 17, gridRow: 6, gridCol: 17 },
  { number: 86, symbol: 'Rn', nameZh: '氡', nameEn: 'Radon', atomicMass: '[222]', category: 'noble-gas', period: 6, group: 18, gridRow: 6, gridCol: 18 },

  { number: 87, symbol: 'Fr', nameZh: '钫', nameEn: 'Francium', atomicMass: '[223]', category: 'alkali-metal', period: 7, group: 1, gridRow: 7, gridCol: 1 },
  { number: 88, symbol: 'Ra', nameZh: '镭', nameEn: 'Radium', atomicMass: '[226]', category: 'alkaline-earth', period: 7, group: 2, gridRow: 7, gridCol: 2 },
  { number: 89, symbol: 'Ac', nameZh: '锕', nameEn: 'Actinium', atomicMass: '[227]', category: 'actinide', period: 7, group: 3, gridRow: 7, gridCol: 3 },
  { number: 90, symbol: 'Th', nameZh: '钍', nameEn: 'Thorium', atomicMass: '232.04', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 4 },
  { number: 91, symbol: 'Pa', nameZh: '镤', nameEn: 'Protactinium', atomicMass: '231.04', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 5 },
  { number: 92, symbol: 'U', nameZh: '铀', nameEn: 'Uranium', atomicMass: '238.03', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 6 },
  { number: 93, symbol: 'Np', nameZh: '镎', nameEn: 'Neptunium', atomicMass: '[237]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 7 },
  { number: 94, symbol: 'Pu', nameZh: '钚', nameEn: 'Plutonium', atomicMass: '[244]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 8 },
  { number: 95, symbol: 'Am', nameZh: '镅', nameEn: 'Americium', atomicMass: '[243]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 9 },
  { number: 96, symbol: 'Cm', nameZh: '锔', nameEn: 'Curium', atomicMass: '[247]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 10 },
  { number: 97, symbol: 'Bk', nameZh: '锫', nameEn: 'Berkelium', atomicMass: '[247]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 11 },
  { number: 98, symbol: 'Cf', nameZh: '锎', nameEn: 'Californium', atomicMass: '[251]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 12 },
  { number: 99, symbol: 'Es', nameZh: '锿', nameEn: 'Einsteinium', atomicMass: '[252]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 13 },
  { number: 100, symbol: 'Fm', nameZh: '镄', nameEn: 'Fermium', atomicMass: '[257]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 14 },
  { number: 101, symbol: 'Md', nameZh: '钔', nameEn: 'Mendelevium', atomicMass: '[258]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 15 },
  { number: 102, symbol: 'No', nameZh: '锘', nameEn: 'Nobelium', atomicMass: '[259]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 16 },
  { number: 103, symbol: 'Lr', nameZh: '铹', nameEn: 'Lawrencium', atomicMass: '[266]', category: 'actinide', period: 7, group: null, gridRow: 10, gridCol: 17 },
  { number: 104, symbol: 'Rf', nameZh: '𬬻', nameEn: 'Rutherfordium', atomicMass: '[267]', category: 'transition-metal', period: 7, group: 4, gridRow: 7, gridCol: 4 },
  { number: 105, symbol: 'Db', nameZh: '𬭊', nameEn: 'Dubnium', atomicMass: '[268]', category: 'transition-metal', period: 7, group: 5, gridRow: 7, gridCol: 5 },
  { number: 106, symbol: 'Sg', nameZh: '𬭳', nameEn: 'Seaborgium', atomicMass: '[269]', category: 'transition-metal', period: 7, group: 6, gridRow: 7, gridCol: 6 },
  { number: 107, symbol: 'Bh', nameZh: '𬭛', nameEn: 'Bohrium', atomicMass: '[270]', category: 'transition-metal', period: 7, group: 7, gridRow: 7, gridCol: 7 },
  { number: 108, symbol: 'Hs', nameZh: '𬭶', nameEn: 'Hassium', atomicMass: '[277]', category: 'transition-metal', period: 7, group: 8, gridRow: 7, gridCol: 8 },
  { number: 109, symbol: 'Mt', nameZh: '鿏', nameEn: 'Meitnerium', atomicMass: '[278]', category: 'unknown', period: 7, group: 9, gridRow: 7, gridCol: 9 },
  { number: 110, symbol: 'Ds', nameZh: '𫟼', nameEn: 'Darmstadtium', atomicMass: '[281]', category: 'unknown', period: 7, group: 10, gridRow: 7, gridCol: 10 },
  { number: 111, symbol: 'Rg', nameZh: '𬬭', nameEn: 'Roentgenium', atomicMass: '[282]', category: 'unknown', period: 7, group: 11, gridRow: 7, gridCol: 11 },
  { number: 112, symbol: 'Cn', nameZh: '鎶', nameEn: 'Copernicium', atomicMass: '[285]', category: 'unknown', period: 7, group: 12, gridRow: 7, gridCol: 12 },
  { number: 113, symbol: 'Nh', nameZh: '鉨', nameEn: 'Nihonium', atomicMass: '[286]', category: 'unknown', period: 7, group: 13, gridRow: 7, gridCol: 13 },
  { number: 114, symbol: 'Fl', nameZh: '𫓧', nameEn: 'Flerovium', atomicMass: '[289]', category: 'unknown', period: 7, group: 14, gridRow: 7, gridCol: 14 },
  { number: 115, symbol: 'Mc', nameZh: '镆', nameEn: 'Moscovium', atomicMass: '[290]', category: 'unknown', period: 7, group: 15, gridRow: 7, gridCol: 15 },
  { number: 116, symbol: 'Lv', nameZh: '鉝', nameEn: 'Livermorium', atomicMass: '[293]', category: 'unknown', period: 7, group: 16, gridRow: 7, gridCol: 16 },
  { number: 117, symbol: 'Ts', nameZh: '鿬', nameEn: 'Tennessine', atomicMass: '[294]', category: 'unknown', period: 7, group: 17, gridRow: 7, gridCol: 17 },
  { number: 118, symbol: 'Og', nameZh: '鿫', nameEn: 'Oganesson', atomicMass: '[294]', category: 'unknown', period: 7, group: 18, gridRow: 7, gridCol: 18 },
];
