export const ALLERGENS = {
  A: { de: 'Glutenhaltiges Getreide', en: 'Gluten-containing cereals' },
  B: { de: 'Krebstiere', en: 'Crustaceans' },
  C: { de: 'Eier', en: 'Eggs' },
  D: { de: 'Fisch', en: 'Fish' },
  E: { de: 'Erdnüsse', en: 'Peanuts' },
  F: { de: 'Soja', en: 'Soy' },
  G: { de: 'Milch', en: 'Milk' },
  H: { de: 'Schalenfrüchte', en: 'Tree nuts' },
  I: { de: 'Sellerie', en: 'Celery' },
  J: { de: 'Senf', en: 'Mustard' },
  K: { de: 'Sesamsamen', en: 'Sesame seeds' },
  L: { de: 'Lupine', en: 'Lupin' },
  M: { de: 'Schwefeldioxid und Sulfit', en: 'Sulphur dioxide & sulphites' },
  N: { de: 'Weichtiere', en: 'Molluscs' },
}

export const ADDITIVES = {
  1:  { de: 'Mit Konservierungsstoffen', en: 'Contains preservatives' },
  2:  { de: 'Mit Farbstoff', en: 'Contains coloring agents' },
  3:  { de: 'Mit Antioxidationsmitteln', en: 'Contains antioxidants' },
  4:  { de: 'Mit Süßungsmittel Saccharin', en: 'Sweetener: Saccharin' },
  5:  { de: 'Mit Süßungsmittel Cyclamat', en: 'Sweetener: Cyclamate' },
  6:  { de: 'Mit Süßungsmittel Aspartam', en: 'Sweetener: Aspartame (contains phenylalanine)' },
  7:  { de: 'Mit Süßungsmittel Acesulfam', en: 'Sweetener: Acesulfame' },
  8:  { de: 'Mit Phosphat', en: 'Contains phosphate' },
  9:  { de: 'Geschwefelt', en: 'Sulphured' },
  10: { de: 'Chininhaltig', en: 'Contains quinine' },
  11: { de: 'Koffeinhaltig', en: 'Contains caffeine' },
  12: { de: 'Mit Geschmacksverstärker', en: 'Contains flavor enhancers' },
  13: { de: 'Geschwärzt', en: 'Blackened' },
  14: { de: 'Gewachst', en: 'Waxed' },
  15: { de: 'Gentechnisch verändert', en: 'Genetically modified' },
}

const it = (de, en, price, al = [], ad = [], o = {}) => ({ de, en, price, allergens: al, additives: ad, ...o })

export const FOOD = [
  {
    key: 'appetizers', de: 'Vorspeisen', en: 'Appetizers',
    items: [
      it('Jeon mit Meeresfrüchten', 'Jeon with Seafood', '7,50 €', ['A','B','N'], [], { code:'V1', descDe:'Herzhafter Pfannkuchen mit Gemüse & Meeresfrüchten', descEn:'Savory pancake with vegetables & seafood' }),
      it('Jeon vegetarisch', 'Jeon Vegetarian', '6,90 €', ['A'], [], { code:'V2', descDe:'Herzhafter Pfannkuchen mit Gemüse', descEn:'Savory pancake with vegetables', veg:true }),
      it('Mandu-Suppe', 'Mandu Soup', '6,90 €', ['A','F','K'], [], { code:'V3' }),
      it('Edamame', 'Edamame', '4,90 €', ['F'], [], { code:'V4', descDe:'Gekochte & gesalzene Bohnen', descEn:'Salted and cooked soybeans', veg:true }),
      it('Frittierte Shrimps', 'Fried Shrimps', '6,90 €', [], [], { code:'V7' }),
    ],
  },
  {
    key: 'sides', de: 'Beilagen', en: 'Side dishes',
    items: [
      it('Kimchi', 'Kimchi', '2,90 €', ['D'], [], { code:'B1', descDe:'Scharf eingelegter Chinakohl', descEn:'Spicy pickled Chinese cabbage', veg:true }),
      it('Danmuji', 'Danmuji', '2,50 €', [], [2], { code:'B2', descDe:'Eingelegter Rettich', descEn:'Pickled radish', veg:true }),
      it('Wakame mit Gurke', 'Wakame with Cucumber', '2,90 €', ['A','K','M'], [], { code:'B3', descDe:'Seealgen-Salat mit Gurke', descEn:'Seaweed salad with cucumber', veg:true }),
      it('Eingelegter Ingwer', 'Pickled Ginger', '2,50 €', [], [], { code:'B4', veg:true }),
      it('Portion Reis', 'Rice', '2,50 €', [], [], { code:'B5', veg:true }),
    ],
  },
  {
    key: 'bibimbap', de: 'Bibimbap', en: 'Bibimbap',
    descDe: 'Reis mit Gemüse, Ei und koreanischer Chili-Paste · mit Suppe',
    descEn: 'Rice with vegetables, egg & Korean chili paste · with soup',
    items: [
      it('Mit Rindfleisch', 'With Beef', '16,90 €', ['C','F'], [], { code:'K1' }),
      it('Mit Meeresfrüchten', 'With Seafood', '16,90 €', ['C','F','N'], [], { code:'K2' }),
      it('Vegetarisch', 'Vegetarian', '15,90 €', ['C'], [], { code:'K3', veg:true }),
    ],
  },
  {
    key: 'japchae', de: 'Japchae', en: 'Japchae',
    descDe: 'Warmer Glasnudelsalat mit Gemüse · auch als Vorspeise',
    descEn: 'Warm glass noodle salad · also as appetizer',
    items: [
      it('Mit Rindfleisch', 'With Beef', '13,90 / 8,50 €', ['F','K'], [], { code:'K4', portions:true }),
      it('Vegetarisch', 'Vegetarian', '12,90 / 7,50 €', ['F','K'], [], { code:'K5', veg:true, portions:true }),
    ],
  },
  {
    key: 'ramyon', de: 'Ramyon', en: 'Ramyon',
    descDe: 'Weizennudeln in pikanter Fleisch- oder Gemüsebrühe',
    descEn: 'Noodles in spicy meat or vegetable broth',
    items: [
      it('Klassisch', 'Classic', '8,90 €', [], [12], { code:'K6' }),
      it('Mit Käse', 'With Cheese', '9,50 €', ['A','G'], [12], { code:'K7' }),
      it('Mit Ei', 'With Egg', '9,50 €', ['A','C'], [12], { code:'K8' }),
      it('Mit Shrimps', 'With Shrimps', '12,90 €', ['A','N'], [12], { code:'K9' }),
    ],
  },
  {
    key: 'udon', de: 'Udon', en: 'Udon',
    descDe: 'Dicke Weizennudeln in Fischbrühe',
    descEn: 'Thick noodles in fish broth',
    items: [
      it('Klassisch', 'Classic', '9,90 €', ['A','D','F','G'], [], { code:'K10' }),
      it('Mit Surimi & Ei', 'With Surimi & Egg', '10,90 €', ['A','B','C','D','F','G'], [], { code:'K11' }),
      it('Mit Shrimps', 'With Shrimps', '13,90 €', ['A','B','D','F','G'], [], { code:'K12' }),
    ],
  },
  {
    key: 'gimbap', de: 'Gimbap', en: 'Gimbap',
    descDe: 'Koreanisches Sushi · groß oder klein',
    descEn: 'Korean sushi · large or small portion',
    items: [
      it('Gimbap', 'Gimbap', '11,90 / 6,50 €', ['C','F'], [5,10], { code:'K13', descDe:'Rind, Gurke, Rettich, Möhre', descEn:'Beef, cucumber, radish, carrot', portions:true }),
      it('Yachae-Gimbap', 'Yachae-Gimbap', '10,90 / 5,90 €', [], [], { code:'K14', descDe:'Vegetarisch', descEn:'Vegetarian', veg:true, portions:true }),
    ],
  },
  {
    key: 'mandu', de: 'Mandu', en: 'Mandu',
    descDe: 'Gefüllte Teigtaschen · groß oder klein',
    descEn: 'Filled dumplings · large or small portion',
    items: [
      it('Gedämpfte Mandu', 'Steamed Mandu', '11,90 / 6,50 €', ['A','F','K'], [4,8], { code:'K15', descDe:'Mit Schweinefleisch', descEn:'With pork', portions:true }),
      it('Gebratene Mandu', 'Fried Mandu', '11,90 / 6,50 €', ['A','F','K'], [5,10], { code:'K16', descDe:'Mit Schweinefleisch', descEn:'With pork', portions:true }),
      it('Gebratene Mandu', 'Fried Mandu', '10,90 / 5,90 €', ['A','F','K'], [6,12], { code:'K17', descDe:'Vegetarisch', descEn:'Vegetarian', veg:true, portions:true }),
    ],
  },
  {
    key: 'meat', de: 'Fleischgerichte', en: 'Meat dishes',
    descDe: 'Alle Gerichte mit einer Portion Reis',
    descEn: 'All dishes served with rice',
    items: [
      it('Rindfleisch-Bulgogi', 'Beef Bulgogi', '18,90 €', ['F'], [], { code:'K18', descDe:'Sojamariniert · klassisch oder pikant', descEn:'Soy-marinated · classic or spicy' }),
      it('Schweinefleisch-Bulgogi', 'Pork Bulgogi', '16,90 €', ['F'], [], { code:'K19', descDe:'Pikant mariniert · mit Gemüse', descEn:'Spicy-marinated · with vegetables' }),
      it('Hähnchenfleisch-Bulgogi', 'Chicken Bulgogi', '16,90 €', ['F','K'], [], { code:'K20', descDe:'Sehr scharf · mit Gemüse', descEn:'Very spicy · with vegetables' }),
      it('Kimsambok', 'Kimsambok', '17,90 €', ['D','F'], [], { code:'K21', descDe:'Schweinebauch mit Kimchi gebraten', descEn:'Pork belly roasted with Kimchi' }),
    ],
  },
  {
    key: 'seafood', de: 'Seafood', en: 'Seafood',
    descDe: 'Alle Gerichte mit einer Portion Reis',
    descEn: 'All dishes served with rice',
    items: [
      it('Gebratener Tintenfisch', 'Roasted Cuttlefish', '18,90 €', ['F','N'], [], { code:'K22', descDe:'Mit Gemüse', descEn:'With vegetables' }),
      it('Gebratene Garnelen', 'Roasted Shrimps', '20,90 €', ['B','F'], [], { code:'K23', descDe:'Mit Gemüse', descEn:'With vegetables' }),
      it('Happy Family', 'Happy Family', '22,90 €', ['B','F','N'], [], { code:'K24', descDe:'Garnelen, Tintenfisch, Jakobsmuscheln, Schweinebauch in Austernsauce', descEn:'Shrimps, cuttlefish, scallops, pork belly in oyster sauce' }),
    ],
  },
  {
    key: 'sets', de: 'Set Menü', en: 'Set menus',
    items: [
      it('S1', 'S1', '15,90 €', ['A','C','F','K'], [5,10], { code:'S1', descDe:'Gebratene Mandu + Gimbap + Japchae', descEn:'Fried Mandu + Gimbap + Japchae' }),
      it('S2', 'S2', '14,90 €', ['A','F','K'], [6,12], { code:'S2', descDe:'Gebratene Mandu + Gimbap + Japchae (vegetarisch)', descEn:'Fried Mandu + Gimbap + Japchae (vegetarian)', veg:true }),
      it('S3', 'S3', '12,90 €', ['A','F','K'], [5,10,12], { code:'S3', descDe:'Gebratene Mandu + Ramyon', descEn:'Fried Mandu + Ramyon' }),
      it('S4', 'S4', '12,90 €', ['A','F','K'], [6,12], { code:'S4', descDe:'Gebratene Mandu + Ramyon (vegetarisch)', descEn:'Fried Mandu + Ramyon (vegetarian)', veg:true }),
      it('S5', 'S5', '12,90 €', ['A','C','F'], [6,12], { code:'S5', descDe:'Gimbap + Ramyon', descEn:'Gimbap + Ramyon' }),
      it('S6', 'S6', '12,90 €', ['A'], [12], { code:'S6', descDe:'Gimbap + Ramyon (vegetarisch)', descEn:'Gimbap + Ramyon (vegetarian)', veg:true }),
    ],
  },
  {
    key: 'desserts', de: 'Dessert', en: 'Desserts',
    items: [
      it('Gyeongdan', 'Gyeongdan', '4,50 €', ['A','F'], [], { code:'D1', descDe:'Süße Klebreisbällchen', descEn:'Sweet sticky rice balls', veg:true }),
      it('Klebreiskuchen', 'Sticky Rice Cake', '3,90 €', ['A','F'], [], { code:'D2', descDe:'Mit süßer roter Bohnenpaste', descEn:'Filled with sweet red bean paste', veg:true }),
      it('Eis', 'Ice Cream', '3,90 €', ['C'], [], { code:'D3', descDe:'Erdbeer und/oder Schokolade', descEn:'Strawberry and/or chocolate', veg:true }),
      it('Sesambällchen', 'Fried Sesame Balls', '4,50 €', ['A','K'], [], { code:'D4', veg:true }),
      it('Lychee', 'Lychee', '3,90 €', [], [], { code:'D5', veg:true }),
    ],
  },
]

export const DRINKS = [
  {
    key: 'hotdrinks', de: 'Heißgetränke', en: 'Hot drinks',
    items: [
      it('Kaffee', 'Coffee', '2,90 €', [], [11], { code:'G1' }),
      it('Espresso', 'Espresso', '2,90 €', [], [11], { code:'G2' }),
      it('Grüner Tee', 'Green Tea', '2,90 €', [], [], { code:'G3' }),
      it('Naturreis-Tee', 'Brown Rice Tea', '2,90 €', [], [], { code:'G4' }),
      it('Schwarzer Tee', 'Black Tea', '2,90 €', [], [11], { code:'G5' }),
      it('Ingwer-Honig Tee', 'Ginger Honey Tea', '3,90 €', [], [], { code:'G6' }),
      it('Zitrone-Honig Tee', 'Lemon Honey Tea', '3,90 €', [], [], { code:'G7' }),
    ],
  },
  {
    key: 'beer', de: 'Bier', en: 'Beer',
    items: [
      it('Weizen 0,5l', 'Wheat Beer 0.5l', '4,80 €', [], [], { code:'G17' }),
      it('Weizen Alkoholfrei 0,5l', 'Wheat Beer Alcohol-free 0.5l', '4,80 €', [], [], { code:'G18' }),
      it('Pils 0,33l', 'Pils 0.33l', '3,30 €', [], [], { code:'G19' }),
      it('Pils Alkoholfrei 0,33l', 'Pils Alcohol-free 0.33l', '3,30 €', [], [], { code:'G20' }),
      it('Kölsch 0,33l', 'Kölsch 0.33l', '3,30 €', [], [], { code:'G21' }),
      it('Soju 0,36l / 6cl', 'Soju 0.36l / 6cl', '11,90 / 2,90 €', [], [], { code:'G22' }),
      it('Reiswein 0,20l', 'Rice Wine 0.20l', '7,50 €', [], [], { code:'G23' }),
    ],
  },
  {
    key: 'spirits', de: 'Spirituosen', en: 'Spirits',
    items: [
      it('Gin Tonic', 'Gin Tonic', '7,50 €', [], [], { code:'G8' }),
      it('Martini', 'Martini', '7,50 €', [], [], { code:'G9' }),
      it('Ramazotti Amaro 4cl', 'Ramazotti Amaro 4cl', '4,90 €', [], [], { code:'G10' }),
      it('Dornkaat Doppelkorn 4cl', 'Dornkaat Doppelkorn 4cl', '3,90 €', [], [], { code:'G11' }),
      it('Nordhäuser Doppelkorn 4cl', 'Nordhäuser Doppelkorn 4cl', '3,50 €', [], [], { code:'G12' }),
      it('Tequila Sierra Silver 4cl', 'Tequila Sierra Silver 4cl', '4,90 €', [], [], { code:'G13' }),
      it('Vodka Smirnoff 4cl', 'Vodka Smirnoff 4cl', '4,90 €', [], [], { code:'G14' }),
      it('Johnnie Walker Scotch 4cl', 'Johnnie Walker Scotch 4cl', '4,90 / 8,50 €', [], [], { code:'G15', descDe:'Red Label / Black Label', descEn:'Red Label / Black Label' }),
      it('Bushmills Irish Single Malt 4cl', 'Bushmills Irish Single Malt 4cl', '7,50 €', [], [], { code:'G16' }),
    ],
  },
  {
    key: 'soft', de: 'Softdrinks', en: 'Soft drinks',
    items: [
      it('Cola Fritz 0,33l', 'Cola Fritz 0.33l', '3,30 €', [], [2,3,11], { code:'G24' }),
      it('Cola Zuckerfrei Fritz 0,33l', 'Cola Sugar-free Fritz 0.33l', '3,30 €', [], [2,3], { code:'G25' }),
      it('Orangenlimo Fritz 0,33l', 'Orangeade Fritz 0.33l', '3,30 €', [], [2,3], { code:'G26' }),
      it('Zitronenlimo Fritz 0,33l', 'Lemonade Fritz 0.33l', '3,30 €', [], [], { code:'G27' }),
      it('Bio Apfelschorle Fritz 0,33l', 'Bio Apple Spritzer Fritz 0.33l', '3,30 €', [], [], { code:'G28' }),
      it('Rhabarberschorle Fritz 0,33l', 'Rhubarb Spritzer Fritz 0.33l', '3,30 €', [], [], { code:'G29' }),
      it('Tonic Water Schweppes 0,20l', 'Tonic Water Schweppes 0.20l', '3,30 €', [], [], { code:'G33' }),
      it('Ginger Ale Schweppes 0,20l', 'Ginger Ale Schweppes 0.20l', '3,30 €', [], [2,10], { code:'G34' }),
      it('Bitter Lemon Schweppes 0,20l', 'Bitter Lemon Schweppes 0.20l', '3,30 €', [], [1,2,3,10], { code:'G35' }),
    ],
  },
  {
    key: 'juices', de: 'Säfte', en: 'Juices',
    items: [
      it('Apfelsaft Vaihinger 0,20l', 'Apple Juice Vaihinger 0.20l', '3,30 €', [], [], { code:'G30' }),
      it('Orangensaft Vaihinger 0,20l', 'Orange Juice Vaihinger 0.20l', '3,30 €', [], [], { code:'G31' }),
      it('Tomatensaft Vaihinger 0,20l', 'Tomato Juice Vaihinger 0.20l', '3,30 €', [], [], { code:'G32' }),
    ],
  },
  {
    key: 'water', de: 'Wasser', en: 'Water',
    items: [
      it('Selters Exclusive 0,25l', 'Selters Sparkling 0.25l', '2,90 €', [], [], { code:'G36', descDe:'Mit Kohlensäure', descEn:'Sparkling' }),
      it('Selters Exclusive 0,75l', 'Selters Sparkling 0.75l', '6,90 €', [], [], { code:'G37', descDe:'Mit Kohlensäure', descEn:'Sparkling' }),
      it('Selters Naturelle 0,25l', 'Selters Still 0.25l', '2,90 €', [], [], { code:'G38', descDe:'Still', descEn:'Still' }),
      it('Selters Naturelle 0,75l', 'Selters Still 0.75l', '6,90 €', [], [], { code:'G39', descDe:'Still', descEn:'Still' }),
    ],
  },
]

export const COCKTAILS = [
  {
    key: 'gin', de: 'Mit Gin', en: 'With Gin',
    items: [
      it('Gin Tonic', 'Gin Tonic', '7,50 €', [], [], { code:'C1', descDe:'Tonic Water, Zitronenscheibe', descEn:'Tonic water, lemon wheel' }),
      it('Martini', 'Martini', '7,50 €', [], [], { code:'C2', descDe:'Dry Martini, Olive', descEn:'Dry martini, olive' }),
      it('Negroni', 'Negroni', '7,50 €', [], [], { code:'C3', descDe:'Campari, Vermouth Rosso, Orangenschale', descEn:'Campari, vermouth rosso, orange peel' }),
      it('Tom Collins', 'Tom Collins', '7,50 €', [], [], { code:'C4', descDe:'Zitronensaft, Zucker, Club Soda', descEn:'Lemon juice, sugar, club soda' }),
    ],
  },
  {
    key: 'rum', de: 'Mit Rum', en: 'With Rum',
    items: [
      it('Daiquiri', 'Daiquiri', '7,50 €', [], [], { code:'C5', descDe:'Limettensaft, Zucker', descEn:'Lime juice, sugar' }),
      it('Mojito', 'Mojito', '8,00 €', [], [], { code:'C6', descDe:'Limette, Zucker, Club Soda, Minze', descEn:'Lime, sugar, club soda, mint' }),
      it('Rum and Coke', 'Rum and Coke', '7,50 €', [], [], { code:'C7', descDe:'Cola, Limette', descEn:'Coke, lime' }),
    ],
  },
  {
    key: 'tequila', de: 'Mit Tequila', en: 'With Tequila',
    items: [
      it('Margarita', 'Margarita', '7,50 €', [], [], { code:'C8', descDe:'Cointreau, Limettensaft', descEn:'Cointreau, lime juice' }),
      it('Tequila Sunrise', 'Tequila Sunrise', '7,50 €', [], [], { code:'C9', descDe:'Orangensaft, Grenadine', descEn:'Orange juice, grenadine' }),
    ],
  },
  {
    key: 'vodka', de: 'Mit Vodka', en: 'With Vodka',
    items: [
      it('Black Russian', 'Black Russian', '7,50 €', [], [], { code:'C10', descDe:'Kaffeelikör', descEn:'Coffee liqueur' }),
      it('Blue Lagoon', 'Blue Lagoon', '7,50 €', [], [], { code:'C11', descDe:'Blue Curaçao, Zitronensaft, Club Soda', descEn:'Blue Curaçao, lemon juice, club soda' }),
      it('Cosmopolitan', 'Cosmopolitan', '7,50 €', [], [], { code:'C12', descDe:'Cointreau, Limettensaft, Cranberry', descEn:'Cointreau, lime juice, cranberry' }),
      it('Vodka Martini', 'Vodka Martini', '7,50 €', [], [], { code:'C13', descDe:'Dry Martini, Olive', descEn:'Dry martini, olive' }),
      it('Screwdriver', 'Screwdriver', '7,00 €', [], [], { code:'C14', descDe:'Orangensaft', descEn:'Orange juice' }),
      it('Sex on the Beach', 'Sex on the Beach', '7,50 €', [], [], { code:'C15', descDe:'Pfirsichlikör, Orangensaft, Cranberry', descEn:'Peach liqueur, orange juice, cranberry' }),
      it('White Russian', 'White Russian', '7,50 €', [], [], { code:'C16', descDe:'Kaffeelikör, Sahne', descEn:'Coffee liqueur, cream' }),
    ],
  },
  {
    key: 'whiskey', de: 'Mit Whiskey', en: 'With Whiskey',
    items: [
      it('Boulevardier', 'Boulevardier', '7,50 €', [], [], { code:'C17', descDe:'Bourbon/Rye, Campari, Sweet Vermouth', descEn:'Bourbon/rye, Campari, sweet vermouth' }),
      it('Jack and Coke', 'Jack and Coke', '7,50 €', [], [], { code:'C18', descDe:"Jack Daniel's, Cola", descEn:"Jack Daniel's, Coke" }),
      it('Manhattan', 'Manhattan', '7,50 €', [], [], { code:'C19', descDe:'Bourbon/Rye, Vermouth Rosso, Bitters', descEn:'Bourbon/rye, vermouth rosso, Angostura bitters' }),
      it('Mint Julep', 'Mint Julep', '7,50 €', [], [], { code:'C20', descDe:'Bourbon/Rye, Zucker, Minze', descEn:'Bourbon/rye, sugar, mint' }),
      it('Old Fashioned', 'Old Fashioned', '7,50 €', [], [], { code:'C21', descDe:'Bourbon/Rye, Zucker, Bitters', descEn:'Bourbon/rye, sugar, Angostura bitters' }),
      it('Sazerac', 'Sazerac', '7,50 €', [], [], { code:'C22', descDe:'Rye Whiskey, Zucker, Bitters', descEn:'Rye whiskey, sugar, Angostura bitters' }),
    ],
  },
]

export const WINE = [
  {
    key: 'prosecco', de: 'Prosecco', en: 'Prosecco',
    items: [
      it("Dr. Koehler Sparkling Cuvée", "Dr. Koehler Sparkling Cuvée", '24,00 / 3,50 €', [], [13], { code:'W1', descDe:'Rheinhessen 2021 · 0,75l / 0,10l', descEn:'Rheinhessen 2021 · 0.75l / 0.10l' }),
    ],
  },
  {
    key: 'white', de: 'Weißwein', en: 'White Wine',
    items: [
      it('Grauburgunder Kabinett Trocken', 'Grauburgunder Kabinett Trocken', '28,00 / 7,90 €', [], [13], { code:'W2', descDe:'Geiger & Söhne · Franken 2021 · 0,75l / 0,18l', descEn:'Geiger & Söhne · Franken 2021 · 0.75l / 0.18l' }),
      it('Briedeler Riesling QbA Feinherb', 'Briedeler Riesling QbA Feinherb', '28,00 / 7,90 €', [], [13], { code:'W3', descDe:'Weingut Walter · Mosel 2021 · 0,75l / 0,18l', descEn:'Weingut Walter · Mosel 2021 · 0.75l / 0.18l' }),
      it('Viñas del Vero Chardonnay', 'Viñas del Vero Chardonnay', '28,00 / 7,90 €', [], [13], { code:'W4', descDe:'Somontano 2021 · 0,75l / 0,18l', descEn:'Somontano 2021 · 0.75l / 0.18l' }),
      it('Montes Reserva Sauvignon Blanc', 'Montes Reserva Sauvignon Blanc', '32,00 / 8,70 €', [], [13], { code:'W5', descDe:'Chile 2021 · 0,75l / 0,18l', descEn:'Chile 2021 · 0.75l / 0.18l' }),
    ],
  },
  {
    key: 'red', de: 'Rotwein', en: 'Red Wine',
    items: [
      it('Montes Reserva Merlot', 'Montes Reserva Merlot', '33,00 / 8,70 €', [], [13], { code:'W6', descDe:'Colchagua 2021 · 0,75l / 0,20l', descEn:'Colchagua 2021 · 0.75l / 0.20l' }),
      it('Banrock Station Shiraz', 'Banrock Station Shiraz', '28,00 / 7,50 €', [], [13], { code:'W7', descDe:'South Australia 2020 · 0,75l / 0,20l', descEn:'South Australia 2020 · 0.75l / 0.20l' }),
      it('Corbières Grand Terroir', 'Corbières Grand Terroir', '35,00 / 8,90 €', [], [13], { code:'W8', descDe:'Gerard Bertrand · Südfrankreich 2019 · 0,75l / 0,20l', descEn:'Gerard Bertrand · S. France 2019 · 0.75l / 0.20l' }),
      it('Beronia Crianza', 'Beronia Crianza', '33,00 / 8,90 €', [], [13], { code:'W9', descDe:'Bodegas Beronia · Rioja 2018 · 0,75l / 0,20l', descEn:'Bodegas Beronia · Rioja 2018 · 0.75l / 0.20l' }),
    ],
  },
  {
    key: 'rose', de: 'Rosé', en: 'Rosé',
    items: [
      it('Les Fumées Blanches Rosé', 'Les Fumées Blanches Rosé', '33,00 / 8,70 €', [], [13], { code:'W10', descDe:'François Luton · Südfrankreich 2021 · 0,75l / 0,18l', descEn:'François Luton · S. France 2021 · 0.75l / 0.18l' }),
    ],
  },
]

export const LUNCH = [
  it('Bibimbap Rind', 'Bibimbap Beef', '14,50 €', ['C'], [], { code:'M1', descDe:'Mit Misosuppe', descEn:'With miso soup' }),
  it('Bibimbap vegetarisch', 'Bibimbap Vegetarian', '13,50 €', ['C'], [], { code:'M2', descDe:'Mit Misosuppe', descEn:'With miso soup', veg:true }),
  it('Mandu mit Schweinefleisch', 'Mandu with Pork', '10,00 / 5,50 €', ['A','F','K'], [5,10], { code:'M3', portions:true }),
  it('Mandu vegetarisch', 'Mandu Vegetarian', '9,00 / 5,00 €', ['A','F','K'], [6,12], { code:'M4', veg:true, portions:true }),
  it('Bulgogi Rind', 'Bulgogi Beef', '16,00 €', ['F'], [], { code:'M5' }),
  it('Bulgogi Schwein', 'Bulgogi Pork', '14,50 €', ['F'], [], { code:'M6' }),
  it('Bulgogi Hähnchen', 'Bulgogi Chicken', '14,50 €', ['F','K'], [], { code:'M7' }),
  it('Ramyon', 'Ramyon', '7,50 €', ['A'], [12], { code:'M8' }),
  it('Ramyon mit Käse', 'Ramyon with Cheese', '8,50 €', ['A','G'], [12], { code:'M9' }),
  it('Ramyon vegetarisch', 'Ramyon Vegetarian', '7,50 €', ['A'], [12], { code:'M10', veg:true }),
  it('Ramyon vegetarisch mit Käse', 'Ramyon Vegetarian with Cheese', '8,50 €', ['A','G'], [12], { code:'M11', veg:true }),
  it('Udon', 'Udon', '8,50 €', ['A','D','F','G'], [], { code:'M12' }),
  it('Japchae Rind', 'Japchae Beef', '12,90 / 7,50 €', ['F','K'], [], { code:'M13', portions:true }),
  it('Japchae vegetarisch', 'Japchae Vegetarian', '11,90 / 7,00 €', ['F','K'], [], { code:'M14', veg:true, portions:true }),
]

export const SIDES = [
  it('Kimchi', 'Kimchi', '2,90 €', ['D'], [], { code:'B1', descDe:'Scharf eingelegter Chinakohl', descEn:'Spicy pickled Chinese cabbage', veg:true }),
  it('Danmuji', 'Danmuji', '2,50 €', [], [2], { code:'B2', descDe:'Eingelegter Rettich', descEn:'Pickled radish', veg:true }),
  it('Wakame mit Gurke', 'Wakame with Cucumber', '2,90 €', ['A','K','M'], [], { code:'B3', descDe:'Seealgen-Salat', descEn:'Seaweed salad with cucumber', veg:true }),
  it('Eingelegter Ingwer', 'Pickled Ginger', '2,50 €', [], [], { code:'B4', veg:true }),
  it('Portion Reis', 'Rice', '2,50 €', [], [], { code:'B5', veg:true }),
]
