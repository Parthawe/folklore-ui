# Folklore

Describe a UI detail. Get its name, inspect a working example, and take an implementation brief into Codex.

[Try the specimen desk](https://parthawe.github.io/folklore-ui/) · [Review a design](https://parthawe.github.io/folklore-ui/review/) · [Get the skills](https://parthawe.github.io/folklore-ui/install/) · [Join the conversation](https://github.com/Parthawe/folklore-community/discussions)

The initial catalog contains 20 web elements, 10 macOS elements, and 10 visual styles. The site and offline Codex skill are generated from one content source. No API key, database, or model service is required.

[![Folklore’s searchable specimen desk with an active anatomy highlight](docs/assets/specimen-desk.jpg)](https://parthawe.github.io/folklore-ui/?entry=scrim&q=dark+layer+behind+popup)

## Walkthrough: Choose a loading state for an order history

Suppose customers open their order history to check what has shipped. The row layout is known before the data arrives, and the request can fail. Start there, then use Folklore to choose how the wait should look and behave.

1. **Find the pattern.** In the [specimen desk](https://parthawe.github.io/folklore-ui/), search for `gray shapes before content loads`. Folklore opens **Skeleton**, a placeholder shaped like the content that will appear.
2. **Try both wait states.** Open [Skeleton versus Spinner](https://parthawe.github.io/folklore-ui/compare/?a=skeleton&b=spinner). Use **Finish both**, **Fail both**, and **Reset examples** to see how each pattern handles the same request. The skeleton can reserve space for the expected rows. The spinner can signal an ongoing operation when the result’s shape is unknown.
3. **Take the decision into your project.** Choose **Copy build brief** and paste it into the project’s issue or implementation notes. Add the task and the constraints from the real screen. For this example:

   > Use a skeleton shaped like the order rows. Hide the placeholder shapes from assistive technology and announce that orders are loading. Show the actual rows on success, a clear empty state when there are no orders, or an error with a retry action when loading fails.

4. **Check the result on the real screen.** Simulate a slow response, an empty result, and a failed request. Check that the layout stays steady when rows arrive, the loading status is announced, and Retry works with the keyboard.

## More searches to try

| Describe it | Find it | Try the interaction |
| --- | --- | --- |
| “dark layer behind popup” | [Scrim](https://parthawe.github.io/folklore-ui/?entry=scrim&q=dark+layer+behind+popup) | Click Dim layer, Blur, or Dismiss area in Anatomy. |
| “tiny app icon by clock” | [Status item](https://parthawe.github.io/folklore-ui/?entry=status-item&q=tiny+app+icon+by+clock) | Inspect the status-item example and platform vocabulary. |
| “gray shapes before content loads” | [Skeleton](https://parthawe.github.io/folklore-ui/?entry=skeleton&q=gray+shapes+before+content+loads) | Try its loading behavior and compare it with a spinner. |

For a [design review](https://parthawe.github.io/folklore-ui/review/), describe the user’s task and screen. The local planner suggests changes and checks, with a brief to take into Codex alongside the real project. It matches English descriptions; it does not inspect screenshots or detect AI authorship.

## Use it in Codex

With a Codex version that supports plugins:

```sh
codex plugin marketplace add Parthawe/folklore-ui
codex plugin add folklore@folklore-local
```

Start a new chat and try:

```text
Use $folklore to name the dark layer behind a popup, explain its parts,
and help me implement it in this project.
```

The plugin includes `$folklore` for UI vocabulary and `$design-slop-audit` for evidence-based screen reviews. Prefer a manual install? [Download the current release](https://github.com/Parthawe/folklore-ui/releases/latest) or follow the [installation guide](https://parthawe.github.io/folklore-ui/install/).

If Folklore helps you make something, [star the source repo](https://github.com/Parthawe/folklore-ui) to keep it handy. Share the thing you made in [Show and tell](https://github.com/Parthawe/folklore-community/discussions/categories/show-and-tell).

## Questions, ideas, and contributions

**Make a first contribution.** [Help a plain-language search find Scrim](https://github.com/Parthawe/folklore-ui/issues/1). It’s a small catalog and search-test change. [Fork Folklore](https://github.com/Parthawe/folklore-ui/fork) and use the [contribution guide](CONTRIBUTING.md) to run it locally and send a pull request. You can also browse [other first issues](https://github.com/Parthawe/folklore-ui/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22).

Use the [community repo](https://github.com/Parthawe/folklore-community) for questions, design conversations, and examples. You can describe a pattern without knowing its name.

Report bugs, propose catalog entries, and suggest corrections through the [issue forms](https://github.com/Parthawe/folklore-ui/issues/new/choose). Code, catalog, and skill changes belong in this repository. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the file map, quality checks, and pull-request guidance.

## Develop

Use Node.js 22.23.4 or newer for development.

```sh
npm ci
npm run dev
```

```sh
npm run validate
npm test
npm run check
npm run release
npm run build
npx playwright install chromium
npm run test:browser
```

`npm run release` creates versioned ZIPs in public/downloads. Run it before a production build. `npm run build` regenerates the public catalog, Markdown entries, and bundled skill references. Astro emits the static website to dist.

## Install the skill

Download the standalone skill ZIP from the website or GitHub Releases. Extract the `folklore` directory into `.agents/skills/` in a project, or `~/.agents/skills/` for personal use. Start a fresh Codex session and ask:

```text
Use $folklore to name the dark layer behind a popup and help me build it in this project.
```

The project source also contains the skill in `plugin/skills/folklore`. Copy that complete directory if installing from source. Node.js 18+ runs the dependency-free offline lookup commands. Without shell access, the skill can read the bundled Markdown catalog.

## Plugin distribution

The plugin ZIP contains a supported `.codex-plugin/plugin.json` compatibility manifest and the same skill. The portable root manifest is provided alongside it. Use a local or repo marketplace on supporting Codex surfaces; `examples/marketplace.json` shows the repository layout. This repository does not claim public plugin-directory approval.

Current packaging guidance: https://developers.openai.com/plugins/build/plugins

## Offline commands

From `plugin/skills/folklore`:

```sh
node scripts/lookup.mjs search "tiny app icon by clock" --platform macos
node scripts/lookup.mjs get status-item
node scripts/lookup.mjs compare dialog popover
node scripts/lookup.mjs search "frosted cards" --kind style
```

Commands print JSON. Search scores rank candidates and are not confidence percentages. Invalid commands and IDs exit nonzero with a JSON error on stderr.

## Contribute an entry

Start with the [pattern-proposal form](https://github.com/Parthawe/folklore-ui/issues/new?template=pattern.yml) and [contributing guide](CONTRIBUTING.md). Edit `content/catalog.mjs`, add a corresponding specimen in `src/components/Specimen.astro`, and register its anatomy targets in `src/scripts/app.ts`. Each entry requires original writing, stable ID, informal search phrases, relevant source links, meaningful behavior and debug notes, and valid related-entry IDs. API mappings must be attached to a platform or framework. Style terminology must be labeled accurately.

Run validation, tests, type checks, release packaging, and the build. Test the main interaction by mouse and keyboard at desktop and mobile sizes. Browser macOS specimens are simulations; native API behavior requires native testing in the consuming project.

## Publication

GitHub Pages hosts the website at `https://parthawe.github.io/folklore-ui/`. Astro’s `/folklore-ui` base and the shared URL helper keep links, scripts, search, and downloads inside that project path. GitHub Actions validates pushes and pull requests, deploys passing main-branch builds to Pages, and packages download archives on version tags. The former Sites deployment is retired after the Pages migration is verified.

## Privacy and license

Search runs locally. Bookmarks and theme preferences use browser localStorage. Queries appear in shareable URLs. There is no application telemetry, tracking, account system, or screenshot upload. Provider infrastructure may log ordinary network requests. The skill contains no network calls.

Original work is [MIT licensed](LICENSE). Bundled fonts, including Figtree, retain their SIL OFL 1.1 notices. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). External documentation remains under its authors' licenses.

## Screen design audit

The Folklore plugin includes `$design-slop-audit`. Give it a screenshot, URL, or current project to review generic design choices, hierarchy, copy, and relevant interaction states. Findings cite evidence and propose specific fixes; they do not claim to identify AI authorship.

After an existing installation, refresh the marketplace and install the current version:

```sh
codex plugin marketplace upgrade folklore-local
codex plugin add folklore@folklore-local
```

## Task-aware design review

Open `/review/` on the GitHub Pages site to prepare a local design-review plan. Enter the user’s task and reported screen details, then inspect risks, untested checks, useful patterns, and a copyable Codex brief. The tool matches English phrases and keywords; it does not inspect images or URLs, run a model, or assign an AI-authorship score. The research route links to fifteen primary sources.

The `design-slop-audit` skill in v1.2.1 includes the same planner:

```bash
node scripts/review.mjs --task "Help a customer review their order and pay" --screen "No error state after an unavailable payment method" --markdown
```

The planner prepares inspection questions. Use the resulting brief with the real project or screen in Codex before confirming defects.
