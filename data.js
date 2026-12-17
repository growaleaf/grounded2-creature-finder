const CREATURES = [
  {
    "slug": "aphid",
    "name": "Aphid",
    "group": "Harmless",
    "description": "Aphids flee when disturbed rather than fighting, and hunting them gives Raw Aphid Meat plus a small chance at Aphid Honeydew.",
    "tier": "1",
    "habitat": "Bridge; Ceremony Area; Croquet Court; Entrance Area; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Fire Pit; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area; Veggie Garden",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Raw Aphid Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Raw Aphid Meat (100%, 1)"
      },
      {
        "name": "Aphid Honeydew",
        "pct": "4%",
        "qty": "1–4",
        "raw": "Aphid Honeydew (4%, 1–4)"
      }
    ]
  },
  {
    "slug": "baby-garden-snail",
    "name": "Baby Garden Snail",
    "group": "Harmless",
    "description": "This harmless youngster leaves Garden Snail Slime and guaranteed Raw Snail Meat, making it a safe source of snail materials.",
    "tier": "3",
    "habitat": "Bridge; Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area; Veggie Garden",
    "weakPoints": "Eyes",
    "weaknesses": "Fresh (+15%); Salty (+30%)",
    "resistances": null,
    "drops": [
      {
        "name": "Garden Snail Slime",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Garden Snail Slime (100%, 1–3)"
      },
      {
        "name": "Raw Snail Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Raw Snail Meat (100%, 1)"
      }
    ]
  },
  {
    "slug": "caterpillar",
    "name": "Caterpillar",
    "group": "Harmless",
    "description": "Caterpillars move slowly and never fight back, so they are a safe source of Caterpillar Goop, Spine Nubs, and meat.",
    "tier": "2",
    "habitat": "Axl; Bridge; Croquet Court; Entrance Area; Gnarly Bark; Ice Cream Cart Surroundings; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Veggie Garden",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Caterpillar Goop",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Caterpillar Goop (100%, 1–5)"
      },
      {
        "name": "Spine Nub",
        "pct": "100%",
        "qty": "1–4",
        "raw": "Spine Nub (100%, 1–4)"
      },
      {
        "name": "Raw Caterpillar Meat",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Raw Caterpillar Meat (100%, 1–2)"
      }
    ]
  },
  {
    "slug": "crow",
    "name": "Crow",
    "group": "Harmless",
    "description": "The crow ignores players and sheds Crow Feathers around the park; harvest the feathers for Crow Feather Pieces.",
    "tier": null,
    "habitat": "Ceremony Area; Ice Cream Cart Surroundings; Picnic Table Area; Pumpkin Patch; Scarecrow; Skunk Pond; Statue Area; Veggie Garden",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Crow Feather (passive drop",
        "pct": null,
        "qty": null,
        "raw": "Crow Feather (passive drop"
      },
      {
        "name": "harvests into 1–6 Crow Feather Pieces)",
        "pct": null,
        "qty": null,
        "raw": "harvests into 1–6 Crow Feather Pieces)"
      }
    ]
  },
  {
    "slug": "garden-snail",
    "name": "Garden Snail",
    "group": "Harmless",
    "description": "The adult can seal itself in its shell; its rare Eyestalk is the main reason to hunt it beyond slime and meat.",
    "tier": "3",
    "habitat": "Bridge; Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area; Veggie Garden",
    "weakPoints": "Eyes",
    "weaknesses": "Fresh (+15%); Salty (+30%)",
    "resistances": null,
    "drops": [
      {
        "name": "Garden Snail Slime",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Garden Snail Slime (100%, 1–3)"
      },
      {
        "name": "Raw Snail Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Raw Snail Meat (100%, 1)"
      },
      {
        "name": "Garden Snail Eyestalk",
        "pct": "46%",
        "qty": "1–2",
        "raw": "Garden Snail Eyestalk (46%, 1–2)"
      }
    ]
  },
  {
    "slug": "gnat",
    "name": "Gnat",
    "group": "Harmless",
    "description": "Gnats hover low and never attack, while their guaranteed Fuzz and Meat make them easy early materials.",
    "tier": "1",
    "habitat": "Bridge; Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Gnat Fuzz",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Gnat Fuzz (100%, 1–3)"
      },
      {
        "name": "Raw Gnat Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Raw Gnat Meat (100%, 1)"
      },
      {
        "name": "Apple Bits",
        "pct": "1%",
        "qty": "1",
        "raw": "Apple Bits (1%, 1)"
      },
      {
        "name": "Billy Hog Bite",
        "pct": "1%",
        "qty": "1",
        "raw": "Billy Hog Bite (1%, 1)"
      },
      {
        "name": "Cookie Sandwich Bits",
        "pct": "1%",
        "qty": "1",
        "raw": "Cookie Sandwich Bits (1%, 1)"
      }
    ]
  },
  {
    "slug": "grub",
    "name": "Grub",
    "group": "Harmless",
    "description": "A grub burrows under soil until dug out, then yields Grub Sludge and Hide for resource gathering.",
    "tier": "1",
    "habitat": "Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Minor Caves; Pergola Area; Picnic Table Area; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area; O.R.C. Caves; Veggie Garden",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Grub Sludge",
        "pct": "100%",
        "qty": "1–6",
        "raw": "Grub Sludge (100%, 1–6)"
      },
      {
        "name": "Grub Hide",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Grub Hide (100%, 1–3)"
      },
      {
        "name": "Raw Grub Meat",
        "pct": "50%",
        "qty": "1",
        "raw": "Raw Grub Meat (50%, 1)"
      }
    ]
  },
  {
    "slug": "tadpole",
    "name": "Tadpole",
    "group": "Harmless",
    "description": "Tadpoles swim away through shallow water; their meat is guaranteed, with slim chances at Algae or Wax.",
    "tier": "1",
    "habitat": "Bridge; Gnarly Bark; Skunk Pond",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Raw Tadpole Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Raw Tadpole Meat (100%, 1)"
      },
      {
        "name": "Algae",
        "pct": "1%",
        "qty": "1",
        "raw": "Algae (1%, 1)"
      },
      {
        "name": "Wax",
        "pct": "1%",
        "qty": "1",
        "raw": "Wax (1%, 1)"
      }
    ]
  },
  {
    "slug": "termite-larva",
    "name": "Termite Larva",
    "group": "Harmless",
    "description": "This harmless Woodpile larva supplies Termite Larva Hide without the danger of facing an adult termite.",
    "tier": "4",
    "habitat": "Fire Pit; Skritch Fight",
    "weakPoints": null,
    "weaknesses": "Stabbing (+30%)",
    "resistances": null,
    "drops": [
      {
        "name": "Termite Larva Hide",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Termite Larva Hide (100%, 1–2)"
      }
    ]
  },
  {
    "slug": "termite-queen",
    "name": "Termite Queen",
    "group": "Harmless",
    "description": "The Queen stays in the Fire Pit and has no listed combat drops, so workers and soldiers are the termite hunts for materials.",
    "tier": "4",
    "habitat": "Fire Pit",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": []
  },
  {
    "slug": "water-boatman",
    "name": "Water Boatman",
    "group": "Harmless",
    "description": "Water Boatmen skim the surface and drop a Fin every time, with a small chance at Algae.",
    "tier": "1",
    "habitat": "Bridge; Gnarly Bark; Skunk Pond",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Water Boatman Fin",
        "pct": "100%",
        "qty": "1",
        "raw": "Water Boatman Fin (100%, 1)"
      },
      {
        "name": "Algae",
        "pct": "2%",
        "qty": "1–2",
        "raw": "Algae (2%, 1–2)"
      }
    ]
  },
  {
    "slug": "weevil",
    "name": "Weevil",
    "group": "Harmless",
    "description": "Weevils flee from danger; their Nose has a 30% drop chance, while Raw Weevil Meat is guaranteed.",
    "tier": "1",
    "habitat": "Bridge; Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Raw Weevil Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Raw Weevil Meat (100%, 1)"
      },
      {
        "name": "Weevil Nose",
        "pct": "30%",
        "qty": "1",
        "raw": "Weevil Nose (30%, 1)"
      },
      {
        "name": "Mushroom Chunk",
        "pct": "1%",
        "qty": "1",
        "raw": "Mushroom Chunk (1%, 1)"
      }
    ]
  },
  {
    "slug": "woolly-aphid",
    "name": "Woolly Aphid",
    "group": "Harmless",
    "description": "Fleeing woolly aphids are an easy source of fuzz and Raw Woolly Aphid Meat, with a small chance at Aphid Honeydew.",
    "tier": "3",
    "habitat": "Croquet Court; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Pumpkin Patch; Skunk Pond; Veggie Garden",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Woolly Aphid Fuzz",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Woolly Aphid Fuzz (100%, 1–3)"
      },
      {
        "name": "Raw Woolly Aphid Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Raw Woolly Aphid Meat (100%, 1)"
      },
      {
        "name": "Aphid Honeydew",
        "pct": "4%",
        "qty": "1–4",
        "raw": "Aphid Honeydew (4%, 1–4)"
      }
    ]
  },
  {
    "slug": "bee",
    "name": "Bee",
    "group": "Neutral",
    "description": "Bees visit flowers and sting when provoked; their Fuzz is guaranteed, while the Stinger and carried Pollen are the extra prizes.",
    "tier": "2",
    "habitat": "Most Park Areas (sparse Sightings)",
    "weakPoints": "Eyes",
    "weaknesses": "Slashing (+15%); Sour (+15%)",
    "resistances": "Smashing (−25%)",
    "drops": [
      {
        "name": "Bee Fuzz",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Bee Fuzz (100%, 2–4)"
      },
      {
        "name": "Pollen",
        "pct": "100% if carrying pollen",
        "qty": "else 1%",
        "raw": "Pollen (100% if carrying pollen, else 1%, 2)"
      },
      {
        "name": "Bee Stinger",
        "pct": "41%",
        "qty": "1",
        "raw": "Bee Stinger (41%, 1)"
      }
    ]
  },
  {
    "slug": "black-worker-ant",
    "name": "Black Worker Ant",
    "group": "Neutral",
    "description": "Black workers stay passive until disturbed; their parts are guaranteed and a rare egg drop makes nest patrols worth checking.",
    "tier": "3",
    "habitat": "Anthills (Grounded 2); Gnarly Bark; Greenhouse Surroundings; Pergola Area; Pumpkin Patch; Veggie Garden",
    "weakPoints": "Eyes",
    "weaknesses": "Stabbing (+15%); Spicy (+15%); Water (+100%)",
    "resistances": "Sour (−75%)",
    "drops": [
      {
        "name": "Black Ant Part",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Black Ant Part (100%, 1–2)"
      },
      {
        "name": "Black Ant Head",
        "pct": "30%",
        "qty": "1",
        "raw": "Black Ant Head (30%, 1)"
      },
      {
        "name": "Black Ant Egg",
        "pct": "2%",
        "qty": "1–2",
        "raw": "Black Ant Egg (2%, 1–2)"
      }
    ]
  },
  {
    "slug": "blue-butterfly",
    "name": "Blue Butterfly",
    "group": "Neutral",
    "description": "The butterfly drifts over flowers rather than chasing players, while its scales and wing are the useful drops.",
    "tier": "2",
    "habitat": "Bridge; Croquet Court; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Skunk Pond; Snackbar Front Area; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Slashing (+15%); Spicy (+15%)",
    "resistances": "Smashing (−25%); Fresh (−50%)",
    "drops": [
      {
        "name": "Blue Butterfly Chunk",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Blue Butterfly Chunk (100%, 1–5)"
      },
      {
        "name": "Blue Butterfly Scales",
        "pct": "88%",
        "qty": "1–2",
        "raw": "Blue Butterfly Scales (88%, 1–2)"
      },
      {
        "name": "Blue Butterfly Wing",
        "pct": "40%",
        "qty": "1",
        "raw": "Blue Butterfly Wing (40%, 1)"
      },
      {
        "name": "Shivering Scale",
        "pct": "4%",
        "qty": "1",
        "raw": "Shivering Scale (4%, 1)"
      }
    ]
  },
  {
    "slug": "cockroach",
    "name": "Cockroach",
    "group": "Neutral",
    "description": "This sturdy roach may revive after its first defeat, so stay ready for a second exchange before collecting its chunks and possible head.",
    "tier": "2",
    "habitat": "Bridge; Axl; Minor Caves; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Pumpkin Patch; Snackbar Front Area; Anthills; Veggie Garden",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": "Fresh (−25%); Spicy (−25%); Woozy (−90%); Venom (−25%)",
    "drops": [
      {
        "name": "Roach Chunk",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Roach Chunk (100%, 2–4)"
      },
      {
        "name": "Roach Head",
        "pct": "45%",
        "qty": "1",
        "raw": "Roach Head (45%, 1)"
      },
      {
        "name": "Rotten Food",
        "pct": "10%",
        "qty": "1",
        "raw": "Rotten Food (10%, 1)"
      },
      {
        "name": "Spoiled Meat",
        "pct": "10%",
        "qty": "1",
        "raw": "Spoiled Meat (10%, 1)"
      },
      {
        "name": "Billy Hog Bite",
        "pct": "5%",
        "qty": "1",
        "raw": "Billy Hog Bite (5%, 1)"
      },
      {
        "name": "Cookie Sandwich Bits",
        "pct": "5%",
        "qty": "1",
        "raw": "Cookie Sandwich Bits (5%, 1)"
      },
      {
        "name": "Apple Bits",
        "pct": "5%",
        "qty": "1",
        "raw": "Apple Bits (5%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50%, 1)"
      }
    ]
  },
  {
    "slug": "cockroach-nymph",
    "name": "Cockroach Nymph",
    "group": "Neutral",
    "description": "Nymphs usually run when left alone; their guaranteed Roach Chunks make the chase worthwhile for roach gear.",
    "tier": "2",
    "habitat": "Bridge; Axl; Croquet Court; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Minor Caves; Pergola Area; Picnic Table Area; Pumpkin Patch; Snackbar Front Area; Anthills",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": "Fresh (−25%); Spicy (−25%); Woozy (−90%); Venom (−25%)",
    "drops": [
      {
        "name": "Roach Chunk",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Roach Chunk (100%, 1–3)"
      }
    ]
  },
  {
    "slug": "cricket",
    "name": "Cricket",
    "group": "Neutral",
    "description": "Its jump can knock players back if they stand too close; Cricket Parts always drop, while Drumsticks and the Head are less certain.",
    "tier": "3",
    "habitat": "Gnarly Bark; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Pumpkin Patch; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Fresh (+15%)",
    "resistances": "Stabbing (−25%); Spicy (−25%)",
    "drops": [
      {
        "name": "Cricket Part",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Cricket Part (100%, 1–5)"
      },
      {
        "name": "Cricket Drumstick",
        "pct": "72%",
        "qty": "1–2",
        "raw": "Cricket Drumstick (72%, 1–2)"
      },
      {
        "name": "Cricket Head",
        "pct": "50%",
        "qty": "1",
        "raw": "Cricket Head (50%, 1)"
      },
      {
        "name": "Fabulous Femur",
        "pct": "4%",
        "qty": "1",
        "raw": "Fabulous Femur (4%, 1)"
      }
    ]
  },
  {
    "slug": "firefly",
    "name": "Firefly",
    "group": "Neutral",
    "description": "Fireflies glow after dark and avoid fights unless provoked; collect Glow Goo and a possible shell from them.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Greenhouse; Pergola Area; Pumpkin Patch; Skunk Pond; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Stabbing (+30%)",
    "resistances": "Smashing (−50%); Spicy (−50%)",
    "drops": [
      {
        "name": "Glow Goo",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Glow Goo (100%, 1–3)"
      },
      {
        "name": "Firefly Shell",
        "pct": "51%",
        "qty": "2",
        "raw": "Firefly Shell (51%, 2)"
      }
    ]
  },
  {
    "slug": "garter-snake",
    "name": "Garter Snake",
    "group": "Neutral",
    "description": "The Croquet Court snake has four harvestable scales, but its Tier 3 Omni-Hammer requirement makes them a planned haul.",
    "tier": null,
    "habitat": "Croquet Court",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Snake Scale (four harvestable scales",
        "pct": null,
        "qty": null,
        "raw": "Snake Scale (four harvestable scales"
      },
      {
        "name": "requires a Tier 3 Omni-Hammer)",
        "pct": null,
        "qty": null,
        "raw": "requires a Tier 3 Omni-Hammer)"
      }
    ]
  },
  {
    "slug": "ladybug",
    "name": "Ladybug",
    "group": "Neutral",
    "description": "Ladybugs graze peacefully until attacked, then charge or ram; parts always drop and the head is the extra target.",
    "tier": "2",
    "habitat": "Bridge; Ceremony Area; Croquet Court; Entrance Area; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area; Veggie Garden",
    "weakPoints": "Legs",
    "weaknesses": "Smashing (+15%); Fresh (+30%)",
    "resistances": "Stabbing (−25%); Spicy (−25%)",
    "drops": [
      {
        "name": "Ladybug Part",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Ladybug Part (100%, 1–5)"
      },
      {
        "name": "Ladybug Head",
        "pct": "51%",
        "qty": "1",
        "raw": "Ladybug Head (51%, 1)"
      }
    ]
  },
  {
    "slug": "potato-beetle",
    "name": "Potato Beetle",
    "group": "Neutral",
    "description": "The wild beetle always drops shell pieces and can yield its Head, the materials to target when collecting this buggy species.",
    "tier": "3",
    "habitat": "Bridge; Greenhouse Surroundings; Pergola Area; Pumpkin Patch; Veggie Garden",
    "weakPoints": "Legs",
    "weaknesses": "Smashing (+15%); Fresh (+15%)",
    "resistances": "Stabbing (−25%); Spicy (−25%)",
    "drops": [
      {
        "name": "Potato Beetle Shell",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Potato Beetle Shell (100%, 1–5)"
      },
      {
        "name": "Potato Beetle Head",
        "pct": "51%",
        "qty": "1",
        "raw": "Potato Beetle Head (51%, 1)"
      }
    ]
  },
  {
    "slug": "red-worker-ant",
    "name": "Red Worker Ant",
    "group": "Neutral",
    "description": "Red workers tolerate nearby players until disturbed; guaranteed parts and a low chance at an egg reward nest runs.",
    "tier": "1",
    "habitat": "Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Picnic Table Area; Anthills (Grounded 2); Snackbar Front Area",
    "weakPoints": "Eyes",
    "weaknesses": "Stabbing (+15%); Spicy (+15%)",
    "resistances": null,
    "drops": [
      {
        "name": "Red Ant Part",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Red Ant Part (100%, 1–2)"
      },
      {
        "name": "Red Ant Head",
        "pct": "31%",
        "qty": "1",
        "raw": "Red Ant Head (31%, 1)"
      },
      {
        "name": "Red Ant Egg",
        "pct": "2%",
        "qty": "1–2",
        "raw": "Red Ant Egg (2%, 1–2)"
      }
    ]
  },
  {
    "slug": "ancient-pond-jockey-swarm",
    "name": "Ancient Pond Jockey Swarm",
    "group": "Angry",
    "description": "This large pond-jockey swarm rushes together in the Abyss; clear the pack for guaranteed meat and a chance at Algae.",
    "tier": "3",
    "habitat": "Galleries; Monitoring Station; Rocky Chamber; Touchdown Zone",
    "weakPoints": null,
    "weaknesses": "Salty (+15%)",
    "resistances": null,
    "drops": [
      {
        "name": "Raw Pond Jockey Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Raw Pond Jockey Meat (100%, 1)"
      },
      {
        "name": "Algae",
        "pct": "31%",
        "qty": "2",
        "raw": "Algae (31%, 2)"
      }
    ]
  },
  {
    "slug": "black-soldier-ant",
    "name": "Black Soldier Ant",
    "group": "Angry",
    "description": "Black Soldier Ants defend anthill routes with mandible bites; their mandibles and Acid Glands are worth farming.",
    "tier": "3",
    "habitat": "Anthills (Grounded 2); Minor Caves; Gnarly Bark; Pergola Area; Greenhouse; Greenhouse Surroundings; Pumpkin Patch; Veggie Garden",
    "weakPoints": "Eyes",
    "weaknesses": "Stabbing (+15%); Spicy (+15%); Water (+100%)",
    "resistances": "Slashing (−25%); Sour (−75%)",
    "drops": [
      {
        "name": "Black Ant Mandibles",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Black Ant Mandibles (100%, 1–2)"
      },
      {
        "name": "Black Ant Part",
        "pct": "71%",
        "qty": "2",
        "raw": "Black Ant Part (71%, 2)"
      },
      {
        "name": "Black Ant Head",
        "pct": "51%",
        "qty": "1",
        "raw": "Black Ant Head (51%, 1)"
      }
    ]
  },
  {
    "slug": "bombardier-beetle",
    "name": "Bombardier Beetle",
    "group": "Angry",
    "description": "Bombardier Beetles spit caustic fluid to keep players back; their Boiling Gland is the key material to hunt.",
    "tier": "2",
    "habitat": "Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pumpkin Patch; Snackbar Front Area",
    "weakPoints": "Butt",
    "weaknesses": "Slashing (+15%); Fresh (+30%)",
    "resistances": "Stabbing (−25%); Spicy (−50%)",
    "drops": [
      {
        "name": "Bombardier Part",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Bombardier Part (100%, 1–3)"
      },
      {
        "name": "Boiling Gland",
        "pct": "70%",
        "qty": "1",
        "raw": "Boiling Gland (70%, 1)"
      },
      {
        "name": "Blistering Boiler",
        "pct": "4%",
        "qty": "1",
        "raw": "Blistering Boiler (4%, 1)"
      }
    ]
  },
  {
    "slug": "c-k-u",
    "name": "C.K.U.",
    "group": "Angry",
    "description": "This mechanical pond hunter attacks in the Monitoring Station and Rocky Chamber; its Diodes and Scrap Parts are useful robot materials.",
    "tier": "1",
    "habitat": "Monitoring Station; Rocky Chamber",
    "weakPoints": "Vent",
    "weaknesses": "Smashing (+15%)",
    "resistances": null,
    "drops": [
      {
        "name": "Roby's Scrap Parts",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Roby's Scrap Parts (100%, 1–3)"
      },
      {
        "name": "Roby's Diode",
        "pct": "64%",
        "qty": "1–2",
        "raw": "Roby's Diode (64%, 1–2)"
      },
      {
        "name": "Raw Pond Jockey Meat",
        "pct": "31%",
        "qty": "1",
        "raw": "Raw Pond Jockey Meat (31%, 1)"
      }
    ]
  },
  {
    "slug": "calico",
    "name": "Calico",
    "group": "Angry",
    "description": "Calico is a named koi at Skunk Pond with a 10% chance to drop a Koi Fish Scale for pond gear.",
    "tier": "5",
    "habitat": "Skunk Pond",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Koi Fish Scale",
        "pct": "10%",
        "qty": "1",
        "raw": "Koi Fish Scale (10%, 1)"
      }
    ]
  },
  {
    "slug": "chop-r",
    "name": "CHOP.R",
    "group": "Angry",
    "description": "CHOP.R's ranged attacks make it awkward to approach; its guaranteed Scrap Parts and chance at Diodes are the robot materials to collect.",
    "tier": "2",
    "habitat": "Monitoring Station; Rocky Chamber",
    "weakPoints": "Vent",
    "weaknesses": "Salty (+15%); Sour (+30%)",
    "resistances": "Slashing (−25%); Stabbing (−50%)",
    "drops": [
      {
        "name": "Roby's Scrap Parts",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Roby's Scrap Parts (100%, 1–3)"
      },
      {
        "name": "Roby's Diode",
        "pct": "64%",
        "qty": "1–2",
        "raw": "Roby's Diode (64%, 1–2)"
      },
      {
        "name": "Pond Jockey Roast",
        "pct": "20%",
        "qty": "1",
        "raw": "Pond Jockey Roast (20%, 1)"
      },
      {
        "name": "Cooked Tadpole Meat",
        "pct": "20%",
        "qty": "1",
        "raw": "Cooked Tadpole Meat (20%, 1)"
      }
    ]
  },
  {
    "slug": "cockroach-queen",
    "name": "Cockroach Queen",
    "group": "Angry",
    "description": "The Queen uses sweeping kicks and body slams; Roach Milk, a Roach Head, and a small Hogstopper chance make the fight worthwhile.",
    "tier": "2",
    "habitat": "Fire Pit; Gnarly Bark; Minor Caves; Anthills",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": "Fresh (−50%); Spicy (−50%); Woozy (−90%); Venom (−50%)",
    "drops": [
      {
        "name": "Roach Chunk",
        "pct": "100%",
        "qty": "4–9",
        "raw": "Roach Chunk (100%, 4–9)"
      },
      {
        "name": "Roach Milk",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Roach Milk (100%, 2–4)"
      },
      {
        "name": "Roach Head",
        "pct": "100%",
        "qty": "1",
        "raw": "Roach Head (100%, 1)"
      },
      {
        "name": "Rotten Food",
        "pct": "15%",
        "qty": "1",
        "raw": "Rotten Food (15%, 1)"
      },
      {
        "name": "Spoiled Meat",
        "pct": "15%",
        "qty": "1",
        "raw": "Spoiled Meat (15%, 1)"
      },
      {
        "name": "Fresh Billy Hog Bite",
        "pct": "10%",
        "qty": "1",
        "raw": "Fresh Billy Hog Bite (10%, 1)"
      },
      {
        "name": "Fresh Cookie Sandwich Bits",
        "pct": "10%",
        "qty": "1",
        "raw": "Fresh Cookie Sandwich Bits (10%, 1)"
      },
      {
        "name": "Fresh Apple Bits",
        "pct": "10%",
        "qty": "1",
        "raw": "Fresh Apple Bits (10%, 1)"
      },
      {
        "name": "Billy Hog Bite",
        "pct": "5%",
        "qty": "1",
        "raw": "Billy Hog Bite (5%, 1)"
      },
      {
        "name": "Cookie Sandwich Bits",
        "pct": "5%",
        "qty": "1",
        "raw": "Cookie Sandwich Bits (5%, 1)"
      },
      {
        "name": "Apple Bits",
        "pct": "5%",
        "qty": "1",
        "raw": "Apple Bits (5%, 1)"
      },
      {
        "name": "Everlasting Hogstopper",
        "pct": "3%",
        "qty": "1",
        "raw": "Everlasting Hogstopper (3%, 1)"
      },
      {
        "name": "Roach Milk",
        "pct": "100%",
        "qty": "4",
        "raw": "Roach Milk (100%, 4)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "100%",
        "qty": "2",
        "raw": "O.R.C. Receiver (100%, 2)"
      },
      {
        "name": "Roach Rage",
        "pct": "100%",
        "qty": "1",
        "raw": "Roach Rage (100%, 1)"
      }
    ]
  },
  {
    "slug": "dagon",
    "name": "Dagon",
    "group": "Angry",
    "description": "Dagon waits in the Monitoring Station, where defeating the named koi has a 10% chance to yield a Koi Fish Scale.",
    "tier": "5",
    "habitat": "Monitoring Station",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Koi Fish Scale",
        "pct": "10%",
        "qty": "1",
        "raw": "Koi Fish Scale (10%, 1)"
      }
    ]
  },
  {
    "slug": "diving-bell-spider",
    "name": "Diving Bell Spider",
    "group": "Angry",
    "description": "This spider hunts underwater and guards pond routes; its Chunk and Web Fiber are reliable materials for spider gear.",
    "tier": "2",
    "habitat": "Bridge; Gnarly Bark; Rocky Chamber; Skunk Pond",
    "weakPoints": null,
    "weaknesses": "Slashing (+30%); Salty (+30%)",
    "resistances": "Stabbing (−25%); Fresh (−25%)",
    "drops": [
      {
        "name": "Diving Bell Spider Chunk",
        "pct": "100%",
        "qty": "1",
        "raw": "Diving Bell Spider Chunk (100%, 1)"
      },
      {
        "name": "Web Fiber",
        "pct": "80%",
        "qty": "3",
        "raw": "Web Fiber (80%, 3)"
      }
    ]
  },
  {
    "slug": "green-shield-bug",
    "name": "Green Shield Bug",
    "group": "Angry",
    "description": "Its armor shrugs off light hits and its gas cloud punishes close range; hunt it for Super Stink Sacks.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark",
    "weakPoints": null,
    "weaknesses": "Stabbing (+15%); Fresh (+15%)",
    "resistances": "Smashing (−25%); Spicy (−75%); Woozy (−90%)",
    "drops": [
      {
        "name": "Green Shield Bug Parts",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Green Shield Bug Parts (100%, 2–4)"
      },
      {
        "name": "Super Stink Sack",
        "pct": "100%",
        "qty": "2–3",
        "raw": "Super Stink Sack (100%, 2–3)"
      },
      {
        "name": "Stinkbug Gas Sack",
        "pct": "1%",
        "qty": "1",
        "raw": "Stinkbug Gas Sack (1%, 1)"
      }
    ]
  },
  {
    "slug": "larva",
    "name": "Larva",
    "group": "Angry",
    "description": "Larvae burrow before rushing in, so watch the ground; Acid Glands are the drop to target alongside their spikes.",
    "tier": "1",
    "habitat": "Bridge; Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Ice Cream Cart Surroundings; Minor Caves; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area",
    "weakPoints": null,
    "weaknesses": "Slashing (+15%)",
    "resistances": "Smashing (−25%)",
    "drops": [
      {
        "name": "Larva Spike",
        "pct": "100%",
        "qty": "1",
        "raw": "Larva Spike (100%, 1)"
      },
      {
        "name": "Acid Gland",
        "pct": "51%",
        "qty": "1",
        "raw": "Acid Gland (51%, 1)"
      }
    ]
  },
  {
    "slug": "lawn-mite",
    "name": "Lawn Mite",
    "group": "Angry",
    "description": "Lawn Mites attack quickly and can swarm; their Fuzz is guaranteed, while Fang drops are less reliable.",
    "tier": "1",
    "habitat": "Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Greenhouse Surroundings; Ice Cream Cart Surroundings; Minor Caves; Ominent Onboarding Facility; Pergola Area; Picnic Table Area; Pine Hill; Snackbar Front Area",
    "weakPoints": null,
    "weaknesses": "Stabbing (+15%)",
    "resistances": null,
    "drops": [
      {
        "name": "Mite Fuzz",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Mite Fuzz (100%, 1–2)"
      },
      {
        "name": "Mite Fang",
        "pct": "37%",
        "qty": "1–2",
        "raw": "Mite Fang (37%, 1–2)"
      }
    ]
  },
  {
    "slug": "mosquito",
    "name": "Mosquito",
    "group": "Angry",
    "description": "Mosquitoes hover out of reach, then dart in for repeated bites; Beaks always drop, while Blood Sacks depend on feeding.",
    "tier": "2",
    "habitat": "Ceremony Area; Croquet Court; Entrance Area; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Snackbar Front Area; Statue Area; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Slashing (+15%); Fresh (+30%)",
    "resistances": "Smashing (−25%)",
    "drops": [
      {
        "name": "Mosquito Blood Sack",
        "pct": "100% if full of blood",
        "qty": "else 1%",
        "raw": "Mosquito Blood Sack (100% if full of blood, else 1%, 1)"
      },
      {
        "name": "Mosquito Beak",
        "pct": "100%",
        "qty": "1",
        "raw": "Mosquito Beak (100%, 1)"
      }
    ]
  },
  {
    "slug": "northern-scorpion",
    "name": "Northern Scorpion",
    "group": "Angry",
    "description": "A Northern Scorpion can burrow and strike with its venomous tail; its Pincers, Stinger, and Venom make it a high-value hunt.",
    "tier": "2",
    "habitat": "Axl; Ceremony Area; Croquet Court; Greenhouse; Entrance Area; Ice Cream Cart Surroundings; Minor Caves; Pine Hill; Pumpkin Patch; Snackbar Front Area",
    "weakPoints": "Butt, Stinger",
    "weaknesses": "Smashing (+15%)",
    "resistances": "Slashing (−25%); Fresh (−50%); Venom (−75%)",
    "drops": [
      {
        "name": "Northern Scorpion Chunk",
        "pct": "100%",
        "qty": "2–5",
        "raw": "Northern Scorpion Chunk (100%, 2–5)"
      },
      {
        "name": "Northern Scorpion Pincer",
        "pct": "64%",
        "qty": "1–2",
        "raw": "Northern Scorpion Pincer (64%, 1–2)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "63%",
        "qty": "2–4",
        "raw": "Scorpion Venom (63%, 2–4)"
      },
      {
        "name": "Northern Scorpion Stinger",
        "pct": "50–60%",
        "qty": "1",
        "raw": "Northern Scorpion Stinger (50–60%, 1)"
      },
      {
        "name": "Stabby Stinger",
        "pct": "4%",
        "qty": "1",
        "raw": "Stabby Stinger (4%, 1)"
      }
    ]
  },
  {
    "slug": "northern-scorpion-jr",
    "name": "Northern Scorpion Jr.",
    "group": "Angry",
    "description": "This juvenile lacks the adult's Pincer drop, but its chunks and Venom still help finish scorpion recipes.",
    "tier": "2",
    "habitat": "Axl; Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Greenhouse; Ice Cream Cart; Ice Cream Cart Surroundings; Minor Caves; Pergola Area; Picnic Table Area; Pine Hill; O.R.C. Caves; Snackbar Front Area",
    "weakPoints": "Butt, Stinger",
    "weaknesses": "Smashing (+15%)",
    "resistances": "Slashing (−25%); Fresh (−50%); Venom (−50%)",
    "drops": [
      {
        "name": "Northern Scorpion Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Northern Scorpion Chunk (100%, 1–2)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "50–63%",
        "qty": "1–2",
        "raw": "Scorpion Venom (50–63%, 1–2)"
      }
    ]
  },
  {
    "slug": "northern-scorpling",
    "name": "Northern Scorpling",
    "group": "Angry",
    "description": "It drops only Northern Scorpion Chunks, so it is useful for basic parts but will not supply Venom or a Stinger.",
    "tier": "2",
    "habitat": "Axl; Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Greenhouse; Ice Cream Cart; Ice Cream Cart Surroundings; Minor Caves; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; O.R.C. Caves; Snackbar Front Area",
    "weakPoints": null,
    "weaknesses": "Smashing (+15%)",
    "resistances": "Slashing (−25%); Fresh (−50%); Venom (−50%)",
    "drops": [
      {
        "name": "Northern Scorpion Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Northern Scorpion Chunk (100%, 1–2)"
      }
    ]
  },
  {
    "slug": "orb-weaver",
    "name": "Orb Weaver",
    "group": "Angry",
    "description": "Orb Weavers combine bites with web attacks that slow movement; their Fangs and Chunks are the main crafting drops.",
    "tier": "2",
    "habitat": "O.R.C. Caves; Bridge; Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Spicy (+30%)",
    "resistances": "Stabbing (−25%); Fresh (−25%); Venom (−50%)",
    "drops": [
      {
        "name": "Orb Weaver Chunk",
        "pct": "100%",
        "qty": "2–5",
        "raw": "Orb Weaver Chunk (100%, 2–5)"
      },
      {
        "name": "Orb Weaver Fang",
        "pct": "70%",
        "qty": "1–2",
        "raw": "Orb Weaver Fang (70%, 1–2)"
      },
      {
        "name": "Web Fiber",
        "pct": "51%",
        "qty": "4",
        "raw": "Web Fiber (51%, 4)"
      }
    ]
  },
  {
    "slug": "orb-weaver-jr",
    "name": "Orb Weaver Jr.",
    "group": "Angry",
    "description": "This smaller spider uses quick bites and yields fewer Chunks than an adult; Web Fiber is guaranteed but Fangs are not.",
    "tier": "1",
    "habitat": "Bridge; O.R.C. Caves; Ceremony Area; Entrance Area; Fire Pit; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Minor Caves; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Snackbar Front Area; Anthills (Grounded 2); Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Spicy (+30%)",
    "resistances": "Stabbing (−25%); Fresh (−25%); Venom (−50%)",
    "drops": [
      {
        "name": "Orb Weaver Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Orb Weaver Chunk (100%, 1–2)"
      },
      {
        "name": "Web Fiber",
        "pct": "50%",
        "qty": "2",
        "raw": "Web Fiber (50%, 2)"
      }
    ]
  },
  {
    "slug": "oriole",
    "name": "Oriole",
    "group": "Angry",
    "description": "Oriole is a named koi in Skunk Pond with a 10% chance to drop a Koi Fish Scale for pond gear.",
    "tier": "5",
    "habitat": "Skunk Pond",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Koi Fish Scale",
        "pct": "10%",
        "qty": "1",
        "raw": "Koi Fish Scale (10%, 1)"
      }
    ]
  },
  {
    "slug": "papa-toe-biter",
    "name": "Papa Toe Biter",
    "group": "Angry",
    "description": "Papa guards eggs aggressively; four guaranteed Toe Biter Eggs plus Shells, Claws, and Venom make the hunt unusually rewarding.",
    "tier": "4",
    "habitat": "Gnarly Bark",
    "weakPoints": "Butt",
    "weaknesses": "Spicy (+15%)",
    "resistances": "Slashing (−50%); Fresh (−50%); Woozy (−90%); Venom (−50%); Water (−35%)",
    "drops": [
      {
        "name": "Toe Biter Shell",
        "pct": "100%",
        "qty": "3–6",
        "raw": "Toe Biter Shell (100%, 3–6)"
      },
      {
        "name": "Toe Biter Egg",
        "pct": "100%",
        "qty": "4",
        "raw": "Toe Biter Egg (100%, 4)"
      },
      {
        "name": "Toe Biter Venom",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Toe Biter Venom (100%, 1–3)"
      },
      {
        "name": "Toe Biter Claw",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Toe Biter Claw (100%, 1–2)"
      },
      {
        "name": "Toe Biter Head",
        "pct": "75%",
        "qty": "1",
        "raw": "Toe Biter Head (75%, 1)"
      },
      {
        "name": "Tickled Toenail",
        "pct": "4%",
        "qty": "1",
        "raw": "Tickled Toenail (4%, 1)"
      }
    ]
  },
  {
    "slug": "pincher-earwig",
    "name": "Pincher Earwig",
    "group": "Angry",
    "description": "Its powerful pincers punish close attacks; Earwig Pincers drop often, and the rare Pincer Pincher is worth extra kills.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Greenhouse Surroundings; Minor Caves; O.R.C. Caves; Pergola Area; Pumpkin Patch; Scarecrow; Anthills (Grounded 2); Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Sour (+15%)",
    "resistances": "Spicy (−25%)",
    "drops": [
      {
        "name": "Earwig Part",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Earwig Part (100%, 2–4)"
      },
      {
        "name": "Earwig Pincer",
        "pct": "84%",
        "qty": "1–2",
        "raw": "Earwig Pincer (84%, 1–2)"
      },
      {
        "name": "Earwig Head",
        "pct": "50%",
        "qty": "1",
        "raw": "Earwig Head (50%, 1)"
      },
      {
        "name": "Pincer Pincher",
        "pct": "4%",
        "qty": "1",
        "raw": "Pincer Pincher (4%, 1)"
      }
    ]
  },
  {
    "slug": "pond-jockey-swarm",
    "name": "Pond Jockey Swarm",
    "group": "Angry",
    "description": "The pond-floor swarm attacks together; defeat it for guaranteed Pond Jockey Meat and a chance to gather Algae.",
    "tier": "3",
    "habitat": "Bridge; Skunk Pond",
    "weakPoints": null,
    "weaknesses": "Salty (+15%)",
    "resistances": null,
    "drops": [
      {
        "name": "Raw Pond Jockey Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Raw Pond Jockey Meat (100%, 1)"
      },
      {
        "name": "Algae",
        "pct": "26%",
        "qty": "2",
        "raw": "Algae (26%, 2)"
      }
    ]
  },
  {
    "slug": "praying-mantis-nymph",
    "name": "Praying Mantis Nymph",
    "group": "Angry",
    "description": "The nymph's fast claw combos make it dangerous in melee; hunt for its Claws and the rare Cleaving Claw.",
    "tier": "3",
    "habitat": "Ceremony Area; Croquet Court; Entrance Area; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area; Veggie Garden",
    "weakPoints": "Eyes",
    "weaknesses": "Slashing (+15%); Fresh (+15%)",
    "resistances": "Smashing (−25%); Stabbing (−50%); Spicy (−50%)",
    "drops": [
      {
        "name": "Praying Mantis Chunk",
        "pct": "100%",
        "qty": "2–6",
        "raw": "Praying Mantis Chunk (100%, 2–6)"
      },
      {
        "name": "Praying Mantis Claw",
        "pct": "76%",
        "qty": "1–2",
        "raw": "Praying Mantis Claw (76%, 1–2)"
      },
      {
        "name": "Praying Mantis Head",
        "pct": "50%",
        "qty": "1",
        "raw": "Praying Mantis Head (50%, 1)"
      },
      {
        "name": "Cleaving Claw",
        "pct": "2%",
        "qty": "1",
        "raw": "Cleaving Claw (2%, 1)"
      }
    ]
  },
  {
    "slug": "red-soldier-ant",
    "name": "Red Soldier Ant",
    "group": "Angry",
    "description": "Red soldiers defend nest territory in groups; their Mandibles and Acid Glands are useful ant materials.",
    "tier": "1",
    "habitat": "Entrance Area; Fire Pit; Picnic Table Area; Anthills (Grounded 2); Snackbar Front Area",
    "weakPoints": "Eyes",
    "weaknesses": "Stabbing (+15%); Spicy (+15%)",
    "resistances": "Slashing (−25%)",
    "drops": [
      {
        "name": "Red Ant Part",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Red Ant Part (100%, 1–2)"
      },
      {
        "name": "Red Ant Mandibles",
        "pct": "81%",
        "qty": "1–2",
        "raw": "Red Ant Mandibles (81%, 1–2)"
      },
      {
        "name": "Acid Gland",
        "pct": "51%",
        "qty": "2",
        "raw": "Acid Gland (51%, 2)"
      },
      {
        "name": "Red Ant Head",
        "pct": "30%",
        "qty": "1",
        "raw": "Red Ant Head (30%, 1)"
      }
    ]
  },
  {
    "slug": "rust-beetle",
    "name": "Rust Beetle",
    "group": "Angry",
    "description": "Rust Beetles charge and have heavy defenses; their parts are guaranteed and their Boiling Gland drops often.",
    "tier": "3",
    "habitat": "Gnarly Bark; Greenhouse; Greenhouse Surroundings; Minor Caves; Pumpkin Patch; Anthills (Grounded 2); O.R.C. Caves",
    "weakPoints": "Butt",
    "weaknesses": "Slashing (+15%); Water (+100%)",
    "resistances": "Stabbing (−25%); Sour (−75%)",
    "drops": [
      {
        "name": "Rust Beetle Parts",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Rust Beetle Parts (100%, 1–3)"
      },
      {
        "name": "Boiling Gland",
        "pct": "70%",
        "qty": "1",
        "raw": "Boiling Gland (70%, 1)"
      }
    ]
  },
  {
    "slug": "sauc-r",
    "name": "SAUC.R",
    "group": "Angry",
    "description": "SAUC.R fires at range and uses Sizzle; its Scrap Parts always drop, with Diodes and Spicy Shards as extra materials.",
    "tier": "2",
    "habitat": "Monitoring Station",
    "weakPoints": null,
    "weaknesses": "Salty (+15%); Sour (+30%)",
    "resistances": "Slashing (−25%); Stabbing (−50%)",
    "drops": [
      {
        "name": "Roby's Scrap Parts",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Roby's Scrap Parts (100%, 1–3)"
      },
      {
        "name": "Roby's Diode",
        "pct": "64%",
        "qty": "1–2",
        "raw": "Roby's Diode (64%, 1–2)"
      },
      {
        "name": "Spicy Shard",
        "pct": "26%",
        "qty": "2",
        "raw": "Spicy Shard (26%, 2)"
      }
    ]
  },
  {
    "slug": "spiderling",
    "name": "Spiderling",
    "group": "Angry",
    "description": "Spiderlings attack in groups; each drops Web Fiber, while an Orb Weaver Chunk is only a rare bonus.",
    "tier": "1",
    "habitat": "Ceremony Area; Croquet Court; Entrance Area; Fire Pit; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Anthills (Grounded 2)",
    "weakPoints": null,
    "weaknesses": "Spicy (+30%)",
    "resistances": "Stabbing (−25%); Fresh (−25%); Venom (−50%)",
    "drops": [
      {
        "name": "Web Fiber",
        "pct": "100%",
        "qty": "1",
        "raw": "Web Fiber (100%, 1)"
      },
      {
        "name": "Orb Weaver Chunk",
        "pct": "1%",
        "qty": "1",
        "raw": "Orb Weaver Chunk (1%, 1)"
      }
    ]
  },
  {
    "slug": "spiny-water-flea",
    "name": "Spiny Water Flea",
    "group": "Angry",
    "description": "Spiny Water Fleas attack near the pond floor; Meat always drops and Algae can appear in extra bundles.",
    "tier": "3",
    "habitat": "Gnarly Bark; Skunk Pond",
    "weakPoints": null,
    "weaknesses": "Stabbing (+15%); Sour (+30%)",
    "resistances": "Slashing (−50%); Fresh (−25%)",
    "drops": [
      {
        "name": "Water Flea Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Water Flea Meat (100%, 1)"
      },
      {
        "name": "Algae",
        "pct": "4%",
        "qty": "1–4",
        "raw": "Algae (4%, 1–4)"
      }
    ]
  },
  {
    "slug": "stinkbug",
    "name": "Stinkbug",
    "group": "Angry",
    "description": "Stinkbugs release clouds that punish players who crowd them; their Gas Sacks are the payoff for fighting one.",
    "tier": "2",
    "habitat": "Ceremony Area; Croquet Court; Fire Pit; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Pine Hill; Pumpkin Patch; Snackbar Front Area; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Stabbing (+15%); Fresh (+15%)",
    "resistances": "Smashing (−25%); Woozy (−90%)",
    "drops": [
      {
        "name": "Stinkbug Part",
        "pct": "100%",
        "qty": "2–5",
        "raw": "Stinkbug Part (100%, 2–5)"
      },
      {
        "name": "Stinkbug Gas Sack",
        "pct": "51%",
        "qty": "2",
        "raw": "Stinkbug Gas Sack (51%, 2)"
      }
    ]
  },
  {
    "slug": "striped-bark-scorpion",
    "name": "Striped Bark Scorpion",
    "group": "Angry",
    "description": "This bark scorpion combines venom stabs with pincer attacks; its Stinger, Pincer, and Chunks feed striped gear.",
    "tier": "4",
    "habitat": "Gnarly Bark; Pergola Area",
    "weakPoints": "Butt, Stinger",
    "weaknesses": "Smashing (+15%)",
    "resistances": "Slashing (−25%); Fresh (−50%); Venom (−75%)",
    "drops": [
      {
        "name": "Striped Scorpion Chunk",
        "pct": "100%",
        "qty": "2–5",
        "raw": "Striped Scorpion Chunk (100%, 2–5)"
      },
      {
        "name": "Striped Scorpion Pincer",
        "pct": "64%",
        "qty": "1–2",
        "raw": "Striped Scorpion Pincer (64%, 1–2)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "63%",
        "qty": "2–4",
        "raw": "Scorpion Venom (63%, 2–4)"
      },
      {
        "name": "Striped Scorpion Stinger",
        "pct": "60%",
        "qty": "1",
        "raw": "Striped Scorpion Stinger (60%, 1)"
      },
      {
        "name": "Stabby Stinger",
        "pct": "4%",
        "qty": "1",
        "raw": "Stabby Stinger (4%, 1)"
      }
    ]
  },
  {
    "slug": "striped-bark-scorpion-jr",
    "name": "Striped Bark Scorpion Jr.",
    "group": "Angry",
    "description": "The juvenile drops Chunks and Venom but not the adult's Pincer or Stinger, supplying the smaller striped-scorpion set.",
    "tier": "3",
    "habitat": "Gnarly Bark; Pergola Area",
    "weakPoints": "Butt, Stinger",
    "weaknesses": "Smashing (+15%)",
    "resistances": "Slashing (−25%); Fresh (−50%); Venom (−50%)",
    "drops": [
      {
        "name": "Striped Scorpion Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Striped Scorpion Chunk (100%, 1–2)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "63%",
        "qty": "1–2",
        "raw": "Scorpion Venom (63%, 1–2)"
      }
    ]
  },
  {
    "slug": "striped-bark-scorpling",
    "name": "Striped Bark Scorpling",
    "group": "Angry",
    "description": "This young striped scorpion only leaves Chunks, so it is the basic part source rather than a Venom or Stinger hunt.",
    "tier": "3",
    "habitat": "Gnarly Bark",
    "weakPoints": null,
    "weaknesses": "Smashing (+15%)",
    "resistances": "Slashing (−25%); Fresh (−50%); Venom (−50%)",
    "drops": [
      {
        "name": "Striped Scorpion Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Striped Scorpion Chunk (100%, 1–2)"
      }
    ]
  },
  {
    "slug": "sunny",
    "name": "Sunny",
    "group": "Angry",
    "description": "Sunny is a named koi at Skunk Pond; the hunt is mainly for its 10% chance at a Koi Fish Scale.",
    "tier": "5",
    "habitat": "Skunk Pond",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": null,
    "drops": [
      {
        "name": "Koi Fish Scale",
        "pct": "10%",
        "qty": "1",
        "raw": "Koi Fish Scale (10%, 1)"
      }
    ]
  },
  {
    "slug": "termite-king",
    "name": "Termite King",
    "group": "Angry",
    "description": "The Termite King defends the Den; his Carapace, Chompers, and Parts make the chamber's toughest termite fight worth clearing.",
    "tier": "4",
    "habitat": "Woodpile (Termite Den)",
    "weakPoints": null,
    "weaknesses": "Stabbing (+15%); Spicy (+30%); Sour (+30%)",
    "resistances": "Slashing (−25%); Salty (−50%); Woozy (−90%)",
    "drops": [
      {
        "name": "Termite King Carapace",
        "pct": "100%",
        "qty": "4",
        "raw": "Termite King Carapace (100%, 4)"
      },
      {
        "name": "Termite Part",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Termite Part (100%, 1–3)"
      },
      {
        "name": "Termite Chompers",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Termite Chompers (100%, 1–2)"
      }
    ]
  },
  {
    "slug": "termite-soldier",
    "name": "Termite Soldier",
    "group": "Angry",
    "description": "Termite Soldiers swarm and can spit acid; guaranteed Chompers and Acid Glands are the main reason to engage them.",
    "tier": "4",
    "habitat": "Woodpile (Termite Den)",
    "weakPoints": null,
    "weaknesses": "Stabbing (+15%); Spicy (+30%); Sour (+30%)",
    "resistances": "Slashing (−25%); Salty (−50%); Woozy (−90%)",
    "drops": [
      {
        "name": "Termite Part",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Termite Part (100%, 1–3)"
      },
      {
        "name": "Termite Chompers",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Termite Chompers (100%, 1–2)"
      },
      {
        "name": "Acid Gland",
        "pct": "75%",
        "qty": "2",
        "raw": "Acid Gland (75%, 2)"
      }
    ]
  },
  {
    "slug": "termite-worker",
    "name": "Termite Worker",
    "group": "Angry",
    "description": "Workers patrol Woodpile passages and attack intruders; guaranteed Parts and a chance at Acid Glands reward each fight.",
    "tier": "4",
    "habitat": "Woodpile (Termite Den)",
    "weakPoints": null,
    "weaknesses": "Stabbing (+15%); Spicy (+30%); Sour (+30%)",
    "resistances": "Slashing (−25%); Salty (−50%); Woozy (−90%)",
    "drops": [
      {
        "name": "Termite Part",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Termite Part (100%, 1–3)"
      },
      {
        "name": "Acid Gland",
        "pct": "51%",
        "qty": "1",
        "raw": "Acid Gland (51%, 1)"
      }
    ]
  },
  {
    "slug": "tick",
    "name": "Tick",
    "group": "Angry",
    "description": "Ticks leap to latch and drain; their Tick Fangs drop every time, while Feasting Fangs are a rare material.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark",
    "weakPoints": null,
    "weaknesses": "Spicy (+15%)",
    "resistances": "Smashing (−50%); Fresh (−50%); Salty (−25%)",
    "drops": [
      {
        "name": "Tick Fang",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Tick Fang (100%, 1–3)"
      },
      {
        "name": "Feasting Fangs",
        "pct": "1%",
        "qty": "1",
        "raw": "Feasting Fangs (1%, 1)"
      }
    ]
  },
  {
    "slug": "tiger-mosquito",
    "name": "Tiger Mosquito",
    "group": "Angry",
    "description": "This mosquito dives quickly and strikes with its Beak; its Blood Sack is reliable only after it has fed.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Pergola Area; Skunk Pond",
    "weakPoints": null,
    "weaknesses": "Slashing (+15%); Fresh (+15%)",
    "resistances": "Smashing (−25%)",
    "drops": [
      {
        "name": "Mosquito Blood Sack",
        "pct": "100% if full of blood",
        "qty": "else 1%",
        "raw": "Mosquito Blood Sack (100% if full of blood, else 1%, 1)"
      },
      {
        "name": "Tiger Mosquito Beak",
        "pct": "100%",
        "qty": "1",
        "raw": "Tiger Mosquito Beak (100%, 1)"
      }
    ]
  },
  {
    "slug": "toe-biter",
    "name": "Toe Biter",
    "group": "Angry",
    "description": "Toe Biters snap at close range near water; their Shells and occasional Claws support pond armor.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Skunk Pond; Rocky Chamber; Touchdown Zone",
    "weakPoints": "Butt",
    "weaknesses": "Spicy (+15%)",
    "resistances": "Slashing (−50%); Fresh (−50%); Woozy (−90%); Venom (−50%); Water (−35%)",
    "drops": [
      {
        "name": "Toe Biter Shell",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Toe Biter Shell (100%, 2–4)"
      },
      {
        "name": "Toe Biter Claw",
        "pct": "60%",
        "qty": "1",
        "raw": "Toe Biter Claw (60%, 1)"
      }
    ]
  },
  {
    "slug": "toe-biter-leviathan",
    "name": "Toe Biter Leviathan",
    "group": "Angry",
    "description": "This giant Toe Biter hits heavily in the Rocky Chamber; its Head, Venom, and Tickled Toenail are rare pieces worth hunting.",
    "tier": "4",
    "habitat": "Rocky Chamber",
    "weakPoints": "Butt",
    "weaknesses": "Spicy (+15%)",
    "resistances": "Slashing (−50%); Fresh (−50%); Woozy (−90%); Venom (−50%); Water (−35%)",
    "drops": [
      {
        "name": "Toe Biter Shell",
        "pct": "100%",
        "qty": "3–6",
        "raw": "Toe Biter Shell (100%, 3–6)"
      },
      {
        "name": "Toe Biter Venom",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Toe Biter Venom (100%, 1–3)"
      },
      {
        "name": "Toe Biter Claw",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Toe Biter Claw (100%, 1–2)"
      },
      {
        "name": "Toe Biter Head",
        "pct": "75%",
        "qty": "1",
        "raw": "Toe Biter Head (75%, 1)"
      },
      {
        "name": "Tickled Toenail",
        "pct": "4%",
        "qty": "1",
        "raw": "Tickled Toenail (4%, 1)"
      }
    ]
  },
  {
    "slug": "toe-biter-nymph",
    "name": "Toe Biter Nymph",
    "group": "Angry",
    "description": "Nymphs gather near water and drop Shell plates, making them the lighter source of Toe Biter armor.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Skunk Pond; Rocky Chamber; Touchdown Zone",
    "weakPoints": null,
    "weaknesses": "Spicy (+15%)",
    "resistances": "Slashing (−50%); Fresh (−50%); Woozy (−90%); Venom (−50%); Water (−35%)",
    "drops": [
      {
        "name": "Toe Biter Shell",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Toe Biter Shell (100%, 1–3)"
      }
    ]
  },
  {
    "slug": "wasp",
    "name": "Wasp",
    "group": "Angry",
    "description": "Wasps sting and fire ranged shots from the air; their Shells and Legs drop reliably, so watch overhead while farming them.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Pumpkin Patch; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Salty (+15%)",
    "resistances": "Slashing (−25%); Stabbing (−50%); Explosive (−50%)",
    "drops": [
      {
        "name": "Wasp Shell",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Wasp Shell (100%, 1–5)"
      },
      {
        "name": "Wasp Leg",
        "pct": "51%",
        "qty": "2",
        "raw": "Wasp Leg (51%, 2)"
      },
      {
        "name": "Pollen",
        "pct": "26%",
        "qty": "4",
        "raw": "Pollen (26%, 4)"
      }
    ]
  },
  {
    "slug": "wasp-drone",
    "name": "Wasp Drone",
    "group": "Angry",
    "description": "The larger drone fights alongside other wasps; kill it to reduce aerial pressure and collect its Shell and Legs.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Pumpkin Patch; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Salty (+15%)",
    "resistances": "Slashing (−25%); Stabbing (−50%); Spicy (−25%); Explosive (−50%)",
    "drops": [
      {
        "name": "Wasp Shell",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Wasp Shell (100%, 1–5)"
      },
      {
        "name": "Wasp Leg",
        "pct": "51%",
        "qty": "2",
        "raw": "Wasp Leg (51%, 2)"
      },
      {
        "name": "Pollen",
        "pct": "26%",
        "qty": "4",
        "raw": "Pollen (26%, 4)"
      }
    ]
  },
  {
    "slug": "water-flea",
    "name": "Water Flea",
    "group": "Angry",
    "description": "Water Fleas dart through ponds and are easy to miss; Raw Meat is guaranteed, with occasional Algae.",
    "tier": null,
    "habitat": "Gnarly Bark; Skunk Pond",
    "weakPoints": null,
    "weaknesses": "Stabbing (+30%); Salty (+30%)",
    "resistances": "Slashing (−50%); Fresh (−25%)",
    "drops": [
      {
        "name": "Water Flea Meat",
        "pct": "100%",
        "qty": "1",
        "raw": "Water Flea Meat (100%, 1)"
      },
      {
        "name": "Algae",
        "pct": "4%",
        "qty": "1–4",
        "raw": "Algae (4%, 1–4)"
      }
    ]
  },
  {
    "slug": "whipper-earwig",
    "name": "Whipper Earwig",
    "group": "Angry",
    "description": "Its tail lash reaches beyond the Earwig's pincers, so avoid its range; the rare Pincer Pincher is the hunting prize.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; O.R.C. Caves; Greenhouse Surroundings; Minor Caves; Pergola Area; Pumpkin Patch; Scarecrow; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Sour (+15%)",
    "resistances": "Spicy (−25%)",
    "drops": [
      {
        "name": "Earwig Part",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Earwig Part (100%, 2–4)"
      },
      {
        "name": "Earwig Pincer",
        "pct": "84%",
        "qty": "1–2",
        "raw": "Earwig Pincer (84%, 1–2)"
      },
      {
        "name": "Earwig Head",
        "pct": "50%",
        "qty": "1",
        "raw": "Earwig Head (50%, 1)"
      },
      {
        "name": "Pincer Pincher",
        "pct": "4%",
        "qty": "1",
        "raw": "Pincer Pincher (4%, 1)"
      }
    ]
  },
  {
    "slug": "wolf-spider",
    "name": "Wolf Spider",
    "group": "Angry",
    "description": "Wolf Spiders patrol at night and use venomous lunges; their Fangs and Venom are valuable, but the fight is high-risk.",
    "tier": "3",
    "habitat": "Ceremony Area; Fire Pit; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Spicy (+15%)",
    "resistances": "Smashing (−50%); Stabbing (−50%); Fresh (−50%); Venom (−90%)",
    "drops": [
      {
        "name": "Wolf Spider Chunk",
        "pct": "100%",
        "qty": "3–6",
        "raw": "Wolf Spider Chunk (100%, 3–6)"
      },
      {
        "name": "Wolf Spider Fang",
        "pct": "84%",
        "qty": "1–2",
        "raw": "Wolf Spider Fang (84%, 1–2)"
      },
      {
        "name": "Spider Venom",
        "pct": "81%",
        "qty": "1–3",
        "raw": "Spider Venom (81%, 1–3)"
      }
    ]
  },
  {
    "slug": "axl",
    "name": "Axl",
    "group": "Bosses",
    "description": "Axl resists most damage until stunned; strike his exposed rump, then collect Tarantula Chunks, Fangs, Talons, and Venom.",
    "tier": "3",
    "habitat": "Pine Hill",
    "weakPoints": "Butt",
    "weaknesses": null,
    "resistances": "Stabbing (−50%); Fresh (−50%); Explosive (−50%); Venom (−90%); Water (−35%)",
    "drops": [
      {
        "name": "Tarantula Chunk",
        "pct": "100%",
        "qty": "3–4",
        "raw": "Tarantula Chunk (100%, 3–4)"
      },
      {
        "name": "Tarantula Talon",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Tarantula Talon (100%, 2–4)"
      },
      {
        "name": "Tarantula Fang",
        "pct": "100%",
        "qty": "2",
        "raw": "Tarantula Fang (100%, 2)"
      },
      {
        "name": "Tarantula Venom",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Tarantula Venom (100%, 1–2)"
      },
      {
        "name": "Nightstalker's Bane",
        "pct": "1%",
        "qty": "1",
        "raw": "Nightstalker's Bane (1%, 1)"
      }
    ]
  },
  {
    "slug": "king-dozer",
    "name": "King Dozer",
    "group": "Bosses",
    "description": "King Dozer's resistance rises between phases; aim for his eyes and collect Lizard Horns, Scales, and Searing Stone.",
    "tier": "3",
    "habitat": "Greenhouse Surroundings",
    "weakPoints": "Eyes",
    "weaknesses": null,
    "resistances": "Slashing (−25%); Spicy (−50%); Explosive (−50%); Water (−35%)",
    "drops": [
      {
        "name": "Lizard Scale",
        "pct": "100%",
        "qty": "3–5",
        "raw": "Lizard Scale (100%, 3–5)"
      },
      {
        "name": "Lizard Horn",
        "pct": "100%",
        "qty": "2",
        "raw": "Lizard Horn (100%, 2)"
      },
      {
        "name": "Searing Stone",
        "pct": "100%",
        "qty": "1",
        "raw": "Searing Stone (100%, 1)"
      },
      {
        "name": "King Dozer's Light",
        "pct": "1%",
        "qty": "1",
        "raw": "King Dozer's Light (1%, 1)"
      }
    ]
  },
  {
    "slug": "skritch",
    "name": "Skritch",
    "group": "Bosses",
    "description": "Skritch's fast combos and burrowing keep the Woodpile arena moving; the Centipede Antenna and Ichor of Dread reward the summoned fight.",
    "tier": "4",
    "habitat": "Fire Pit; Woodpile (Sacrificial Pit)",
    "weakPoints": "Underbelly",
    "weaknesses": null,
    "resistances": "Smashing (−75%); Stabbing (−75%); Fresh (−75%); Spicy (−75%); Sour (−75%); Explosive (−50%); Venom (−90%)",
    "drops": [
      {
        "name": "Centipede Leg",
        "pct": "100%",
        "qty": "3–9",
        "raw": "Centipede Leg (100%, 3–9)"
      },
      {
        "name": "Centipede Segment",
        "pct": "100%",
        "qty": "4–5",
        "raw": "Centipede Segment (100%, 4–5)"
      },
      {
        "name": "Centipede Venom",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Centipede Venom (100%, 1–5)"
      },
      {
        "name": "Centipede Antenna",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Centipede Antenna (100%, 1–3)"
      },
      {
        "name": "Ichor of Dread",
        "pct": "1%",
        "qty": "1",
        "raw": "Ichor of Dread (1%, 1)"
      }
    ]
  },
  {
    "slug": "the-masked-fighter",
    "name": "The Masked Fighter",
    "group": "Bosses",
    "description": "The Masked Fighter's quick melee attacks pressure players to stay mobile during its Archives boss encounter.",
    "tier": "3",
    "habitat": "Ominent Field Archives",
    "weakPoints": null,
    "weaknesses": "Fresh (+10%)",
    "resistances": "Spicy (−25%); Sour (−50%); Venom (−50%); Water (−35%)",
    "drops": []
  },
  {
    "slug": "the-masked-stranger",
    "name": "The Masked Stranger",
    "group": "Bosses",
    "description": "The Masked Stranger presses with fast sword attacks in the Network Center; reaching the area's end triggers the boss encounter.",
    "tier": "3",
    "habitat": "Network Center",
    "weakPoints": null,
    "weaknesses": "Fresh (+10%)",
    "resistances": "Spicy (−25%); Venom (−50%)",
    "drops": []
  },
  {
    "slug": "o-r-c-bee",
    "name": "O.R.C. Bee",
    "group": "O.R.C.",
    "description": "The modified bee adds a chance at a Receiver to its Stinger and Fuzz haul, making it more useful than a regular bee.",
    "tier": "2",
    "habitat": "O.R.C. Waves; Ice Cream Cart Surroundings; Statue Area; Pumpkin Patch",
    "weakPoints": "Eyes",
    "weaknesses": "Slashing (+25%); Sour (+25%)",
    "resistances": "Smashing (−25%)",
    "drops": [
      {
        "name": "Bee Fuzz",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Bee Fuzz (100%, 2–4)"
      },
      {
        "name": "Pollen",
        "pct": "100% if carrying pollen",
        "qty": "else 1%",
        "raw": "Pollen (100% if carrying pollen, else 1%, 2)"
      },
      {
        "name": "Bee Stinger",
        "pct": "31–41%",
        "qty": "1",
        "raw": "Bee Stinger (31–41%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "25–35%",
        "qty": "1",
        "raw": "O.R.C. Receiver (25–35%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-black-soldier-ant",
    "name": "O.R.C. Black Soldier Ant",
    "group": "O.R.C.",
    "description": "This modified anthill guard adds a Receiver chance to its guaranteed Mandibles, with Black Ant Parts and the Head as less certain extras.",
    "tier": "3",
    "habitat": "O.R.C. Waves; MIX.R.S; Pumpkin Patch; Anthills (Grounded 2)",
    "weakPoints": "Eyes",
    "weaknesses": "Spicy (+25%); Stabbing (+25%)",
    "resistances": "Sour (−50%); Slashing (−25%)",
    "drops": [
      {
        "name": "Black Ant Mandibles",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Black Ant Mandibles (100%, 1–2)"
      },
      {
        "name": "Black Ant Part",
        "pct": "71%",
        "qty": "2",
        "raw": "Black Ant Part (71%, 2)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "25–60%",
        "qty": "1",
        "raw": "O.R.C. Receiver (25–60%, 1)"
      },
      {
        "name": "Black Ant Head",
        "pct": "51%",
        "qty": "1",
        "raw": "Black Ant Head (51%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-blue-butterfly",
    "name": "O.R.C. Blue Butterfly",
    "group": "O.R.C.",
    "description": "Unlike the ordinary butterfly, this modified one can yield a Receiver alongside Scales and the rare Shivering Scale.",
    "tier": "2",
    "habitat": "Fire Pit; Ceremony Area; O.R.C. Waves; Pine Hill; Pumpkin Patch",
    "weakPoints": null,
    "weaknesses": "Spicy (+25%); Slashing (+25%)",
    "resistances": "Fresh (−50%); Smashing (−25%)",
    "drops": [
      {
        "name": "Blue Butterfly Chunk",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Blue Butterfly Chunk (100%, 1–5)"
      },
      {
        "name": "Blue Butterfly Scales",
        "pct": "63–88%",
        "qty": "1–2",
        "raw": "Blue Butterfly Scales (63–88%, 1–2)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "35–50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (35–50%, 1)"
      },
      {
        "name": "Blue Butterfly Wing",
        "pct": "30–40%",
        "qty": "1",
        "raw": "Blue Butterfly Wing (30–40%, 1)"
      },
      {
        "name": "Shivering Scale",
        "pct": "1–4%",
        "qty": "1",
        "raw": "Shivering Scale (1–4%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-bombardier-beetle",
    "name": "O.R.C. Bombardier Beetle",
    "group": "O.R.C.",
    "description": "This modified beetle adds a Receiver chance to its Boiling Gland drop, with a rare Blistering Boiler still worth farming.",
    "tier": "2",
    "habitat": "Fire Pit; O.R.C. Waves; Pine Hill; Statue Area",
    "weakPoints": "Rump",
    "weaknesses": "Fresh (+50%); Slashing (+25%)",
    "resistances": "Spicy (−50%); Smashing (−25%)",
    "drops": [
      {
        "name": "Bombardier Part",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Bombardier Part (100%, 1–3)"
      },
      {
        "name": "Boiling Gland",
        "pct": "70%",
        "qty": "1",
        "raw": "Boiling Gland (70%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50%, 1)"
      },
      {
        "name": "Blistering Boiler",
        "pct": "4%",
        "qty": "1",
        "raw": "Blistering Boiler (4%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-broodmother",
    "name": "O.R.C. Broodmother",
    "group": "O.R.C.",
    "description": "Sour projectiles join this boss's quick bites, and every kill yields six Broodmother Chunks for gear.",
    "tier": "3",
    "habitat": "Ominent Field Archives",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": "Sour (−50%); Water (−35%)",
    "drops": [
      {
        "name": "Broodmother Chunk",
        "pct": "100%",
        "qty": "6",
        "raw": "Broodmother Chunk (100%, 6)"
      }
    ]
  },
  {
    "slug": "o-r-c-cockroach",
    "name": "O.R.C. Cockroach",
    "group": "O.R.C.",
    "description": "Unlike the passive base roach, this controlled version attacks on sight and has a 50% Receiver chance in normal encounters, 35% in raids.",
    "tier": "2",
    "habitat": "Fire Pit; Network Center",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": "Fresh (−25%) or Spicy (−25%); Venom (−25%)",
    "drops": [
      {
        "name": "Roach Chunk",
        "pct": "2–4",
        "qty": null,
        "raw": "Roach Chunk (2–4)"
      },
      {
        "name": "Roach Head",
        "pct": "45%",
        "qty": null,
        "raw": "Roach Head (45%)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50% normal",
        "qty": "35% raid",
        "raw": "O.R.C. Receiver (50% normal, 35% raid)"
      },
      {
        "name": "Apple Bits, Billy Hog Bite, and Cookie Sandwich Bits",
        "pct": "5% each",
        "qty": null,
        "raw": "Apple Bits, Billy Hog Bite, and Cookie Sandwich Bits (5% each)"
      },
      {
        "name": "Rotten Food and Spoiled Meat",
        "pct": "10% each",
        "qty": null,
        "raw": "Rotten Food and Spoiled Meat (10% each)"
      },
      {
        "name": "occasional extra Roach Chunk",
        "pct": "0–4",
        "qty": null,
        "raw": "occasional extra Roach Chunk (0–4)"
      }
    ]
  },
  {
    "slug": "o-r-c-cockroach-nymph",
    "name": "O.R.C. Cockroach Nymph",
    "group": "O.R.C.",
    "description": "Unlike ordinary nymphs that flee, this hostile variant adds a Receiver chance to its guaranteed Roach Chunks.",
    "tier": "2",
    "habitat": "O.R.C. Caves; O.R.C. Waves; MIX.R.S; Fire Pit; Network Center",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": "Fresh (−25%) or Spicy (−25%); Venom (−25%)",
    "drops": [
      {
        "name": "Roach Chunk",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Roach Chunk (100%, 1–3)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "15–25%",
        "qty": "1",
        "raw": "O.R.C. Receiver (15–25%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-cockroach-queen",
    "name": "O.R.C. Cockroach Queen",
    "group": "O.R.C.",
    "description": "This variant always revives once and normally yields two Receivers; raids lower that chance, while Roach Rage and Everlasting Hogstopper are bonus finds.",
    "tier": "2",
    "habitat": "Garden O.R.C. Waves; Network Center",
    "weakPoints": null,
    "weaknesses": null,
    "resistances": "Fresh (−50%) or Spicy (−50%); Venom (−50%)",
    "drops": [
      {
        "name": "Roach Chunk",
        "pct": "4–9",
        "qty": null,
        "raw": "Roach Chunk (4–9)"
      },
      {
        "name": "Roach Head",
        "pct": "1",
        "qty": null,
        "raw": "Roach Head (1)"
      },
      {
        "name": "Roach Milk",
        "pct": "2–4",
        "qty": null,
        "raw": "Roach Milk (2–4)"
      },
      {
        "name": "O.R.C. Receiver (2",
        "pct": null,
        "qty": null,
        "raw": "O.R.C. Receiver (2"
      },
      {
        "name": "100% normal, 75% raid)",
        "pct": null,
        "qty": null,
        "raw": "100% normal, 75% raid)"
      },
      {
        "name": "Everlasting Hogstopper",
        "pct": "3%",
        "qty": null,
        "raw": "Everlasting Hogstopper (3%)"
      },
      {
        "name": "Roach Rage",
        "pct": "General Berserker variant",
        "qty": null,
        "raw": "Roach Rage (General Berserker variant)"
      },
      {
        "name": "Rotten Food and Spoiled Meat",
        "pct": "15% each",
        "qty": null,
        "raw": "Rotten Food and Spoiled Meat (15% each)"
      },
      {
        "name": "occasional food drops",
        "pct": null,
        "qty": null,
        "raw": "occasional food drops"
      }
    ]
  },
  {
    "slug": "o-r-c-cricket",
    "name": "O.R.C. Cricket",
    "group": "O.R.C.",
    "description": "This modified cricket always drops a Receiver, with Cricket Parts guaranteed and Drumsticks, Head, and Fabulous Femur as rarer extras.",
    "tier": "3",
    "habitat": "O.R.C. Waves; Greenhouse",
    "weakPoints": null,
    "weaknesses": "Fresh (+50%); Smashing (+25%)",
    "resistances": "Spicy (−25%); Stabbing (−25%)",
    "drops": [
      {
        "name": "Cricket Part",
        "pct": "100%",
        "qty": "2–6",
        "raw": "Cricket Part (100%, 2–6)"
      },
      {
        "name": "Cricket Drumstick",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Cricket Drumstick (100%, 1–2)"
      },
      {
        "name": "Cricket Head",
        "pct": "100%",
        "qty": "1",
        "raw": "Cricket Head (100%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "100%",
        "qty": "1",
        "raw": "O.R.C. Receiver (100%, 1)"
      },
      {
        "name": "Fabulous Femur",
        "pct": "5%",
        "qty": "1",
        "raw": "Fabulous Femur (5%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-firefly",
    "name": "O.R.C. Firefly",
    "group": "O.R.C.",
    "description": "The variant adds a chance at a Receiver to Glow Goo and Firefly Shell, making a night insect worth scouting for.",
    "tier": "3",
    "habitat": "O.R.C. Waves; MIX.R.S; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Smashing (+50%)",
    "resistances": "Spicy (−50%); Stabbing (−50%)",
    "drops": [
      {
        "name": "Glow Goo",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Glow Goo (100%, 1–3)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "30–75%",
        "qty": "1",
        "raw": "O.R.C. Receiver (30–75%, 1)"
      },
      {
        "name": "Firefly Shell",
        "pct": "51%",
        "qty": "2",
        "raw": "Firefly Shell (51%, 2)"
      }
    ]
  },
  {
    "slug": "o-r-c-green-shield-bug",
    "name": "O.R.C. Green Shield Bug",
    "group": "O.R.C.",
    "description": "This modified bug guarantees a Receiver and extra Super Stink Sacks, so its gas-heavy fight pays out more than the base form.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark",
    "weakPoints": null,
    "weaknesses": "Stabbing (+15%); Fresh (+15%); Sour (+50%)",
    "resistances": "Smashing (−25%); Spicy (−75%); Woozy (−90%)",
    "drops": [
      {
        "name": "Green Shield Bug Parts",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Green Shield Bug Parts (100%, 2–4)"
      },
      {
        "name": "Super Stink Sack",
        "pct": "100%",
        "qty": "2–3",
        "raw": "Super Stink Sack (100%, 2–3)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "100%",
        "qty": "1",
        "raw": "O.R.C. Receiver (100%, 1)"
      },
      {
        "name": "Stinkbug Gas Sack",
        "pct": "1%",
        "qty": "1",
        "raw": "Stinkbug Gas Sack (1%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-ladybug",
    "name": "O.R.C. Ladybug",
    "group": "O.R.C.",
    "description": "The modified Ladybug attacks on sight and adds a Receiver chance to its guaranteed Parts; a Head may also drop for armor crafting.",
    "tier": "2",
    "habitat": "MIX.R.S; O.R.C. Waves; Picnic Table Area",
    "weakPoints": "Legs",
    "weaknesses": "Fresh (+50%); Smashing (+25%)",
    "resistances": "Spicy (−25%); Stabbing (−25%)",
    "drops": [
      {
        "name": "Ladybug Part",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Ladybug Part (100%, 1–5)"
      },
      {
        "name": "Ladybug Head",
        "pct": "36–51%",
        "qty": "1",
        "raw": "Ladybug Head (36–51%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-larva",
    "name": "O.R.C. Larva",
    "group": "O.R.C.",
    "description": "This burrowing variant adds a Receiver chance to its Acid Gland and Spike drops, giving the usual ambush extra material value.",
    "tier": "1",
    "habitat": "MIX.R.S; Network Center; O.R.C. Waves; Snackbar Front Area; Statue Area",
    "weakPoints": null,
    "weaknesses": "Slashing (+25%)",
    "resistances": "Smashing (−25%)",
    "drops": [
      {
        "name": "Larva Spike",
        "pct": "100%",
        "qty": "1",
        "raw": "Larva Spike (100%, 1)"
      },
      {
        "name": "Acid Gland",
        "pct": "26–51%",
        "qty": "1",
        "raw": "Acid Gland (26–51%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "20–30%",
        "qty": "1",
        "raw": "O.R.C. Receiver (20–30%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-mosquito",
    "name": "O.R.C. Mosquito",
    "group": "O.R.C.",
    "description": "The variant adds a Receiver chance, but its Blood Sack is still reliable only after the mosquito has fed.",
    "tier": "2",
    "habitat": "Ceremony Area; Fire Pit; O.R.C. Waves; Pumpkin Patch; Statue Area",
    "weakPoints": null,
    "weaknesses": "Fresh (+50%); Slashing (+25%)",
    "resistances": "Smashing (−25%)",
    "drops": [
      {
        "name": "Mosquito Blood Sack",
        "pct": "100% if full of blood",
        "qty": "else 1%",
        "raw": "Mosquito Blood Sack (100% if full of blood, else 1%, 1)"
      },
      {
        "name": "Mosquito Beak",
        "pct": "100%",
        "qty": "1",
        "raw": "Mosquito Beak (100%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "up to 50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (up to 50%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-northern-scorpion",
    "name": "O.R.C. Northern Scorpion",
    "group": "O.R.C.",
    "description": "The modified scorpion can drop a Receiver alongside its Pincer, Stinger, and Venom haul.",
    "tier": "2",
    "habitat": "MIX.R.S; O.R.C. Waves; Statue Area",
    "weakPoints": "Rump; Stinger",
    "weaknesses": "Smashing (+25%)",
    "resistances": "Fresh (−50%); Slashing (−25%)",
    "drops": [
      {
        "name": "Northern Scorpion Chunk",
        "pct": "100%",
        "qty": "2–5",
        "raw": "Northern Scorpion Chunk (100%, 2–5)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "60%",
        "qty": "1–3",
        "raw": "Scorpion Venom (60%, 1–3)"
      },
      {
        "name": "Northern Scorpion Pincer",
        "pct": "55%",
        "qty": "1–2",
        "raw": "Northern Scorpion Pincer (55%, 1–2)"
      },
      {
        "name": "Northern Scorpion Stinger",
        "pct": "50%",
        "qty": "1",
        "raw": "Northern Scorpion Stinger (50%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50%, 1)"
      },
      {
        "name": "Stabby Stinger",
        "pct": "1%",
        "qty": "1",
        "raw": "Stabby Stinger (1%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-northern-scorpion-jr",
    "name": "O.R.C. Northern Scorpion Jr.",
    "group": "O.R.C.",
    "description": "This juvenile adds a Receiver and may drop a Hyper Beam, while its Chunk and Venom haul stays smaller than an adult's.",
    "tier": "2",
    "habitat": "MIX.R.S; Ice Cream Cart Surroundings; O.R.C. Caves; O.R.C. Waves; Statue Area",
    "weakPoints": "Rump; Stinger",
    "weaknesses": "Smashing (+25%)",
    "resistances": "Slashing (−25%)",
    "drops": [
      {
        "name": "Northern Scorpion Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Northern Scorpion Chunk (100%, 1–2)"
      },
      {
        "name": "Hyper Beam",
        "pct": "up to 60%",
        "qty": "1",
        "raw": "Hyper Beam (up to 60%, 1)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "50%",
        "qty": "1",
        "raw": "Scorpion Venom (50%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "10–25%",
        "qty": "1",
        "raw": "O.R.C. Receiver (10–25%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-northern-scorpling",
    "name": "O.R.C. Northern Scorpling",
    "group": "O.R.C.",
    "description": "The modified young scorpion has a 10% Receiver chance alongside its Chunk drop.",
    "tier": "2",
    "habitat": "MIX.R.S; O.R.C. Waves; Ice Cream Cart Surroundings; O.R.C. Caves; Statue Area",
    "weakPoints": null,
    "weaknesses": "Smashing (+25%)",
    "resistances": "Fresh (−50%); Slashing (−25%)",
    "drops": [
      {
        "name": "Northern Scorpion Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Northern Scorpion Chunk (100%, 1–2)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "10%",
        "qty": "1",
        "raw": "O.R.C. Receiver (10%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-pincher-earwig",
    "name": "O.R.C. Pincher Earwig",
    "group": "O.R.C.",
    "description": "This modified Earwig adds a Receiver chance but still offers the rare Pincer Pincher, giving the pincer fight an extra target.",
    "tier": "3",
    "habitat": "O.R.C. Caves; O.R.C. Waves; Greenhouse; MIX.R.S; Greenhouse Surroundings",
    "weakPoints": null,
    "weaknesses": "Sour (+25%)",
    "resistances": "Spicy (−25%)",
    "drops": [
      {
        "name": "Earwig Part",
        "pct": "100%",
        "qty": "1–4",
        "raw": "Earwig Part (100%, 1–4)"
      },
      {
        "name": "Earwig Pincer",
        "pct": "58–84%",
        "qty": "1–2",
        "raw": "Earwig Pincer (58–84%, 1–2)"
      },
      {
        "name": "Earwig Head",
        "pct": "35–50%",
        "qty": "1",
        "raw": "Earwig Head (35–50%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "25–40%",
        "qty": "1",
        "raw": "O.R.C. Receiver (25–40%, 1)"
      },
      {
        "name": "Pincer Pincher",
        "pct": "3–4%",
        "qty": "1",
        "raw": "Pincer Pincher (3–4%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-potato-beetle",
    "name": "O.R.C. Potato Beetle",
    "group": "O.R.C.",
    "description": "The variant's Receiver and Hyper Beam drops add to its Shell and Head haul, making it worth hunting beyond beetle materials.",
    "tier": "3",
    "habitat": "O.R.C. Waves; MIX.R.S; Greenhouse Surroundings; Pumpkin Patch; Anthills (Grounded 2); Veggie Garden",
    "weakPoints": "Legs",
    "weaknesses": "Fresh (+50%); Smashing (+25%)",
    "resistances": "Spicy (−25%); Stabbing (−25%)",
    "drops": [
      {
        "name": "Potato Beetle Shell",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Potato Beetle Shell (100%, 1–5)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50–75%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50–75%, 1)"
      },
      {
        "name": "Potato Beetle Head",
        "pct": "51%",
        "qty": "1",
        "raw": "Potato Beetle Head (51%, 1)"
      },
      {
        "name": "Hyper Beam",
        "pct": "50%",
        "qty": "1",
        "raw": "Hyper Beam (50%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-praying-mantis-nymph",
    "name": "O.R.C. Praying Mantis Nymph",
    "group": "O.R.C.",
    "description": "This variant adds a Receiver chance to its Claws and rare Cleaving Claw, making each fast-claw hunt more rewarding.",
    "tier": "3",
    "habitat": "MIX.R.S; Statue Area; Pumpkin Patch",
    "weakPoints": "Eyes",
    "weaknesses": "Fresh (+25%); Slashing (+25%)",
    "resistances": "Spicy (−50%); Smashing (−25%) or Stabbing (−50%)",
    "drops": [
      {
        "name": "Praying Mantis Chunk",
        "pct": "100%",
        "qty": "1–6",
        "raw": "Praying Mantis Chunk (100%, 1–6)"
      },
      {
        "name": "Praying Mantis Claw",
        "pct": "68–76%",
        "qty": "1–2",
        "raw": "Praying Mantis Claw (68–76%, 1–2)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50–75%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50–75%, 1)"
      },
      {
        "name": "Praying Mantis Head",
        "pct": "40–50%",
        "qty": "1",
        "raw": "Praying Mantis Head (40–50%, 1)"
      },
      {
        "name": "Cleaving Claw",
        "pct": "1–2%",
        "qty": "1",
        "raw": "Cleaving Claw (1–2%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-red-soldier-ant",
    "name": "O.R.C. Red Soldier Ant",
    "group": "O.R.C.",
    "description": "The modified ant adds a Receiver chance to its Mandibles and Acid Gland loot, a useful extra from a nest defender.",
    "tier": "1",
    "habitat": "MIX.R.S; Network Center; O.R.C. Waves; Snackbar Front Area; Anthills (Grounded 2); Statue Area; Veggie Garden",
    "weakPoints": "Eyes",
    "weaknesses": "Spicy (+25%); Stabbing (+25%)",
    "resistances": "Slashing (−25%)",
    "drops": [
      {
        "name": "Red Ant Part",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Red Ant Part (100%, 1–2)"
      },
      {
        "name": "Red Ant Mandibles",
        "pct": "60–81%",
        "qty": "1–2",
        "raw": "Red Ant Mandibles (60–81%, 1–2)"
      },
      {
        "name": "Acid Gland",
        "pct": "26–51%",
        "qty": "1",
        "raw": "Acid Gland (26–51%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "25–35%",
        "qty": "1",
        "raw": "O.R.C. Receiver (25–35%, 1)"
      },
      {
        "name": "Red Ant Head",
        "pct": "20–30%",
        "qty": "1",
        "raw": "Red Ant Head (20–30%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-rust-beetle",
    "name": "O.R.C. Rust Beetle",
    "group": "O.R.C.",
    "description": "A Receiver chance joins this charging beetle's reliable Parts and Boiling Gland, giving the modified form an extra reward.",
    "tier": "3",
    "habitat": "O.R.C. Waves; MIX.R.S; Greenhouse Surroundings; Veggie Garden",
    "weakPoints": "Rump",
    "weaknesses": "Water (+100%) or Slashing (+25%)",
    "resistances": "Sour (−75%); Stabbing (−25%)",
    "drops": [
      {
        "name": "Rust Beetle Parts",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Rust Beetle Parts (100%, 1–3)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "30–75%",
        "qty": "1",
        "raw": "O.R.C. Receiver (30–75%, 1)"
      },
      {
        "name": "Boiling Gland",
        "pct": "70%",
        "qty": "1",
        "raw": "Boiling Gland (70%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-spiderling",
    "name": "O.R.C. Spiderling",
    "group": "O.R.C.",
    "description": "Its rare 5% Receiver drop is the main difference from a regular Spiderling, whose guaranteed Web Fiber remains the common haul.",
    "tier": "1",
    "habitat": "MIX.R.S; O.R.C. Waves; Network Center; Statue Area",
    "weakPoints": null,
    "weaknesses": "Spicy (+26%)",
    "resistances": "Fresh (−25%); Stabbing (−25%); Venom (−50%)",
    "drops": [
      {
        "name": "Web Fiber",
        "pct": "100%",
        "qty": "1",
        "raw": "Web Fiber (100%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "5%",
        "qty": "1",
        "raw": "O.R.C. Receiver (5%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-stinkbug",
    "name": "O.R.C. Stinkbug",
    "group": "O.R.C.",
    "description": "The variant adds a Receiver chance to the Gas Sack and Parts already worth collecting from its cloud-heavy fight.",
    "tier": "2",
    "habitat": "Entrance Area; Fire Pit; Statue Area",
    "weakPoints": null,
    "weaknesses": "Fresh (+25%); Stabbing (+25%)",
    "resistances": "Smashing (−25%)",
    "drops": [
      {
        "name": "Stinkbug Part",
        "pct": "100%",
        "qty": "2–5",
        "raw": "Stinkbug Part (100%, 2–5)"
      },
      {
        "name": "Stinkbug Gas Sack",
        "pct": "51%",
        "qty": "2",
        "raw": "Stinkbug Gas Sack (51%, 2)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-striped-bark-scorpion",
    "name": "O.R.C. Striped Bark Scorpion",
    "group": "O.R.C.",
    "description": "This modified bark scorpion adds a Receiver chance to its Venom, Pincer, and Stinger haul.",
    "tier": "4",
    "habitat": "Gnarly Bark; Pergola Area",
    "weakPoints": "Rump; Stinger",
    "weaknesses": null,
    "resistances": "Fresh (−50%); Slashing (−25%)",
    "drops": [
      {
        "name": "Striped Scorpion Chunk",
        "pct": "100%",
        "qty": "2–5",
        "raw": "Striped Scorpion Chunk (100%, 2–5)"
      },
      {
        "name": "Striped Scorpion Pincer",
        "pct": "64%",
        "qty": "1–2",
        "raw": "Striped Scorpion Pincer (64%, 1–2)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "63%",
        "qty": "2–4",
        "raw": "Scorpion Venom (63%, 2–4)"
      },
      {
        "name": "Striped Scorpion Stinger",
        "pct": "60%",
        "qty": "1",
        "raw": "Striped Scorpion Stinger (60%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50%, 1)"
      },
      {
        "name": "Stabby Stinger",
        "pct": "4%",
        "qty": "1",
        "raw": "Stabby Stinger (4%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-striped-bark-scorpion-jr",
    "name": "O.R.C. Striped Bark Scorpion Jr.",
    "group": "O.R.C.",
    "description": "Unlike its regular form, the modified juvenile can drop a Receiver with its Chunks and Venom.",
    "tier": "3",
    "habitat": "Gnarly Bark; Pergola Area",
    "weakPoints": "Butt, Stinger",
    "weaknesses": "Smashing (+15%); Sour (+50%)",
    "resistances": "Slashing (−25%); Fresh (−50%); Venom (−50%)",
    "drops": [
      {
        "name": "Striped Scorpion Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Striped Scorpion Chunk (100%, 1–2)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "63%",
        "qty": "1–2",
        "raw": "Scorpion Venom (63%, 1–2)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "35%",
        "qty": "1",
        "raw": "O.R.C. Receiver (35%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-striped-bark-scorpling",
    "name": "O.R.C. Striped Bark Scorpling",
    "group": "O.R.C.",
    "description": "Its Receiver chance is the main bonus over a regular striped Scorpling, which otherwise only drops Chunks.",
    "tier": "3",
    "habitat": "Gnarly Bark",
    "weakPoints": null,
    "weaknesses": "Smashing (+15%); Sour (+50%)",
    "resistances": "Slashing (−25%); Fresh (−50%); Venom (−50%)",
    "drops": [
      {
        "name": "Striped Scorpion Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Striped Scorpion Chunk (100%, 1–2)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "20%",
        "qty": "1",
        "raw": "O.R.C. Receiver (20%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-termite-soldier",
    "name": "O.R.C. Termite Soldier",
    "group": "O.R.C.",
    "description": "This modified Soldier adds a Receiver to its Chompers and Acid Glands, improving the Woodpile termite haul.",
    "tier": "4",
    "habitat": "Woodpile (Termite Den); O.R.C. Waves",
    "weakPoints": null,
    "weaknesses": "Stabbing; Spicy; Sour",
    "resistances": "Slashing; Salty; Woozy",
    "drops": [
      {
        "name": "Termite Part",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Termite Part (100%, 1–3)"
      },
      {
        "name": "Termite Chompers",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Termite Chompers (100%, 1–2)"
      },
      {
        "name": "Acid Gland",
        "pct": "75%",
        "qty": "2",
        "raw": "Acid Gland (75%, 2)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "30%",
        "qty": "1",
        "raw": "O.R.C. Receiver (30%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-termite-worker",
    "name": "O.R.C. Termite Worker",
    "group": "O.R.C.",
    "description": "The Receiver is the extra prize from this modified Worker, alongside its guaranteed Parts and possible Acid Gland.",
    "tier": "4",
    "habitat": "Woodpile (Termite Den); O.R.C. Waves",
    "weakPoints": null,
    "weaknesses": "Stabbing; Spicy; Sour",
    "resistances": "Slashing; Salty; Woozy",
    "drops": [
      {
        "name": "Termite Part",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Termite Part (100%, 1–3)"
      },
      {
        "name": "Acid Gland",
        "pct": "51%",
        "qty": "1",
        "raw": "Acid Gland (51%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "25%",
        "qty": "1",
        "raw": "O.R.C. Receiver (25%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-tiger-mosquito",
    "name": "O.R.C. Tiger Mosquito",
    "group": "O.R.C.",
    "description": "Its Receiver drop joins a Blood Sack and Beak, but the Blood Sack is only reliable if the mosquito has fed.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Pergola Area; Skunk Pond",
    "weakPoints": null,
    "weaknesses": "Slashing (+15%); Fresh (+15%); Sour (+50%)",
    "resistances": "Smashing (−25%)",
    "drops": [
      {
        "name": "Mosquito Blood Sack",
        "pct": "100% if full of blood",
        "qty": "else 1%",
        "raw": "Mosquito Blood Sack (100% if full of blood, else 1%, 1)"
      },
      {
        "name": "Tiger Mosquito Beak",
        "pct": "100%",
        "qty": "1",
        "raw": "Tiger Mosquito Beak (100%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-toe-biter",
    "name": "O.R.C. Toe Biter",
    "group": "O.R.C.",
    "description": "The modified Toe Biter adds a Receiver chance to its Shell and occasional Claw drops.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Skunk Pond; Rocky Chamber; Touchdown Zone",
    "weakPoints": "Rump",
    "weaknesses": "Spicy (+15%); Sour (+50%)",
    "resistances": "Slashing (−50%); Fresh (−50%); Woozy (−90%); Venom (−50%); Water (−35%)",
    "drops": [
      {
        "name": "Toe Biter Shell",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Toe Biter Shell (100%, 2–4)"
      },
      {
        "name": "Toe Biter Claw",
        "pct": "60%",
        "qty": "1",
        "raw": "Toe Biter Claw (60%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-toe-biter-leviathan",
    "name": "O.R.C. Toe Biter Leviathan",
    "group": "O.R.C.",
    "description": "This modified Leviathan adds a Receiver chance to its Head, Venom, Shell, and Claw loot, plus a rare Tickled Toenail.",
    "tier": "4",
    "habitat": "Rocky Chamber",
    "weakPoints": "Rump",
    "weaknesses": "Spicy (+15%); Sour (+50%)",
    "resistances": "Slashing (−50%); Fresh (−50%); Woozy (−90%); Venom (−50%); Water (−35%)",
    "drops": [
      {
        "name": "Toe Biter Shell",
        "pct": "100%",
        "qty": "3–6",
        "raw": "Toe Biter Shell (100%, 3–6)"
      },
      {
        "name": "Toe Biter Venom",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Toe Biter Venom (100%, 1–3)"
      },
      {
        "name": "Toe Biter Claw",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Toe Biter Claw (100%, 1–2)"
      },
      {
        "name": "Toe Biter Head",
        "pct": "75%",
        "qty": "1",
        "raw": "Toe Biter Head (75%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "70%",
        "qty": "1",
        "raw": "O.R.C. Receiver (70%, 1)"
      },
      {
        "name": "Tickled Toenail",
        "pct": "2%",
        "qty": "1",
        "raw": "Tickled Toenail (2%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-toe-biter-nymph",
    "name": "O.R.C. Toe Biter Nymph",
    "group": "O.R.C.",
    "description": "This modified nymph adds a Receiver chance to its Shell plates, making it a more useful source than the base juvenile.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Skunk Pond; Rocky Chamber; Touchdown Zone",
    "weakPoints": null,
    "weaknesses": "Spicy (+15%); Sour (+50%)",
    "resistances": "Slashing (−50%); Fresh (−50%); Woozy (−90%); Venom (−50%); Water (−35%)",
    "drops": [
      {
        "name": "Toe Biter Shell",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Toe Biter Shell (100%, 1–3)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "20%",
        "qty": "1",
        "raw": "O.R.C. Receiver (20%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-wasp",
    "name": "O.R.C. Wasp",
    "group": "O.R.C.",
    "description": "The variant adds a Receiver chance to the Wasp's Shell and Legs, so aerial hunts pay beyond the usual insect parts.",
    "tier": "3",
    "habitat": "O.R.C. Waves; MIX.R.S; Pumpkin Patch",
    "weakPoints": null,
    "weaknesses": "Salty (+15%); Sour (+50%)",
    "resistances": "Slashing (−25%); Stabbing (−50%); Explosive (−50%)",
    "drops": [
      {
        "name": "Wasp Shell",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Wasp Shell (100%, 1–5)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "30–75%",
        "qty": "1",
        "raw": "O.R.C. Receiver (30–75%, 1)"
      },
      {
        "name": "Wasp Leg",
        "pct": "51%",
        "qty": "2",
        "raw": "Wasp Leg (51%, 2)"
      },
      {
        "name": "Pollen",
        "pct": "26%",
        "qty": "4",
        "raw": "Pollen (26%, 4)"
      }
    ]
  },
  {
    "slug": "o-r-c-wasp-drone",
    "name": "O.R.C. Wasp Drone",
    "group": "O.R.C.",
    "description": "Its Receiver drop is the extra prize from this modified Wasp Drone, which still fights alongside other wasps.",
    "tier": "3",
    "habitat": "O.R.C. Waves; MIX.R.S",
    "weakPoints": null,
    "weaknesses": "Salty (+50%)",
    "resistances": "Slashing (−25%) or Explosive (−50%) or Stabbing (−50%); Gas Hazard (−50%)",
    "drops": [
      {
        "name": "Wasp Shell",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Wasp Shell (100%, 1–5)"
      },
      {
        "name": "Wasp Leg",
        "pct": "51%",
        "qty": "2",
        "raw": "Wasp Leg (51%, 2)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "30%",
        "qty": "1",
        "raw": "O.R.C. Receiver (30%, 1)"
      },
      {
        "name": "Pollen",
        "pct": "26%",
        "qty": "4",
        "raw": "Pollen (26%, 4)"
      }
    ]
  },
  {
    "slug": "o-r-c-weaver",
    "name": "O.R.C. Weaver",
    "group": "O.R.C.",
    "description": "This modified Orb Weaver adds a Receiver chance to its Chunk and Fang haul, making the web fighter more valuable to hunt.",
    "tier": "2",
    "habitat": "Ceremony Area; MIX.R.S; Anthills (Grounded 2); O.R.C. Waves; Pine Hill; Statue Area",
    "weakPoints": null,
    "weaknesses": "Spicy (+25%)",
    "resistances": "Fresh (−25%); Stabbing (−25%)",
    "drops": [
      {
        "name": "Orb Weaver Chunk",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Orb Weaver Chunk (100%, 1–5)"
      },
      {
        "name": "Orb Weaver Fang",
        "pct": "55–74%",
        "qty": "1–2",
        "raw": "Orb Weaver Fang (55–74%, 1–2)"
      },
      {
        "name": "Web Fiber",
        "pct": "50–51%",
        "qty": "2–4",
        "raw": "Web Fiber (50–51%, 2–4)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "35–50%",
        "qty": "1",
        "raw": "O.R.C. Receiver (35–50%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-weaver-jr",
    "name": "O.R.C. Weaver Jr.",
    "group": "O.R.C.",
    "description": "Compared with the regular smaller spider, this variant adds a Receiver chance to its guaranteed Chunk and Web Fiber.",
    "tier": "1",
    "habitat": "O.R.C. Caves; Ceremony Area; MIX.R.S; O.R.C. Waves; Network Center; Pine Hill; Statue Area",
    "weakPoints": null,
    "weaknesses": "Spicy (+25%)",
    "resistances": "Fresh (−25%)",
    "drops": [
      {
        "name": "Orb Weaver Chunk",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Orb Weaver Chunk (100%, 1–2)"
      },
      {
        "name": "Web Fiber",
        "pct": "25–50%",
        "qty": "2–5",
        "raw": "Web Fiber (25–50%, 2–5)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "20–25%",
        "qty": "1",
        "raw": "O.R.C. Receiver (20–25%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-weevil",
    "name": "O.R.C. Weevil",
    "group": "O.R.C.",
    "description": "Its modified form adds rare Receiver and Weevil Nose drops to the guaranteed Unstable Goo, making it worth checking.",
    "tier": "1",
    "habitat": "Ceremony Area; Croquet Court; MIX.R.S; O.R.C. Waves; Network Center; Picnic Table Area; Pine Hill",
    "weakPoints": null,
    "weaknesses": "Sour (+50%)",
    "resistances": null,
    "drops": [
      {
        "name": "Unstable Goo",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Unstable Goo (100%, 1–2)"
      },
      {
        "name": "Weevil Nose",
        "pct": "20–30%",
        "qty": "1",
        "raw": "Weevil Nose (20–30%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "5%",
        "qty": "1",
        "raw": "O.R.C. Receiver (5%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-whipper-earwig",
    "name": "O.R.C. Whipper Earwig",
    "group": "O.R.C.",
    "description": "The variant adds a Receiver chance to the tail-whipping Earwig's Parts and rare Pincer Pincher.",
    "tier": "3",
    "habitat": "O.R.C. Waves; Greenhouse; MIX.R.S; Greenhouse Surroundings",
    "weakPoints": null,
    "weaknesses": "Sour (+25%)",
    "resistances": "Spicy (−25%)",
    "drops": [
      {
        "name": "Earwig Part",
        "pct": "100%",
        "qty": "1–4",
        "raw": "Earwig Part (100%, 1–4)"
      },
      {
        "name": "Earwig Pincer",
        "pct": "58–84%",
        "qty": "1–2",
        "raw": "Earwig Pincer (58–84%, 1–2)"
      },
      {
        "name": "Earwig Head",
        "pct": "35–50%",
        "qty": "1",
        "raw": "Earwig Head (35–50%, 1)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "25–40%",
        "qty": "1",
        "raw": "O.R.C. Receiver (25–40%, 1)"
      },
      {
        "name": "Pincer Pincher",
        "pct": "3–4%",
        "qty": "1",
        "raw": "Pincer Pincher (3–4%, 1)"
      }
    ]
  },
  {
    "slug": "o-r-c-wolf-spider",
    "name": "O.R.C. Wolf Spider",
    "group": "O.R.C.",
    "description": "The modified prowler adds a Receiver chance to its valuable Fangs and Venom, but its night hunt remains dangerous.",
    "tier": "3",
    "habitat": "Minor Caves; MIX.R.S; Network Center",
    "weakPoints": null,
    "weaknesses": "Spicy (+25%)",
    "resistances": "Fresh (−25%); Smashing (−25%) or Stabbing (−25%)",
    "drops": [
      {
        "name": "Wolf Spider Chunk",
        "pct": "100%",
        "qty": "1–6",
        "raw": "Wolf Spider Chunk (100%, 1–6)"
      },
      {
        "name": "Wolf Spider Fang",
        "pct": "63–84%",
        "qty": "1–2",
        "raw": "Wolf Spider Fang (63–84%, 1–2)"
      },
      {
        "name": "Spider Venom",
        "pct": "81%",
        "qty": "1–3",
        "raw": "Spider Venom (81%, 1–3)"
      },
      {
        "name": "O.R.C. Receiver",
        "pct": "50–75%",
        "qty": "1",
        "raw": "O.R.C. Receiver (50–75%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-blue-butterfly",
    "name": "O.G.R.R. Blue Butterfly",
    "group": "O.G.R.R.",
    "description": "Its candy mutation can change resistances and combat effects, while every kill guarantees a Buffin' Gland with Scales and a rare Shivering Scale.",
    "tier": "2",
    "habitat": "Bridge; Croquet Court; Entrance Area; Fire Pit; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Skunk Pond; Snackbar Front Area; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Blue Butterfly Chunk",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Blue Butterfly Chunk (100%, 1–5)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Blue Butterfly Scales",
        "pct": "88%",
        "qty": "1–2",
        "raw": "Blue Butterfly Scales (88%, 1–2)"
      },
      {
        "name": "Blue Butterfly Wing",
        "pct": "40%",
        "qty": "1",
        "raw": "Blue Butterfly Wing (40%, 1)"
      },
      {
        "name": "Shivering Scale",
        "pct": "4%",
        "qty": "1",
        "raw": "Shivering Scale (4%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-cricket",
    "name": "O.G.R.R. Cricket",
    "group": "O.G.R.R.",
    "description": "Random candy traits complicate its knockback jumps; every kill adds a Buffin' Gland, with Cricket Parts guaranteed and Drumsticks less certain.",
    "tier": "3",
    "habitat": "Gnarly Bark; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Pumpkin Patch; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Cricket Part",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Cricket Part (100%, 1–5)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Cricket Drumstick",
        "pct": "72%",
        "qty": "1–2",
        "raw": "Cricket Drumstick (72%, 1–2)"
      },
      {
        "name": "Cricket Head",
        "pct": "50%",
        "qty": "1",
        "raw": "Cricket Head (50%, 1)"
      },
      {
        "name": "Fabulous Femur",
        "pct": "4%",
        "qty": "1",
        "raw": "Fabulous Femur (4%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-diving-bell-spider",
    "name": "O.G.R.R. Diving Bell Spider",
    "group": "O.G.R.R.",
    "description": "A random candy mutation changes this underwater spider's defenses and effects; its guaranteed Buffin' Gland joins Chunks and Web Fiber.",
    "tier": "2",
    "habitat": "Bridge; Gnarly Bark; Rocky Chamber; Skunk Pond",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Diving Bell Spider Chunk",
        "pct": "100%",
        "qty": "1",
        "raw": "Diving Bell Spider Chunk (100%, 1)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Web Fiber",
        "pct": "80%",
        "qty": "3",
        "raw": "Web Fiber (80%, 3)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-green-shield-bug",
    "name": "O.G.R.R. Green Shield Bug",
    "group": "O.G.R.R.",
    "description": "Random candy traits complicate its gas-cloud fight; every kill guarantees a Buffin' Gland and several Super Stink Sacks.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Green Shield Bug Parts",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Green Shield Bug Parts (100%, 2–4)"
      },
      {
        "name": "Super Stink Sack",
        "pct": "100%",
        "qty": "3–4",
        "raw": "Super Stink Sack (100%, 3–4)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Stinkbug Gas Sack",
        "pct": "1%",
        "qty": "1",
        "raw": "Stinkbug Gas Sack (1%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-ladybug",
    "name": "O.G.R.R. Ladybug",
    "group": "O.G.R.R.",
    "description": "Its random mutation changes resistances and combat effects, making the charger less predictable; hunt it for a guaranteed Buffin' Gland.",
    "tier": "2",
    "habitat": "Bridge; Ceremony Area; Croquet Court; Entrance Area; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area; Veggie Garden",
    "weakPoints": "Legs",
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Ladybug Part",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Ladybug Part (100%, 1–5)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Ladybug Head",
        "pct": "51%",
        "qty": "1",
        "raw": "Ladybug Head (51%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-northern-scorpion",
    "name": "O.G.R.R. Northern Scorpion",
    "group": "O.G.R.R.",
    "description": "Random candy mutations change this burrowing scorpion's defenses; its guaranteed Buffin' Gland comes with Venom and Pincers.",
    "tier": "2",
    "habitat": "Axl; Ceremony Area; Croquet Court; Greenhouse; Entrance Area; Ice Cream Cart Surroundings; Minor Caves; Pine Hill; Pumpkin Patch; Snackbar Front Area",
    "weakPoints": "Butt, Stinger",
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Northern Scorpion Chunk",
        "pct": "100%",
        "qty": "2–5",
        "raw": "Northern Scorpion Chunk (100%, 2–5)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Northern Scorpion Pincer",
        "pct": "64%",
        "qty": "1–2",
        "raw": "Northern Scorpion Pincer (64%, 1–2)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "63%",
        "qty": "2–4",
        "raw": "Scorpion Venom (63%, 2–4)"
      },
      {
        "name": "Northern Scorpion Stinger",
        "pct": "60%",
        "qty": "1",
        "raw": "Northern Scorpion Stinger (60%, 1)"
      },
      {
        "name": "Stabby Stinger",
        "pct": "4%",
        "qty": "1",
        "raw": "Stabby Stinger (4%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-pincher-earwig",
    "name": "O.G.R.R. Pincher Earwig",
    "group": "O.G.R.R.",
    "description": "Its random mutation complicates the pincer fight; a guaranteed Buffin' Gland joins the Earwig Pincers and rare Pincer Pincher.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Greenhouse Surroundings; Minor Caves; O.R.C. Caves; Pergola Area; Pumpkin Patch; Scarecrow; Anthills (Grounded 2); Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Earwig Part",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Earwig Part (100%, 2–4)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Earwig Pincer",
        "pct": "84%",
        "qty": "1–2",
        "raw": "Earwig Pincer (84%, 1–2)"
      },
      {
        "name": "Earwig Head",
        "pct": "50%",
        "qty": "1",
        "raw": "Earwig Head (50%, 1)"
      },
      {
        "name": "Pincer Pincher",
        "pct": "4%",
        "qty": "1",
        "raw": "Pincer Pincher (4%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-praying-mantis-nymph",
    "name": "O.G.R.R. Praying Mantis Nymph",
    "group": "O.G.R.R.",
    "description": "Candy mutations can add effects to its quick claw attacks; every kill guarantees a Buffin' Gland and can drop Cleaving Claw.",
    "tier": "3",
    "habitat": "Ceremony Area; Croquet Court; Entrance Area; Gnarly Bark; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Pine Hill; Pumpkin Patch; Skunk Pond; Snackbar Front Area; Statue Area; Veggie Garden",
    "weakPoints": "Eyes",
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Praying Mantis Chunk",
        "pct": "100%",
        "qty": "2–6",
        "raw": "Praying Mantis Chunk (100%, 2–6)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Praying Mantis Claw",
        "pct": "76%",
        "qty": "1–2",
        "raw": "Praying Mantis Claw (76%, 1–2)"
      },
      {
        "name": "Praying Mantis Head",
        "pct": "50%",
        "qty": "1",
        "raw": "Praying Mantis Head (50%, 1)"
      },
      {
        "name": "Cleaving Claw",
        "pct": "4%",
        "qty": "1",
        "raw": "Cleaving Claw (4%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-rust-beetle",
    "name": "O.G.R.R. Rust Beetle",
    "group": "O.G.R.R.",
    "description": "The charging beetle's randomized candy defenses make it tougher; hunt it for a guaranteed Buffin' Gland plus a Boiling Gland.",
    "tier": "3",
    "habitat": "Gnarly Bark; Greenhouse; Greenhouse Surroundings; Minor Caves; Pumpkin Patch; Anthills (Grounded 2); O.R.C. Caves",
    "weakPoints": "Butt",
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Rust Beetle Parts",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Rust Beetle Parts (100%, 1–3)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Boiling Gland",
        "pct": "70%",
        "qty": "1",
        "raw": "Boiling Gland (70%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-striped-bark-scorpion",
    "name": "O.G.R.R. Striped Bark Scorpion",
    "group": "O.G.R.R.",
    "description": "Its random candy mutation alters defenses around the venomous sting; each kill guarantees a Buffin' Gland with striped parts.",
    "tier": "4",
    "habitat": "Gnarly Bark; Pergola Area",
    "weakPoints": "Butt, Stinger",
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Striped Scorpion Chunk",
        "pct": "100%",
        "qty": "2–5",
        "raw": "Striped Scorpion Chunk (100%, 2–5)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Striped Scorpion Pincer",
        "pct": "64%",
        "qty": "1–2",
        "raw": "Striped Scorpion Pincer (64%, 1–2)"
      },
      {
        "name": "Scorpion Venom",
        "pct": "63%",
        "qty": "2–4",
        "raw": "Scorpion Venom (63%, 2–4)"
      },
      {
        "name": "Striped Scorpion Stinger",
        "pct": "60%",
        "qty": "1",
        "raw": "Striped Scorpion Stinger (60%, 1)"
      },
      {
        "name": "Stabby Stinger",
        "pct": "4%",
        "qty": "1",
        "raw": "Stabby Stinger (4%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-termite-king",
    "name": "O.G.R.R. Termite King",
    "group": "O.G.R.R.",
    "description": "The mutated Termite King has changing candy defenses and effects; his guaranteed Buffin' Gland comes with a rare Kingly Memento.",
    "tier": "4",
    "habitat": "Woodpile (Termite Den)",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Termite King Carapace",
        "pct": "100%",
        "qty": "4",
        "raw": "Termite King Carapace (100%, 4)"
      },
      {
        "name": "Termite Part",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Termite Part (100%, 1–3)"
      },
      {
        "name": "Termite Chompers",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Termite Chompers (100%, 1–2)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Kingly Memento",
        "pct": "3%",
        "qty": "1",
        "raw": "Kingly Memento (3%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-tiger-mosquito",
    "name": "O.G.R.R. Tiger Mosquito",
    "group": "O.G.R.R.",
    "description": "Random candy effects complicate this fast-diving mosquito's attacks; a guaranteed Buffin' Gland is added to its Beak and Blood Sack.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Pergola Area; Skunk Pond",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Mosquito Blood Sack",
        "pct": "100% if full of blood",
        "qty": "else 1%",
        "raw": "Mosquito Blood Sack (100% if full of blood, else 1%, 1)"
      },
      {
        "name": "Tiger Mosquito Beak",
        "pct": "100%",
        "qty": "1",
        "raw": "Tiger Mosquito Beak (100%, 1)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-toe-biter",
    "name": "O.G.R.R. Toe Biter",
    "group": "O.G.R.R.",
    "description": "Its mutation changes the aquatic biter's resistances and combat effects; every kill guarantees a Buffin' Gland with Shell and Claw.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Skunk Pond; Rocky Chamber; Touchdown Zone",
    "weakPoints": "Butt",
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Toe Biter Shell",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Toe Biter Shell (100%, 2–4)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Toe Biter Claw",
        "pct": "60%",
        "qty": "1",
        "raw": "Toe Biter Claw (60%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-toe-biter-leviathan",
    "name": "O.G.R.R. Toe Biter Leviathan",
    "group": "O.G.R.R.",
    "description": "The mutated Leviathan keeps its heavy bites but gains shifting candy defenses; hunt it for a Buffin' Gland and rare toenail.",
    "tier": "4",
    "habitat": "Rocky Chamber",
    "weakPoints": "Butt",
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Toe Biter Shell",
        "pct": "100%",
        "qty": "3–6",
        "raw": "Toe Biter Shell (100%, 3–6)"
      },
      {
        "name": "Toe Biter Venom",
        "pct": "100%",
        "qty": "1–3",
        "raw": "Toe Biter Venom (100%, 1–3)"
      },
      {
        "name": "Toe Biter Claw",
        "pct": "100%",
        "qty": "1–2",
        "raw": "Toe Biter Claw (100%, 1–2)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Toe Biter Head",
        "pct": "75%",
        "qty": "1",
        "raw": "Toe Biter Head (75%, 1)"
      },
      {
        "name": "Tickled Toenail",
        "pct": "5%",
        "qty": "1",
        "raw": "Tickled Toenail (5%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-wasp",
    "name": "O.G.R.R. Wasp",
    "group": "O.G.R.R.",
    "description": "Random candy traits alter this flying shooter's defenses, while each kill guarantees a Buffin' Gland with Shell and Legs.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Pumpkin Patch; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Wasp Shell",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Wasp Shell (100%, 1–5)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Wasp Leg",
        "pct": "51%",
        "qty": "2",
        "raw": "Wasp Leg (51%, 2)"
      },
      {
        "name": "Pollen",
        "pct": "26%",
        "qty": "4",
        "raw": "Pollen (26%, 4)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-wasp-drone",
    "name": "O.G.R.R. Wasp Drone",
    "group": "O.G.R.R.",
    "description": "The mutated drone still joins other wasps in the air, but its changing candy traits and guaranteed Buffin' Gland set it apart.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Pumpkin Patch; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Wasp Shell",
        "pct": "100%",
        "qty": "1–5",
        "raw": "Wasp Shell (100%, 1–5)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Wasp Leg",
        "pct": "51%",
        "qty": "2",
        "raw": "Wasp Leg (51%, 2)"
      },
      {
        "name": "Pollen",
        "pct": "26%",
        "qty": "4",
        "raw": "Pollen (26%, 4)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-whipper-earwig",
    "name": "O.G.R.R. Whipper Earwig",
    "group": "O.G.R.R.",
    "description": "Its random mutation changes the tail-whipping Earwig's defenses; each kill guarantees a Buffin' Gland and can drop Pincer Pincher.",
    "tier": "3",
    "habitat": "Bridge; Gnarly Bark; O.R.C. Caves; Greenhouse Surroundings; Minor Caves; Pergola Area; Pumpkin Patch; Scarecrow; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Earwig Part",
        "pct": "100%",
        "qty": "2–4",
        "raw": "Earwig Part (100%, 2–4)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Earwig Pincer",
        "pct": "84%",
        "qty": "1–2",
        "raw": "Earwig Pincer (84%, 1–2)"
      },
      {
        "name": "Earwig Head",
        "pct": "50%",
        "qty": "1",
        "raw": "Earwig Head (50%, 1)"
      },
      {
        "name": "Pincer Pincher",
        "pct": "4%",
        "qty": "1",
        "raw": "Pincer Pincher (4%, 1)"
      }
    ]
  },
  {
    "slug": "o-g-r-r-wolf-spider",
    "name": "O.G.R.R. Wolf Spider",
    "group": "O.G.R.R.",
    "description": "Random candy effects alter this venomous prowler's defenses; its guaranteed Buffin' Gland joins the valuable Fang and Venom haul.",
    "tier": "3",
    "habitat": "Ceremony Area; Fire Pit; Gnarly Bark; Greenhouse; Greenhouse Surroundings; Ice Cream Cart Surroundings; Pergola Area; Picnic Table Area; Pine Hill; Pumpkin Patch; Veggie Garden",
    "weakPoints": null,
    "weaknesses": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "resistances": "Varies with the random Fresh, Spicy, or Mint mutation.",
    "drops": [
      {
        "name": "Wolf Spider Chunk",
        "pct": "100%",
        "qty": "3–6",
        "raw": "Wolf Spider Chunk (100%, 3–6)"
      },
      {
        "name": "Buffin' Gland",
        "pct": "100%",
        "qty": "1",
        "raw": "Buffin' Gland (100%, 1)"
      },
      {
        "name": "Wolf Spider Fang",
        "pct": "84%",
        "qty": "1–2",
        "raw": "Wolf Spider Fang (84%, 1–2)"
      },
      {
        "name": "Spider Venom",
        "pct": "81%",
        "qty": "1–3",
        "raw": "Spider Venom (81%, 1–3)"
      }
    ]
  }
];

const SOURCE_META = {
  "url": "https://bloxodes.com/wiki/grounded-2/creatures",
  "fetchDate": "2026-12-16",
  "total": 133
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CREATURES, SOURCE_META };
}
