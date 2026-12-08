> [!TIP]
> For a maintained Redmine 6.x fork, see [Opale](https://github.com/gagnieray/opale)

> [!NOTE]
> This repository is a maintained fork of [PurpleMine2](https://github.com/mrliptontea/PurpleMine2) by mrliptontea. Upstream is no longer updated, so releases of this fork are published here, starting with [v2.16.3](https://github.com/upbeat-backbone-bose/PurpleMine2/releases/tag/v2.16.3). The latest release is [v2.16.5](https://github.com/upbeat-backbone-bose/PurpleMine2/releases/tag/v2.16.5).

# PurpleMine 2

A free Redmine 3.0+ theme written in SCSS. See [Compatibility](#compatibility) for the supported Redmine versions.

![The MIT License](https://img.shields.io/badge/license-MIT-584492.svg) [![JavaScript Style Guide](https://img.shields.io/badge/code%20style-standard-brightgreen.svg)](http://standardjs.com/) ![Run linters](https://github.com/upbeat-backbone-bose/PurpleMine2/workflows/Run%20linters/badge.svg) [![Issues](https://img.shields.io/github/issues/upbeat-backbone-bose/PurpleMine2.svg)](https://github.com/upbeat-backbone-bose/PurpleMine2/issues)

---

![Screenshot](https://github.com/upbeat-backbone-bose/PurpleMine2/raw/master/screenshots/issues.png)

It's written in [SCSS]. It uses [normalize.css] and benefits from some parts of [Bootstrap][bootstrap-sass] like mixins, structure, and stuff.

## Main features

* Bigger, easier to read fonts,
* Github-like wiki content look,
* Sidebar moved to the left for better ergonomy,
* Coloring trackers links (on lists, issue pages and even in the wiki content),
* Jira-inspired priority icons,
* Toggling sidebar visibility,
* Easy to customize via variables.

## Compatibility

PurpleMine2 ships a complete `stylesheets/application.css` that *replaces* Redmine's core stylesheet instead of extending it, so the theme is bound to the markup and the icon system of the Redmine versions it was written for.

| Redmine | Status | Notes |
| ------- | ------ | ----- |
| 3.0 – 3.4.x | Supported | Theme renders as designed. Verified against Redmine 3.4.12.stable. |
| 4.0 – 4.2.x | Supported | Styles were adapted to Redmine 4.2 in v2.15.0. |
| 5.0 – 5.1.x | Supported | Adapted to Redmine 5.0 in v2.16.0 and to the Redmine 5.1 calendar in v2.16.2. Verified against Redmine 5.1.12.stable and 5.1.13.stable. |
| 6.0 – 6.1.x | **Not supported** | Icons are drawn at 300 × 150 px and the references to Redmine core images are broken. Use the [Opale](https://github.com/gagnieray/opale) fork instead. |
| 7.0.x and later | **Not supported** | Same cause as Redmine 6.x. Verified against Redmine 7.0.3.stable. |

### Why Redmine 6.x and later are not supported

Redmine 6.0 replaced the icon font and the raster icons with inline SVG sprites: an icon is now `<svg class="s18 icon-svg"><use href="/assets/icons-….svg#icon-…"/></svg>`. The rules that size and color these SVGs (`svg.s12` … `svg.s20`, `svg.icon-svg`) live in Redmine's core `application.css` — and a theme replaces that stylesheet rather than extending it: the layout loads `stylesheet_link_tag 'application'`, which the application helper redirects to the active theme's `stylesheets/application.css`.

PurpleMine2 was written before that change and contains no rule for `svg` elements, so every inline SVG falls back to the default size of a replaced element (300 × 150 px) and shows up as a huge black shape. On top of that, the references the theme makes to Redmine core assets (`../../../images/*.png`, `../../../stylesheets/jquery/images/*.png`) return 404, because Redmine 6 removed `public/images` and `public/stylesheets/jquery`.

Redmine 6 also moved the theme directory: themes are looked up in `Rails.root/themes` and `Rails.root/app/assets/themes` instead of `public/themes`, so the installation step below does not apply to 6.x either.

## How install it

To install PurpleMine, just download [.zip](https://github.com/upbeat-backbone-bose/PurpleMine2/archive/refs/tags/v2.16.5.zip) and unpack it to your Redmine's `public/themes` folder (Redmine 3.x – 5.x, see [Compatibility](#compatibility)).

Then go to Redmine > Administration > Settings > Display and select PurpleMine2 from the list and save the changes.

## Plugins

This theme also features a new look for [Redmine Backlogs][redmine_backlogs] plugin. To install it, simply copy stylesheets from `PurpleMine2/plugins/redmine_backlogs` and overwrite files in `{redmine}/plugins/redmine_backlogs/assets/stylesheets` and restart Redmine.

Also, [Redmine Time Tracker][redmine_time_tracker] and [Redmine People][redmine_crm_people] plugins should look nice with PurpleMine.

## How to customize it

If you want to customize PurpleMine to your needs, first, make sure that you have installed [node.js](http://nodejs.org/) and `npm` is available in your terminal.

Then, from the directory that contains PurpleMine run:

    npm install

Now all the dependencies should be ready to use. Run one more command:

    npm run watch

And now the grunt is watching for changes in files placed in `src/` folder. Just change what you need, and it'll run Sass preprocessor automatically.

Regrettably, optional file include is not possible in Sass, so I would recommend creating a new file, e.g. `src/sass/_custom-variables.scss` and importing it a the beginning of the `application.scss` file. That way all the variables with the `!default` flag could be overridden.

The path `src/sass/_custom-variables.scss` is added to `.gitignore` so it should make upgrading PurpleMine with keeping your changes rather painless, given that the only thing you changed in PurpleMine's source was adding this one line with `@import "custom-variables";`.

If you need to customize styles for [Redmine Backlogs][redmine_backlogs] remember to include your `_custom-variables.scss` in `src/sass/plugins/redmine_backlogs/_common.scss`.

## Security

PurpleMine2 ships CSS, JavaScript, fonts and images: it contains no npm packages and no server side code, so the advisories npm reports for this repository's build dependencies never reach a Redmine instance that runs the theme.

`npm audit` currently reports 12 moderate severity advisories. They all originate from a single moderate advisory in `glob` ([GHSA-c6wh-w8c3-cv3g](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g), "absolute ignore pattern silently bypassed when root/cwd path contains braces"), which npm propagates up the dependency chain to `eslint`, `eslint-config-standard`, `stylelint`, `stylelint-scss`, `grunt`, `grunt-contrib-watch` and their helpers.

We keep these findings open on purpose:

* The affected code runs only in the build and lint toolchain — `grunt css`, `grunt js` and the `npm run watch` file watcher. None of it is part of the released theme.
* `glob`'s patched release is 14.0.6, but `grunt`, `globule` and `rimraf` pin `glob` to the 7.x line, and the build tasks rely on that API. Overriding it to a patched major release is not an option.
* The other way out — eslint 10 with a matching `eslint-config-standard`, or stylelint 18 with `stylelint-scss` 7 and `stylelint-order` 9 — are major migrations that conflict with the deliberate pins of this repository: eslint 8 with standard 17 keeps the rule set that fits the ES5 target of the theme.

The only high severity advisory in the toolchain, websocket-driver in the file watcher, was fixed in v2.16.5. We revisit the remaining findings when the lint toolchain is migrated. Note that GitHub's Dependabot alert list sometimes keeps already fixed advisories in its open count; `npm audit --registry=https://registry.npmjs.org` is the authoritative view for this repository.

## Changelog

[Changelog](./CHANGELOG.md).

[SCSS]: http://sass-lang.com/
[normalize.css]: https://github.com/necolas/normalize.css
[bootstrap-sass]: https://github.com/twbs/bootstrap-sass
[redmine_backlogs]: https://github.com/backlogs/redmine_backlogs
[redmine_time_tracker]: https://github.com/hicknhack-software/redmine_time_tracker
[redmine_crm_people]: http://www.redminecrm.com/projects/people/
[stuff_to_do]: https://github.com/raafael911/stuff_to_do_plugin
