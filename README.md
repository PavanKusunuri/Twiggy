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

## Live restaurant data

Browsers can't read Swiggy directly, so the list comes through a small Vercel
function in `proxy/`, deployed as the `twiggy-proxy` project. It serves one
fixed request, cached for 10 minutes. Menus aren't available, because Swiggy
puts a bot check in front of them.

To redeploy it after a change:

    cd proxy && npx vercel --prod

To switch live data off, pause the `twiggy-proxy` project in Vercel. The site
then shows sample restaurants. Note that Swiggy hasn't approved this use, and
Vercel's fair use rules restrict proxies and scrapers.
