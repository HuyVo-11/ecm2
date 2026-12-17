# 0003 Home page

Version: v1
Status: Ready
Date: 2026-12-17

## Problem / goal

The home page only shows its name. Build the real one from the Figma design "Clicon" (page Website, frame `01_Homepage`, 1920px wide), between the header and footer of spec 0002. The design has no tablet or mobile version; the behavior on smaller screens is defined here.

## Business rules

**Page**
1. Sections, in order: hero, service strip, Best Deals, categories, Featured Products, two promo banners, Computer Accessories, Macbook banner, four product lists, Latest News, newsletter.
2. Sections with data (hero, Best Deals, categories, Featured Products, Computer Accessories, product lists, news) load separately. One that fails shows an error with "Retry"; the others keep working. One without data shows an empty message.

**Hero**
3. The large banner is a slider with three slides and three dots. Figma draws only the first slide (Xbox). The other two reuse the content and image of the Macbook Pro and Homepod Mini banners, in the layout of the first. A dot or a horizontal swipe changes the slide. It never changes by itself.

**Products**
4. Product name and image open `/products/:id`. The eye button does the same until the quick view popup exists.
5. Add to cart puts one unit in the cart of the header popup. A product already there gets quantity + 1. Badge, count and sub-total follow the rules of spec 0002 (the badge counts different products). Removing a product and adding it again gives quantity 1. The cart popup does not open by itself; a short message confirms the addition, also to screen readers.
6. A sold-out product cannot be added: its cart button is disabled.
7. The heart button switches a product between saved and not saved. The state is shared by every card of the same product.
8. Cart additions and saved products are lost on reload. `/wishlist` stays a placeholder.
9. Prices are in USD, as in spec 0002, whatever the selected currency.

**Best Deals**
10. The countdown shows days, hours, minutes and seconds and runs every second. The end time comes from the mock data: 16 d 21 h 57 m 23 s after the page is loaded, so it restarts on reload. At zero it shows "Deals have ended" and stops; the products stay.

**Categories**
11. A carousel of eight categories, six visible at desktop, in this order: Computer & Laptop, SmartPhone, Headphones, Accessories, Camera & Photo, TV & Homes, Gaming Console, Mobile Accessories. The first six are in Figma; the last two use existing Figma product images (PlayStation 5, FlipBuds Pro) so that the arrows have something to show. Each opens `/categories/:slug` with the slugs of spec 0002 ("Accessories" is `computer-accessories`).
12. An arrow moves the row by one category and is disabled at its end. The row can also be swiped.

**Tabs**
13. Featured Products: All Product, Smart Phone, Laptop, Headphone, TV. Computer Accessories: All Product, Keyboard & Mouse, Headphone, Webcam, Printer. "All" is selected first. Another tab shows only the section's products of that type, or "No products yet".

**Links**
14. "Browse all products" opens `/products`; in Computer Accessories it opens `/categories/computer-accessories`.
15. "Shop now": the side banner "32% Discount" and the 37% smartphone banner open `/categories/computer-accessories` and `/categories/smartphone`; a banner about one product opens `/products/:id` of that product.
16. "Read more", the title and the image of an article open `/news/:id`, a new placeholder page showing only its name ("Tin tức" / "News").

**Newsletter**
17. Interface only. An empty or invalid e-mail shows an error under the field. A valid one shows that subscription is not available yet. The address is never stored, sent, logged or put in the URL.
18. The brand logos are decorative, not links.

**Text**
19. All text exists in Vietnamese and English; English is the Figma text. Product names, brands and article texts stay the same in both languages. Template spelling mistakes are corrected: Categorys, Fasted, Add to card, ellectronics, Wshing, measurment. Numbers and dates follow the current language.

## Scope

**In scope**: everything above, with mock data through `services/`; the cart gains "add"; the images below.

**Out of scope**: newsletter popup (Figma frame 05), quick view popup (frame 06), page content of products, categories, wishlist and news, saving cart or wishlist, price conversion, sticky header.

## Mock data

Names and prices are those of Figma, also where the template name does not fit the picture. Names cut off with "…" in Figma are completed naturally and cut by the layout. The type for the tabs follows the **picture**.

**Best Deals.** Large: Xbox Series S - 512GB SSD Console with Wireless Controller - EU Version (PlayStation 5 picture), $865.99 → $442.12, 5 stars, 52,677 reviews, badges "32% OFF" and "HOT", text "Games built using the Xbox Series X|S development kit showcase unparalleled load times, visuals."

| # | Name | Picture | Price | Badge |
|---|---|---|---|---|
| 1 | Bose Sport Earbuds - Wireless Earphones - Bluetooth In Ear… | white drone | $2,300 | SOLD OUT |
| 2 | Simple Mobile 4G LTE Prepaid Smartphone | black phone | $220 | |
| 3 | 4K UHD LED Smart TV with Chromecast Built-in | game controllers | $865 → $150 (Figma has the typo "$1,50") | 19% OFF |
| 4 | Sony DSCHX8 High Zoom Point & Shoot Camera | headphones | $1,200 | |
| 5 | Dell Optiplex 7000x7480 All-in-One Computer Monitor | blue phone | $299 | |
| 6 | Portable Washing Machine, 11lbs capacity Model 18NMFIAM | drone with remote | $865.99 → $70 | |
| 7 | 2-Barrel Carburetor Carb 2100 Engine Increase Horsepower | desktop computer | $160 | HOT |
| 8 | JBL FLIP 4 - Waterproof Portable Bluetooth Speaker - Black | white indoor camera | $360 → $250 | 32% OFF |

**Featured Products**

| # | Name | Picture / type | Price | Stars (reviews) | Badge |
|---|---|---|---|---|---|
| 1 | TOZO T6 True Wireless Earbuds Bluetooth Headphones… | A71 phone / smart phone | $70 | 5 (738) | HOT |
| 2 | Samsung Electronics Samsung Galaxy S21 5G | blue phone / smart phone | $2,300 | 5 (536) | |
| 3 | Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/60Hz)… | air conditioner / - | $360 | 5 (423) | BEST DEALS |
| 4 | Portable Washing Machine, 11lbs capacity Model 18NMFIAM | headphones / headphone | $80 | 4 (816) | |
| 5 | Wired Over-Ear Gaming Headphones with USB | drone with remote / - | $1,500 | 5 (647) | |
| 6 | Polaroid 57-Inch Photo/Video Tripod with Deluxe Tripod Case | TV / TV | $1,600 → $1,200 | 4 (877) | 25% OFF |
| 7 | Dell Optiplex 7000x7480 All-in-One Computer Monitor | monitor / - | $250 | 5 (426) | |
| 8 | 4K UHD LED Smart TV with Chromecast Built-in | black phone / smart phone | $220 | 5 (583) | SALE |

**Computer Accessories**

| # | Name | Picture / type | Price | Stars (reviews) | Badge |
|---|---|---|---|---|---|
| 1 | Amazon Basics High-Speed HDMI Cable (18 Gbps, 4K/60Hz)… | on-ear headphones / headphone | $360 | 4 (994) | BEST DEALS |
| 2 | Portable Washing Machine, 11lbs capacity Model 18NMFIAM | headphones / headphone | $80 | 5 (798) | |
| 3 | TOZO T6 True Wireless Earbuds Bluetooth Headphones… | red keyboard and mouse / keyboard & mouse | $70 | 5 (600) | HOT |
| 4 | Dell Optiplex 7000x7480 All-in-One Computer Monitor | black printer / printer | $250 | 5 (492) | |
| 5 | Samsung Electronics Samsung Galaxy S21 5G | white indoor camera / webcam | $2,300 | 4 (740) | |
| 6 | 4K UHD LED Smart TV with Chromecast Built-in | webcam / webcam | $220 | 4 (556) | SALE |
| 7 | Wired Over-Ear Gaming Headphones with USB | white printer / printer | $1,500 | 4 (536) | |
| 8 | Polaroid 57-Inch Photo/Video Tripod with Deluxe Tripod Case | washing machine / - | $1,600 → $1,200 | 4 (423) | 25% OFF |

**Product lists** (all $1,500), name (picture):
- Flash sale today: Bose Sport Earbuds… (webcam); Simple Mobile 4G LTE Prepaid Smartphone (blue phone); 4K UHD LED Smart TV with Chromecast Built-in (red keyboard).
- Best sellers: Samsung Electronics Samsung Galaxy S21 5G (PlayStation 5); Simple Mobile 5G LTE Galaxy 12 Mini 512GB Gaming Phone (black security camera); Sony DSCHX8 High Zoom Point & Shoot Camera (A71 phone).
- Top rated: Portable Washing Machine… (TV); Sony DSCHX8… (white drone); Dell Optiplex 7000x7480… (speaker).
- New arrival: TOZO T6… (black phone); JBL FLIP 4… (white printer); Wyze Cam Pan v2 1080p Pan/Tilt/Zoom Wi-Fi Indoor Smart Home Camera (game controllers).

A name with a different picture or price is a different product with its own id. The same id always has the same name, picture and price.

**News**: Kristin, 19 Dec 2013, 453 comments, "Cras nisl dolor, accumsan et metus sit amet, vulputate condimentum dolor."; Robert, 28 Nov 2015, 738, "Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae."; Arlene, 9 May 2014, 826, "Curabitur massa orci, consectetur et blandit ac, auctor et tellus." Excerpts as in Figma.

**Images**: about 36 pictures and 5 brand logos (SVG) exported from Figma into `src/assets/`. A picture used twice is stored once. Photos without transparency are JPEG, the others PNG, at twice their display size.

## Design

Values in px at desktop width, inside the 1320px container. Text styles of spec 0001. Sections are 72 apart; the 72px inner spacing of the coloured sections is built with margin, because padding is limited to 50px.

**Hero**: starts 24 below the header. Two columns, gap 24.
- Slider 872x520, gray-50, radius 6. Text block 356 wide, 56 from the left, vertically centered: 24px secondary-500 line, gap 8, label body-sm 600 secondary-600; title display-03 gray-900, 4 below; description body-lg 400 gray-700, 16 below; large primary button, 24 below. Image 368x408, 56 from top and right. Price: 100px secondary-500 circle over the image's top right corner, 22px semibold white (nearest token body-xl 600). Dots 10px, gap 10, 56 from the left and bottom: current gray-900, others gray-400.
- Two cards 424x248, gap 24, radius 6. Pixel: gray-900; text 160 wide at 40 from the left: "Summer sales" label-03 warning-500, title heading-03 white, button; tag "29% OFF" warning-400, padding 8/16, radius 2, body-md 600, 24 from top and right, over the image; image 312x312 at 188/47, cut by the card. FlipBuds: gray-50, padding 40 (left 32), gap 20: image 160x160, title heading-03, "$299 USD" body-lg 600 secondary-500, button.

**Service strip**: 24 below the hero; gray-100 border, radius 6, padding 16; four items separated by 1px gray-100 lines, gap 24. Item: padding 16, gap 16, 40px icon gray-900 (package, trophy, credit card, headphones), title label-03 gray-900, text body-sm 400 gray-600, 4 below. Texts: Fastest delivery / Delivery in 24/H; 24 hours return / 100% money-back guarantee; Secure payment / Your money is safe; Support 24/7 / Live contact/message.

**Best Deals**: title heading-03; gap 24; "Deals end in" body-sm 400; gap 12; countdown warning-300, padding 6/12, radius 2, body-md 400 gray-900. "Browse all products" body-sm 600 secondary-500 with arrow. Grid 24 below: large cell 328x592, eight cells 248x296 (4x2), gray-100 lines shared, no gap.
- Small cell: padding 16, image 216x188, name body-sm 400 gray-900 (2 lines), price body-sm 600 secondary-500, old price gray-400 struck through, gap 8. Badges 12 from the corner.
- Large cell: padding 24; image 280 wide; stars 20px warning-500 and "(52,677)" body-sm 400 gray-500; name body-md 400 (2 lines); old price body-lg 400 gray-400 and price body-lg 600 secondary-500; text body-sm 400 gray-600; buttons 48 high, gap 8: heart and eye 48x48 primary-100 with gray-900 icon, "Add to cart" primary with cart icon filling the space.

**Badges**: padding 5/10 (nearest tokens), radius 2, body-tiny 600. % OFF: warning-400, gray-900 text. White text: HOT danger-500, SOLD OUT gray-400, BEST DEALS secondary-500, SALE success-500.

**Product hover** (mouse or keyboard focus inside): black 20% layer over the image with three 48px round buttons, gap 8, centered: heart, cart, eye; white with gray-900 icon, hover and saved heart: primary-500 with white icon. The 234px card also gets a soft shadow. On devices without hover the buttons are always visible, without the dark layer, along the bottom of the image.

**Categories**: title heading-01 centered, 40 above the row. Card 205x236, gap 18, gray-100 border, radius 4, padding 24/12, image 148x148, gap 16, name body-md 500 centered. Arrows: 48px primary-500 circles with white icon, centered on the left and right edge of the row.

**Featured Products / Computer Accessories**: side column 312, gap 24, products 984; the side column is left in Featured, right in Accessories.
- Heading: title heading-03; tabs body-sm 400 gray-600, padding 8; current 600 gray-900 with a 2px primary-500 line below; "Browse all products" body-sm 600 primary-500 with arrow.
- Grid 24 below: 4x2 cards 234x320, gap 16, gray-100 border, radius 3, padding 16; image 202x172; stars 16px primary-500 (empty: gray-300 outline) with count body-tiny 400 gray-500; name body-sm 400 gray-900 (2 lines); price as in Best Deals; gap 8. Badges as above.
- "32% Discount" banner: warning-300, full height. Centered: "Computer & accessories" body-sm 600 danger-600, title heading-01, "For all electronics products" body-md 400 gray-700, "Offers ends in:" body-sm 400 with "Ends of Christmas" body-sm 600 on white (padding 6/12), large primary button; picture 312x428 at the bottom.
- Earbuds banner 312x428: warning-200, radius 4, padding 32, gap 24, centered: image 108x108 with a soft shadow, "Xiaomi True Wireless Earbuds" heading-02, text body-md 400 gray-700, "Only for:" body-sm 400 with "$299 USD" body-md 600 on white (padding 6/12, radius 3), full-width large primary button.
- Blue banner 312x264, 24 below: secondary-800, radius 4, centered: "Summer sales" tag (white 10-15% background, body-sm 600 white, padding 6/12), "37% discount" heading-02 white, "only for SmartPhone product." body-md white with SmartPhone in warning-500, full-width large button in secondary-500.

**Two banners**: each 648x336, gap 24, radius 4, padding 44 (tokens 40 + 4). Homepod: gray-50, image 240x240 right. Xiaomi: gray-900, image 312x349 at 336/31 cut by the card, price circle 88px secondary-500 body-xl 600 white. Tag padding 6/12, radius 2, body-sm 600 (secondary-500 white text / warning-400 gray-900 text); title heading-01, 280 wide; text body-md 400 (gray-700 / gray-500); button 24 below.

**Macbook banner**: 1438x424 centered, so 59 wider than the container on both sides; primary-100. Text 424 wide, 72 from the left: tag "Save up to $200.00" secondary-500, title display-03, text body-xxl gray-900, large button. Image 536x424 right. Price circle 110px primary-200, white 4px border, body-xl 600 gray-900, over the image's left top.

**Product lists**: four columns 312, gap 24; heading body-md 600 uppercase; cards 312x104, gap 16, like the featured cards of spec 0002 (padding 12, gap 12, image 80x80).

**Latest News**: gray-50 over the full width; title heading-01 centered, 40 above the cards. Three white cards 424 wide, gap 24, radius 4, padding 32, gap 24, gray-100 border: image 360x248 radius 3; author, date, comments: 20px primary-500 icon, gap 6, body-sm 400 gray-700, 16 apart; title body-lg 500; excerpt body-md 400 gray-500 (3 lines); outlined button with arrow.

**Newsletter**: secondary-700 over the full width, centered: title heading-01 white; text body-md 400 white 70%, at most 536 wide, 12 below; 32 below, white form 624x72, radius 3, padding 12, soft shadow, field 424x48 with body-md 400, placeholder gray-500, primary button with arrow; 32 below, a 424px translucent white line and the logos Google, Amazon, Philips, Toshiba, Samsung, white at 50%.

**Large button**: height 56, padding-inline 32, gap 12, radius 3, heading-04.

**Smaller screens**

| Part | Tablet 768-1199 | Mobile < 768 |
|---|---|---|
| Section distance | 48 | 40 |
| Hero | slider full width, cards side by side below | all stacked; slide image below the text |
| Service strip | 2x2, no lines | one column |
| Best Deals | large cell full width with image beside text; small cells 4 per row if they fit, else 2 | one column for the large cell, two for the others |
| Categories | 4 visible | 2 visible |
| Product sections | banners below the products, side by side or wide; 3-4 cards per row | heading stacked, tabs scroll sideways in their own row; 2 cards per row |
| Two banners | side by side if they fit, else stacked | stacked |
| Macbook banner | container width, text and image side by side | stacked |
| Product lists | 2x2 | one column |
| News | 2 columns | 1 column |
| Newsletter | as desktop | button below the field |

## User flows

1. Shopper opens the home page, filters Featured Products by Headphone, saves a product, adds it to the cart: the badge changes from 2 to 3 and the popup lists it.
2. Shopper adds the same product again: its quantity is 2, the badge stays 3.
3. Shopper moves through the categories with the arrows and opens one.
4. Best Deals fails to load: it shows an error with "Retry"; the rest of the page works.
5. Shopper subscribes with a wrong address, sees the error, corrects it and sees that subscription is not available yet.

## Acceptance criteria

- AC-1: Given a 1920px screen, when each section is compared with Figma, then order, layout, sizes, colors, text styles, images and data match this spec.
- AC-2: Given the hero, when a dot is used or the slide is swiped, then that slide and its dot become current; without action nothing moves.
- AC-3: Given a product not in the cart, when it is added, then badge, count and sub-total update and a confirmation shows; when it is added again, its quantity rises by 1 and the badge stays the same; when it is removed and added, its quantity is 1.
- AC-4: Given the sold-out product, then its cart button is disabled and the cart does not change.
- AC-5: Given a heart button, when pressed, then every card of that product changes state and `aria-pressed` matches; after a reload nothing is saved.
- AC-6: Given the countdown, then it drops every second; given an end time that is reached, then "Deals have ended" shows.
- AC-7: Given the categories at desktop, then six of eight show, the arrows move one at a time, and the arrow at the end is disabled.
- AC-8: Given a tab, when chosen, then only products of that type show; Laptop shows "No products yet".
- AC-9: Given every link of the page, then it leads to the page of rules 4, 11 and 14-16 and none to the 404 page; `/news/:id` shows its name in the current language.
- AC-10: Given the newsletter, when the address is empty or invalid, then an error shows under the field; when valid, the "not available yet" message shows; nothing is stored or sent and the URL does not change.
- AC-11: Given failing data for one section, then only it shows an error with "Retry", and Retry loads it.
- AC-12: Given widths 360, 768, 1200 and 1920 in both languages, then there is no horizontal scrolling of the page, overlap or cut-off text (names limited to 2 lines excepted).
- AC-13: Given only a keyboard, then everything can be used with visible focus, including the buttons shown on hover; tabs, dots, arrows and icon buttons have names and expose their state.
- AC-14: Given a device without hover, then heart, cart and eye buttons are visible and usable.
- AC-15: Given `vi.json` and `en.json`, then both have the same keys and no component has hard-coded visible text except names and article texts from the data.
- AC-16: Given the code, when `npm run lint`, `npm run lint:css` and `npm run build` run, then all pass, and no padding exceeds 50px.
- AC-17: Given the page loads, then only the images near the top load at once; images further down use `loading="lazy"` and cause no layout shift.

## Edge cases

- The cart is still loading or failed to load when a product is added: the product is kept and shows once the cart is available.
- The browser tab was in the background: the countdown shows the right time again at once.
- `prefers-reduced-motion`: slides and carousel change without animation.

## Constraints & decisions

- `docs/rules/` applies in full. Icons: ADR 0001. No new dependency: slider and carousel use CSS scroll snapping.
- Countdown updates re-render only the countdown, not the products.
- `ProductCard`, `Badge`, `Rating`, `SectionHeader`, tabs and `Carousel` are shared components; cart and wishlist actions reach cards through the features that own them. Reuse `Button`, `PriceTag`, `LoadState`, `useAsyncData`.
- New tokens allowed: radius 6, shadows for the product card and newsletter form.

## Open questions

None.

## Changelog

- v1 (2026-12-17): initial.
