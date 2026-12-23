# Barely Brewing website concept

A website concept for Barely Brewing, India's first non alcoholic craft brewery (Pune).
Designed and built by Jai Anklesaria. **Not the official Barely Brewing site.**

Single page, plain HTML/CSS/JS. Open `index.html` in a browser, or serve the folder with any static server.

- Smooth scroll: Lenis + GSAP ScrollTrigger (CDN)
- Product copy, prices and photos come from Barely Brewing's own live store; product cutouts in `img/` are made from their photos

## New design (work in progress)

Open `home-b.html`. One page for phone and laptop: the phone layout is used up to 760px wide.

- Built by `python home/build.py` (page parts in `home/build.py` and `home/more.py`). Edit those, not `home-b.html`.
- Food section on the phone: number 5 is the default. Compare others with `home-b.html?food=1` to `?food=10`.
- Colour dots are a preview tool and will be removed once the colour is chosen.
- Ordering and payment need the separate order server.
