# Barely Brewing website concept

A website concept for Barely Brewing, India's first non alcoholic craft brewery (Pune).
Designed and built by Jai Anklesaria. **Not the official Barely Brewing site.**

Plain HTML/CSS/JS. Open `index.html` in a browser, or serve the folder with any static server.

- Smooth scroll: Lenis + GSAP ScrollTrigger (CDN)
- Product copy, prices and photos come from Barely Brewing's own live store; product cutouts in `img/` are made from their photos

## Pages

- `index.html`: the home page, for phone and laptop. The phone layout is used up to 760px wide. `home-b.html` is the same page.
- `phone-view.html`: shows the phone layout inside a phone frame, for looking at it on a laptop.
- `old-home.html`: the previous home page. The bars map and Our story still live here.
- `checkout.html`, `order.html`, `links.html`, `policies.html`: ordering, tracking, link page, policies.

Notes

- `home/build.py` and `home/more.py` make `index.html` and `home-b.html`. They need the full design folder, which is not all in this repo.
- Food section on the phone: number 5 is the default. Compare others with `index.html?food=1` to `?food=10`.
- The colour dots are a preview tool and will be removed once the colour is chosen.
- Ordering and payment need the separate order server.
