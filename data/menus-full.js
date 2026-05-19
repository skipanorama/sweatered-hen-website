// Full menus for the dedicated /menu page.
// Brunch is the daily menu; high tea + bar are unchanged from data/menus.js
// but expanded here for the dedicated page.

export const MENUS_FULL = {
  Brunch: {
    note: "Served Wed — Sun, 9am — 2pm",
    intro: "All eggs from a small co-op outside Strathmore. Bread baked here daily, sausages ground in-house.",
    sections: [
      { title: "To Start", items: [
        { name: "Ganny's Cheese Biscuits", desc: "Sharp aged cheddar, chive butter. The recipe that started everything.", price: 11, tags: ["V","Signature"] },
        { name: "Buttermilk Pancake, single", desc: "House preserves, whipped maple butter.", price: 7, tags: ["V"] },
        { name: "Bowl of Berries", desc: "Local seasonal fruit, mint, a spoon of crème fraîche.", price: 9, tags: ["GF","V"] },
        { name: "Yogurt & Granola", desc: "Whole-milk yogurt, house granola, honey from Cochrane.", price: 10, tags: ["V"] },
      ]},
      { title: "Eggs", subtitle: "All eggs from a co-op an hour east", items: [
        { name: "Hen Breakfast", desc: "Two eggs your way, breakfast potatoes, sourdough, choice of bacon or Harling maple sausage.", price: 18, tags: [] },
        { name: "Harling Maple Sausage & Eggs", desc: "Two house-ground sausages, soft-scrambled eggs, sourdough toast.", price: 19, tags: ["Signature"] },
        { name: "Smoked Trout Hash", desc: "Alberta trout, crispy potatoes, soft egg, dill crème fraîche.", price: 22, tags: ["GF"] },
        { name: "Vegetable Frittata", desc: "Seasonal vegetables, goat cheese, salsa verde, dressed greens.", price: 17, tags: ["V","GF"] },
      ]},
      { title: "Sweet", items: [
        { name: "Lemon Ricotta Pancakes", desc: "Whipped ricotta folded through, Saskatoon syrup, lemon curd.", price: 17, tags: ["V","Signature"] },
        { name: "French Toast", desc: "Brioche, vanilla custard, brown-butter pecans, maple.", price: 18, tags: ["V","Contains nuts"] },
        { name: "Cinnamon Bun", desc: "Pulled fresh from the oven at 10am sharp. Limited daily.", price: 8, tags: ["V"] },
      ]},
      { title: "Savoury", items: [
        { name: "Croque Madame", desc: "Black-forest ham, gruyère, mornay, soft egg on top, dressed greens.", price: 21, tags: [] },
        { name: "Open Avocado", desc: "Sourdough, smashed avocado, pickled shallot, soft egg, dukkah.", price: 17, tags: ["V","Contains nuts"] },
        { name: "Hen Burger", desc: "Innisfail beef, bacon jam, gruyère, brioche, hand-cut fries.", price: 22, tags: [] },
      ]},
      { title: "Sides", items: [
        { name: "Bacon (4)", price: 6, tags: ["GF","DF"] },
        { name: "Harling Maple Sausage (2)", price: 7, tags: ["GF","DF"] },
        { name: "Breakfast Potatoes", price: 6, tags: ["VG","GF"] },
        { name: "Sourdough Toast", price: 4, tags: ["V"] },
        { name: "Single Egg, any style", price: 3, tags: ["V","GF"] },
      ]},
    ],
  },
  "High Tea": {
    note: "Monthly. Reservations required, two seatings.",
    intro: "Our high tea returns on the second Sunday of every month. Two seatings: 11am and 2pm. Reservations open the 1st of the month and book out quickly.",
    sections: [
      { title: "Tea Service", items: [
        { name: "Sweatered Hen High Tea", desc: "Three-tier service: sandwiches, scones with house preserves & clotted cream, sweets, your choice of loose-leaf tea.", price: 58, tags: ["Per Guest","Signature"] },
        { name: "Children's Tea Service (under 12)", desc: "A smaller version of the full service, with juice or hot chocolate.", price: 32, tags: ["Per Guest"] },
        { name: "Add Sparkling", desc: "A glass of Niagara sparkling rosé.", price: 14, tags: [] },
        { name: "Add Cocktail", desc: "Choice of: Garden Spritz, French 75, Hen's Bellini.", price: 16, tags: [] },
      ]},
      { title: "Tea Selection", items: [
        { name: "Empire Breakfast", desc: "Bright, malty, with a touch of cocoa.", price: 0, tags: [] },
        { name: "Bergamot Earl Grey", desc: "Cornflower petals, Calabrian bergamot.", price: 0, tags: [] },
        { name: "Highland Oolong", desc: "Honeyed, floral, a long finish.", price: 0, tags: [] },
        { name: "Saskatoon Berry Tisane", desc: "Caffeine-free. Bright, fruity, Albertan.", price: 0, tags: [] },
        { name: "Vanilla Rooibos", desc: "Caffeine-free. Round, sweet, comforting.", price: 0, tags: [] },
      ]},
    ],
  },
  "From the Bar": {
    note: "Served all day, all menus.",
    intro: "A short list, well-chosen. Local where we can, considered everywhere else.",
    sections: [
      { title: "Cocktails", items: [
        { name: "The Sweatered Old Fashioned", desc: "Rye, demerara, walnut bitters, orange.", price: 16, tags: ["Contains nuts"] },
        { name: "Harling Maple Sour", desc: "Bourbon, lemon, house maple, egg white.", price: 15, tags: ["Signature"] },
        { name: "Garden Spritz", desc: "Sage, cucumber, gin, sparkling.", price: 14, tags: ["VG"] },
        { name: "Hen's Bellini", desc: "Peach purée, Niagara sparkling.", price: 13, tags: ["VG"] },
        { name: "French 75", desc: "Gin, lemon, sparkling, sugar rim.", price: 15, tags: ["VG"] },
      ]},
      { title: "Wine — White & Rosé", items: [
        { name: "Okanagan Riesling", desc: "Off-dry, stone-fruit, a long mineral finish.", price: 14, tags: [] },
        { name: "Loire Sauvignon Blanc", desc: "Bright, grassy, citrus-driven.", price: 15, tags: [] },
        { name: "Provençal Rosé", desc: "Pale, dry, strawberry and herbs.", price: 14, tags: [] },
      ]},
      { title: "Wine — Red & Sparkling", items: [
        { name: "Niagara Cabernet Franc", desc: "Light tannin, red berry, smoke.", price: 16, tags: [] },
        { name: "Tuscan Sangiovese", desc: "Cherry, leather, food-friendly.", price: 15, tags: [] },
        { name: "Niagara Sparkling Rosé", desc: "Traditional method, brut.", price: 14, tags: [] },
      ]},
      { title: "Beer & Non-Alc", items: [
        { name: "Local Pilsner — Annex, Calgary", price: 8, tags: [] },
        { name: "IPA — Cabin, Calgary", price: 8, tags: [] },
        { name: "Cider — Sea Cider, BC", price: 9, tags: [] },
        { name: "House Lemonade", desc: "Fresh squeezed, rosemary syrup.", price: 6, tags: ["VG"] },
        { name: "Drip Coffee — Phil & Sebastian", price: 4, tags: ["VG"] },
        { name: "Espresso", price: 4, tags: ["VG"] },
        { name: "Loose-leaf Tea", price: 5, tags: ["VG"] },
      ]},
    ],
  },
};
