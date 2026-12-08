# -*- coding: utf-8 -*-
import csv

# No, Blend Name, liquid color, 2-3 garnish items (comma separated)
blends = [
    (1, "Blue Bloom Calm", "vivid blue-violet", "a few loose lemongrass stalks and 2-3 mint leaves"),
    (2, "Ruby Zest", "bright ruby-red", "a sliced piece of dried ginger and a few dried hibiscus petals"),
    (3, "Moringa Morning Glow", "pale green", "a sprig of lemongrass and a cinnamon stick"),
    (4, "Rose Garden Green", "pale golden-pink", "2-3 pink rose petals and a mint sprig"),
    (5, "Golden Ginger Garden", "warm golden-amber", "a sliced piece of dried ginger and a cinnamon stick"),
    (6, "Ruby Root Revive", "deep red-maroon", "a small beetroot piece and a sliced piece of dried ginger"),
    (7, "Carrot Citrus Meadow", "light orange", "a small diced carrot piece and a lemongrass stalk"),
    (8, "Tulsi Mint Fresh", "pale yellow-green", "a tulsi leaf sprig and a mint sprig"),
    (9, "Pani Koorka Breeze", "pale green", "a pani koorka sprig and a mint sprig"),
    (10, "Guava Leaf Garden", "light amber-brown", "a guava leaf sprig and a cinnamon stick"),
    (11, "Sarva Sugandi Citrus", "pale golden", "a sarva sugandi leaf sprig and a lemongrass stalk"),
    (12, "Rose Hibiscus Ruby", "vivid pink-red", "2-3 pink rose petals and a few dried hibiscus petals"),
    (13, "Blue Mint Spark", "bright blue", "a mint sprig and a lemongrass stalk"),
    (14, "Cinnamon Carrot Comfort", "warm amber-orange", "a cinnamon stick and a small diced carrot piece"),
    (15, "Moringa Ruby Twist", "green shifting to pink-red", "a moringa leaf sprig and a few dried hibiscus petals"),
    (16, "Clove Citrus Ember", "deep amber", "2-3 whole cloves and a sliced piece of dried ginger"),
    (17, "Tulsi Rose Harmony", "soft pink-gold", "a tulsi leaf sprig and 2-3 pink rose petals"),
    (18, "Hibiscus Lemongrass Lift", "tart ruby-red", "a few dried hibiscus petals and a lemongrass stalk"),
    (19, "Green Garden Trio", "rich green", "a moringa leaf sprig and a tulsi leaf sprig"),
    (20, "Blue Rose Dream", "delicate blue-violet", "2-3 pink rose petals and a lemongrass stalk"),
    (21, "Ginger Mint Chill", "pale golden", "a sliced piece of dried ginger and a mint sprig"),
    (22, "Ruby Cinnamon Spice", "deep red", "a cinnamon stick and 2-3 whole cloves"),
    (23, "Kerala Herb Tonic", "earthy amber", "a pani koorka sprig and a sliced piece of dried ginger"),
    (24, "Rose Mint Meadow", "soft pink", "2-3 pink rose petals and a mint sprig"),
    (25, "Root & Leaf Balance", "earthy reddish-brown", "a small beetroot piece and a small diced carrot piece"),
    (26, "Guava Ginger Glow", "warm amber", "a guava leaf sprig and a sliced piece of dried ginger"),
    (27, "Sarva Rose Mist", "pale pink-gold", "a sarva sugandi leaf sprig and 2-3 pink rose petals"),
    (28, "Blue Ginger Citrus", "vivid blue-gold", "a sliced piece of dried ginger and a lemongrass stalk"),
    (29, "Moringa Cinnamon Leaf", "warm green-brown", "a moringa leaf sprig and a cinnamon stick"),
    (30, "Mini Greens Signature 15", "complex deep amber with reddish undertones",
     "a small cluster of mixed herbs: a rose petal, a cinnamon stick, a clove, and a lemongrass stalk"),
]

MICROGREEN_BY_NO = {
    1: "broccoli", 2: "sunflower", 3: "broccoli", 4: "sunflower", 5: "arugula",
    6: "broccoli", 7: "sunflower", 8: "broccoli", 9: "sunflower", 10: "broccoli",
    11: "arugula", 12: "sunflower", 13: "arugula", 14: "broccoli", 15: "sunflower",
    16: "broccoli", 17: "sunflower", 18: "arugula", 19: "broccoli", 20: "sunflower",
    21: "arugula", 22: "broccoli", 23: "sunflower", 24: "arugula", 25: "broccoli",
    26: "sunflower", 27: "broccoli", 28: "arugula", 29: "sunflower", 30: "broccoli",
}

TEMPLATE = (
    "Studio product photo of a single clear glass teacup (no saucer), three-quarter "
    "eye-level angle, filled with steaming {color} herbal tea. One pyramid-shaped mesh "
    "tea bag with a plain white string (no tag, no label, no logo, no text anywhere in "
    "the image) steeps inside the cup, releasing soft swirls of color. Beside the cup, "
    "a small loose scatter of fresh {microgreen} microgreens plus {garnish}. "
    "Background is a softly blurred, plain warm beige-tan surface with no other objects, "
    "bowls, saucers, or props. Soft natural side lighting, gentle rising steam, shallow "
    "depth of field, clean minimal composition, consistent framing suitable for "
    "cropping into a product label, no text, no watermark, no logo, high resolution, "
    "square aspect ratio."
)

rows = []
for no, name, color, garnish in blends:
    microgreen = MICROGREEN_BY_NO[no]
    prompt = TEMPLATE.format(color=color, microgreen=microgreen, garnish=garnish)
    rows.append({"No": no, "Blend Name": name, "Image Prompt": prompt})

with open("tea_cup_image_prompts.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["No", "Blend Name", "Image Prompt"])
    writer.writeheader()
    writer.writerows(rows)

print("wrote", len(rows), "rows")
