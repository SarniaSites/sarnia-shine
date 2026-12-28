# Sarnia Shine

First-draft website for Sarnia Shine, Aaron and Kirsty Harvey-Angell's cleaning company in Guernsey. Plain HTML and Tailwind 3, no CDNs.

**Pages:** Home, House cleaning, Ovens, End of tenancy, Offices, Gardens and clearances, About, Contact, plus thanks and 404.

## Brand

| Name | Hex | Where it came from | What it is for |
|---|---|---|---|
| action | `#e5b143` | Gold ring in the logo (`#ebb84d` to `#e4b95a`), vacuum wheel (`#d7a63d`) | Buttons, prices box, full-width bands |
| amber | `#8a5f0c` | The same gold, darkened | Spare: small gold text on white |
| ink | `#14130f` | Black ground of the logo (`#0a0a08`), lifted slightly | Text, dark bands, footer |
| paper | `#ffffff` | White house in the logo | Page background |
| mist | `#e9ecec` | The wall in the hero photo | Second background |
| stone | `#55564f` | Softened ink | Quieter text |

**Fonts:** Gabarito (headings, close to the logo's round heavy capitals) and Golos Text. Both self-hosted, OFL licences in `assets/fonts`.

**Motif:** the house split into four window panes, straight from the logo. It is the shape of the services on the home page, the roofline under each hero, the page change, the button fill, the menu opening, the list markers, the slider handle, the owners' portrait (one face per pane), the outline drawings, the 404 page and the favicon. The 365-pane house on Home and Ovens has exactly 365 panes, with 156 filled for the ovens done in 2026.

**Logo:** traced to SVG from the Facebook profile picture. Same letters and drawing, without the gold ring. In the header the name sits beside the house instead of under it.

## Editing

- Words and sections: `src/pages.mjs`
- Phone, email, web address: top of `src/site.mjs`
- Colours: `tailwind.config.js`. Styles: `src/input.css`
- Then `npm install` once, and `npm run build`

**Where the form goes:** `hello@sarnia.site` (the studio) unless you set another address when you build: `FORM_EMAIL=you@example.com npm run build`. FormSubmit sends a one-off activation email to a new address the first time the form is used, and nothing arrives until that link is clicked.

## Stock photos to swap

All from Unsplash, listed in `images/stock/credits.json`. None is captioned as Sarnia Shine's work.

| File | Page |
|---|---|
| `hero-room`, `hero-room-phone` (made from `pale-room`, with the plain wall extended to fit the headline) | Home hero, share image |
| `pale-room` | House cleaning |
| `parquet-living-room` | Home tile, House cleaning hero |
| `boxes-window` | Home tile, End of tenancy hero, Gardens and clearances |
| `office-meeting-table` | Home tile, Offices hero |
| `kitchen-lemons` | Home prices, House cleaning |
| `greyhound` | Home, behind the review about dogs |
| `hedges` | Home, Gardens and clearances hero |
| `wheelbarrow` | Home, Gardens and clearances |
| `bedroom-lamp`, `white-bathroom` | House cleaning |
| `office-plants`, `vacuum-confetti` | Offices |
| `strimmer` | Gardens and clearances |

Everything else is theirs: every oven, all five rooms of tenancy clean no. 26, and both photos of Aaron and Kirsty. Some "before" oven photos were straightened to line up with the "after". The portrait has a little extra plain background above it so it fits the house shape.

## Check with the owners

Facts come from the Facebook pack and, at Toby's request, from sarniashine.gg as it stood on 28 December 2026.

- **Phone:** 07911 752110. Their old site still shows 07911 716688 in two places, but their own notice says 752110 is the new number.
- **Prices:** House £27.50, now £26.12 (5% off to the end of 2027). Offices £32, now £28.80, and commercial £35, now £31.50 (10% off to the end of 2027). End of tenancy £27.50, now £26.12, with no end date given. Ovens are the 2027 prices with 10% off.
- **Introductory rate:** their site says both £24.75 and £22, so the draft only says to ask about it.
- **School holidays:** closed since May 2026. Is that right for ovens and offices too?
- **What a normal job involves** (assumed, not from them): the lists for regular and deep cleans, what an oven clean includes, office tasks, having furniture out before a tenancy clean, and leaving a cleared house swept.
- **Room captions** on tenancy clean no. 26 describe what the photos show.
- **Before and after:** each oven post has the photos in before, after order. Check the pairs.
- **Team names:** the 19 on their site. Are they all still there, and happy to be listed?
- **Work with us:** their site asks for cleaning experience, their latest post says it isn't essential. The draft follows the post.
- **Partner firms** are as listed on their site.
- **Reviews** are real, shortened to a sentence or two without changing words. First name and initial only.

**Left out:** the January 2027 job advert and pay, giveaways and winners, Christmas posts, review percentages and follower counts, star ratings, the "£500 quote" part of one review, and carpet and window cleaning as their own services (partner firms do those).

## Going live

- [ ] Swap stock photos for their own where they have them (a house clean and an office would help most)
- [ ] Client buys the domain in their own name, or keeps `sarniashine.gg`, which they already have (.gg is roughly £30 to £40 a year)
- [ ] Help them open a free Cloudflare account in their name, connect this repo to Cloudflare Pages (production branch `main`, no build command, output = repo root) and add the domain
- [ ] Change `url` at the top of `src/site.mjs` to the real domain and run `npm run build`. This updates canonical, share tags, JSON-LD, sitemap and the form's return address
- [ ] Switch the form to the client's email and activate FormSubmit
- [ ] Confirm phone and email, and get the wording of the services and prices signed off
- [ ] Move over the privacy policy and terms from their current site
- [ ] Update "in 2026" and the 156 panes as 2027 goes on (`src/parts.mjs`)
- [ ] Optional: transfer the repo to their own GitHub

Source: built from the Facebook pack in `_fb-pack/`, which is not published on the live site.
