// ============================================================
// European Wine Data - Comprehensive Wine Region Database
// ============================================================

const WINE_DATA = {
  // ============================================================
  // FRANCE
  // ============================================================
  france: {
    name: "France",
    description: "The world's most celebrated wine country, France sets the standard for winemaking with its appellation system, terroir-driven philosophy, and centuries of tradition. From the prestigious châteaux of Bordeaux to the sun-drenched vineyards of Provence, France offers unparalleled diversity.",
    regions: {
      bordeaux: {
        name: "Bordeaux",
        description: "The world's most famous wine region, known for its prestigious classified growths and blended wines. Left Bank favors Cabernet Sauvignon, Right Bank favors Merlot.",
        grapes: ["Cabernet Sauvignon", "Merlot", "Cabernet Franc", "Petit Verdot", "Malbec", "Sauvignon Blanc", "Sémillon", "Muscadelle"],
        appellations: [
          {
            name: "Médoc / Haut-Médoc",
            type: "red",
            grapes: ["Cabernet Sauvignon", "Merlot", "Cabernet Franc"],
            scores: { body: 4, tannins: 4, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 4 },
            price: "premium",
            description: "Structured, age-worthy reds dominated by Cabernet Sauvignon. Home to famous communes like Pauillac, Margaux, and Saint-Julien.",
            pairings: ["Lamb", "Beef", "Hard cheeses"]
          },
          {
            name: "Saint-Émilion",
            type: "red",
            grapes: ["Merlot", "Cabernet Franc"],
            scores: { body: 4, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 4 },
            price: "premium",
            description: "Merlot-dominated blends with velvety texture and plush fruit character. Limestone and clay soils add minerality.",
            pairings: ["Roast duck", "Truffle dishes", "Aged cheeses"]
          },
          {
            name: "Pomerol",
            type: "red",
            grapes: ["Merlot", "Cabernet Franc"],
            scores: { body: 4, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 5 },
            price: "luxury",
            description: "Tiny appellation producing some of the most expensive wines in the world. Rich, opulent Merlot-based wines with silky tannins.",
            pairings: ["Filet mignon", "Foie gras", "Black truffle"]
          },
          {
            name: "Pessac-Léognan",
            type: "red",
            grapes: ["Cabernet Sauvignon", "Merlot"],
            scores: { body: 4, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 4 },
            price: "premium",
            description: "Gravelly soils produce elegant, smoky reds and outstanding dry whites. Home to Château Haut-Brion.",
            pairings: ["Grilled meats", "Mushroom dishes"]
          },
          {
            name: "Sauternes",
            type: "white",
            grapes: ["Sémillon", "Sauvignon Blanc", "Muscadelle"],
            scores: { body: 4, tannins: 1, acidity: 4, sweetness: 5, fruitiness: 5, alcohol: 3, complexity: 5 },
            price: "premium",
            description: "World's greatest sweet wines made from botrytis-affected grapes. Golden, honeyed, with extraordinary longevity.",
            pairings: ["Foie gras", "Blue cheese", "Desserts"]
          },
          {
            name: "Entre-Deux-Mers",
            type: "white",
            grapes: ["Sauvignon Blanc", "Sémillon"],
            scores: { body: 2, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 2 },
            price: "budget",
            description: "Fresh, crisp dry whites offering excellent value. Perfect everyday drinking wine.",
            pairings: ["Seafood", "Salads", "Light appetizers"]
          }
        ]
      },
      burgundy: {
        name: "Burgundy (Bourgogne)",
        description: "The spiritual home of Pinot Noir and Chardonnay. Burgundy's complex classification system reflects an obsessive focus on terroir, where individual vineyard plots (climats) produce distinctly different wines.",
        grapes: ["Pinot Noir", "Chardonnay", "Gamay", "Aligoté"],
        appellations: [
          {
            name: "Chablis",
            type: "white",
            grapes: ["Chardonnay"],
            scores: { body: 2, tannins: 1, acidity: 5, sweetness: 1, fruitiness: 2, alcohol: 2, complexity: 3 },
            price: "value",
            description: "Steely, mineral-driven Chardonnay from Kimmeridgian limestone soils. Unoaked or lightly oaked, with flinty freshness.",
            pairings: ["Oysters", "Sushi", "Grilled fish"]
          },
          {
            name: "Côte de Nuits (Village & Premier Cru)",
            type: "red",
            grapes: ["Pinot Noir"],
            scores: { body: 3, tannins: 3, acidity: 4, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 4 },
            price: "premium",
            description: "Home to Gevrey-Chambertin, Vosne-Romanée, and other legendary villages. Silky Pinot Noir with remarkable depth.",
            pairings: ["Duck", "Game birds", "Mushrooms"]
          },
          {
            name: "Côte de Nuits Grand Cru",
            type: "red",
            grapes: ["Pinot Noir"],
            scores: { body: 3, tannins: 3, acidity: 4, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 5 },
            price: "luxury",
            description: "The pinnacle of Pinot Noir: Romanée-Conti, Chambertin, Musigny. Transcendent wines of extraordinary finesse.",
            pairings: ["Fine game", "Truffle", "Aged Comté"]
          },
          {
            name: "Côte de Beaune (White)",
            type: "white",
            grapes: ["Chardonnay"],
            scores: { body: 3, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 4 },
            price: "premium",
            description: "Meursault, Puligny-Montrachet, Chassagne-Montrachet — world's finest white Burgundies with hazelnut and citrus notes.",
            pairings: ["Lobster", "Cream sauces", "Poultry"]
          },
          {
            name: "Beaujolais Cru",
            type: "red",
            grapes: ["Gamay"],
            scores: { body: 2, tannins: 2, acidity: 4, sweetness: 1, fruitiness: 5, alcohol: 2, complexity: 3 },
            price: "value",
            description: "Ten cru villages (Morgon, Fleurie, Moulin-à-Vent, etc.) producing serious, age-worthy Gamay with character.",
            pairings: ["Charcuterie", "Roast chicken", "Bistro fare"]
          },
          {
            name: "Bourgogne (Regional)",
            type: "red",
            grapes: ["Pinot Noir"],
            scores: { body: 2, tannins: 2, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 2 },
            price: "value",
            description: "Entry-level Burgundy offering accessible Pinot Noir character. Cherry, earth, and gentle spice.",
            pairings: ["Salmon", "Pork", "Soft cheeses"]
          }
        ]
      },
      rhone: {
        name: "Rhône Valley",
        description: "Divided into Northern and Southern sections with dramatically different styles. Northern Rhône is home to Syrah; Southern Rhône specializes in Grenache-based blends.",
        grapes: ["Syrah", "Grenache", "Mourvèdre", "Viognier", "Marsanne", "Roussanne", "Cinsault"],
        appellations: [
          {
            name: "Côte-Rôtie",
            type: "red",
            grapes: ["Syrah", "Viognier"],
            scores: { body: 4, tannins: 4, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 5 },
            price: "luxury",
            description: "Steep, terraced hillsides producing perfumed, elegant Syrah. Sometimes co-fermented with a touch of Viognier for aromatic lift.",
            pairings: ["Venison", "Lamb", "Rich stews"]
          },
          {
            name: "Hermitage",
            type: "red",
            grapes: ["Syrah"],
            scores: { body: 5, tannins: 5, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 4, complexity: 5 },
            price: "luxury",
            description: "Monumental, long-lived Syrah from the famous Hermitage hill. Dark, powerful, with leather, smoke, and black fruit.",
            pairings: ["Braised meats", "Game", "Strong cheeses"]
          },
          {
            name: "Châteauneuf-du-Pape",
            type: "red",
            grapes: ["Grenache", "Syrah", "Mourvèdre"],
            scores: { body: 5, tannins: 3, acidity: 2, sweetness: 1, fruitiness: 4, alcohol: 5, complexity: 4 },
            price: "premium",
            description: "Up to 13 grape varieties permitted. Rich, heady wines from galets roulés (large round stones) that retain daytime heat.",
            pairings: ["Grilled meats", "Provençal cuisine", "Hearty stews"]
          },
          {
            name: "Condrieu",
            type: "white",
            grapes: ["Viognier"],
            scores: { body: 4, tannins: 1, acidity: 2, sweetness: 2, fruitiness: 5, alcohol: 3, complexity: 3 },
            price: "premium",
            description: "Luscious, aromatic Viognier with peach, apricot, and floral notes. Rich and exotic.",
            pairings: ["Spicy Asian cuisine", "Lobster", "Creamy dishes"]
          },
          {
            name: "Côtes du Rhône",
            type: "red",
            grapes: ["Grenache", "Syrah", "Mourvèdre"],
            scores: { body: 3, tannins: 2, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 2 },
            price: "budget",
            description: "Reliable, fruit-forward everyday reds. Excellent value from the broader Rhône appellation.",
            pairings: ["Pizza", "Grilled vegetables", "Barbecue"]
          },
          {
            name: "Tavel",
            type: "rosé",
            grapes: ["Grenache", "Cinsault", "Mourvèdre"],
            scores: { body: 3, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 2 },
            price: "value",
            description: "France's most famous rosé appellation. Full-bodied, dry rosé that can age. Deep salmon-pink color.",
            pairings: ["Provençal dishes", "Grilled fish", "Mediterranean cuisine"]
          }
        ]
      },
      champagne: {
        name: "Champagne",
        description: "The world's most prestigious sparkling wine region. Only sparkling wines from this northern French region may legally be called Champagne. Cool climate and chalky soils create wines of incomparable finesse.",
        grapes: ["Chardonnay", "Pinot Noir", "Pinot Meunier"],
        appellations: [
          {
            name: "Champagne Brut (Non-Vintage)",
            type: "sparkling",
            grapes: ["Chardonnay", "Pinot Noir", "Pinot Meunier"],
            scores: { body: 2, tannins: 1, acidity: 5, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 3 },
            price: "premium",
            description: "The house style blend from multiple vintages. Toasty, biscuity, with fine persistent bubbles.",
            pairings: ["Appetizers", "Seafood", "Celebrations"]
          },
          {
            name: "Champagne Vintage / Prestige Cuvée",
            type: "sparkling",
            grapes: ["Chardonnay", "Pinot Noir"],
            scores: { body: 3, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 5 },
            price: "luxury",
            description: "The finest expression: Dom Pérignon, Krug, Cristal. Only made in exceptional years. Extraordinary depth and elegance.",
            pairings: ["Fine dining", "Caviar", "Aged Parmesan"]
          },
          {
            name: "Blanc de Blancs",
            type: "sparkling",
            grapes: ["Chardonnay"],
            scores: { body: 2, tannins: 1, acidity: 5, sweetness: 1, fruitiness: 2, alcohol: 2, complexity: 4 },
            price: "premium",
            description: "100% Chardonnay Champagne. Elegant, crisp, mineral-driven with citrus and chalk notes.",
            pairings: ["Oysters", "Sashimi", "Light appetizers"]
          },
          {
            name: "Champagne Rosé",
            type: "sparkling",
            grapes: ["Pinot Noir", "Chardonnay"],
            scores: { body: 2, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 4, alcohol: 2, complexity: 3 },
            price: "premium",
            description: "Pink Champagne with red berry character. Made by blending or brief skin contact. Festive and versatile.",
            pairings: ["Salmon", "Berry desserts", "Brunch"]
          }
        ]
      },
      loire: {
        name: "Loire Valley",
        description: "France's garden, stretching along the Loire River. Known for crisp Sauvignon Blanc, elegant Chenin Blanc, and light Cabernet Franc. Extremely versatile region.",
        grapes: ["Sauvignon Blanc", "Chenin Blanc", "Cabernet Franc", "Melon de Bourgogne", "Muscadet"],
        appellations: [
          {
            name: "Sancerre",
            type: "white",
            grapes: ["Sauvignon Blanc"],
            scores: { body: 2, tannins: 1, acidity: 5, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 3 },
            price: "value",
            description: "Benchmark Sauvignon Blanc with flinty minerality, gooseberry, and citrus. Clean, precise, and refreshing.",
            pairings: ["Goat cheese", "Asparagus", "Shellfish"]
          },
          {
            name: "Vouvray",
            type: "white",
            grapes: ["Chenin Blanc"],
            scores: { body: 3, tannins: 1, acidity: 4, sweetness: 3, fruitiness: 4, alcohol: 2, complexity: 4 },
            price: "value",
            description: "Chenin Blanc in styles from bone-dry to lusciously sweet. Honeyed, with quince and lanolin notes. Ages beautifully.",
            pairings: ["Pork", "Thai cuisine", "Apple tart"]
          },
          {
            name: "Chinon",
            type: "red",
            grapes: ["Cabernet Franc"],
            scores: { body: 3, tannins: 3, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 3 },
            price: "value",
            description: "Elegant, aromatic Cabernet Franc with raspberry, violet, and graphite pencil notes. Slightly herbaceous.",
            pairings: ["Rillettes", "Roast pork", "Goat cheese"]
          },
          {
            name: "Muscadet",
            type: "white",
            grapes: ["Melon de Bourgogne"],
            scores: { body: 1, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 2, alcohol: 2, complexity: 2 },
            price: "budget",
            description: "Light, briny, and mineral. Sur lie aging adds texture and yeasty complexity. The ultimate oyster wine.",
            pairings: ["Oysters", "Mussels", "Fried fish"]
          }
        ]
      },
      alsace: {
        name: "Alsace",
        description: "Nestled between the Vosges mountains and the Rhine, Alsace produces aromatic whites in a Germanic style. Wines are labeled by grape variety, unusual for France.",
        grapes: ["Riesling", "Gewürztraminer", "Pinot Gris", "Muscat", "Pinot Blanc"],
        appellations: [
          {
            name: "Alsace Grand Cru Riesling",
            type: "white",
            grapes: ["Riesling"],
            scores: { body: 2, tannins: 1, acidity: 5, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 4 },
            price: "premium",
            description: "Bone-dry, laser-focused Riesling from 51 classified Grand Cru vineyards. Petrol, lime, and slate minerality.",
            pairings: ["Choucroute", "Smoked fish", "Asian cuisine"]
          },
          {
            name: "Gewürztraminer",
            type: "white",
            grapes: ["Gewürztraminer"],
            scores: { body: 4, tannins: 1, acidity: 2, sweetness: 3, fruitiness: 5, alcohol: 3, complexity: 3 },
            price: "value",
            description: "Intensely aromatic: lychee, rose petal, and ginger. Rich and exotic, ranging from dry to sweet styles.",
            pairings: ["Spicy food", "Foie gras", "Munster cheese"]
          },
          {
            name: "Vendange Tardive / SGN",
            type: "white",
            grapes: ["Riesling", "Gewürztraminer", "Pinot Gris"],
            scores: { body: 4, tannins: 1, acidity: 4, sweetness: 5, fruitiness: 5, alcohol: 3, complexity: 5 },
            price: "premium",
            description: "Late harvest and noble rot dessert wines of extraordinary richness and concentration. Legendary aging potential.",
            pairings: ["Foie gras", "Blue cheese", "Fruit desserts"]
          }
        ]
      },
      provence: {
        name: "Provence",
        description: "Synonymous with rosé wine and the Mediterranean lifestyle. Provence produces 88% rosé, making it the rosé capital of the world.",
        grapes: ["Grenache", "Cinsault", "Mourvèdre", "Syrah", "Rolle (Vermentino)"],
        appellations: [
          {
            name: "Côtes de Provence Rosé",
            type: "rosé",
            grapes: ["Grenache", "Cinsault", "Syrah"],
            scores: { body: 2, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 2 },
            price: "value",
            description: "Pale, elegant, dry rosé with peach, strawberry, and herb notes. The quintessential summer wine.",
            pairings: ["Salads", "Grilled fish", "Mediterranean cuisine"]
          },
          {
            name: "Bandol Rouge",
            type: "red",
            grapes: ["Mourvèdre"],
            scores: { body: 5, tannins: 5, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 4, complexity: 4 },
            price: "premium",
            description: "Powerful, age-worthy reds based on Mourvèdre. Blackberry, leather, and garrigue (wild herbs). Minimum 18 months aging.",
            pairings: ["Lamb", "Game meats", "Provençal stews"]
          }
        ]
      },
      languedoc: {
        name: "Languedoc-Roussillon",
        description: "France's largest wine region by volume, offering incredible value. Once known for bulk wine, now producing exciting wines from old vines and diverse terroirs.",
        grapes: ["Grenache", "Syrah", "Mourvèdre", "Carignan", "Picpoul", "Viognier"],
        appellations: [
          {
            name: "Minervois / Corbières",
            type: "red",
            grapes: ["Syrah", "Grenache", "Carignan"],
            scores: { body: 4, tannins: 3, acidity: 2, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 3 },
            price: "budget",
            description: "Sun-drenched, robust reds with dark fruit, garrigue herbs, and exceptional value.",
            pairings: ["Cassoulet", "Grilled meats", "Hearty stews"]
          },
          {
            name: "Picpoul de Pinet",
            type: "white",
            grapes: ["Picpoul"],
            scores: { body: 2, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 2 },
            price: "budget",
            description: "Crisp, zesty white from the Mediterranean coast. Citrus and saline. Often called the 'Muscadet of the South'.",
            pairings: ["Oysters", "Grilled seafood", "Tapas"]
          }
        ]
      }
    }
  },

  // ============================================================
  // ITALY
  // ============================================================
  italy: {
    name: "Italy",
    description: "Italy rivals France in diversity and prestige, with over 500 native grape varieties and 20 wine regions spanning the entire peninsula. Every region of Italy produces wine, from the alpine north to sun-baked Sicily.",
    regions: {
      piedmont: {
        name: "Piedmont (Piemonte)",
        description: "Northwestern Italy's noble wine region, home to Barolo and Barbaresco. The Langhe hills produce Italy's most age-worthy and revered red wines from the Nebbiolo grape.",
        grapes: ["Nebbiolo", "Barbera", "Dolcetto", "Moscato", "Arneis", "Cortese"],
        appellations: [
          {
            name: "Barolo DOCG",
            type: "red",
            grapes: ["Nebbiolo"],
            scores: { body: 5, tannins: 5, acidity: 5, sweetness: 1, fruitiness: 3, alcohol: 4, complexity: 5 },
            price: "luxury",
            description: "The 'King of Wines' — powerful, tannic, and age-worthy. Tar, roses, cherry, and truffle. Requires years of cellaring to reach its potential.",
            pairings: ["White truffle", "Braised meats", "Aged Parmesan"]
          },
          {
            name: "Barbaresco DOCG",
            type: "red",
            grapes: ["Nebbiolo"],
            scores: { body: 4, tannins: 4, acidity: 5, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 5 },
            price: "premium",
            description: "Barolo's elegant sibling — similar grape but slightly lighter soils produce more approachable, aromatic wines. Violets and cherry.",
            pairings: ["Risotto", "Veal", "Aged cheeses"]
          },
          {
            name: "Barbera d'Asti / d'Alba",
            type: "red",
            grapes: ["Barbera"],
            scores: { body: 3, tannins: 2, acidity: 5, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 3 },
            price: "value",
            description: "Vibrant, juicy reds with bright cherry fruit and racy acidity. Low tannins make them food-friendly and approachable.",
            pairings: ["Pasta with red sauce", "Pizza", "Salumi"]
          },
          {
            name: "Moscato d'Asti DOCG",
            type: "sparkling",
            grapes: ["Moscato"],
            scores: { body: 1, tannins: 1, acidity: 3, sweetness: 4, fruitiness: 5, alcohol: 1, complexity: 1 },
            price: "budget",
            description: "Lightly sparkling (frizzante), low-alcohol, and delightfully sweet. Peach, orange blossom, and grape. Pure joy in a glass.",
            pairings: ["Fruit desserts", "Brunch", "Spicy food"]
          },
          {
            name: "Gavi DOCG",
            type: "white",
            grapes: ["Cortese"],
            scores: { body: 2, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 2, alcohol: 2, complexity: 2 },
            price: "value",
            description: "Crisp, mineral white from the Cortese grape. Lemon, green apple, and almond. Clean and refreshing.",
            pairings: ["Seafood", "Pesto", "Light pasta"]
          }
        ]
      },
      tuscany: {
        name: "Tuscany (Toscana)",
        description: "Italy's most iconic wine region, famous for Sangiovese-based wines. From the rolling hills of Chianti to the bold Super Tuscans, this region blends tradition with innovation.",
        grapes: ["Sangiovese", "Cabernet Sauvignon", "Merlot", "Vernaccia", "Trebbiano"],
        appellations: [
          {
            name: "Brunello di Montalcino DOCG",
            type: "red",
            grapes: ["Sangiovese"],
            scores: { body: 5, tannins: 5, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 4, complexity: 5 },
            price: "luxury",
            description: "100% Sangiovese aged minimum 4 years. Powerful, complex, and age-worthy. Cherry, leather, tobacco, and earth.",
            pairings: ["Bistecca alla fiorentina", "Wild boar", "Aged Pecorino"]
          },
          {
            name: "Chianti Classico DOCG",
            type: "red",
            grapes: ["Sangiovese"],
            scores: { body: 3, tannins: 3, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 3 },
            price: "value",
            description: "The heart of Chianti with the Black Rooster seal. Sour cherry, dried herbs, and earthy undertones. Italy's quintessential food wine.",
            pairings: ["Pasta", "Tomato-based dishes", "Grilled meats"]
          },
          {
            name: "Vino Nobile di Montepulciano DOCG",
            type: "red",
            grapes: ["Sangiovese"],
            scores: { body: 4, tannins: 4, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 4 },
            price: "premium",
            description: "Noble wine from Montepulciano. Structured Sangiovese (called Prugnolo Gentile here) with plum and violet character.",
            pairings: ["Roast meats", "Pasta with ragu", "Hard cheeses"]
          },
          {
            name: "Bolgheri / Super Tuscan",
            type: "red",
            grapes: ["Cabernet Sauvignon", "Merlot", "Sangiovese"],
            scores: { body: 5, tannins: 4, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 4, complexity: 4 },
            price: "luxury",
            description: "Bordeaux-inspired blends that broke Italian wine conventions. Sassicaia, Ornellaia, Tignanello. Rich, polished, and internationally styled.",
            pairings: ["Prime steak", "Rich pasta dishes", "Dark chocolate"]
          },
          {
            name: "Vernaccia di San Gimignano DOCG",
            type: "white",
            grapes: ["Vernaccia"],
            scores: { body: 2, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 2, alcohol: 2, complexity: 2 },
            price: "value",
            description: "Italy's first DOCG white wine. Crisp with almond and citrus notes. From the medieval towers of San Gimignano.",
            pairings: ["Antipasti", "White fish", "Risotto"]
          },
          {
            name: "Vin Santo",
            type: "white",
            grapes: ["Trebbiano", "Sangiovese"],
            scores: { body: 4, tannins: 1, acidity: 3, sweetness: 5, fruitiness: 4, alcohol: 4, complexity: 4 },
            price: "premium",
            description: "Holy wine made from dried grapes. Amber-colored dessert wine with caramel, dried fruit, and nut flavors.",
            pairings: ["Biscotti", "Cantucci", "Blue cheese"]
          }
        ]
      },
      veneto: {
        name: "Veneto",
        description: "Italy's most commercially important wine region, producing everything from Prosecco to Amarone. Volume meets quality in this diverse northeastern region.",
        grapes: ["Corvina", "Rondinella", "Glera", "Garganega", "Pinot Grigio"],
        appellations: [
          {
            name: "Amarone della Valpolicella DOCG",
            type: "red",
            grapes: ["Corvina", "Rondinella"],
            scores: { body: 5, tannins: 4, acidity: 3, sweetness: 2, fruitiness: 5, alcohol: 5, complexity: 5 },
            price: "luxury",
            description: "Made from partially dried (appassimento) grapes. Massively concentrated, rich, with dried fruit, chocolate, and spice. 15-17% alcohol.",
            pairings: ["Osso buco", "Strong cheeses", "Dark chocolate"]
          },
          {
            name: "Valpolicella Ripasso DOC",
            type: "red",
            grapes: ["Corvina", "Rondinella"],
            scores: { body: 4, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 3 },
            price: "value",
            description: "'Baby Amarone' — Valpolicella re-passed over Amarone grape skins for added richness and depth. Outstanding value.",
            pairings: ["Pasta", "Red meat", "Medium-aged cheeses"]
          },
          {
            name: "Prosecco DOC / DOCG",
            type: "sparkling",
            grapes: ["Glera"],
            scores: { body: 1, tannins: 1, acidity: 3, sweetness: 2, fruitiness: 4, alcohol: 2, complexity: 1 },
            price: "budget",
            description: "Italy's beloved sparkling wine. Fresh, fruity, with green apple and pear. Made using the Charmat (tank) method.",
            pairings: ["Aperitivo", "Light appetizers", "Brunch"]
          },
          {
            name: "Soave Classico DOC",
            type: "white",
            grapes: ["Garganega"],
            scores: { body: 2, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 2 },
            price: "budget",
            description: "Elegant white from volcanic soils. Almond, white peach, and saline minerality. Much better than its mass-market reputation.",
            pairings: ["Risotto", "Seafood", "Light pasta"]
          }
        ]
      },
      sicily: {
        name: "Sicily (Sicilia)",
        description: "Italy's largest island and wine region, experiencing a quality revolution. Mount Etna's volcanic soils produce some of Italy's most exciting wines today.",
        grapes: ["Nero d'Avola", "Nerello Mascalese", "Grillo", "Carricante", "Catarratto"],
        appellations: [
          {
            name: "Etna Rosso DOC",
            type: "red",
            grapes: ["Nerello Mascalese"],
            scores: { body: 3, tannins: 3, acidity: 5, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 4 },
            price: "premium",
            description: "The 'Burgundy of Italy' — elegant, volcanic Nerello Mascalese with red fruit, smoke, and mineral depth from Etna's slopes.",
            pairings: ["Grilled swordfish", "Pasta alla Norma", "Aged cheeses"]
          },
          {
            name: "Nero d'Avola (Sicilia DOC)",
            type: "red",
            grapes: ["Nero d'Avola"],
            scores: { body: 4, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 3 },
            price: "value",
            description: "Sicily's signature red grape. Dark, plummy, with black cherry and chocolate. Sun-drenched and generous.",
            pairings: ["Grilled meats", "Eggplant dishes", "Aged Pecorino"]
          },
          {
            name: "Marsala DOC",
            type: "fortified",
            grapes: ["Grillo", "Catarratto"],
            scores: { body: 4, tannins: 1, acidity: 3, sweetness: 4, fruitiness: 3, alcohol: 5, complexity: 4 },
            price: "value",
            description: "Sicily's famous fortified wine. Ranges from dry to sweet. Amber color with caramel, dried fruit, and nutty flavors.",
            pairings: ["Desserts", "Blue cheese", "Cooking"]
          }
        ]
      },
      trentino: {
        name: "Trentino-Alto Adige",
        description: "Italy's northernmost wine region in the Dolomites. Cool alpine climate produces crisp whites and elegant sparkling wines with Austrian/German influence.",
        grapes: ["Pinot Grigio", "Gewürztraminer", "Lagrein", "Schiava", "Chardonnay"],
        appellations: [
          {
            name: "Alto Adige Pinot Grigio DOC",
            type: "white",
            grapes: ["Pinot Grigio"],
            scores: { body: 2, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 2 },
            price: "value",
            description: "Alpine Pinot Grigio with real character — far superior to mass-market versions. Pear, mineral, and wildflower notes.",
            pairings: ["Speck", "Mountain cheeses", "Trout"]
          },
          {
            name: "Trento DOC (Sparkling)",
            type: "sparkling",
            grapes: ["Chardonnay", "Pinot Noir"],
            scores: { body: 2, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 3 },
            price: "value",
            description: "Traditional method sparkling wine rivaling Champagne. Crisp, toasty, with fine bubbles. Ferrari Trento is the famous producer.",
            pairings: ["Aperitivo", "Seafood", "Light dishes"]
          }
        ]
      }
    }
  },

  // ============================================================
  // SPAIN
  // ============================================================
  spain: {
    name: "Spain",
    description: "Spain has more vineyard acreage than any other country on earth. From the structured Tempranillo of Rioja to the refreshing Albariño of Galicia, Spain offers extraordinary diversity and value.",
    regions: {
      rioja: {
        name: "Rioja",
        description: "Spain's most famous wine region, with a classification system based on aging: Crianza, Reserva, and Gran Reserva. Traditional Rioja emphasizes American oak aging; modern styles use French oak.",
        grapes: ["Tempranillo", "Garnacha", "Graciano", "Mazuelo", "Viura"],
        appellations: [
          {
            name: "Rioja Crianza",
            type: "red",
            grapes: ["Tempranillo"],
            scores: { body: 3, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 3 },
            price: "value",
            description: "Minimum 1 year in oak, 1 year in bottle. Cherry, vanilla, and spice. Accessible and food-friendly. Outstanding value.",
            pairings: ["Tapas", "Lamb chops", "Manchego"]
          },
          {
            name: "Rioja Reserva",
            type: "red",
            grapes: ["Tempranillo", "Graciano"],
            scores: { body: 4, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 4 },
            price: "premium",
            description: "Minimum 1 year in oak, 2 years in bottle. More complex with leather, tobacco, and dried fruit developing.",
            pairings: ["Roast lamb", "Serrano ham", "Aged cheeses"]
          },
          {
            name: "Rioja Gran Reserva",
            type: "red",
            grapes: ["Tempranillo", "Graciano", "Mazuelo"],
            scores: { body: 4, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 2, alcohol: 3, complexity: 5 },
            price: "premium",
            description: "Minimum 2 years in oak, 3 years in bottle. Only made in exceptional vintages. Profound complexity with cedar, leather, and dried fruit.",
            pairings: ["Game meats", "Cochinillo", "Special occasions"]
          },
          {
            name: "Rioja Blanco (Aged)",
            type: "white",
            grapes: ["Viura"],
            scores: { body: 3, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 2, alcohol: 2, complexity: 4 },
            price: "value",
            description: "A hidden gem — oak-aged white Rioja with waxy texture, chamomile, and dried fruit. One of Spain's most unique wines.",
            pairings: ["Seafood", "Poultry", "Cream sauces"]
          }
        ]
      },
      ribera: {
        name: "Ribera del Duero",
        description: "High-altitude plateau producing powerful, concentrated Tempranillo (called Tinto Fino here). Extreme temperatures create wines of intense color and flavor.",
        grapes: ["Tempranillo (Tinto Fino)", "Cabernet Sauvignon", "Merlot"],
        appellations: [
          {
            name: "Ribera del Duero Crianza",
            type: "red",
            grapes: ["Tempranillo"],
            scores: { body: 4, tannins: 4, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 3 },
            price: "value",
            description: "More powerful and concentrated than Rioja. Blackberry, dark cherry, coffee, and toasty oak. High altitude adds freshness.",
            pairings: ["Grilled lamb", "Roast meats", "Aged cheeses"]
          },
          {
            name: "Ribera del Duero Reserva / Gran Reserva",
            type: "red",
            grapes: ["Tempranillo"],
            scores: { body: 5, tannins: 5, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 4, complexity: 5 },
            price: "luxury",
            description: "Spain's answer to Bordeaux. Vega Sicilia, Pingus — monumental wines of power and elegance. Dark, complex, and age-worthy.",
            pairings: ["Prime beef", "Lamb", "Special occasions"]
          }
        ]
      },
      priorat: {
        name: "Priorat",
        description: "Catalonia's steep, slate-soiled (llicorella) wine region producing Spain's most concentrated and mineral wines. One of only two DOCa/DOQ regions in Spain.",
        grapes: ["Garnacha", "Cariñena (Carignan)", "Cabernet Sauvignon", "Syrah"],
        appellations: [
          {
            name: "DOQ Priorat",
            type: "red",
            grapes: ["Garnacha", "Cariñena"],
            scores: { body: 5, tannins: 4, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 5, complexity: 5 },
            price: "premium",
            description: "Intense, mineral-driven wines from ancient slate soils. Black fruit, licorice, and slate minerality. Low yields, high concentration.",
            pairings: ["Lamb", "Game meats", "Strong cheeses"]
          },
          {
            name: "Vi de Vila (Village wines)",
            type: "red",
            grapes: ["Garnacha", "Cariñena"],
            scores: { body: 4, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 4, complexity: 4 },
            price: "premium",
            description: "Village-level wines from specific Priorat villages. A Burgundian approach to classification, highlighting terroir differences.",
            pairings: ["Grilled meats", "Catalan cuisine", "Hard cheeses"]
          }
        ]
      },
      galicia: {
        name: "Galicia (Rías Baixas)",
        description: "Spain's green, rainy northwest corner. Atlantic influence creates fresh, aromatic whites that pair perfectly with the region's outstanding seafood.",
        grapes: ["Albariño", "Godello", "Treixadura", "Mencía"],
        appellations: [
          {
            name: "Rías Baixas (Albariño)",
            type: "white",
            grapes: ["Albariño"],
            scores: { body: 2, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 4, alcohol: 2, complexity: 3 },
            price: "value",
            description: "Spain's finest white wine. Peach, apricot, and saline minerality from granite soils near the Atlantic. Vibrant and aromatic.",
            pairings: ["Seafood", "Pulpo a la gallega", "Ceviche"]
          },
          {
            name: "Valdeorras (Godello)",
            type: "white",
            grapes: ["Godello"],
            scores: { body: 3, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 3 },
            price: "value",
            description: "Rescued from near extinction, Godello produces textured whites with stone fruit and herbal complexity. Rising star grape.",
            pairings: ["Grilled fish", "Poultry", "Tapas"]
          }
        ]
      },
      jerez: {
        name: "Jerez (Sherry Triangle)",
        description: "One of the world's most unique and underappreciated wine regions. The solera aging system and flor yeast create wines of astonishing complexity, from bone-dry Fino to rich Pedro Ximénez.",
        grapes: ["Palomino", "Pedro Ximénez", "Moscatel"],
        appellations: [
          {
            name: "Fino / Manzanilla",
            type: "fortified",
            grapes: ["Palomino"],
            scores: { body: 2, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 1, alcohol: 3, complexity: 5 },
            price: "budget",
            description: "Bone-dry, aged under flor yeast. Almond, bread dough, and saline. The world's most undervalued great wine. Serve chilled.",
            pairings: ["Tapas", "Jamón ibérico", "Almonds", "Olives"]
          },
          {
            name: "Amontillado",
            type: "fortified",
            grapes: ["Palomino"],
            scores: { body: 3, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 2, alcohol: 4, complexity: 5 },
            price: "value",
            description: "Starts as Fino, then oxidatively aged after flor dies. Amber, with hazelnut, caramel, and umami complexity.",
            pairings: ["Consommé", "Mushrooms", "Aged cheeses"]
          },
          {
            name: "Oloroso",
            type: "fortified",
            grapes: ["Palomino"],
            scores: { body: 4, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 2, alcohol: 5, complexity: 5 },
            price: "value",
            description: "Fully oxidative aging without flor. Dark, powerful, and dry despite rich flavors. Walnut, toffee, and leather.",
            pairings: ["Oxtail", "Game", "Strong cheeses"]
          },
          {
            name: "Pedro Ximénez (PX)",
            type: "fortified",
            grapes: ["Pedro Ximénez"],
            scores: { body: 5, tannins: 1, acidity: 2, sweetness: 5, fruitiness: 5, alcohol: 4, complexity: 4 },
            price: "value",
            description: "Syrupy-sweet dessert sherry from sun-dried grapes. Liquid raisins, figs, molasses, and chocolate. Incredible over ice cream.",
            pairings: ["Vanilla ice cream", "Chocolate", "Blue cheese"]
          }
        ]
      },
      cava: {
        name: "Penedès / Cava",
        description: "Catalonia's sparkling wine region, producing traditional method Cava at a fraction of Champagne prices. Also home to still wines of increasing quality.",
        grapes: ["Macabeo", "Xarel·lo", "Parellada", "Chardonnay"],
        appellations: [
          {
            name: "Cava Reserva",
            type: "sparkling",
            grapes: ["Macabeo", "Xarel·lo", "Parellada"],
            scores: { body: 2, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 3 },
            price: "budget",
            description: "Traditional method sparkling aged 15+ months. Citrus, toast, and green apple. The world's best-value sparkling wine.",
            pairings: ["Tapas", "Seafood", "Aperitivo"]
          },
          {
            name: "Cava Gran Reserva",
            type: "sparkling",
            grapes: ["Macabeo", "Xarel·lo", "Chardonnay"],
            scores: { body: 3, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 2, alcohol: 2, complexity: 4 },
            price: "value",
            description: "Minimum 30 months on lees. Rivals quality Champagne at a fraction of the price. Toasty, complex, and refined.",
            pairings: ["Fine dining", "Seafood", "Celebrations"]
          }
        ]
      }
    }
  },

  // ============================================================
  // PORTUGAL
  // ============================================================
  portugal: {
    name: "Portugal",
    description: "A treasure trove of indigenous grape varieties (over 250) found nowhere else. From the Douro Valley's terraced vineyards to the cool Atlantic-influenced Vinho Verde region, Portugal is one of Europe's most exciting wine countries.",
    regions: {
      douro: {
        name: "Douro Valley",
        description: "One of the world's oldest demarcated wine regions (1756). Steep, schist-terraced vineyards along the Douro River produce both Port and outstanding dry wines.",
        grapes: ["Touriga Nacional", "Touriga Franca", "Tinta Roriz (Tempranillo)", "Tinta Barroca", "Tinto Cão"],
        appellations: [
          {
            name: "Douro DOC (Red)",
            type: "red",
            grapes: ["Touriga Nacional", "Touriga Franca", "Tinta Roriz"],
            scores: { body: 4, tannins: 4, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 4 },
            price: "value",
            description: "Field blends of indigenous grapes from terraced hillsides. Dark fruit, floral aromatics, and mineral backbone. Extraordinary value.",
            pairings: ["Grilled meats", "Stews", "Aged cheeses"]
          },
          {
            name: "Douro DOC (Premium/Single Quinta)",
            type: "red",
            grapes: ["Touriga Nacional", "Touriga Franca"],
            scores: { body: 5, tannins: 4, acidity: 3, sweetness: 1, fruitiness: 4, alcohol: 4, complexity: 5 },
            price: "premium",
            description: "Top-tier dry reds from single estates. Barca Velha, Quinta do Crasto, Niepoort. Rivals the best of Bordeaux.",
            pairings: ["Roast meats", "Game", "Special occasions"]
          },
          {
            name: "Vintage Port",
            type: "fortified",
            grapes: ["Touriga Nacional", "Touriga Franca", "Tinta Barroca"],
            scores: { body: 5, tannins: 4, acidity: 3, sweetness: 5, fruitiness: 5, alcohol: 5, complexity: 4 },
            price: "premium",
            description: "Declared only in exceptional years. Unfiltered, bottle-aged for decades. Blackberry, chocolate, and spice. One of the world's great wines.",
            pairings: ["Stilton cheese", "Dark chocolate", "Walnuts"]
          },
          {
            name: "Tawny Port (10/20/30/40 Year)",
            type: "fortified",
            grapes: ["Touriga Nacional", "Touriga Franca", "Tinto Cão"],
            scores: { body: 4, tannins: 2, acidity: 3, sweetness: 4, fruitiness: 3, alcohol: 5, complexity: 5 },
            price: "premium",
            description: "Barrel-aged in lodges of Vila Nova de Gaia. Caramel, dried fruit, hazelnut, and butterscotch. Ready to drink when released.",
            pairings: ["Crème brûlée", "Pecan pie", "Dried fruits"]
          },
          {
            name: "White Port",
            type: "fortified",
            grapes: ["Malvasia", "Códega", "Rabigato"],
            scores: { body: 3, tannins: 1, acidity: 3, sweetness: 3, fruitiness: 3, alcohol: 4, complexity: 2 },
            price: "value",
            description: "Underrated fortified white. Dry styles excellent with tonic water as an aperitif. Honey, citrus, and almond.",
            pairings: ["Aperitif with tonic", "Almonds", "Light desserts"]
          }
        ]
      },
      vinhoverdi: {
        name: "Vinho Verde",
        description: "Portugal's largest wine region in the lush, green northwest. Known for light, slightly effervescent wines perfect for warm weather. 'Green wine' refers to youth, not color.",
        grapes: ["Alvarinho", "Loureiro", "Trajadura", "Arinto"],
        appellations: [
          {
            name: "Vinho Verde (Classic)",
            type: "white",
            grapes: ["Loureiro", "Trajadura", "Arinto"],
            scores: { body: 1, tannins: 1, acidity: 4, sweetness: 2, fruitiness: 3, alcohol: 1, complexity: 1 },
            price: "budget",
            description: "Light, refreshing, slightly fizzy. Citrus and green apple with a hint of spritz. Low alcohol, perfect for summer.",
            pairings: ["Grilled sardines", "Seafood", "Salads"]
          },
          {
            name: "Alvarinho (Monção e Melgaço)",
            type: "white",
            grapes: ["Alvarinho"],
            scores: { body: 2, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 4, alcohol: 2, complexity: 3 },
            price: "value",
            description: "The premium expression of Vinho Verde. Same grape as Albariño. Peach, apricot, and mineral. More concentrated and complex.",
            pairings: ["Seafood", "Sushi", "Light fish dishes"]
          }
        ]
      },
      alentejo: {
        name: "Alentejo",
        description: "Portugal's hot, arid southern plains — the 'breadbasket' of Portugal. Modern winemaking and warm climate produce generous, fruit-forward wines at great value.",
        grapes: ["Aragonez (Tempranillo)", "Trincadeira", "Alicante Bouschet", "Antão Vaz"],
        appellations: [
          {
            name: "Alentejo DOC (Red)",
            type: "red",
            grapes: ["Aragonez", "Trincadeira", "Alicante Bouschet"],
            scores: { body: 4, tannins: 3, acidity: 2, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 3 },
            price: "value",
            description: "Warm, generous reds with ripe dark fruit, chocolate, and herbs. Portugal's most approachable and popular region.",
            pairings: ["Grilled pork", "Stews", "BBQ"]
          },
          {
            name: "Alentejo DOC (White)",
            type: "white",
            grapes: ["Antão Vaz"],
            scores: { body: 3, tannins: 1, acidity: 2, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 2 },
            price: "budget",
            description: "Full-bodied whites with tropical fruit and floral notes. Antão Vaz is the star grape, producing rich yet balanced wines.",
            pairings: ["Grilled fish", "Açorda", "Light meats"]
          }
        ]
      },
      dao: {
        name: "Dão",
        description: "Granite-soiled region in central Portugal, sheltered by mountains. Produces elegant, mineral-driven wines that are often called Portugal's answer to Burgundy.",
        grapes: ["Touriga Nacional", "Alfrocheiro", "Jaen", "Encruzado"],
        appellations: [
          {
            name: "Dão DOC (Red)",
            type: "red",
            grapes: ["Touriga Nacional", "Alfrocheiro", "Jaen"],
            scores: { body: 3, tannins: 3, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 4 },
            price: "value",
            description: "Elegant, mid-weight reds with fine-grained tannins and lifted aromatics. Granite soils add mineral freshness. Ages beautifully.",
            pairings: ["Roast kid", "Mountain cheeses", "Mushroom dishes"]
          },
          {
            name: "Dão DOC (White - Encruzado)",
            type: "white",
            grapes: ["Encruzado"],
            scores: { body: 3, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 4 },
            price: "value",
            description: "Portugal's finest white grape variety. Citrus, mineral, and hazelnut notes. Can rival white Burgundy in complexity.",
            pairings: ["Bacalhau", "Seafood", "Poultry"]
          }
        ]
      },
      madeira: {
        name: "Madeira",
        description: "Volcanic island in the Atlantic producing one of the world's most indestructible and long-lived wines. The unique estufagem (heating) process creates wines that can last centuries.",
        grapes: ["Sercial", "Verdelho", "Bual", "Malmsey (Malvasia)"],
        appellations: [
          {
            name: "Sercial (Dry Madeira)",
            type: "fortified",
            grapes: ["Sercial"],
            scores: { body: 2, tannins: 1, acidity: 5, sweetness: 1, fruitiness: 2, alcohol: 4, complexity: 5 },
            price: "premium",
            description: "The driest style of Madeira. Piercing acidity, almond, and citrus peel. Outstanding as an aperitif. Ages indefinitely.",
            pairings: ["Soup", "Nuts", "Appetizers"]
          },
          {
            name: "Verdelho (Medium-Dry Madeira)",
            type: "fortified",
            grapes: ["Verdelho"],
            scores: { body: 3, tannins: 1, acidity: 4, sweetness: 2, fruitiness: 3, alcohol: 4, complexity: 5 },
            price: "premium",
            description: "Off-dry with smoky, nutty character. Caramel and orange peel. The most versatile Madeira style for food.",
            pairings: ["Consommé", "Hard cheeses", "Smoked meats"]
          },
          {
            name: "Bual / Malmsey (Sweet Madeira)",
            type: "fortified",
            grapes: ["Bual", "Malmsey"],
            scores: { body: 4, tannins: 1, acidity: 4, sweetness: 5, fruitiness: 4, alcohol: 5, complexity: 5 },
            price: "premium",
            description: "Rich, sweet Madeira with extraordinary complexity. Coffee, toffee, dried fruit, and a seemingly endless finish.",
            pairings: ["Chocolate cake", "Nuts", "Coffee desserts"]
          }
        ]
      },
      lisboa: {
        name: "Lisboa",
        description: "The wine region surrounding Portugal's capital. Atlantic breezes and diverse soils create wines of great freshness and excellent value.",
        grapes: ["Castelão", "Touriga Nacional", "Arinto", "Fernão Pires"],
        appellations: [
          {
            name: "Lisboa Regional (Red)",
            type: "red",
            grapes: ["Castelão", "Touriga Nacional"],
            scores: { body: 3, tannins: 2, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 2 },
            price: "budget",
            description: "Versatile everyday reds offering great value. Red fruit, herbal, and easy-drinking.",
            pairings: ["Portuguese cuisine", "Grilled fish", "Casual dining"]
          },
          {
            name: "Bucelas DOC",
            type: "white",
            grapes: ["Arinto"],
            scores: { body: 2, tannins: 1, acidity: 5, sweetness: 1, fruitiness: 2, alcohol: 2, complexity: 3 },
            price: "value",
            description: "Historic white wine region near Lisbon. Arinto-based, with mineral, citrus, and saline character. Wellington's favorite wine.",
            pairings: ["Seafood", "Sardines", "Fresh cheeses"]
          }
        ]
      }
    }
  },

  // ============================================================
  // GERMANY
  // ============================================================
  germany: {
    name: "Germany",
    description: "Germany is the world's greatest producer of Riesling, a grape that achieves unmatched purity and precision in its cool climate vineyards along steep river valleys. The Prädikat system classifies wines by ripeness level at harvest.",
    regions: {
      mosel: {
        name: "Mosel",
        description: "Impossibly steep slate vineyards along the Mosel River produce the most delicate and ethereal Rieslings on earth. Some vineyards exceed 65° slopes.",
        grapes: ["Riesling", "Müller-Thurgau", "Elbling"],
        appellations: [
          {
            name: "Mosel Kabinett Riesling",
            type: "white",
            grapes: ["Riesling"],
            scores: { body: 1, tannins: 1, acidity: 5, sweetness: 2, fruitiness: 4, alcohol: 1, complexity: 3 },
            price: "value",
            description: "Featherlight (7-8% alcohol) with electric acidity balancing delicate sweetness. Green apple, slate, and white flowers. Pure and pristine.",
            pairings: ["Spicy Asian food", "Light fish", "Aperitif"]
          },
          {
            name: "Mosel Spätlese Riesling",
            type: "white",
            grapes: ["Riesling"],
            scores: { body: 2, tannins: 1, acidity: 5, sweetness: 3, fruitiness: 4, alcohol: 1, complexity: 4 },
            price: "value",
            description: "Late harvest with more concentration and sweetness. Peach, apricot, and honey balanced by razor-sharp acidity. Still light-bodied.",
            pairings: ["Thai food", "Foie gras", "Fruit-based dishes"]
          },
          {
            name: "Mosel Auslese / BA / TBA",
            type: "white",
            grapes: ["Riesling"],
            scores: { body: 3, tannins: 1, acidity: 5, sweetness: 5, fruitiness: 5, alcohol: 1, complexity: 5 },
            price: "luxury",
            description: "Noble sweet wines of extraordinary concentration and longevity. Trockenbeerenauslese (TBA) is liquid gold from individual botrytized berries.",
            pairings: ["Foie gras", "Blue cheese", "Fruit tarts"]
          },
          {
            name: "Mosel Trocken (Dry Riesling)",
            type: "white",
            grapes: ["Riesling"],
            scores: { body: 2, tannins: 1, acidity: 5, sweetness: 1, fruitiness: 3, alcohol: 2, complexity: 4 },
            price: "value",
            description: "Bone-dry Mosel Riesling. Laser-focused, mineral, with citrus and slate. Growing in popularity as German tastes shift to dry styles.",
            pairings: ["Sushi", "White fish", "Vegetable dishes"]
          }
        ]
      },
      rheingau: {
        name: "Rheingau",
        description: "Historic region along the Rhine where Riesling was first documented. South-facing slopes above the river produce richer, more structured Rieslings than the Mosel.",
        grapes: ["Riesling", "Spätburgunder (Pinot Noir)"],
        appellations: [
          {
            name: "Rheingau Riesling (Erste/Große Lage)",
            type: "white",
            grapes: ["Riesling"],
            scores: { body: 3, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 5 },
            price: "premium",
            description: "Grand Cru level dry Riesling from classified vineyards. More weight and power than Mosel. Peach, mineral, and spice.",
            pairings: ["Lobster", "Rich fish dishes", "Poultry"]
          },
          {
            name: "Rheingau Spätburgunder",
            type: "red",
            grapes: ["Spätburgunder (Pinot Noir)"],
            scores: { body: 3, tannins: 2, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 3 },
            price: "premium",
            description: "Germany's finest Pinot Noir region alongside Baden and Ahr. Cherry, earth, and smoke. Elegant and Burgundian in style.",
            pairings: ["Duck", "Salmon", "Mushrooms"]
          }
        ]
      },
      pfalz: {
        name: "Pfalz (Palatinate)",
        description: "Germany's sunniest and second-largest wine region. Warmer climate produces fuller-bodied wines including excellent dry Riesling and increasingly fine Pinot Noir.",
        grapes: ["Riesling", "Spätburgunder (Pinot Noir)", "Grauburgunder (Pinot Gris)", "Weißburgunder (Pinot Blanc)"],
        appellations: [
          {
            name: "Pfalz Dry Riesling",
            type: "white",
            grapes: ["Riesling"],
            scores: { body: 3, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 4, alcohol: 3, complexity: 4 },
            price: "value",
            description: "Fuller, richer dry Riesling than Mosel. Yellow fruit, spice, and mineral. Outstanding quality-to-price ratio.",
            pairings: ["Schnitzel", "Pork", "Sausages"]
          },
          {
            name: "Pfalz Grauburgunder / Weißburgunder",
            type: "white",
            grapes: ["Grauburgunder", "Weißburgunder"],
            scores: { body: 3, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 2 },
            price: "value",
            description: "Rich Pinot Gris and elegant Pinot Blanc. Pear, apple, and subtle nuttiness. Germany's emerging white wine stars.",
            pairings: ["Asparagus", "Poultry", "Light pasta"]
          }
        ]
      },
      rheinhessen: {
        name: "Rheinhessen",
        description: "Germany's largest wine region, undergoing a quality revolution. Young, dynamic winemakers are producing world-class Riesling and Silvaner from limestone soils.",
        grapes: ["Riesling", "Silvaner", "Müller-Thurgau", "Spätburgunder"],
        appellations: [
          {
            name: "Rheinhessen Riesling (Trocken)",
            type: "white",
            grapes: ["Riesling"],
            scores: { body: 3, tannins: 1, acidity: 4, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 3 },
            price: "value",
            description: "Increasingly exciting dry Rieslings from limestone soils. Citrus, stone fruit, and mineral. Rapidly improving quality.",
            pairings: ["Seafood", "Salads", "Light meats"]
          },
          {
            name: "Rheinhessen Silvaner",
            type: "white",
            grapes: ["Silvaner"],
            scores: { body: 2, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 2, alcohol: 2, complexity: 2 },
            price: "budget",
            description: "Subtle, earthy, and food-friendly. Green apple, herbs, and mineral. An underrated grape that pairs beautifully with food.",
            pairings: ["Asparagus", "Quiche", "Light German cuisine"]
          }
        ]
      },
      baden: {
        name: "Baden",
        description: "Germany's warmest wine region bordering Alsace. Known for fuller-bodied wines and increasingly respected Pinot Noir (Spätburgunder).",
        grapes: ["Spätburgunder (Pinot Noir)", "Grauburgunder", "Riesling", "Müller-Thurgau"],
        appellations: [
          {
            name: "Baden Spätburgunder",
            type: "red",
            grapes: ["Spätburgunder"],
            scores: { body: 3, tannins: 3, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 3 },
            price: "premium",
            description: "Germany's warmest Pinot Noir. Richer and more structured than other German regions. Cherry, plum, and earth.",
            pairings: ["Game", "Duck", "Rich poultry dishes"]
          },
          {
            name: "Baden Grauburgunder",
            type: "white",
            grapes: ["Grauburgunder"],
            scores: { body: 3, tannins: 1, acidity: 3, sweetness: 1, fruitiness: 3, alcohol: 3, complexity: 2 },
            price: "value",
            description: "Rich, full Pinot Gris with stone fruit and subtle spice. Baden's warm climate gives extra ripeness and body.",
            pairings: ["Flammkuchen", "Pork", "Cream sauces"]
          }
        ]
      }
    }
  }
};

// ============================================================
// Price category definitions
// ============================================================
const PRICE_CATEGORIES = {
  budget: { label: "$ Budget", range: "Under €10", color: "#4CAF50" },
  value: { label: "$$ Value", range: "€10 - €25", color: "#2196F3" },
  premium: { label: "$$$ Premium", range: "€25 - €60", color: "#FF9800" },
  luxury: { label: "$$$$ Luxury", range: "€60+", color: "#9C27B0" }
};

// ============================================================
// Score labels
// ============================================================
const SCORE_LABELS = {
  body: { name: "Body", low: "Light", high: "Full" },
  tannins: { name: "Tannins", low: "Low", high: "High" },
  acidity: { name: "Acidity", low: "Low", high: "High" },
  sweetness: { name: "Sweetness", low: "Dry", high: "Sweet" },
  fruitiness: { name: "Fruitiness", low: "Restrained", high: "Fruity" },
  alcohol: { name: "Alcohol", low: "Light", high: "High" },
  complexity: { name: "Complexity", low: "Simple", high: "Complex" }
};
