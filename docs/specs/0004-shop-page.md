# 0004 Shop page

Version: v1
Status: Approved
Date: 2026-12-18

## Problem / goal

`/products`, `/categories/:slug` and `/search` only show their names, although menus, banners, tags and the search field lead there. Build one shop page for the three, from the Figma design "Clicon" (page Website, frame `07_Shop Page`, 1920px wide): find products by category, price, brand, tag and words, sort them and go through the pages. The design has no tablet or mobile version; the behavior on smaller screens is defined here.

## Business rules

**One page, three addresses**
1. `/products` shows all products, `/categories/:slug` those of one category, `/search?q=…` those that match the words. Layout, filters, sorting and pages are the same.
2. Every choice is in the address, so reload, back, forward and a shared link show the same products: `q` words, `min` and `max` price, `brand` (repeated for several), `tag`, `sort`, `page`. The category is in the path. Default values are left out.
3. A value in the address that is not valid (`page=abc`, `min=-5`, an unknown `sort`) is ignored. A `page` after the last one shows the last page. If `min` is greater than `max`, they are swapped.

**Filters**
4. All filters work together: a product must match each kind of filter; within brands, one of the chosen brands is enough. A choice applies at once and returns to page 1.
5. Category: one choice. The first, "Electronics Devices", means all products and leads to `/products`; another leads to `/categories/:slug`. The other filters, words and sorting are kept.
6. Price: a slider with two handles from $0 to $10,000, two fields (min, max) and a list of ranges. The three always show the same values. Ranges: All prices, Under $20, $20 to $100, $100 to $300, $300 to $500, $500 to $1,000, $1,000 to $10,000; both ends belong to a range. (Figma has "$25 to $100", which leaves $20-25 in no range.) The slider applies when a handle is released or moved by key, a field on Enter or when left. An empty field means no limit, and so do $0 as min and $10,000 as max: they are left out of the address. With values that fit no range, no range is selected. Prices are in USD, as in spec 0002.
7. Brands: several choices, from the 13 of Figma, in this order: Apple, Google, Microsoft, Samsung, Dell, HP, Symphony, Xiaomi, Sony, Panasonic, LG, Intel, OnePlus. A brand that comes from the category menu and is not among them still filters and shows as an active filter.
8. Tags: one choice from the 13 tags of the footer; choosing the current one again removes it. The footer tags still lead to `/search`.
9. Words: the field above the products sets `q` in the current address and keeps the filters; empty removes it. The header field leads to `/search?q=…` without filters, as before. A product matches when its name, brand or tags contain every word, ignoring case.
10. Active filters: category, words, price, each brand and the tag appear in the bar above the products; the cross removes that one. Without filters the bar shows only the number of results. (Figma also shows "5 Star Rating", but has no control to choose it: there is no rating filter.)

**Products**
11. 24 products per page. The number of results is the real number found.
12. Sorting: Most popular (default, the order in the data), Top rated, Price low to high, Price high to low. Equal products keep the popular order.
13. Cards behave as on the home page (spec 0003, rules 4 to 9).
14. Pages: numbers with two digits, and arrows that are disabled at the ends. With one page there is no page bar. Changing the page moves the view and the focus to the start of the products.
15. While new products load, the previous ones stay visible but dimmed. If loading fails, the product area shows an error with "Retry"; the filters stay usable. No result: "No products found" with a button that removes all filters and words.
16. An unknown category shows "This category does not exist" with a link to all products, and no filters.

**Around the products**
17. Breadcrumb: Home > Shop, then the category, or "Search results" on `/search`. The last step is not a link. (Figma's extra step "Shop Grid" has no page and is left out.)
18. Watch banner below the filters: "Add to cart" adds the watch to the cart as on the home page; "View details" opens its `/products/:id`.

**Whole site**
19. Opening another page starts at its top; back and forward return to the previous position. Filters and sorting do not move the view.

**Text**
20. All text exists in Vietnamese and English; English is the Figma text with its spelling corrected (Watchs, Warable, "65,867 Results found."). Names, brands and tags stay the same in both. Numbers follow the language, prices the rules of spec 0002. The browser shows no untranslated category.

## Scope

**In scope**: everything above with mock data through `services/`; the images below.

**Out of scope**: product detail page, rating filter, filter counts ("Samsung (12)"), filters that change with the category, quick view, saving filters between visits, price conversion.

## Mock data

60 products, each with: id, name, picture, price, optional old price, stars, reviews, badges, category, brand, tags.

- **The home products** of spec 0003 (36 ids) with the same id, name, picture and price. A product without stars gets some. Where the home page has two ratings for one id, the first counts.
- **The banner products** of spec 0003 that have a price (Xbox, FlipBuds Pro, Xiaomi Mi 11 Ultra, Macbook Pro, True Wireless Earbuds), with the ids of the banners, and the watch, "Apple Watch Series 7", $299.
- **Six products of the Figma frame**:

| Name | Picture | Price | Stars (reviews) | Badge |
|---|---|---|---|---|
| Amazon Basics High-Speed HDMI Cable… | curved monitor | $360 | 5 (423) | BEST DEALS |
| TOZO T6 True Wireless Earbuds… | black monitor | $75 → $70 | 5 (738) | HOT |
| Amazon Basics High-Speed HDMI Cable… | green phone | $360 | 4 (994) | BEST DEALS |
| Dell Optiplex 7000x7480 All-in-One Computer Monitor | Macbook Pro (existing picture) | $250 | 5 (492) | |
| Portable Washing Machine… | purple iPhone | $124 → $80 | 5 (798) | |
| TOZO T6 True Wireless Earbuds… | Macbook Air | $70 | 5 (600) | HOT |

- **The rest up to 60**: sample products with existing pictures and names that fit them, so that every category has at least one product and every brand and tag of the filters at least one.
- The category follows the picture, the brand the name.
- Popular order: the 24 of Figma first, in its order. Figma repeats two products (headphones at $80, blue phone at $2,300); a product appears once, so the next home products take the free places.

**Images**: 6 new pictures exported from Figma into `src/assets/products/`: curved monitor, black monitor, green phone, purple iPhone, Macbook Air, watches. Same format rules as spec 0003.

## Design

Values in px at desktop width, in the 1320px container, text styles of spec 0001.

- **Breadcrumb**: full width, gray-50, 72 high. House icon 20, steps body-sm 400 gray-600, gap 8, small arrows 12 gray-500; last step 500 secondary-500.
- **Page**: 40 below the breadcrumb, 72 above the footer. Filters 312 wide, gap 24, products 984.
- **Filters**: blocks 24 apart with a gray-100 line between them. Title label-02 gray-900, uppercase, 16 above the content.
  - Options: rows of 20, gap 12; control 20, gap 8, label body-sm 400 gray-700, chosen 500 gray-900. Radio: white circle, gray-200 border; chosen primary-500 with a white 8px dot; hover primary-500 border 2px. Checkbox: the same colors, radius 2, white check. Brands in two equal columns.
  - Price: slider line 2 high gray-100, chosen part primary-500, handles 12 white with 2px primary-500 border and a touch area of at least 24; two fields 150x40, gap 12, gray-100 border, radius 3, body-md 400, placeholder gray-500.
  - Tags: as in the footer, gap 8, padding 6/12, radius 2, gray-100 border, body-sm 500 gray-900; hover and chosen: primary-50 with primary-500 text and border.
- **Watch banner**: 312 wide, white, 4px primary-100 border, radius 4, padding 32, gap 24, centered. Picture 180x164; Apple icon with "WATCH" heading-02 gray-900, "SERIES 7" label-03 danger-500; "Heavy on Features. Light on Price." heading-03; "Only for:" body-sm 400 with "$299 USD" body-lg 600 on warning-300 (padding 6/12, radius 3); two full-width 48px buttons, gap 12: primary with cart icon, outlined primary-500 with arrow.
- **Row above the products**: 44 high. Search field 424 wide, gray-100 border, radius 2, body-sm, icon 20 at the end; at the right "Sort by:" body-sm 400 gray-900, gap 22, list field 180 wide, same border.
- **Bar**: 16 below, gray-50, radius 4, padding 12/24. "Active filters:" body-sm 400 gray-600, filters body-sm 400 gray-900 with a 12px cross gray-400 (touch area at least 24), gap 16; at the right the number body-sm 600 gray-900 and "results found" gray-600. It wraps when there are many.
- **Grid**: 24 below, 4 columns of 234x320, gap 16, the card of the home page.
- **Pages**: 40 below, centered; circles 40, 8 apart, arrows 20 from the numbers. Number body-sm 500 gray-900, gray-100 border; current primary-500 with white 600; arrows primary-500 with 1.5px border, disabled gray.

**Smaller screens**

| Part | Tablet 768-1199 | Mobile < 768 |
|---|---|---|
| Filters | above the products, closed; a "Filters" button with the number of active filters opens and closes them; blocks in two columns | the same, one column |
| Watch banner | below the products | below the products |
| Row above the products | one row | search on its own row; "Filters" and sorting below |
| Grid | 3-4 cards per row | 2 cards per row |
| Pages | as desktop | 36px circles; with more than 5 pages only the first, the last and those around the current one |

## User flows

1. Shopper opens SmartPhone in the menu, chooses Samsung and $100 to $300, sorts by price, opens a product and goes back: the same products show at the same place.
2. Shopper searches "headphones" in the header, then removes the words with the cross: all products show.
3. Shopper chooses filters without a match, sees "No products found" and removes all filters.
4. Loading fails: the product area shows an error with "Retry", the filters stay.

## Acceptance criteria

- AC-1: Given a 1920px screen, when the page is compared with Figma, then layout, sizes, colors, text styles and the first 24 products match this spec.
- AC-2: Given the three addresses, then each shows the same page with its own products, breadcrumb and chosen category.
- AC-3: Given any combination of filters, words, sorting and page, when the address is reloaded or opened in another tab, or back and forward are used, then the same products and controls show.
- AC-4: Given filters of several kinds, then only products that match all of them show, and the number of results is the real one.
- AC-5: Given a price set by slider, field or range, then the other two show the same values.
- AC-6: Given active filters, when a cross is used, then only that filter is removed; "remove all" leads to all products.
- AC-7: Given each sorting, then the products are in that order over all pages.
- AC-8: Given 60 products, then there are 3 pages with 24, 24 and 12 products; arrows are disabled at the ends; changing the page moves view and focus to the start of the products.
- AC-9: Given a filter change on page 3, then page 1 shows.
- AC-10: Given not valid values in the address, then rule 3 applies and nothing breaks; given an unknown category, then rule 16 applies.
- AC-11: Given no result, failed loading or loading, then rule 15 applies; Retry loads the products.
- AC-12: Given a card or the watch banner, then cart, heart and links work as on the home page and share their state with it.
- AC-13: Given every link to the shop page that exists today (menu, brands, footer, tags, banners, categories), then it shows products or "No products found", never an error.
- AC-14: Given a link low on a page, when it is followed, then the new page starts at its top; back returns to the old position; filters do not move the view.
- AC-15: Given only a keyboard or a screen reader, then every control can be used, has a name and its state; the new number of results is announced.
- AC-16: Given widths 360, 768, 1200 and 1920 in both languages, then there is no horizontal scrolling, overlap or cut-off text (names limited to 2 lines excepted).
- AC-17: Given `vi.json` and `en.json`, then both have the same keys and no component has hard-coded visible text.
- AC-18: Given the code, when `npm run lint`, `npm run lint:css` and `npm run build` run, then all pass; no padding exceeds 50px; home page, header, footer and popups look and work as before.

## Edge cases

- Quick changes one after the other: only the answer to the last one is shown.
- Words with special characters (`%`, `&`, `+`, quotes) are searched as typed.
- The same brand twice in the address counts once.

## Constraints & decisions

- `docs/rules/` applies in full. No new dependency.
- Filtering, sorting and paging happen behind `services/`, as a real API would do it: the page sends the choices and receives the products of one page and the total.
- Reuse comes first: `ProductCard` through `StoreProductCard`, `AddToCartButton`, `WishlistButton`, `Button`, `IconButton`, `PriceTag`, `AsyncContent`, `useAsyncData`, `useCategories`. The grid of `ProductSection`, the footer's `TagList` and the header's search field become shared instead of being copied. New shared components: breadcrumb, pages, radio and checkbox option, price slider.

## Open questions

None.

## Changelog

- v1 (2026-12-18): initial. Clarified without a change of meaning: names of the 13 brands, ends of the price slider.
