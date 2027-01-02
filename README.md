# Twiggy

Twiggy is a replica of a popular food delivery app named Swiggy. I created this project for enhancing my react skills to next level

## Run it

    npm install
    npm start

## Deploy to GitHub Pages

Every push to `master` builds the app and publishes it to the `gh-pages`
branch, using `.github/workflows/deploy.yml`. To deploy by hand:

    npm run deploy

`/Twiggy/version.txt` on the live site shows which commit is deployed.

## Data

The app uses mock data from `src/utils/mockData.js`. Every restaurant, dish and
price in it is made up, and the app calls no food delivery service.

The food photos are from [Open Images](https://storage.googleapis.com/openimages/web/index.html),
listed there as CC BY 2.0. Each photographer is credited in
`src/assets/credits.json`, which the app shows at `/credits`. If you replace a
photo, update its entry too.
