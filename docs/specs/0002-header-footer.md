# 0002 Header and footer

Version: v2
Status: Ready
Date: 2026-12-17

## Problem / goal

The header and footer from task 0001 are temporary. Replace them with the real ones, matching the Figma design "Clicon" (page Website, frames `02_Homepage_Popups`, `03_Homepage_User Popups`, `04_Homepage_Shopping Cart Popup` and the footer), including all five popups. The design only has a 1920px desktop version; the behavior on smaller screens is defined here.

## Business rules

**Brand**
1. The site name is **CLICON**, with the Figma logo, in the header, footer and browser tab title. It replaces `ecm2` everywhere in the UI.

**Announcement bar**
2. Shown above the header on every page. The close button hides it until the page is reloaded. "Shop now" goes to `/products`.

**Language and currency**
3. Languages: Tiếng Việt and English, behavior unchanged from spec 0001.
4. Currencies: VND and USD. Default VND. The choice is remembered in the browser like the language: missing, invalid or unreadable means VND, and blocked storage still lets it work for the current visit.
5. Choosing a currency changes only the selected currency. **No price is converted yet**: mock prices are in USD and are shown in USD whatever the choice. Conversion is decided with the product work.

**Navigation**
6. New placeholder pages, each showing only its name, like the existing ones:

   | URL | vi | en |
   |---|---|---|
   | `/track-order` | Theo dõi đơn hàng | Track order |
   | `/compare` | So sánh sản phẩm | Compare |
   | `/wishlist` | Yêu thích | Wishlist |
   | `/support` | Hỗ trợ khách hàng | Customer support |
   | `/help` | Trợ giúp | Need help |
   | `/about` | Về chúng tôi | About us |

7. The link to the current page is marked in the header navigation, visibly and with `aria-current="page"`.
8. Search opens `/search?q=<text>` with the text trimmed and encoded. Empty text does nothing. On `/search` the field shows the current `q`.

**Popups**
9. Five popups: categories, language, currency, sign-in, cart. Only one is open at a time. A popup opens with a click on its button and closes with a second click, a click outside, Escape, a page change, or keyboard focus moving out of it. The language and currency popups also close once an option is chosen, and focus returns to their button. Escape returns focus to the button.

**Category menu**
10. Eleven categories, each linking to `/categories/:slug`: Computer & Laptop, Computer Accessories, SmartPhone, Headphone, Mobile Accessories, Gaming Console, Camera & Photo, TV & Homes Appliances, Watches & Accessories, GPS & Navigation, Wearable Technology.
11. A category with featured data opens a side panel (brands, three products, discount card) on hover or keyboard focus. Only SmartPhone has data for now; it is the one open when the menu opens. Pointing at another category closes the panel, but briefly crossing one on the way to the panel does not. Desktop only.
12. Brands link to `/categories/:slug?brand=<brand>` ("All" without `brand`), products to `/products/:id`, the discount button to `/products`.

**Cart popup**
13. Shows two mock items, count and sub-total (sum of quantity x price). The badge on the cart icon shows the same count as the title: the number of different products. The remove button takes the item out of the popup until the page is reloaded. With no items: an empty message, no badge and no checkout button.
14. "Checkout now" goes to `/checkout`, "View cart" to `/cart`.

**Sign-in popup**
15. Interface only. The password can be shown or hidden. Login, "Forgot password" and "Create account" each show a message that the function is not available yet. What is typed is never stored, logged or sent, and never appears in the URL.

**Footer**
16. Category links go to `/categories/:slug`, "Browse all products" to `/products`, tags to `/search?q=<tag>`. Quick links: products, cart, wishlist, compare, track order, help, about.
17. Social network and app store buttons open that service's home page in a new tab (`rel="noopener noreferrer"`), because the shop has no accounts there yet.

**Text**
18. All text exists in Vietnamese and English; English is the Figma text. Product names, brands, tags, the address and "Black Friday" stay the same in both languages. Spelling mistakes of the template are corrected (Shoping, Forget Password, Watchs, Warable). "Kinbo" in the copyright line becomes "Clicon". Phones, address and e-mail are the template's sample values and must be replaced before launch.

## Scope

**In scope**
- Everything above; the icon library of ADR 0001; the tokens listed in Design.
- Mock data through `services/` with loading and error handling per coding-style §4.8 and §11.3.
- Images from Figma in `src/assets/`: 2 cart products, 3 featured products, 1 discount phone.

**Out of scope**
- Real sign-in, real cart, price conversion, search results, page content, sticky header, newsletter, wishlist and compare logic.

## Design

Values in px at desktop width. Content sits in the 1320px container. Text styles are those of spec 0001.

**New tokens**: spacing 6, 10, 14; radius 2 and 4; text style `logo` (32/40, weight 700, letter-spacing -0.02em).

**Announcement bar**: height 80, gray-900. "Black": warning-300 background, body-xl 600 gray-900, padding 6/10, rotated -3deg; "Friday" heading-03 white. "Up to" body-sm 500, "59%" display-04 warning-500, "OFF" body-xl 600, white. Button: warning-500, height 48, padding-inline 24, gap 8, radius 2, heading-05 gray-900, arrow icon. Close button 32x32, gray-800, radius 2, at the far right.

**Top bar**: height 52, padding-block 12, secondary-700, white body-sm 400, 1px translucent white line below. "Follow us:" with six 16px filled logos, gap 12 (Twitter, Facebook, Pinterest, Reddit, YouTube, Instagram); a vertical line; language and currency buttons with a caret, 24 apart. The caret points up when open.

**Middle bar**: height 88, padding-block 20, secondary-700. Logo: 48px white disc with a 24px ring hole and a white center dot, then the name in white. Search field 646x48, white, padding 14/20, radius 2, body-sm 400, placeholder gray-500, 20px magnifier. Icons cart, heart, user: 32px white, gap 24. Badge: white circle, secondary-700 text, body-tiny 600.

**Bottom bar**: height 80, padding-block 16, white, gray-100 line below. Category button: height 48, padding 14/24, gap 8, radius 2, gray-50, body-sm 500 gray-900; open: primary-500 with white text. Links: 24px icon, gap 6, body-sm 400 gray-600, 24 apart (map pin, arrows, headphones, info). Phone on the right: 28px icon, gap 8, "+1-202-555-0104" body-lg 400 gray-900.

**All popups**: white, 1px gray-100 border, `$shadow-dropdown`.

| Popup | Size and layout | Content |
|---|---|---|
| Language | width 180, padding-block 8, radius 3 | rows 36 high, padding 8/16; 20px round flag, body-sm 400 gray-600; current: 500 gray-900 and primary-500 check |
| Currency | as language | "Đồng (VND)", "Dollar (USD)"; current: 500 primary-500 and check |
| Categories | width 240, padding-block 12, radius 3 | rows 36 high, padding 8/16, body-sm 400 gray-600; current: 500 gray-900, gray-50 background, caret right |
| Category panel | 868 wide, padding 20, gap 20, radius 3, 12 right of the list | below |
| Sign-in | width 424, padding 32, gap 24, radius 4, right-aligned with the container | title body-xl 600 centered; labels body-sm 400 gray-900, gap 8; fields 44 high, gray-100 border, radius 2; "Forgot password" body-sm 500 secondary-500; eye icon in the password field; primary button; line with "Don't have account" body-sm 400 gray-500; outlined button |
| Cart | width 376, gap 20, padding-bottom 24, radius 4 | title row padding 16/24 with gray-100 line, body-md 600 plus the count in 400 gray-600; items 80px image with gray-100 border, gap 16, name body-sm 400 gray-900, "1 x" gray-600, price body-sm 600 secondary-500, remove icon 16px gray-500; gray-100 line across the popup above the sub-total; sub-total body-sm 400 gray-700 and 500 gray-900; two buttons, gap 12, padding-inline 24, "Checkout now" with an arrow icon |

Category panel: brand column 164 wide, rows 36 high, radius 3, same styles as the category rows. Products column 312 wide: "Featured phones" body-md 600 uppercase, three cards 312x104 (padding 12, gap 12, 80px image, gray-100 border, radius 3, gap 16 between cards) with name body-sm 400 gray-900, price body-sm 600 secondary-500, old price struck through gray-400. Discount card 312x384, warning-200, radius 4, padding 32, gap 24, centered: image, "21% Discount" heading-02, text body-md 400 gray-700, "Starting price:" body-sm 400 gray-700 with price body-md 600 on white (padding 6/12, radius 3), full-width primary button.

**Buttons**: height 48, padding-inline 24, gap 8, radius 2, heading-05. Primary: primary-500, white. Outlined: 2px primary-100 border, primary-500 text.

**Footer**: gray-900. Columns with 72 above and below, built with margin, gap 24.
- Company, 312 wide: logo with primary-500 disc and white name; "Customer Supports:" body-sm 400 gray-500; phone body-lg 500 white; address body-md 400 gray-300, at most 248 wide; e-mail body-md 500 white.
- Headings label-02 white, 12 above the list. Links body-sm 500 gray-400, 32 high; hover and focus: white with a 24px warning-500 line before the text. "Browse all products" body-sm 500 warning-500 with an arrow.
- App buttons: 176 wide, gray-800, radius 3, padding 16/20, gap 16; small line body-xs 400, name body-sm 600, white.
- Tags: 32 high, padding 6/12, radius 2, gap 8, gray-800 border, body-sm 500 white; hover and focus: gray-800 background, white border.
- Copyright: gray-800 line above, padding-block 24, body-sm 400 gray-300, centered.

**Focus**: on dark backgrounds the focus outline is white, so it stays visible.

**Smaller screens**

| Part | Tablet 768-1199 | Mobile < 768 |
|---|---|---|
| Announcement bar | one row, smaller gaps | offer and button only wrap to two rows; the close button stays in the corner |
| Top bar | no welcome text | only language and currency |
| Middle bar | search shrinks | logo and icons on row one, search full width on row two |
| Bottom bar | category button and phone | category button and phone |
| Track order, compare, support, help | inside the category menu, below the categories | same |
| Category side panel | not shown | not shown |
| Cart and sign-in popups | design width | container width |
| Footer | two columns | one column; category and quick links side by side from 360px |

No popup is wider than the screen; one taller than the screen can be scrolled.

## User flows

1. Shopper opens "All categories", points at SmartPhone, clicks a product: the menu closes and the product page opens.
2. Shopper picks USD: the button shows USD, also after a reload; prices stay the same.
3. Shopper opens the cart popup, removes both items: the badge disappears and the empty message shows.
4. Shopper types a search and presses Enter: `/search?q=…`.
5. Shopper submits the sign-in form: the "not available yet" message shows and nothing is sent.
6. Cart or category data fails to load: the popup shows an error with "Retry"; the rest of the header works.

## Acceptance criteria

- AC-1: Given a 1920px screen, when header, footer and each popup are compared with Figma, then layout, sizes, colors, text styles and icons match the Design section.
- AC-2: Given any page, then the logo and name CLICON are in header and footer, the tab title is CLICON, and `ecm2` appears nowhere in the UI.
- AC-3: Given the announcement bar, when it is closed, then it stays hidden across page changes and returns after a reload.
- AC-4: Given no, an invalid or an unreadable saved currency, then VND is selected; given USD is picked, then it is still selected after a reload. No price changes.
- AC-5: Given each URL of rule 6, then its page name shows in the current language inside the layout, and the matching header link is marked with `aria-current="page"`.
- AC-6: Given the search field, when ` iphone 15 ` is submitted, then `/search?q=iphone+15` or its `%20` form opens; when it is empty or only spaces, nothing happens.
- AC-7: Given an open popup, when another one is opened, the shopper clicks outside, presses Escape, changes page or tabs out of it, then it closes; Escape returns focus to its button. Given the language or currency popup, when an option is chosen, then it closes and focus returns to its button.
- AC-8: Given the desktop category menu, when SmartPhone is hovered or focused, then brands, three products and the discount card show; for a category without data the panel is closed. Moving the mouse diagonally from SmartPhone into its panel keeps the panel open.
- AC-9: Given the cart popup, then count and badge show 2 and the sub-total is $2,038.00 USD; when an item is removed, then all three update; with none left the empty state shows.
- AC-10: Given the sign-in popup, when login, forgot password or create account is used, then the "not available yet" message shows, the URL does not change and nothing is stored or sent.
- AC-11: Given every link of header and footer, then it leads to the page of rules 2, 6, 10, 12, 14, 16 or 17 and none to the 404 page.
- AC-12: Given widths 360, 768, 1200 and 1920 in both languages, with each popup open, then there is no horizontal scrolling, overlap or cut-off text.
- AC-13: Given only a keyboard, then every control and popup can be used with visible focus; icon-only buttons have a name and popup buttons expose `aria-expanded`.
- AC-14: Given `vi.json` and `en.json`, then both have the same keys and no component has hard-coded visible text except the site name.
- AC-15: Given the code, when `npm run lint`, `npm run lint:css` and `npm run build` run, then all pass, and no padding exceeds 50px.
- AC-16: Given failing cart or category data, then that popup shows an error with "Retry" and the rest of the header works.

## Edge cases

- Long Vietnamese labels wrap or shrink without breaking the bars.
- Touch screens at desktop width: a tap on a category opens its page.
- Resizing from desktop to mobile with the side panel open: the panel disappears.

## Constraints & decisions

- `docs/rules/` applies in full. Icons: ADR 0001.
- Currency lives in its own Context with a `useCurrency()` hook, kept in `localStorage`.
- Cart, category menu and sign-in are features (`features/cart`, `features/catalog`, `features/auth`); the header composes them. Button, popup and logo are shared components.
- The six product images are PNG exports from Figma, approved by the user.
- The Figma 72px footer spacing is a margin, because padding is limited to 50px.
- After approval main updates `docs/rules/`: icon decision, and spacing 6, 10 and 14 as an addition to the 4px scale.

## Open questions

None.

## Changelog

- v1 (2026-12-17): initial.
- v2 (2026-12-17): language and currency popups close after a choice; popups close when focus leaves them; crossing a category briefly keeps the side panel open; cart popup line and checkout arrow added from Figma.
