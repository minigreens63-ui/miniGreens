# Product code plan (supermarket listing)

## What supermarkets actually mean by "product code"
They usually need two different things. Keep them separate.

| Code | What it is | Who issues it | Printed on pack? |
|---|---|---|---|
| **Barcode (GTIN-13 / EAN-13)** | The 13-digit number in the barcode their till scans. Their item master is keyed on it. | **GS1 India** (you license a company prefix, then number your own products) | Yes, as a scannable barcode |
| **Internal SKU** | Our own stock code, e.g. `MG-TB-0007`. Used in admin, orders, warehouse, invoices. | Us | Optional |
| HSN code | Tax classification for GST invoices. Same for a whole product family, not per blend. | Government schedule (confirm the exact code with your CA) | No |

Almost always the chain means the **barcode (GTIN)**. Ask the buyer which they need, but plan for both.

## Does a product keep one code forever?
Yes. The rules:
1. **One sellable item = one code, permanently.** A "sellable item" is blend + pack size. Immunity Shield 10-sachet box has one GTIN. A future 25-sachet box of the same blend gets a different GTIN.
2. **Never reused, never edited.** If a blend is discontinued its code is retired, not given to another blend.
3. **The code carries no meaning.** Don't encode price, category or date in it. Price changes do not change the code.
4. **When does a blend get a new code anyway?** If the pack size/count changes, the formulation changes materially, or the net weight changes. A price change, new photo or renamed marketing copy does not. (GS1 has formal rules for this; follow them.)
5. **Renaming a blend** keeps its code. The code identifies the physical product, not the label name.

## How codes are set
- **GTIN:** buy a GS1 India company prefix. Each product then gets `prefix + item reference + check digit`. We allocate item references in order (0001, 0002, ...) and compute the check digit automatically, so nobody types a GTIN by hand.
- **SKU:** `MG-TB-0001` style, generated from a database sequence.

## Auto-generation in the admin panel
Yes, generate automatically when a new blend is added, and lock it afterwards.

Database (`products` table, shared with the mobile app):
- `sku text unique not null` filled by an insert trigger from a sequence (`MG-TB-` + zero-padded number). Backfilled for all 35 live blends in PDF order (No. 1 to 35).
- `gtin text unique` with a check constraint (13 digits, valid check digit). Set by a function `next_gtin()` that takes the next item reference under the GS1 prefix (stored in a settings row). Can stay null until the GS1 prefix is licensed; the trigger fills it once the prefix is set.
- A trigger blocks `UPDATE` of `sku` and `gtin` once set (immutable). Retired products keep their rows (we hide, never delete), so codes are never reused.

Admin app (`admin/`):
- Product form: SKU and GTIN shown **read-only** with a copy button. They appear after save.
- Product list: SKU/GTIN columns and search by code.
- **Export "item master" CSV** for the supermarket: GTIN, SKU, name, ingredients, net weight, pack size, MRP, HSN, shelf life, FSSAI licence no.

Webapp/mobile: no change to what shoppers see. Optionally show the SKU in order invoices.

## Things the chain will also ask for (collect now)
- FSSAI licence number (needed on pack and in the item master)
- MRP, net weight, shelf life/best-before, batch numbering
- GST registration and HSN code
- Final label artwork with the barcode image (generated from the GTIN, EAN-13 symbology)
- Concept-stage blends: the product-development PDF says formulas, shelf life and claims must be validated before commercial sale. Retail listing requires that to be done first.

## Order of work
1. Apply for the GS1 India prefix (takes days to weeks) and ask the buyer which code they need.
2. Add the migration: `sku`, `gtin`, sequence, triggers, immutability guard, backfill the 35 blends.
3. Admin: read-only code fields, list columns, CSV export.
4. Generate barcode images from the GTINs for the label designer.
5. Fill the GTINs as soon as the GS1 prefix arrives (no code change needed).
