# Giftkeeper

Use `npm run dev` to serve the app and the Muse API locally. Follow [.env.example](.env.example) for the server-side Muse configuration. Vercel hosts the static client and the Muse endpoint.

**Swipe mode** puts Muse suggestions and St. Gallen gift ideas into a card deck. Swipe right to save, or left to skip. Profiles, preferences, and the shortlist live in the browser. Asking Muse sends the selected profile and gift preferences to the configured model.

## Demo

Choose **Add family member**, then **Dictate** to fill in their description. Dictation uses the browser's speech recognition service and needs microphone access. Choose **Save & swipe** to open the deck immediately.

Swiss retail picks use [Galaxus Switzerland](https://www.galaxus.ch/) customer ratings and product photos checked on 8 Dec 2026. The shortlist links each product to its original listing. Other gifts use representative [web photos from Unsplash](https://unsplash.com/).

The fit rating estimates relevance to the profile. It is separate from the product’s customer rating. The deck prioritizes direct interest matches, alternates interests early, and leaves lower-fit fallback ideas out when direct matches are available.
