export const MENUS = {
  Brunch: {
    note: "Served Wed–Sun, 9am–2pm",
    sections: [
      { title: "To Start", items: [
        { name: "Ganny's Cheese Biscuits", desc: "Sharp aged cheddar, chive butter.", price: 11, tags: ["V","Signature"] },
        { name: "Buttermilk Pancake, single", desc: "House preserves, whipped butter.", price: 7, tags: ["V"] },
        { name: "Bowl of Berries", desc: "Local seasonal fruit, mint.", price: 9, tags: ["GF","V"] },
      ]},
      { title: "Mains", items: [
        { name: "Harling Maple Sausage & Eggs", desc: "Two house-ground sausages, soft eggs, sourdough.", price: 19, tags: ["Signature"] },
        { name: "Lemon Ricotta Pancakes", desc: "Whipped ricotta, Saskatoon syrup, lemon curd.", price: 17, tags: ["V"] },
        { name: "Hen Breakfast", desc: "Two eggs your way, breakfast potatoes, sourdough, choice of sausage or bacon.", price: 18, tags: [] },
        { name: "Smoked Trout Hash", desc: "Alberta trout, crispy potatoes, soft egg, dill crème fraîche.", price: 22, tags: ["GF"] },
      ]},
    ],
  },
  "High Tea": {
    note: "Monthly. Reservations required, two seatings.",
    sections: [
      { title: "Tea Service", items: [
        { name: "Sweatered Hen High Tea", desc: "Three-tier service: sandwiches, scones with house preserves, sweets, your choice of loose-leaf tea.", price: 58, tags: ["Per Guest"] },
        { name: "Add Sparkling", desc: "A glass of Niagara sparkling rosé.", price: 14, tags: [] },
      ]},
      { title: "Tea Selection", items: [
        { name: "Empire Breakfast", desc: "Bright, malty, with a touch of cocoa.", price: 0, tags: [] },
        { name: "Bergamot Earl Grey", desc: "Cornflower petals, Calabrian bergamot.", price: 0, tags: [] },
        { name: "Highland Oolong", desc: "Honeyed, floral, a long finish.", price: 0, tags: [] },
      ]},
    ],
  },
  "From the Bar": {
    note: "Served all day, all menus.",
    sections: [
      { title: "Cocktails", items: [
        { name: "The Sweatered Old Fashioned", desc: "Rye, demerara, walnut bitters, orange.", price: 16, tags: [] },
        { name: "Harling Maple Sour", desc: "Bourbon, lemon, house maple, egg white.", price: 15, tags: ["Signature"] },
        { name: "Garden Spritz", desc: "Sage, cucumber, gin, sparkling.", price: 14, tags: [] },
      ]},
      { title: "Wine & Beer", items: [
        { name: "Local Pilsner", desc: "Annex, Calgary.", price: 8, tags: [] },
        { name: "Okanagan Riesling", desc: "Off-dry, stone-fruit, a long mineral finish.", price: 14, tags: [] },
        { name: "Niagara Cabernet Franc", desc: "Light tannin, red berry, smoke.", price: 16, tags: [] },
      ]},
    ],
  },
};
