# Sunrise Group of Institutions — sample website

A **demo** website built by Rahul Maida to show coaching owners what their own site
could look like. It is **not** the official website of Sunrise Group of Institutions,
Mandsaur. Every page carries a SAMPLE strip, `noindex, nofollow`, and `robots.txt`
blocks crawlers.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Home: name, one-line promise, Google rating block, why parents pick it, sample testimonials, timings |
| `courses.html` | School subjects, maths, computer education, plus placeholder cards |
| `contact.html` | Phone, address, Google Maps link, timings placeholder, free demo class form |
| `style.css` | All styling. No framework, no web fonts, no external requests |
| `app.js` | Hindi / English / Hinglish switch, demo enquiry form |

## Facts on the site

Taken from the business's Google listing only:

- Sunrise Group of Institutions, Railway Station Rd, Police Colony, Mandsaur, Madhya Pradesh 458001
- Phone +91 93298 24774
- 4.6 rating, 142 Google reviews
- Reviews mention computer education, school subjects and maths

Everything else (batch timings, subjects per class, fees, teachers, results, testimonials)
is a visible placeholder for the owner to fill in.

## Language

Three languages: Hindi (हिंदी), English, Hinglish. Default is Hinglish. The choice is
saved in `localStorage`; `?lang=hi` / `?lang=en` / `?lang=hg` also works.

## Hosting

Static files, GitHub Pages, free. No build step.

## Placeholders the owner has to fill

1. Batch timings (morning / evening / Sunday)
2. Computer course level and syllabus
3. Class range for maths and school subjects
4. Subject list
5. Fees (deliberately left out)
6. The three "why parents pick it" points
7. Three real testimonials (with permission)
8. Any extra courses
9. Real photos of the institute (none used here, to avoid implying real campus photos)
