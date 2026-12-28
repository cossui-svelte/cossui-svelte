# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [1.8.2](https://github.com/cossui-svelte/cossui-svelte/compare/v1.8.1...v1.8.2) (2026-12-28)

### 🐛 Bug Fixes

* **seo:** redirect old blocs dashboard and registry base URLs ([e3d4e94](https://github.com/cossui-svelte/cossui-svelte/commit/e3d4e942faacc3c75a8c1f15ca7e01c5c3302563))

## [1.8.1](https://github.com/cossui-svelte/cossui-svelte/compare/v1.8.0...v1.8.1) (2026-12-28)

### 🐛 Bug Fixes

* **seo:** noindex the single particle pages ([a1586c1](https://github.com/cossui-svelte/cossui-svelte/commit/a1586c19359bfaa181d5b05fb0e1d3504fa59e9f))
* **seo:** repair sitemap URLs and canonical to the apex domain ([762d0eb](https://github.com/cossui-svelte/cossui-svelte/commit/762d0eb1c1f23f31a3f54de97d2870afa0ff6fa8))

## [1.8.0](https://github.com/cossui-svelte/cossui-svelte/compare/v1.7.2...v1.8.0) (2026-12-24)

### ⚠ BREAKING CHANGES

* **deploy:** move to adapter-cloudflare 10 and cloudflare.config.ts

### build

* **deploy:** move to adapter-cloudflare 10 and cloudflare.config.ts ([a9c11f8](https://github.com/cossui-svelte/cossui-svelte/commit/a9c11f8ef89bf861231f228a0ca1fba71a4a6866))

### ✨ Features

* **particles:** add date card with a week strip ([5895944](https://github.com/cossui-svelte/cossui-svelte/commit/5895944346ec1c23d96088c9f51fc99e2a17c03b))
* **particles:** add date picker with natural-language input ([465ece1](https://github.com/cossui-svelte/cossui-svelte/commit/465ece18ca5c9adb4210bfde159eafe022e84a01))

### 🐛 Bug Fixes

* **deploy:** stop uploading Worker source maps ([f278092](https://github.com/cossui-svelte/cossui-svelte/commit/f278092a2036f33782f454990caf13d28f595c08))
* **calendar:** keep focus when arrow keys move between days ([42bfd8c](https://github.com/cossui-svelte/cossui-svelte/commit/42bfd8c86b77f627bf5eb5e1f653b8ab35f64ee2))
* **particles:** tag date picker 10 like the other date pickers ([051067c](https://github.com/cossui-svelte/cossui-svelte/commit/051067cb8052d8d6c46cd92f9a814ebec39dd95b))

### ♻️ Code Refactoring

* replace syntax that Svelte 5.63 deprecates ([8a66ebe](https://github.com/cossui-svelte/cossui-svelte/commit/8a66ebe17001a64e82a9760d02fbfb202d6229aa))

### 🚚 Chores

* **deploy:** block local deploys ([0e8c1d0](https://github.com/cossui-svelte/cossui-svelte/commit/0e8c1d0a3508c8b2a718fa270f0ec8aa5414b351))
* **deps:** update dependencies ([efe829e](https://github.com/cossui-svelte/cossui-svelte/commit/efe829e1ba1a343ff3808851a11e26999057e395))
* **deps:** update mdsvex to 1.2 and inject docs imports on load ([0a9c7a8](https://github.com/cossui-svelte/cossui-svelte/commit/0a9c7a80a567bb59a789ddf6f45fc5d974550434))
* **deps:** upgrade TypeScript to 7.1.2 ([f02d93f](https://github.com/cossui-svelte/cossui-svelte/commit/f02d93f3441e7c8337d527e5b991036ee330b20a))
* **docs:** mark date picker as new ([bcae02b](https://github.com/cossui-svelte/cossui-svelte/commit/bcae02b367447c05046afa24dd18e3a1804e2487))

## [1.7.2](https://github.com/cossui-svelte/cossui-svelte/compare/v1.7.1...v1.7.2) (2026-12-17)

### 📝 Documentation

* point Coss UI links to coss.com/ui ([a8cfd27](https://github.com/cossui-svelte/cossui-svelte/commit/a8cfd27b61431f760b25fdc7e1893cd6eb9c4224))

### 🚚 Chores

* **deps:** replace TypeScript 6 with TypeScript 7.1 RC ([75c0036](https://github.com/cossui-svelte/cossui-svelte/commit/75c00362dbc63e30d824aecf1e0a65ed26e4dcd3))
* **deps:** update minor and patch dependencies, type check with TypeScript 7.1 RC ([135d329](https://github.com/cossui-svelte/cossui-svelte/commit/135d329a37313b86e06339ebc48717ab55f2429a))

## [1.7.1](https://github.com/cossui-svelte/cossui-svelte/compare/v1.7.0...v1.7.1) (2026-12-10)

### 🚚 Chores

* **registry:** rebuild p-input-201 with phone formatting ([27e1fe8](https://github.com/cossui-svelte/cossui-svelte/commit/27e1fe8f11fe0b3f09b92fe1de8b2b05bf85b03d))

## [1.7.0](https://github.com/cossui-svelte/cossui-svelte/compare/v1.6.0...v1.7.0) (2026-12-10)

### 🐛 Bug Fixes

* **input:** format phone numbers with spaces in p-input-201 ([fb7f1df](https://github.com/cossui-svelte/cossui-svelte/commit/fb7f1df5f4d6845582b1f5ed8b0ea9f452ff6817))

## [1.6.0](https://github.com/cossui-svelte/cossui-svelte/compare/v1.5.0...v1.6.0) (2026-12-10)

### ✨ Features

* **input:** add email or phone particle p-input-201 ([842e736](https://github.com/cossui-svelte/cossui-svelte/commit/842e7360af0aa971a9bd4379b6fbb77600bd00fe))
* **input:** style email/phone leading control as a selector ([7207e67](https://github.com/cossui-svelte/cossui-svelte/commit/7207e67b21ed24e5aebd57e4c121b6c5f2f20e06))
* **input:** switch selector to email when an email is typed ([79e54fa](https://github.com/cossui-svelte/cossui-svelte/commit/79e54fa64965bfa4c790cde2ffbcdc55cc3a2beb))
* **particles:** add phone and email search tags ([d1f40b3](https://github.com/cossui-svelte/cossui-svelte/commit/d1f40b3fac893a4e05ac538d3fa491dd86e0c387))
* **particles:** tag particles with an email input as email ([94d6bed](https://github.com/cossui-svelte/cossui-svelte/commit/94d6bed7b50407fc08154d835727c95bd99bb445))

### 🐛 Bug Fixes

* **input:** detect country flag from a typed +phone number ([efa6c11](https://github.com/cossui-svelte/cossui-svelte/commit/efa6c11d4219e99b125078b10c526e263c4cd100))

## [1.5.0](https://github.com/cossui-svelte/cossui-svelte/compare/v1.4.1...v1.5.0) (2026-12-07)

### ✨ Features

* **places-autocomplete:** add map integration particle ([658ff52](https://github.com/cossui-svelte/cossui-svelte/commit/658ff526e449adf5d1cf70a3afaf8bc0e86171f3))

### 🐛 Bug Fixes

* **upstream:** port coss ui [#892](https://github.com/cosscom/ui/pull/892)/[#911](https://github.com/cosscom/ui/pull/911)/[#913](https://github.com/cosscom/ui/pull/913) RTL and number field fixes ([b974bff](https://github.com/cossui-svelte/cossui-svelte/commit/b974bff381c5108b903cebae162478f317e9b9f3)), references [#905](https://github.com/cosscom/ui/pull/905)

### 📝 Documentation

* note the production domain in CLAUDE.md ([4fe7f75](https://github.com/cossui-svelte/cossui-svelte/commit/4fe7f75083b63f1f10c25c0b2e387a148f4c2a89))
* record the drawer RTL swipe direction limit in BUGS.md ([dd22444](https://github.com/cossui-svelte/cossui-svelte/commit/dd224448caa171647862d8a57c449e9096112880))

## [1.4.1](https://github.com/cossui-svelte/cossui-svelte/compare/v1.4.0...v1.4.1) (2026-12-05)

### 🐛 Bug Fixes

* **docs:** pin mdsvex to 1.1.x and show a real error page for non-404 errors ([adad7cc](https://github.com/cossui-svelte/cossui-svelte/commit/adad7cc5b7ef3fce2faa1a8d293f85be3fd611d7))
* **places-autocomplete:** show an inline message when Google rejects the key or API load ([2752de1](https://github.com/cossui-svelte/cossui-svelte/commit/2752de1c723412721cf1a37f8d8899fdab8287bc))
* **places-autocomplete:** stop the country effect from looping in particle 2 ([d25af61](https://github.com/cossui-svelte/cossui-svelte/commit/d25af619d94c1372859a204e25a905b01c4e2985))

### 📝 Documentation

* document automatic Cloudflare deploys from the production branch ([f4face3](https://github.com/cossui-svelte/cossui-svelte/commit/f4face381578912ba3fd5b2d6948674e996f55ec))

### 🚚 Chores

* **deps:** update dependencies within semver ranges ([4862c59](https://github.com/cossui-svelte/cossui-svelte/commit/4862c596cf7f174838645997945da8f275f46638))
* **deps:** update oxfmt to 0.81 and pnpm to 12.26 ([a62821c](https://github.com/cossui-svelte/cossui-svelte/commit/a62821ce746091fd933a31f9862552438ac54b36))

## [1.4.0](https://github.com/cossui-svelte/cossui-svelte/compare/v1.3.2...v1.4.0) (2026-12-05)

### ✨ Features

* **places-autocomplete:** reimplement on places-autocomplete-svelte with new particles and docs ([5a1f715](https://github.com/cossui-svelte/cossui-svelte/commit/5a1f715c16d8da6f2d842b545563d1b8aeba5da8))
* **ui:** add carousel component ported from shadcn-svelte ([1a5dcb3](https://github.com/cossui-svelte/cossui-svelte/commit/1a5dcb38b50c41e4e06a9afca6454aad83706eca))
* **ui:** port questionnaire component from shadcn-svelte ([6578433](https://github.com/cossui-svelte/cossui-svelte/commit/6578433875bc2aa0c9e0f53de265a6d7f2f3a012))

### 🐛 Bug Fixes

* **places-autocomplete:** show a message when the Google API key is missing ([68b3609](https://github.com/cossui-svelte/cossui-svelte/commit/68b3609e979713fbbc1b0dfccc752fb18cd66dda))

### 📝 Documentation

* add carousel to the docs index ([1ee65f0](https://github.com/cossui-svelte/cossui-svelte/commit/1ee65f00e443bff91ee605982721301510168f6c))
* **questionnaire:** add component docs page ([4701ddf](https://github.com/cossui-svelte/cossui-svelte/commit/4701ddf90a39f1b1a38e8acf4923c5b47318e592))
* **questionnaire:** add to docs index ([fedfa5f](https://github.com/cossui-svelte/cossui-svelte/commit/fedfa5f6062faa18489cee2dba63be0cb926ac9a))

### 🚚 Chores

* **docs:** limit new tags to recently added components ([b6cb168](https://github.com/cossui-svelte/cossui-svelte/commit/b6cb168ee2eebe84078851b7dfc3a4c536615d9f))

## [1.3.2](https://github.com/cossui-svelte/cossui-svelte/compare/v1.3.1...v1.3.2) (2026-12-01)

### 🐛 Bug Fixes

* **ui:** address Svelte 5 review findings in stepper, slider, places, map ([7021622](https://github.com/cossui-svelte/cossui-svelte/commit/70216228c60d3a9dbe04f6c81ad6758e496c5387))

## [1.3.1](https://github.com/cossui-svelte/cossui-svelte/compare/v1.3.0...v1.3.1) (2026-11-26)

### 🚚 Chores

* **deps:** update dependencies and migrate docs to mdsvex 1.x ([e084850](https://github.com/cossui-svelte/cossui-svelte/commit/e0848508cb96588509b478882b3a5f542a578ce5))

## [1.3.0](https://github.com/cossui-svelte/cossui-svelte/compare/v1.2.0...v1.3.0) (2026-11-26)

### ✨ Features

* **particles:** add p-group-100 copy agent prompt split button ([2e882eb](https://github.com/cossui-svelte/cossui-svelte/commit/2e882eb29bd218cad0e7747726b0d15e5507add4))
* **site:** add copy agent prompt button to the landing page ([7f42530](https://github.com/cossui-svelte/cossui-svelte/commit/7f4253061bf720bcbf6d27cb71ab926e6d875c42))
* **upstream:** port coss ui [#922](https://github.com/cossui-svelte/cossui-svelte/issues/922)/[#925](https://github.com/cossui-svelte/cossui-svelte/issues/925) composer, drawer and chat reply fixes ([6fd391b](https://github.com/cossui-svelte/cossui-svelte/commit/6fd391b3dfdf546fb1ed1d08bc4cecd927ab2812))
* **upstream:** port coss ui [#924](https://github.com/cossui-svelte/cossui-svelte/issues/924)/[#926](https://github.com/cossui-svelte/cossui-svelte/issues/926)/[#927](https://github.com/cossui-svelte/cossui-svelte/issues/927)/[#933](https://github.com/cossui-svelte/cossui-svelte/issues/933) composer, calendar and chat fixes ([b4db0ec](https://github.com/cossui-svelte/cossui-svelte/commit/b4db0ecb872882711ae49334cc9f0471c8bba3cf))

### 🐛 Bug Fixes

* **registry:** give date-picker and file-upload real registry dependencies ([18c78c6](https://github.com/cossui-svelte/cossui-svelte/commit/18c78c62e3783ad1a8d4d05aeb8a117cae5d1dba))

## [1.2.0](https://github.com/cossui-svelte/cossui-svelte/compare/v1.1.1...v1.2.0) (2026-11-11)

### ✨ Features

* **composer:** ":" emoji suggestions with plain-text items ([81cd8b7](https://github.com/cossui-svelte/cossui-svelte/commit/81cd8b7986f08427e6c62409271f643774da10c1))
* **segmented-control:** ship as a component with an animated indicator ([59fa6a3](https://github.com/cossui-svelte/cossui-svelte/commit/59fa6a3d126632f81a081e139b5129d42073d5c3)), references [#906](https://github.com/cossui-svelte/cossui-svelte/issues/906)
* **site:** add Plotter blueprint animations to home, particles and 404 pages ([2f0774e](https://github.com/cossui-svelte/cossui-svelte/commit/2f0774ee2b885a81fbe6933ec436a10898cca894)), references [#921](https://github.com/cossui-svelte/cossui-svelte/issues/921)

### 🐛 Bug Fixes

* **composer:** show the default cursor when the composer is disabled ([1faba7f](https://github.com/cossui-svelte/cossui-svelte/commit/1faba7f6cd05a5d9fbf9675bc49d6644e5c8b509)), references [#909](https://github.com/cossui-svelte/cossui-svelte/issues/909)

### 🚚 Chores

* **ui:** drop the redundant trigger aria-label from autocomplete and combobox ([6ecd39b](https://github.com/cossui-svelte/cossui-svelte/commit/6ecd39b98107776d78f8ccbdfcdd9479dc47bbef)), references [#908](https://github.com/cossui-svelte/cossui-svelte/issues/908)
* **upstream:** sync registry.json snapshot to fe6ffa81 and regenerate registry ([6f99419](https://github.com/cossui-svelte/cossui-svelte/commit/6f994196c45a491589cd9b75d9531954a7fb0353))

## [1.1.1](https://github.com/cossui-svelte/cossui-svelte/compare/v1.1.0...v1.1.1) (2026-11-06)

### 🐛 Bug Fixes

* registry .json location was off, forcing AI clients to correct paths ([ee11acd](https://github.com/cossui-svelte/cossui-svelte/commit/ee11acd92741123cfdcbb57b3ae255a64c71edc7))

### 📝 Documentation

* replace the starhistory renderer ([2c17a37](https://github.com/cossui-svelte/cossui-svelte/commit/2c17a3727255a6d435c36932734856e9dca43d88))

## [1.1.0](https://github.com/cossui-svelte/cossui-svelte/compare/v1.0.0...v1.1.0) (2026-10-27)

### ✨ Features

* new rich-text particules ([cda789b](https://github.com/cossui-svelte/cossui-svelte/commit/cda789b8d58653f08800cb5b4b2e0a9786f1caba))
* **rich-editor:** add complete rich editor implementation ([5f7a415](https://github.com/cossui-svelte/cossui-svelte/commit/5f7a415a2cea1861ccdbe9f42037978dfbcb2620))
* **rich-editor:** add p-rich-editor-2 and refine editor components ([71778a4](https://github.com/cossui-svelte/cossui-svelte/commit/71778a43c0bced440a37448930683edfd6d1e2c2))

### 🐛 Bug Fixes

* cosmetics ([31277ca](https://github.com/cossui-svelte/cossui-svelte/commit/31277ca59bbb17059610020556f58ce05bd08ae1))
* lazy load the mermaid dependency ([6be048a](https://github.com/cossui-svelte/cossui-svelte/commit/6be048a3460df51fa9fe0f9bb6a0ef06fba37185))
* lint error msgs ([44dcbc7](https://github.com/cossui-svelte/cossui-svelte/commit/44dcbc78064b2827e6451fd81c818b979f2bf6b7))
* pnpm format warnings ([2a83dcd](https://github.com/cossui-svelte/cossui-svelte/commit/2a83dcd368c12d1882c4747e2912b456d3f7ef99))
* **rich-editor:** replace combobox with native select for code block ([9fbb084](https://github.com/cossui-svelte/cossui-svelte/commit/9fbb084262892eefa8c55ace647a1580e1709aee))
* **rich-editor:** stabilize node-view popups and editor interactions ([68b91c2](https://github.com/cossui-svelte/cossui-svelte/commit/68b91c2434af9503e1a93edc7da98834d1417a32))
* **rich-editor:** update $app/environment import to isBrowser helper ([9f3f50d](https://github.com/cossui-svelte/cossui-svelte/commit/9f3f50d65ab3b3b473af706b93d3ad9483e870c8))

### 📝 Documentation

* generate rich-editor doc page ([a40a526](https://github.com/cossui-svelte/cossui-svelte/commit/a40a52658081d6c0449138e01345c5508877c996))
* give credits ([4d0d2db](https://github.com/cossui-svelte/cossui-svelte/commit/4d0d2dbab0abe074d223d2fb2d2ee6c86eca75d7))

### 🚚 Chores

* update BUGS.md ([d3bb540](https://github.com/cossui-svelte/cossui-svelte/commit/d3bb54059a4c9ab30c5e5ecef0182bf85c921fce))

## [1.0.0](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.30...v1.0.0) (2026-10-20)

### 🐛 Bug Fixes

* **docs:** restore gap between changelog intro and timeline ([b9bda2c](https://github.com/cossui-svelte/cossui-svelte/commit/b9bda2cbf1589941d4ccebbaf4e15b41cff3721a))

### 📝 Documentation

* bugs update ([9106fb5](https://github.com/cossui-svelte/cossui-svelte/commit/9106fb52a7743746a252415470d2c6465263685a))
* **changelog:** add 1.0.0 entry ([b839860](https://github.com/cossui-svelte/cossui-svelte/commit/b839860fe89ebafae2b577efb62914e9c8cd5351))
* remove resources section with coss.com origin link ([b9c09f8](https://github.com/cossui-svelte/cossui-svelte/commit/b9c09f834dde086259c1216bc352002f574a6c35))

## [0.9.30](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.29...v0.9.30) (2026-10-20)

### ✨ Features

* **avatar:** add avatar group with clipped separation and inherited sizing ([c148fcf](https://github.com/cossui-svelte/cossui-svelte/commit/c148fcf9319b06fc97ac1f6fe048902a3343d4b3))
* bring ai skills up to speed ([51a5a9b](https://github.com/cossui-svelte/cossui-svelte/commit/51a5a9b7089b95825411c6b6744c4bfb6b04fa0b))
* **chat:** add chat ui landing page and header link ([8c95b03](https://github.com/cossui-svelte/cossui-svelte/commit/8c95b03b96a7b7cb217dab2c843da1d77cc4ac45))

### 🐛 Bug Fixes

* skill install command ([cb3819b](https://github.com/cossui-svelte/cossui-svelte/commit/cb3819b1ea818a567fe38b970238d1e85613407d))

### ♻️ Code Refactoring

* **calendar:** fold range-calendar into calendar ([26c27a3](https://github.com/cossui-svelte/cossui-svelte/commit/26c27a33113a966f00df4bff37780fe7c41faf95))

### 📝 Documentation

* **changelog:** add 0.9.30 entry ([5a211b3](https://github.com/cossui-svelte/cossui-svelte/commit/5a211b3e25dd9c756a654069fe48370ac9978da4))
* fix install deps, stale claims and broken links ([5c8f0b8](https://github.com/cossui-svelte/cossui-svelte/commit/5c8f0b88703abae5b88be585e7a7ff67db0881e6))

## [0.9.29](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.28...v0.9.29) (2026-10-19)

### 🐛 Bug Fixes

* **registry:** recognize [#lib](https://github.com/cossui-svelte/cossui-svelte/issues/lib) imports when scanning dependencies ([3ea5c8e](https://github.com/cossui-svelte/cossui-svelte/commit/3ea5c8edc9dc33ef18b9c147c889ceb6e8c5730d))
* serve /favicon.ico at the site root ([fe1d187](https://github.com/cossui-svelte/cossui-svelte/commit/fe1d187c9005ddcd980cc00af97b0385ce9ba45f))
* stop font flicker when resizing across breakpoints ([d7b2c06](https://github.com/cossui-svelte/cossui-svelte/commit/d7b2c06dfcc99824c6a368dbda11f6206222d7af))

### 📝 Documentation

* align with upstream coss ui docs ([3f987f6](https://github.com/cossui-svelte/cossui-svelte/commit/3f987f63358c77ed9fe549ec9aed766aeea8e168))
* **changelog:** add 0.9.28 and 0.9.29 entries ([d335f83](https://github.com/cossui-svelte/cossui-svelte/commit/d335f83e724f785fd9385b194817fec31201101b))
* use [#lib](https://github.com/cossui-svelte/cossui-svelte/issues/lib) instead of $lib in docs and tooling ([70dbbda](https://github.com/cossui-svelte/cossui-svelte/commit/70dbbdac95e8338eee0c4ce678d5fbb9564fbfc3))

### 🚚 Chores

* drop New tag from Context Menu, Drawer, Menu and OTP Field ([8dc1a60](https://github.com/cossui-svelte/cossui-svelte/commit/8dc1a6001a7652a0535cffbb3351258c20798eb2))
* keep favicons at the site root only ([0768a51](https://github.com/cossui-svelte/cossui-svelte/commit/0768a515cc96a5c425ba28ee2d0211886f5e283a))

## [0.9.28](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.27...v0.9.28) (2026-10-19)

### ✨ Features

* add segmented control card to landing page ([86d35cd](https://github.com/cossui-svelte/cossui-svelte/commit/86d35cde70a34202e89a7b84d8c8d676c7b3e541))
* add skill from upstream ([3d4d5af](https://github.com/cossui-svelte/cossui-svelte/commit/3d4d5af61c6a9523a7edd75f3c98e9bedb41eaac))

### 🐛 Bug Fixes

* hide range-calendar card from landing page ([850b969](https://github.com/cossui-svelte/cossui-svelte/commit/850b96986532a20b6d4d69f48dcd2643e885dc92))

### 📝 Documentation

* refresh README and introduction wording ([3aaa592](https://github.com/cossui-svelte/cossui-svelte/commit/3aaa592fac7e484b97d9eae68fad5fe8a638dbc9))

### 🚚 Chores

* cleanup build system and deps ([895b267](https://github.com/cossui-svelte/cossui-svelte/commit/895b26770dc6c1cb49e55f80807f581b6ec2da7e))
* regenerate registry, mark segmented control done ([4b3c282](https://github.com/cossui-svelte/cossui-svelte/commit/4b3c282d768b3697dd116d4af6a5dc6588b06402))
* **upstream:** update registry.json snapshot (composer, chat) ([0c171ab](https://github.com/cossui-svelte/cossui-svelte/commit/0c171ab9ec50b75cb55d558d4c0c783e90bf4944))

## [0.9.27](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.26...v0.9.27) (2026-10-17)

### 📝 Documentation

* updates ([1ebb648](https://github.com/cossui-svelte/cossui-svelte/commit/1ebb6487f6a59f127c3725ef5b02f7b4fe447788))

### 🚚 Chores

* deps ([798daa3](https://github.com/cossui-svelte/cossui-svelte/commit/798daa3332f260ecdbacfe8d6403d5462ca4d3a4))

## [0.9.26](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.25...v0.9.26) (2026-10-16)

### ✨ Features

* add calcom app black demo ([c2ec05c](https://github.com/cossui-svelte/cossui-svelte/commit/c2ec05cf8fb78a8ac8705291a18124feaa1379f6))
* add rating blocs ([cd40abb](https://github.com/cossui-svelte/cossui-svelte/commit/cd40abb866b9137fdc2843aa358499eaf337b589))
* bring all changes from upstream up to a597c630 ([bac4c0d](https://github.com/cossui-svelte/cossui-svelte/commit/bac4c0d37ad51840716f8f811628eb0eba9b61db))
* on more custom radio-group particule ([16ef502](https://github.com/cossui-svelte/cossui-svelte/commit/16ef5025414478c30ff8639e361982105d227eaf))
* one new OTP bloc ([2efa90f](https://github.com/cossui-svelte/cossui-svelte/commit/2efa90f8b34f933b49c34b98ab687d4be22214ef))
* rework the file-upload thumbnail ([15cc82f](https://github.com/cossui-svelte/cossui-svelte/commit/15cc82f0d160f05887bdd93628fd101376157bd5))
* structdiff bloc app, restyle dashboard ([3ab6aca](https://github.com/cossui-svelte/cossui-svelte/commit/3ab6aca1d569833a3bebccd9881c8c94e3669239))

### 🐛 Bug Fixes

* button header should stay selected ([eae233e](https://github.com/cossui-svelte/cossui-svelte/commit/eae233e561245863143e488013bed1c369db6280))
* font definition typo ([56e825d](https://github.com/cossui-svelte/cossui-svelte/commit/56e825dc5f596a3eee96dad94068ac4406ec21df))
* font spacing in landing page ([8e8b4f1](https://github.com/cossui-svelte/cossui-svelte/commit/8e8b4f1b1b5d7f922aa76701ae76042f89b39b88))
* footer gap ([9a9f3be](https://github.com/cossui-svelte/cossui-svelte/commit/9a9f3be7f20a917cf13790ea3ed9ede61f4ba9e3))
* menu icon in header is now lucide equal ([edf6dc8](https://github.com/cossui-svelte/cossui-svelte/commit/edf6dc87efdef8c9d00de8bf63489daf7afe8b6a))
* scrollpane scrolling issue in structdiff block ([58535ec](https://github.com/cossui-svelte/cossui-svelte/commit/58535ece840e2c2d704ce70133de5320b98550d9))
* topbar is now hidding menu items on resize + bring back the search ([91d8c3b](https://github.com/cossui-svelte/cossui-svelte/commit/91d8c3b656eb0babc1deed387e04e1c2376fbda1))
* **ui:** handle bottom drawer keyboards automatically ([80ef983](https://github.com/cossui-svelte/cossui-svelte/commit/80ef983bcb2d38206fc4a358f455a639f04e5dcb)), references [cosscom/coss#861](https://github.com/cossui-svelte/cossui-svelte/issues/861)
* **ui:** prevent iOS Safari clipping after modal dismissal ([cc438e4](https://github.com/cossui-svelte/cossui-svelte/commit/cc438e4fac539969c50d252163439ea3597be9a7)), references [cosscom/coss#860](https://github.com/cossui-svelte/cossui-svelte/issues/860)
* **upstream:** latest CalSans fonts ([b7de762](https://github.com/cossui-svelte/cossui-svelte/commit/b7de762d9da65c9b526d6ab1439b6c8516772f0c))

### 📝 Documentation

* add docs from upstream ([7aad5d7](https://github.com/cossui-svelte/cossui-svelte/commit/7aad5d725a5310ab8a7639d8e6bf735da5f1186e))
* add missing component's pages ([bc542c2](https://github.com/cossui-svelte/cossui-svelte/commit/bc542c252f5cbe609250df5c2080a77fbcb7a544))
* code cleanup ([1f0bb94](https://github.com/cossui-svelte/cossui-svelte/commit/1f0bb940e9b3a9143c8cd37d81735cf0421ccf75))
* fix code preview and icon alignments ([bda6fdb](https://github.com/cossui-svelte/cossui-svelte/commit/bda6fdbba8c84748be2fc810f7d0a56a81972b49))
* fix sidebar and search indexes ([089b9ea](https://github.com/cossui-svelte/cossui-svelte/commit/089b9ea64f5be64eaa68a995dabff8366507599f))
* get the project to compile! ([b975850](https://github.com/cossui-svelte/cossui-svelte/commit/b9758504c51162932424f53c494cb17b1657b834))
* root of docs/ picks up the wrong content ([0dbe158](https://github.com/cossui-svelte/cossui-svelte/commit/0dbe158d8d9d75a9279769c8b4a25ef5ffab5cab))
* style the documentation ([b6479d0](https://github.com/cossui-svelte/cossui-svelte/commit/b6479d036d28db22fa31ddac98fb731a70793e20))
* update docs to cossui-svelte ([5f7a848](https://github.com/cossui-svelte/cossui-svelte/commit/5f7a848bfb9d5173958bf21575d927f6bab64e35))
* update todos ([f28d5ca](https://github.com/cossui-svelte/cossui-svelte/commit/f28d5cae490f3486b6296b74ccb2686301a079ab))

### 🚚 Chores

* adjust pnpm check scope ([b5494a7](https://github.com/cossui-svelte/cossui-svelte/commit/b5494a7ee22dc93c17728ab678b508fe1bde3da1))
* deps ([30b1ae0](https://github.com/cossui-svelte/cossui-svelte/commit/30b1ae05e04a66635a4b4f3d3c7c81b2116aea69))
* update changelog ([5c3c611](https://github.com/cossui-svelte/cossui-svelte/commit/5c3c6115fb2eeaf455fcb5ac11a7591969b50e8f))
* update CLAUDE.md ([6bffb25](https://github.com/cossui-svelte/cossui-svelte/commit/6bffb253054cf5162e933fbf25ca60a0db8d7d44))

## [0.9.25](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.24...v0.9.25) (2026-10-08)

### ✨ Features

* migration to sveltekit 3 ([a0351dd](https://github.com/cossui-svelte/cossui-svelte/commit/a0351dd26558b3a3aef1f33c6cdd172f58588ed0))
* **upstream:** bring latest particules from upstream ([dae534b](https://github.com/cossui-svelte/cossui-svelte/commit/dae534ba8d8c76bf3f7222b8355fd77d09c1fd74))

### 🐛 Bug Fixes

* background color issue in top level template ([ae9f08f](https://github.com/cossui-svelte/cossui-svelte/commit/ae9f08f096e4d10c2daab4a5248667cd871bb4eb))
* browseparticule's popup icon/lable misalignment ([993b3af](https://github.com/cossui-svelte/cossui-svelte/commit/993b3af168a56093a6dfde9fe271b3344d6817b1))
* fonts were overlapping in the top level template ([56b25fd](https://github.com/cossui-svelte/cossui-svelte/commit/56b25fda296f5837fa65af18aa530ead7044e625))
* no more self closing tags ([4c44a79](https://github.com/cossui-svelte/cossui-svelte/commit/4c44a7987e84242ceea643c8682d2afe8538a421))
* pnpm build issues too many warnings ([6fcce60](https://github.com/cossui-svelte/cossui-svelte/commit/6fcce602502217a318d1e7d4b8b8c981e4b110fc))
* remove bits namings to avoid confusions ([6d2a62b](https://github.com/cossui-svelte/cossui-svelte/commit/6d2a62b51648caacab8da841f729712c32699ebd))
* remove single page overwrite from wrangler files ([978deb7](https://github.com/cossui-svelte/cossui-svelte/commit/978deb73f0ca5004174f11953c15e529182fd7cb))
* **upstream:** resize textarea wrapper for WebKit placeholder sizing ([#856](https://github.com/cossui-svelte/cossui-svelte/issues/856)) ([6956d1c](https://github.com/cossui-svelte/cossui-svelte/commit/6956d1c00e93f5c78f7e4d51060fb55fdc646224))

### 🚚 Chores

* deps ([8b3fd56](https://github.com/cossui-svelte/cossui-svelte/commit/8b3fd56b37d76c7f7b95f1b58fd31e34c24bbf1d))
* deps + registry gen ([b9c457b](https://github.com/cossui-svelte/cossui-svelte/commit/b9c457b5abc1ddf60e00025b1f564b958712d228))
* linting ([af2dfbd](https://github.com/cossui-svelte/cossui-svelte/commit/af2dfbdaf6d0b57bd1a3fcc99ed6268afe698d04))

## [0.9.24](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.23...v0.9.24) (2026-10-04)

### 🐛 Bug Fixes

* **upstream:** keep drawer close button above drag bar ([28ae286](https://github.com/cossui-svelte/cossui-svelte/commit/28ae28633c0d75ac0f635e49f4389a3869cc4155))
* **upstream:** bring new fonts and adjust char spacing ([fa199ff](https://github.com/cossui-svelte/cossui-svelte/commit/fa199ff631b25e5a3a59fefac2114dd4175618e5))

### 🚚 Chores

* deps ([0b797be](https://github.com/cossui-svelte/cossui-svelte/commit/0b797be72d5c4065c8697b362f0b0558c891fa97))
* fix linting and vsc integration ([8d332ca](https://github.com/cossui-svelte/cossui-svelte/commit/8d332cab01045533c207ff155ad45e0068e34f04))
* switch to oxc ([73b5825](https://github.com/cossui-svelte/cossui-svelte/commit/73b5825caec4967f99f90942a09f45174e9b78ef))

## [0.9.23](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.22...v0.9.23) (2026-09-27)

### ✨ Features

* claude please bring all the blocs from shadcn-svelte, update the components ([149c8ae](https://github.com/cossui-svelte/cossui-svelte/commit/149c8ae9577e9918001bfd612191df19a4dd6325))
* documentation is getting there, almost working ([b93e9d3](https://github.com/cossui-svelte/cossui-svelte/commit/b93e9d3493a9f2fa9acd5163929c3fad96d0bfd7))

### 🐛 Bug Fixes

* p-accordion-4 bug ([3972770](https://github.com/cossui-svelte/cossui-svelte/commit/39727701ca854701de915e855c90223e2231b6d6))
* updates from upstream ([c920d6a](https://github.com/cossui-svelte/cossui-svelte/commit/c920d6a87d6ad85671ff6d42da1f57505dc8c464))
* upstream changed up to 705cb73 ([f7a0e12](https://github.com/cossui-svelte/cossui-svelte/commit/f7a0e12b1b0e061b53cc55f40473b729125026e7))

### 🚚 Chores

* deps ([36eccbb](https://github.com/cossui-svelte/cossui-svelte/commit/36eccbb2ce6d6cddfd12b655dab5b2d84d8208ec))
* deps ([db5138c](https://github.com/cossui-svelte/cossui-svelte/commit/db5138c871db4bdcfabd8dd54ce36002a453e756))
* deps ([cbb1612](https://github.com/cossui-svelte/cossui-svelte/commit/cbb16123f4c263b926bd73d1be315855a5b2b3f6))
* deps ([084edd9](https://github.com/cossui-svelte/cossui-svelte/commit/084edd9ee2f13b8bd87aaf5e1f12a7832e46f67b))
* formatting ([c759753](https://github.com/cossui-svelte/cossui-svelte/commit/c7597539500103b764345758351c3a505c4b74d1))
* internal migration ([c308907](https://github.com/cossui-svelte/cossui-svelte/commit/c308907d12ea3d280d5dacdaa3221fc41c7e3680))
* migrate ([29f05a1](https://github.com/cossui-svelte/cossui-svelte/commit/29f05a1c57bc4c03625cf26bed0f5b1f17efc54b))

## [0.9.22](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.21...v0.9.22) (2026-08-26)

### ✨ Features

* another pass at upstream alignment ([2750326](https://github.com/cossui-svelte/cossui-svelte/commit/275032675d851f97d569fdbcea3673ce7241aba1))
* font updates from upstream ([4ef13bb](https://github.com/cossui-svelte/cossui-svelte/commit/4ef13bb0c9420235dabdb3f3e23918bee86f89ef))
* segmented control and docs ([be7a2f5](https://github.com/cossui-svelte/cossui-svelte/commit/be7a2f55b59e97d1f297e3d6fc65ba16c8389d56))
* turn on SSR ([9cbd723](https://github.com/cossui-svelte/cossui-svelte/commit/9cbd72319c7fd1f35bd80f9f46901d5e33b4ef12))
* update CLAUDE.md with instructions to add component and particle ([a915779](https://github.com/cossui-svelte/cossui-svelte/commit/a915779cc5707dc62f2ebbf540c3e41e16c72686))

### 🐛 Bug Fixes

* alignment with upstream take 3 ([fea1ead](https://github.com/cossui-svelte/cossui-svelte/commit/fea1ead62f22d2a4e150244e1ef378e58c83204b))
* alignment with upstream take 4 ([44513d6](https://github.com/cossui-svelte/cossui-svelte/commit/44513d68e58e4a1d2ed341e73e701e7156e21fea))
* alignment with upstream take 5 ([93c3f5d](https://github.com/cossui-svelte/cossui-svelte/commit/93c3f5dba6a5b08c4f11e73ec904b2adbf015744))
* claude.md ([3931ea8](https://github.com/cossui-svelte/cossui-svelte/commit/3931ea8865fd805579797038350aee849016c602))
* cleanup the tsx, conversion completed ([d410d86](https://github.com/cossui-svelte/cossui-svelte/commit/d410d86d5688e6350ed8ecf9fd0fc9b772166826))
* combobox height cap ([a19ca09](https://github.com/cossui-svelte/cossui-svelte/commit/a19ca09349d198cf756ec5f8ee2e3d26e89acb79))
* p-slider-15 gap ([560c865](https://github.com/cossui-svelte/cossui-svelte/commit/560c865976c66ac619e86b4d41151a9141e60c16))
* registry updates ([81c6715](https://github.com/cossui-svelte/cossui-svelte/commit/81c671557a703db438a7684458d6bd17b844e858))
* repo generation ([17a85ad](https://github.com/cossui-svelte/cossui-svelte/commit/17a85ad5608d96b578f61f546dcf8f3a0e6937ae))
* sidebar layout issues ([6297f3c](https://github.com/cossui-svelte/cossui-svelte/commit/6297f3cf90985340456ec16f337ec92522ffba15))
* slider particule width mismatch ([256fe2e](https://github.com/cossui-svelte/cossui-svelte/commit/256fe2ed92fdec20afcf381ee735207663780155))
* ssr rendering - exposed entries ([00b63c4](https://github.com/cossui-svelte/cossui-svelte/commit/00b63c4763dae876fa310ba472d2a92a8104d4e5))

### 📝 Documentation

* readme updates ([2d638cb](https://github.com/cossui-svelte/cossui-svelte/commit/2d638cbb7dc49d9dd0e25f410e6ee2889df5e798))

### 🚚 Chores

* deps ([be5bfd7](https://github.com/cossui-svelte/cossui-svelte/commit/be5bfd7b61b66c8a395888efe354b48bc6c07e81))
* deps ([91f4932](https://github.com/cossui-svelte/cossui-svelte/commit/91f4932f018fb1403157bc5568f034b2fcf574c1))
* fix browser open in dev mode ([e46d81e](https://github.com/cossui-svelte/cossui-svelte/commit/e46d81e6f8b85c4ea2f5d2c718db993bb9baba67))
* install default skills ([6dea0c7](https://github.com/cossui-svelte/cossui-svelte/commit/6dea0c75f8d362cf3ea7d080f39e22a3814c01db))
* switch prettier for biome ([cc9febc](https://github.com/cossui-svelte/cossui-svelte/commit/cc9febc9bdc80a3b814308bf212df7bdf4d259e2))
* upstream files before transformation ([024f2bb](https://github.com/cossui-svelte/cossui-svelte/commit/024f2bbdcf878ce570267ddeb59e046b5f24d831))
## [0.9.21](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.19...v0.9.21) (2026-08-20)

### ✨ Features

* 20 alert-dialog particle from origin ([67d5907](https://github.com/cossui-svelte/cossui-svelte/commit/67d590710e0a3c8f20f31ae96e048caa38cbff64))
* 3 more number-field particules ([6411746](https://github.com/cossui-svelte/cossui-svelte/commit/64117466763e265511d72f1ebdb6c51cca2f7c3a))
* about 10 new checkbox particles from origin ([de01b36](https://github.com/cossui-svelte/cossui-svelte/commit/de01b36be0f09191378bcbcec20909579098da3d))
* add one new breadcrumb particule from originui ([145b302](https://github.com/cossui-svelte/cossui-svelte/commit/145b3025805bf002d4ce385404b2d0995943f95a))
* convert timeline ([1af31da](https://github.com/cossui-svelte/cossui-svelte/commit/1af31da6e87b8896c3e1638acae3ab3f72e9edf4))
* inline calendar and range-calendar ([10ebd8b](https://github.com/cossui-svelte/cossui-svelte/commit/10ebd8bbf59a61b41c717befba8ec38bfa4b219c))
* inline otp-field ([0087526](https://github.com/cossui-svelte/cossui-svelte/commit/00875260a2e02c8345bee3a8a7a5eb075efda095))
* make number-field more customizable ([3db381d](https://github.com/cossui-svelte/cossui-svelte/commit/3db381d5f782accecdc32e5d15d85228c8d42f12))
* migrate to shardUI - thank you AI! ([69ae3b0](https://github.com/cossui-svelte/cossui-svelte/commit/69ae3b0bf84e01dc7faf4201d012df3deca5145b))
* number-field now has layout but also formatting capabilities ([e00422f](https://github.com/cossui-svelte/cossui-svelte/commit/e00422f4af02af65295a7062d225d3808382d275))
* one more avatar particule ([1470b72](https://github.com/cossui-svelte/cossui-svelte/commit/1470b72443742404e6516a1de54770f400edf6d1))
* one more badge particule ([6ce6e3c](https://github.com/cossui-svelte/cossui-svelte/commit/6ce6e3c2cfa226862958a5a678b18a75636d04e7))
* properly name the package and book on npm.org ([e74730b](https://github.com/cossui-svelte/cossui-svelte/commit/e74730bc889cc79de31935ebfdcb89cd4850f29c))
* remove bitsui dependency ([e143db8](https://github.com/cossui-svelte/cossui-svelte/commit/e143db8ca032faf1ae51c79aad2ba03fa149ef92))
* shardsUI take 2, thank you AI ([b845263](https://github.com/cossui-svelte/cossui-svelte/commit/b845263b55d66514358782a7308abb307a4ddb44))
* shardUI take3, rework form, field, fieldset, input, textarea and particules ([f8bc3b0](https://github.com/cossui-svelte/cossui-svelte/commit/f8bc3b0a0853a86fcdbbd99445a229a2064835bb))
* shardUI take3, rework form, field, fieldset, input, textarea and particules ([43d9198](https://github.com/cossui-svelte/cossui-svelte/commit/43d919890a85baaed0c79152eae04d428399d808))

### 🐛 Bug Fixes

* /particule search highlight ([4f0cc7a](https://github.com/cossui-svelte/cossui-svelte/commit/4f0cc7a52b8a319dcca18fa95b598fe108b9d418))
* a few more checkbox particules ([122b636](https://github.com/cossui-svelte/cossui-svelte/commit/122b6361f0fd00a86a3d52429831983f48934572))
* add layout default for custom particles ([a37387a](https://github.com/cossui-svelte/cossui-svelte/commit/a37387aac2859f486aae0ef49b594609d71ea6e5))
* align gaps with upstream ([2b13df3](https://github.com/cossui-svelte/cossui-svelte/commit/2b13df36acf2cfda92c8cebedd26d04e8b1894ec))
* checkboxes are rounded-boxes not circles ([4bdb030](https://github.com/cossui-svelte/cossui-svelte/commit/4bdb03014a56861e0922615c931c73ac279078b6))
* collapsible bug ([78b90e9](https://github.com/cossui-svelte/cossui-svelte/commit/78b90e92657b9183fb631842d7b29639741b1be7))
* command particules ([d3957c9](https://github.com/cossui-svelte/cossui-svelte/commit/d3957c93c336e86eb97d800f83d87a5477cc728c))
* copy/paste issue in viewcode drawer ([f0b7238](https://github.com/cossui-svelte/cossui-svelte/commit/f0b72382bd4e163383bb61483c5f5009dc64896f))
* credits ([8c8f42a](https://github.com/cossui-svelte/cossui-svelte/commit/8c8f42a10e39154e3106d372252e3984098d8f21))
* effect update depth bug ([151170e](https://github.com/cossui-svelte/cossui-svelte/commit/151170e18a405d4bad2310da400b92f46f02854a))
* forgot to run metadata gen ([e1f1eed](https://github.com/cossui-svelte/cossui-svelte/commit/e1f1eed9b36c1338a9302815fa2b1ac787d43932))
* inline aspect-ratio ([17e413a](https://github.com/cossui-svelte/cossui-svelte/commit/17e413a4c6496049f4d90eeaf1c6ed2add4661a9))
* p-alert-dialog-332 small border glitch ([0a780d9](https://github.com/cossui-svelte/cossui-svelte/commit/0a780d9c12386ae220fa5e0157d4b978c9aa6ad9))
* p-checkbox-group-4 state and visual fixes ([145deae](https://github.com/cossui-svelte/cossui-svelte/commit/145deae410652d6c421c0157db341c378258278e))
* p-slider-13 rendering issue ([c707c52](https://github.com/cossui-svelte/cossui-svelte/commit/c707c5285624813e66b934bf56e86b26244fa40f))
* registry updates ([e8c7f49](https://github.com/cossui-svelte/cossui-svelte/commit/e8c7f49dd44244aa82f46f5cf8bb5b9967ebd7ef))
* registry url issues ([fb7a02b](https://github.com/cossui-svelte/cossui-svelte/commit/fb7a02bdfc5c262a83e32c299541a19a64eed2b8))
* remove p-alert-dialog-333 duplicate ([59df26a](https://github.com/cossui-svelte/cossui-svelte/commit/59df26a859c4d23ed5be535e2a7faab8650403ce))
* several scroll-area issues ([47e9ef8](https://github.com/cossui-svelte/cossui-svelte/commit/47e9ef801c7827b73858cfb5e96d139196b6f13c))
* single view onclick issue ([4c05b74](https://github.com/cossui-svelte/cossui-svelte/commit/4c05b74e34e968bc785a9a05d480672b4798289c))
* small glitch on p-number-field-100 ([0dea4e8](https://github.com/cossui-svelte/cossui-svelte/commit/0dea4e804f0a2fade46a39b83314c7bd07378d70))
* update changelog ([f669bae](https://github.com/cossui-svelte/cossui-svelte/commit/f669baed5f7f9a03b558a932d09b55221e13a300))
* update changelog ([bc5fcff](https://github.com/cossui-svelte/cossui-svelte/commit/bc5fcffeb904e444d4652502701a79b1d80c550a))

### 🚚 Chores

* deps ([0b40d9e](https://github.com/cossui-svelte/cossui-svelte/commit/0b40d9e0702ac11873aa61154e9110b12df12bbf))
* **release:** 0.9.20 ([d54ebfa](https://github.com/cossui-svelte/cossui-svelte/commit/d54ebfab394dd6d71ea0d743c0e6e01f115eab0c))
## [0.9.20](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.19...v0.9.20) (2026-08-14)

### ✨ Features

* 20 alert-dialog particle from origin ([67d5907](https://github.com/cossui-svelte/cossui-svelte/commit/67d590710e0a3c8f20f31ae96e048caa38cbff64))
* 3 more number-field particules ([6411746](https://github.com/cossui-svelte/cossui-svelte/commit/64117466763e265511d72f1ebdb6c51cca2f7c3a))
* about 10 new checkbox particles from origin ([de01b36](https://github.com/cossui-svelte/cossui-svelte/commit/de01b36be0f09191378bcbcec20909579098da3d))
* add one new breadcrumb particule from originui ([145b302](https://github.com/cossui-svelte/cossui-svelte/commit/145b3025805bf002d4ce385404b2d0995943f95a))
* make number-field more customizable ([3db381d](https://github.com/cossui-svelte/cossui-svelte/commit/3db381d5f782accecdc32e5d15d85228c8d42f12))
* number-field now has layout but also formatting capabilities ([e00422f](https://github.com/cossui-svelte/cossui-svelte/commit/e00422f4af02af65295a7062d225d3808382d275))
* one more avatar particule ([1470b72](https://github.com/cossui-svelte/cossui-svelte/commit/1470b72443742404e6516a1de54770f400edf6d1))
* one more badge particule ([6ce6e3c](https://github.com/cossui-svelte/cossui-svelte/commit/6ce6e3c2cfa226862958a5a678b18a75636d04e7))

### 🐛 Bug Fixes

* a few more checkbox particules ([122b636](https://github.com/cossui-svelte/cossui-svelte/commit/122b6361f0fd00a86a3d52429831983f48934572))
* add layout default for custom particles ([a37387a](https://github.com/cossui-svelte/cossui-svelte/commit/a37387aac2859f486aae0ef49b594609d71ea6e5))
* checkboxes are rounded-boxes not circles ([4bdb030](https://github.com/cossui-svelte/cossui-svelte/commit/4bdb03014a56861e0922615c931c73ac279078b6))
* copy/paste issue in viewcode drawer ([f0b7238](https://github.com/cossui-svelte/cossui-svelte/commit/f0b72382bd4e163383bb61483c5f5009dc64896f))
* effect update depth bug ([151170e](https://github.com/cossui-svelte/cossui-svelte/commit/151170e18a405d4bad2310da400b92f46f02854a))
* p-alert-dialog-332 small border glitch ([0a780d9](https://github.com/cossui-svelte/cossui-svelte/commit/0a780d9c12386ae220fa5e0157d4b978c9aa6ad9))
* p-checkbox-group-4 state and visual fixes ([145deae](https://github.com/cossui-svelte/cossui-svelte/commit/145deae410652d6c421c0157db341c378258278e))
* registry url issues ([fb7a02b](https://github.com/cossui-svelte/cossui-svelte/commit/fb7a02bdfc5c262a83e32c299541a19a64eed2b8))
* remove p-alert-dialog-333 duplicate ([59df26a](https://github.com/cossui-svelte/cossui-svelte/commit/59df26a859c4d23ed5be535e2a7faab8650403ce))
* single view onclick issue ([4c05b74](https://github.com/cossui-svelte/cossui-svelte/commit/4c05b74e34e968bc785a9a05d480672b4798289c))
* small glitch on p-number-field-100 ([0dea4e8](https://github.com/cossui-svelte/cossui-svelte/commit/0dea4e804f0a2fade46a39b83314c7bd07378d70))
* update changelog ([bc5fcff](https://github.com/cossui-svelte/cossui-svelte/commit/bc5fcffeb904e444d4652502701a79b1d80c550a))

### 🚚 Chores

* deps ([0b40d9e](https://github.com/cossui-svelte/cossui-svelte/commit/0b40d9e0702ac11873aa61154e9110b12df12bbf))
## [0.9.19](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.18...v0.9.19) (2026-08-12)

### ✨ Features

* (upstream) add 2 new particles - team member selector ([#820](https://github.com/cossui-svelte/cossui-svelte/issues/820)) ([0b11218](https://github.com/cossui-svelte/cossui-svelte/commit/0b11218dcedfb1d5ccf86cc01a36d3e336b6388a))
* (upstream) add calendar particle with 24-hour autocomplete time input ([#822](https://github.com/cossui-svelte/cossui-svelte/issues/822)) ([23cac37](https://github.com/cossui-svelte/cossui-svelte/commit/23cac3739dcf66e7e9c80d2cb802e773addf0318))
* add a changlog page ([a52d5df](https://github.com/cossui-svelte/cossui-svelte/commit/a52d5df743398d78dec2fd10bc9ce5f77fa557ca))
* first attempt at a registry ([e52510b](https://github.com/cossui-svelte/cossui-svelte/commit/e52510bd76633457f8c55c144fbc0430d8af6423))

### 🐛 Bug Fixes

* add svg icon to sitmanifest ([aa9c9d1](https://github.com/cossui-svelte/cossui-svelte/commit/aa9c9d12357d7cb25a2e77067eff149efdf3363e))
* cloudflare caching issue ([2404e75](https://github.com/cossui-svelte/cossui-svelte/commit/2404e75761c1f3700678bc453a9041ca00c7d37d))
* empty-state generation ([e998acc](https://github.com/cossui-svelte/cossui-svelte/commit/e998acc753e246e781fd4132856925a95f95c6d8))
* icon path ([eab0e4f](https://github.com/cossui-svelte/cossui-svelte/commit/eab0e4f7bf046283e9d80c63a4c218be7d9caa99))
* inline varsel in the toast component ([6ca38a6](https://github.com/cossui-svelte/cossui-svelte/commit/6ca38a6ac1e30f1d7bdae4bdc29eaf70e42a909f))
* **input-group:** upstream [#827](https://github.com/cossui-svelte/cossui-svelte/issues/827) ([ac15fef](https://github.com/cossui-svelte/cossui-svelte/commit/ac15fef15e1aa8a6773a776a3059b73ac526bed2))
* moved data-rehype-pretty-code-figure out of global.css ([c07a536](https://github.com/cossui-svelte/cossui-svelte/commit/c07a5362ffe6867b8d4fc71d5a7e88c12297c988))
* popup particule ([a285e7b](https://github.com/cossui-svelte/cossui-svelte/commit/a285e7b5d4ddea9dc59b4461b96e3632e8197b8d))
* registry generation ([231deb7](https://github.com/cossui-svelte/cossui-svelte/commit/231deb7a9b3ce1cd11f492768ae94516ef79e977))
* registry generator, add the ability to remove entries ([7314eca](https://github.com/cossui-svelte/cossui-svelte/commit/7314eca96e249e16f0c892bad445b76700f465b4))
* registry take 2 ([a167b68](https://github.com/cossui-svelte/cossui-svelte/commit/a167b68a078c484c6e5ec7ca2435ffcfe108cab4))
* registry take 3 - broke stomething ([ce19517](https://github.com/cossui-svelte/cossui-svelte/commit/ce1951743cfd3ffe3a09d6831ec8cfcff0164c12))
* repo generation ([95e5e3e](https://github.com/cossui-svelte/cossui-svelte/commit/95e5e3e905c0f6c04c9fc7cd37cd798049316895))
* repo generation issues ([0b56b93](https://github.com/cossui-svelte/cossui-svelte/commit/0b56b937dbff7b1fdb6e6ad8aacb15931c80cd29))
* repo paths ([20a1b61](https://github.com/cossui-svelte/cossui-svelte/commit/20a1b61d3ffd6768ce67b23305d60c621819a28f))
* search particule sort order ([5228a43](https://github.com/cossui-svelte/cossui-svelte/commit/5228a43fd53c7b11d969f9fef07154f72206b7bf))
* **ui:** (upstream) give drawer --inset a unit so popup slides ([#807](https://github.com/cossui-svelte/cossui-svelte/issues/807)) ([766db00](https://github.com/cossui-svelte/cossui-svelte/commit/766db00282049b867d976467f348e440b29fff49))
* **ui:** (upstream) improve form control autofill text colors in iframes ([#830](https://github.com/cossui-svelte/cossui-svelte/issues/830)) ([e1387bd](https://github.com/cossui-svelte/cossui-svelte/commit/e1387bd75a04bc32d236d4804b19a70f2c40ef1b))

### 🚚 Chores

* deps ([f489087](https://github.com/cossui-svelte/cossui-svelte/commit/f489087b762267f1e5f4a0916d1d6b1a837bb9d5))
* deps ([fe0c30d](https://github.com/cossui-svelte/cossui-svelte/commit/fe0c30d5dcd6bd4e54dce17e47b796140f1489df))
* deps ([a984352](https://github.com/cossui-svelte/cossui-svelte/commit/a984352ac7d2948bfb21445fdbaaf8d71ea99b6b))
## [0.9.18](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.17...v0.9.18) (2026-08-05)

### ✨ Features

* migrate map component to maplibre 6 ([67b3798](https://github.com/cossui-svelte/cossui-svelte/commit/67b37986d578e11a62e134cd48c845718238c174))

### 🐛 Bug Fixes

* add more map particules from mapcn-svelte ([e8e0247](https://github.com/cossui-svelte/cossui-svelte/commit/e8e0247d879497489c491a5a222a9c39d043b374))
* p-group-14 rendering ([187a3ed](https://github.com/cossui-svelte/cossui-svelte/commit/187a3edcec1d74791703c9f0bff425f7d9ed55fa))
* p-tee-4 carret overlap ([b404f2d](https://github.com/cossui-svelte/cossui-svelte/commit/b404f2d45ca811ea4c0144aee15a86c81208a5f0))
## [0.9.17](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.16...v0.9.17) (2026-08-05)

### ✨ Features

* sidebar take 1 ([29bef98](https://github.com/cossui-svelte/cossui-svelte/commit/29bef98e5038cd7fe241cda09fbf86b729edb4bd))

### 🐛 Bug Fixes

* firefox rounded maps ([23cdcaa](https://github.com/cossui-svelte/cossui-svelte/commit/23cdcaa6f44e8dbb2711d4996cb1124987956708))
* firefox rounded maps ([4f9c64c](https://github.com/cossui-svelte/cossui-svelte/commit/4f9c64c0b282e1bd12324c946e1546d707110fcc))
* alert-dialog cn- classes ([1fbb82f](https://github.com/cossui-svelte/cossui-svelte/commit/1fbb82f04a20cc49f2989088135db02cf9544f19))
* calendars cn- classes ([b8bcc72](https://github.com/cossui-svelte/cossui-svelte/commit/b8bcc720a3cb9c3f01da41ce27e38cbbe84e5ce5))
* empty variants were off from upstream ([f54e923](https://github.com/cossui-svelte/cossui-svelte/commit/f54e923cd07335bd341bf749de1dd1a6ba368e89))
* input-group has no variants nor size ([e31a9a8](https://github.com/cossui-svelte/cossui-svelte/commit/e31a9a870f558722b4739d2b1b64af68670afdcb))
* partial firefox fix for maps ([2e4f949](https://github.com/cossui-svelte/cossui-svelte/commit/2e4f949d561e88cf5d6a945c42a659353eaa1243))
* partial firefox fix for maps ([d9d7573](https://github.com/cossui-svelte/cossui-svelte/commit/d9d7573a595331eed70e03febf93db9fe41ce3c6))
* sheet description css + bind:ref ([08efa2b](https://github.com/cossui-svelte/cossui-svelte/commit/08efa2b196e806f577a0f2fb40bd2e194480b6a3))
* sidebar is maturing ([af5a12d](https://github.com/cossui-svelte/cossui-svelte/commit/af5a12d844975606159c4045574489fc1630b127))

### ♻️ Code Refactoring

* fix dead css patterns ([0fe8adb](https://github.com/cossui-svelte/cossui-svelte/commit/0fe8adb6f3d392e2ca5e9780b9cb3f6769e385b3))
* normalize map to the rest of the library ([942e3aa](https://github.com/cossui-svelte/cossui-svelte/commit/942e3aa2ee07de5dbc878f1ee0bf3e7d8466a7dd))
* normalize map to the rest of the library ([ea394b0](https://github.com/cossui-svelte/cossui-svelte/commit/ea394b073daca23fa41563a7bd5efb06c1592ed4))

### 🚚 Chores

* deps ([b4c65a7](https://github.com/cossui-svelte/cossui-svelte/commit/b4c65a7ac14a3e9b34c3af3007bf601ab69f6088))
* formatting and code cleanup ([f9f3f4d](https://github.com/cossui-svelte/cossui-svelte/commit/f9f3f4d8ffe9c54a26a7beb46225ef19192eee0e))
* **release:** 0.9.16 ([31abdce](https://github.com/cossui-svelte/cossui-svelte/commit/31abdce796faca4cac5e049138ad3f8ed5d8d805))
## [0.9.16](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.15...v0.9.16) (2026-08-02)

### ✨ Features

* add an IP input particule ([d1f3cc1](https://github.com/cossui-svelte/cossui-svelte/commit/d1f3cc152a5288cd5be41bb4f65c732177efc902))
* map component is graduating ([073e466](https://github.com/cossui-svelte/cossui-svelte/commit/073e466d261ccaf9d36cab99707ccdfad9dd30f5))
* starrating component is maturing ([1f63e90](https://github.com/cossui-svelte/cossui-svelte/commit/1f63e9020b568bc035827ec87042bc8084289b4a))

### 🐛 Bug Fixes

* cleanup ([6501959](https://github.com/cossui-svelte/cossui-svelte/commit/65019595b47209e7c6bfa8a541eb40b6a27ed2c8))
* place-autocomplete particle not showing on the right category ([3fe389d](https://github.com/cossui-svelte/cossui-svelte/commit/3fe389dc8a7f6145d12ccc843c17d2bdc2a12139))

### ♻️ Code Refactoring

* icons ([ac11f66](https://github.com/cossui-svelte/cossui-svelte/commit/ac11f668151dab73a8b6234f1ce8425dfda537c4))

### 🚚 Chores

* deps ([a96f05d](https://github.com/cossui-svelte/cossui-svelte/commit/a96f05d4c7b72bfaf825989d537f1475b643b860))
## [0.9.15](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.14...v0.9.15) (2026-07-31)

### ✨ Features

* places-autocomplete is graduating ([1df8e4e](https://github.com/cossui-svelte/cossui-svelte/commit/1df8e4ee07f53f76c29180e64c98a57ec1bf6050))

### 🐛 Bug Fixes

* format Svelte files with Prettier ([6f99b54](https://github.com/cossui-svelte/cossui-svelte/commit/6f99b5487a0c48b47b5d4a627b153e3dd2c032f5))
* improve colorpicker demos ([d64aeed](https://github.com/cossui-svelte/cossui-svelte/commit/d64aeed4a68cf9f0e7998042c8ccb5212099f6ac))

### 🚚 Chores

* deps + commit is now cz ([e257b65](https://github.com/cossui-svelte/cossui-svelte/commit/e257b659eaa17cfcc6984901f8420923dca20e18))
## [0.9.14](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.13...v0.9.14) (2026-07-30)

### ✨ Features

* add more colorpicker particules ([e0dd408](https://github.com/cossui-svelte/cossui-svelte/commit/e0dd408f91671e12fa266c1e5651c2890f892125))
* colorpicker ([9305b6c](https://github.com/cossui-svelte/cossui-svelte/commit/9305b6c18759ef1d602ddea859e5eeacd51f3bfc))
* two more table particles from origin ([f0683a4](https://github.com/cossui-svelte/cossui-svelte/commit/f0683a46c334358168fd9aefa82f24feff2b2c54))

### 🐛 Bug Fixes

* align css definition to the master theme ([36d8f89](https://github.com/cossui-svelte/cossui-svelte/commit/36d8f897a7d48cfd22b1361f71ebc1402a8b0d3c))
* colorpicker ([7a8fb71](https://github.com/cossui-svelte/cossui-svelte/commit/7a8fb718ea47542366002ae16c537987226ed7e9))
* colorpicker particules ([795f52a](https://github.com/cossui-svelte/cossui-svelte/commit/795f52a466eea827270898bca69a0c94c6dba29e))
* colorpicker using huey ([f72df63](https://github.com/cossui-svelte/cossui-svelte/commit/f72df6345846af0259ac4df1ac85d752c823c34b))
* timeline labels & particule alignment issue ([23134df](https://github.com/cossui-svelte/cossui-svelte/commit/23134df7ba55e650680da7db8f98d344a30eb2a4))

### ♻️ Code Refactoring

* component metadata ([bb4b5f9](https://github.com/cossui-svelte/cossui-svelte/commit/bb4b5f9a74af0497b3da186c4307208e26c1ac04))
* form typing issues ([f12567c](https://github.com/cossui-svelte/cossui-svelte/commit/f12567c8b9423412ccbf320e19043532d44f7ec7))
* knip recommendations and cleanups ([567bb60](https://github.com/cossui-svelte/cossui-svelte/commit/567bb605e21bb42c3de3b54606f1ed6af4dc06af))
* tailwind class rewrite ([63abd13](https://github.com/cossui-svelte/cossui-svelte/commit/63abd132a4875899a88394ee3450adca82984912))
* tailwind classes ([c556ab2](https://github.com/cossui-svelte/cossui-svelte/commit/c556ab288e5d94a75196d1cab1da6bdda240d61a))

### 📝 Documentation

* add colorpicker credits ([efb296b](https://github.com/cossui-svelte/cossui-svelte/commit/efb296b501eae7f6c6ba6aa558842be1a8970088))

### 🚚 Chores

* deps ([7b5a183](https://github.com/cossui-svelte/cossui-svelte/commit/7b5a1839c2568de60503546d6aed55d748ba1a6a))
## [0.9.13](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.12...v0.9.13) (2026-07-28)

### ✨ Features

* add /particle/id for single particle view ([7d9523a](https://github.com/cossui-svelte/cossui-svelte/commit/7d9523a5d61b1bf93a3c3749fdfebc8c334c96bc))

### 🐛 Bug Fixes

* add a currency formatter to this input group particule ([25084c4](https://github.com/cossui-svelte/cossui-svelte/commit/25084c4beebe4b458f8580746a17c6e21238c19d))
* number fields with step 0.1 need to be rounded ([a546048](https://github.com/cossui-svelte/cossui-svelte/commit/a546048bb05fbb11ffda8886c652762f5e9a0789))
* particule-card button size ([8d44cf3](https://github.com/cossui-svelte/cossui-svelte/commit/8d44cf3bdefd21bb59df07499376d9827e78f311))
* phone particle border ([a0a31e9](https://github.com/cossui-svelte/cossui-svelte/commit/a0a31e99bf073a9c34312ff283a6bcacf845ba7b))
* remove unused particles ([e5f056c](https://github.com/cossui-svelte/cossui-svelte/commit/e5f056c70b2eaac2c4670bdd3d8af6b881eaa221))
* select scroll button 1pixel gaps ([6f0e921](https://github.com/cossui-svelte/cossui-svelte/commit/6f0e92195973dd42bd95508510df37662b914ca3))

### ♻️ Code Refactoring

* knip cleaning ([844af9b](https://github.com/cossui-svelte/cossui-svelte/commit/844af9b92af82d0aa22208c4427a4d39330e459b))
* swap inputmask for cleave-zen ([9ca3471](https://github.com/cossui-svelte/cossui-svelte/commit/9ca3471f3ab64f090ef77f4d556b9afc8af25e29))

### 🚚 Chores

* deps ([ac5f2c2](https://github.com/cossui-svelte/cossui-svelte/commit/ac5f2c20ae05b643bdbfd987599e115f1ba0a90f))
* deps reorgs ([dfd2d88](https://github.com/cossui-svelte/cossui-svelte/commit/dfd2d88a86cd549ee9d8d045f3f0829845189738))
## [0.9.12](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.11...v0.9.12) (2026-07-26)

### ✨ Features

* improve SEO meta-data ([316ad4a](https://github.com/cossui-svelte/cossui-svelte/commit/316ad4ab1bb782ca903fe9d72c4f022d00435e76))
* places autocomplete is live ([64ef410](https://github.com/cossui-svelte/cossui-svelte/commit/64ef410e89332d640f5dd032ab340685fc6f1b74))

### 🐛 Bug Fixes

* font preload issue on the site ([a7aeaa6](https://github.com/cossui-svelte/cossui-svelte/commit/a7aeaa66c6d720e0b71d0fed03a8de02509d82db))

### ♻️ Code Refactoring

* cleanup css ([a94b9d1](https://github.com/cossui-svelte/cossui-svelte/commit/a94b9d12a8a622f0a9beb75e4ff1142da4672b54))
* we are maturing, remove all .tsx files ([29f70f8](https://github.com/cossui-svelte/cossui-svelte/commit/29f70f8e8db4f4222e185de0a1f74c4cdd3a6c54))

### 📝 Documentation

* update BUGS.md ([63aafed](https://github.com/cossui-svelte/cossui-svelte/commit/63aafeddf068a438c5a8b38e748a299e1095375b))

### 🚚 Chores

* biome upgrade and formatting ([af9a761](https://github.com/cossui-svelte/cossui-svelte/commit/af9a76134cdbbf426ba79cdfe29518d0694ce457))
* deps ([f03921e](https://github.com/cossui-svelte/cossui-svelte/commit/f03921ebcca866236b26d2353364a8e09a18a5cb))
* deps ([a271313](https://github.com/cossui-svelte/cossui-svelte/commit/a271313d6fb0c63a64b6257ea546b5cd9b56258b))
## [0.9.11](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.10...v0.9.11) (2026-07-20)

### ✨ Features

* stepper is graduating ([e6a9ad7](https://github.com/cossui-svelte/cossui-svelte/commit/e6a9ad7c814b08616957567cf3dc4713b6b4fb01))

### 🐛 Bug Fixes

* add a more moture cropper example ([c780471](https://github.com/cossui-svelte/cossui-svelte/commit/c7804712bf93d1752e8e94496b730065250feb1e))
* stepper particules ([e623d0a](https://github.com/cossui-svelte/cossui-svelte/commit/e623d0ae53503168d67f2247f311b1ddaddebbb6))

### 🚚 Chores

* deps ([5d4e9b4](https://github.com/cossui-svelte/cossui-svelte/commit/5d4e9b40f0c070552f66b542c9dcadc4d23696c5))
## [0.9.10](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.9...v0.9.10) (2026-07-19)

### ✨ Features

* file upload particules ([8d4a8cc](https://github.com/cossui-svelte/cossui-svelte/commit/8d4a8cc832366295cc4f80a4ab2a8a93a3ff6664))

### 🐛 Bug Fixes

* remaining of the binding issues ([dc16937](https://github.com/cossui-svelte/cossui-svelte/commit/dc1693721cf40e1d79ee8f539ddf4c70847b1307))
## [0.9.9](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.8...v0.9.9) (2026-07-18)

### 🐛 Bug Fixes

* binding on fields ([827782d](https://github.com/cossui-svelte/cossui-svelte/commit/827782dc62eeffb8b8fb95f8a2793f3425c2be7d))
* get around vite cache issue with large icon sets ([b12f83e](https://github.com/cossui-svelte/cossui-svelte/commit/b12f83e2d029840d7c92722724381f3baebae2e9))
* inline $lib/cropper ([ca21e29](https://github.com/cossui-svelte/cossui-svelte/commit/ca21e296e4d7629a9259a929909c02aa11925418))
* inline formsnap ([f838262](https://github.com/cossui-svelte/cossui-svelte/commit/f838262a732e8ed6c44fbfb483622c098881bb9d))
* inline vaul inside the container ([5a7fc85](https://github.com/cossui-svelte/cossui-svelte/commit/5a7fc85ce7b9736902c6b72fa95a510ecdca47d3))
* slider-23 + a typing issue ([c6b67c1](https://github.com/cossui-svelte/cossui-svelte/commit/c6b67c1ab45e732b9abf3857e6316ff6c8acc5b7))

### 🚚 Chores

* deps ([8ff329d](https://github.com/cossui-svelte/cossui-svelte/commit/8ff329d401a1fdca762307d7146d6db5bdcca3e6))
* deps ([1c48074](https://github.com/cossui-svelte/cossui-svelte/commit/1c48074752eba8534166c40d0920b3081cf05db9))
* deps update ([9f7556e](https://github.com/cossui-svelte/cossui-svelte/commit/9f7556ea2569e88b0f01bd20c660fa658b11b72f))
* update pnpm ([b6b4bb3](https://github.com/cossui-svelte/cossui-svelte/commit/b6b4bb32781df54208e06d3c045d3d0e8c35f998))
## [0.9.8](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.7...v0.9.8) (2026-07-14)


### 🐛 Bug Fixes

* 2nd eslint pass ([a937554](https://github.com/cossui-svelte/cossui-svelte/commit/a937554f7654b9c2358f5bf8f48bd398fd840194))
* chart heigth sizing ([da3424c](https://github.com/cossui-svelte/cossui-svelte/commit/da3424cbcc2ffd1fcf4dcfb45eb3f809c9614c85))
* dialog particle ([87dd378](https://github.com/cossui-svelte/cossui-svelte/commit/87dd378cbb2c22ba16d99ddbccc9cdfce3dba7ba))
* first proper eslint pass + tel input fix ([546992e](https://github.com/cossui-svelte/cossui-svelte/commit/546992e43b45e163810a0ffaa4b387460327a797))
* registry generation, layout attributes were missing ([8c8baae](https://github.com/cossui-svelte/cossui-svelte/commit/8c8baae6ed2b1bbb23d3e187fc58425edfeef264))
* tree ([f482ce9](https://github.com/cossui-svelte/cossui-svelte/commit/f482ce995465886af0824fc9d457448d227c3f86))


### 🚚 Chores

* add eslint for *.svelte files only ([6bf9782](https://github.com/cossui-svelte/cossui-svelte/commit/6bf9782cd51b5385072dcabfddbd29c0976478ae))
* code formatting ([acecbdb](https://github.com/cossui-svelte/cossui-svelte/commit/acecbdb701ecbd7801441eebc604f3c3c26bac1a))
* knip config update ([e94a462](https://github.com/cossui-svelte/cossui-svelte/commit/e94a462ce9c817b2675d7c7c95a2903d459ed62e))

## [0.9.7](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.6...v0.9.7) (2026-07-11)


### ✨ Features

* tree ([06e5d9c](https://github.com/cossui-svelte/cossui-svelte/commit/06e5d9ca1f8eba99d2a514a41a23d8ba213c183e))


### 🚚 Chores

* cosmetics ([bee8e49](https://github.com/cossui-svelte/cossui-svelte/commit/bee8e49956548d3a3f63092a6af163d4b6ace1b8))

## [0.9.6](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.5...v0.9.6) (2026-07-10)


### ✨ Features

* add the version in the footer ([76ba407](https://github.com/cossui-svelte/cossui-svelte/commit/76ba407a328fc049489500099b953a81e16240cc))
* chart component; taken from shadcn-svelte. ty ([3f71071](https://github.com/cossui-svelte/cossui-svelte/commit/3f710714473d8b0906824d0111d35762f61f8575))


### 🐛 Bug Fixes

* chart is completed ([c7cc2fd](https://github.com/cossui-svelte/cossui-svelte/commit/c7cc2fd5e103ab5548009c0afea27b6528e13141))
* default autocomplete to off ([08251d9](https://github.com/cossui-svelte/cossui-svelte/commit/08251d91308e73d2092b6bc17a6bcc2c69141848))
* p-toggle-group default value ([8eee74c](https://github.com/cossui-svelte/cossui-svelte/commit/8eee74c36fe47c94a757227e13917bcc61ce4073))
* radio-group-6 ([e0959fc](https://github.com/cossui-svelte/cossui-svelte/commit/e0959fc3e0aa6fa0a90047e4acf46b08b20cd078))


### 📝 Documentation

* bugs update ([aa586f5](https://github.com/cossui-svelte/cossui-svelte/commit/aa586f5cfbd9c61a664d6126713092bcedfdb521))
* update bugs status ([0d04c1a](https://github.com/cossui-svelte/cossui-svelte/commit/0d04c1a3ad54accffdbcd4ac202b3f27a2254a06))


### 🚚 Chores

* deps + relax formatting policy ([fb6eb49](https://github.com/cossui-svelte/cossui-svelte/commit/fb6eb491ba4e2d74dc7cdf1005dbff444116380c))

## [0.9.5](https://github.com/cossui-svelte/cossui-svelte/compare/v0.9.4...v0.9.5) (2026-07-09)


### 🐛 Bug Fixes

* command scroll area was missing ([6b6cd69](https://github.com/cossui-svelte/cossui-svelte/commit/6b6cd69501891aadbcf5beae2401ffad57950839))
* fixing toast button particules ([2ab291f](https://github.com/cossui-svelte/cossui-svelte/commit/2ab291ff0ef174720b921050fb85e08944d49bde))
* new/updated particules from upstream ([22846fc](https://github.com/cossui-svelte/cossui-svelte/commit/22846fce4b2781679a421396e7d6e5900c35d20b))
* partial command fix ([aa6bcf7](https://github.com/cossui-svelte/cossui-svelte/commit/aa6bcf7a669ee85932e964797c1d06ea0094efc6))
* skeleton particles ([477245a](https://github.com/cossui-svelte/cossui-svelte/commit/477245a7f61fe890ca13fba65207ee6ce5d19fda))
* svelte-check ([cbfbbe8](https://github.com/cossui-svelte/cossui-svelte/commit/cbfbbe884d5f8a87ca9f150befe1a39ce705ff1b))


### 🚚 Chores

* deps ([0a614e0](https://github.com/cossui-svelte/cossui-svelte/commit/0a614e0aa76044e89f4914c300c43ce278674dc9))
* pnpm lock and versionrc ([8222103](https://github.com/cossui-svelte/cossui-svelte/commit/8222103e1c6e5d193cf60079dc1754c0a427d217))

## 0.9.4 (2026-07-09)


### ✨ Features

* add credit card particles ([b144ce4](https://github.com/cossui-svelte/cossui-svelte/commit/b144ce4d11c879aceb3fb4b957ed72dd2709ac63))
* add the cropper component ([47bb310](https://github.com/cossui-svelte/cossui-svelte/commit/47bb310d011e8e9c0db523c4cf2f1edd7ee961fb))
* cropper component ([c7de4e2](https://github.com/cossui-svelte/cossui-svelte/commit/c7de4e2f89717c6507ed61dcc09f676c42954e08))


### 🐛 Bug Fixes

* a bunch of particules ([871846a](https://github.com/cossui-svelte/cossui-svelte/commit/871846ad4bf8638342863e913d3aefc5f4a71622))
* aria-label was positioned on the wrong Select component ([c5e07b1](https://github.com/cossui-svelte/cossui-svelte/commit/c5e07b110f47e37ee75249e4f9db9c04b154c902))
* bring the cropper examples, will need to be translated ([7e37d3a](https://github.com/cossui-svelte/cossui-svelte/commit/7e37d3a1a4060f90fe2896966a74f42135151107))
* button ref binding ([966b83e](https://github.com/cossui-svelte/cossui-svelte/commit/966b83e68a61cdb90b2ced1d3dab0dbbb19c3386))
* calendar uses "mode", not "type" ([beb999e](https://github.com/cossui-svelte/cossui-svelte/commit/beb999ecbc89194316dadf605e5bbdcd92cea040))
* cloudflare headers and remove unused jpg ([1f69b3d](https://github.com/cossui-svelte/cossui-svelte/commit/1f69b3dca5c49a2f5ff1b0800cc2a4ef8a7a2947))
* combobox double value on chip selection ([7edf1d2](https://github.com/cossui-svelte/cossui-svelte/commit/7edf1d2dac96621cb72eaf3c81a269f940a600c0))
* context-menu bindings ([ede8240](https://github.com/cossui-svelte/cossui-svelte/commit/ede8240b87266b4bf3adbc3e8517b5691c864d92))
* cropper is done ([ee028cb](https://github.com/cossui-svelte/cossui-svelte/commit/ee028cba8c495923da0aaf46cbafd9c823dc90f0))
* cropper particule width + code cleanup ([0cbf29e](https://github.com/cossui-svelte/cossui-svelte/commit/0cbf29eb1b03ee9feb45089c996fbdf13292fcda))
* cropper particules and cropper implementation ([eb5ae6e](https://github.com/cossui-svelte/cossui-svelte/commit/eb5ae6e5ab9477900b7dafdbf0b3fe8411192c58))
* fonts ([ffa3c3b](https://github.com/cossui-svelte/cossui-svelte/commit/ffa3c3b6e07ff0d462f9f066c8d8b992fe82cb32))
* fonts take 2 ([3b555ac](https://github.com/cossui-svelte/cossui-svelte/commit/3b555ac3cf341e5ca356ca0dec5e0e58e9e9fe9a))
* forgot a <Form> in this particule ([4690d7b](https://github.com/cossui-svelte/cossui-svelte/commit/4690d7b43f84d4b3a92bb11b7bc1ee55a022d76d))
* group variants ([9ff262f](https://github.com/cossui-svelte/cossui-svelte/commit/9ff262f4f845c2602d2fd3a08290e58e3591ff82))
* light styling issue on the particule combobox ([504663b](https://github.com/cossui-svelte/cossui-svelte/commit/504663ba5c20ce182ed08dc0fce5cc341d2b46c0))
* lots of issues ([04b4884](https://github.com/cossui-svelte/cossui-svelte/commit/04b4884abf09f3c4d8e2a29e3f7e862c8545e904))
* many many compilation warnings and types issues ([fa58ca8](https://github.com/cossui-svelte/cossui-svelte/commit/fa58ca80f2f8b7f7281040128eabede260bb8e2f))
* move cropper sample images locally ([d16b230](https://github.com/cossui-svelte/cossui-svelte/commit/d16b230b9775e54f36804865ddc42f909d0d9073))
* not type="multiple|single" cossui uses "multiple" ([2af60ac](https://github.com/cossui-svelte/cossui-svelte/commit/2af60acc2b4d6c190ed63bc2aefafd9e4e163adc))
* number-field default gap ([2c9292f](https://github.com/cossui-svelte/cossui-svelte/commit/2c9292f9c733fa6c572a3a9553b654a687a34123))
* proper form initialization ([8db18f3](https://github.com/cossui-svelte/cossui-svelte/commit/8db18f3c817ce569ae128186c5f0d97e142a5527))
* slider thumb behavior ([2cb60fe](https://github.com/cossui-svelte/cossui-svelte/commit/2cb60fe2b074585fea00f6cb3aa1f70e94d95154))
* there are indeed layout elements in the registry! got it ([d61807a](https://github.com/cossui-svelte/cossui-svelte/commit/d61807a40646a4cedb93bdcaaac56f7db4beea4e))
* typing of sidebar tabl-caption frame-footer & inputgroup-button ([6cf7dac](https://github.com/cossui-svelte/cossui-svelte/commit/6cf7dac14e3920910c6473117d84a761488f6463))


### 📝 Documentation

* bUG updates ([e4132c0](https://github.com/cossui-svelte/cossui-svelte/commit/e4132c0b590624f7593c0a66788c4ec08c4b89d5))
* update readme ([b7f21b3](https://github.com/cossui-svelte/cossui-svelte/commit/b7f21b3f3885381c3e76b6c993559a61c272d461))


### 🚚 Chores

* deps ([65289f8](https://github.com/cossui-svelte/cossui-svelte/commit/65289f83f87f166a7dfbb88cce2795c793a39210))
* deps \& compiler settings ([bd17803](https://github.com/cossui-svelte/cossui-svelte/commit/bd17803b9efa03cfda7fe76dcac800c552ece4ab))
* revert to ts 6 ([565213a](https://github.com/cossui-svelte/cossui-svelte/commit/565213a53a8f478c82e87020fff0d120d51478cf))
* the party is over: enforce commitlint ([3b293f8](https://github.com/cossui-svelte/cossui-svelte/commit/3b293f88eec3264eeef8e7a026f750b0f92a4c04))


### ⏪️ Reverts

* Revert "delete demos" ([da0765c](https://github.com/cossui-svelte/cossui-svelte/commit/da0765c65a8be40f1e01d4e8c9434e65c510e0fc))
* Revert "code reorg and cleanup" ([817c1d8](https://github.com/cossui-svelte/cossui-svelte/commit/817c1d8778d92f233e3e19a5474aa8f5d31daba5))
* Revert "remove old files" ([f18df89](https://github.com/cossui-svelte/cossui-svelte/commit/f18df89d51c4964e1b56ed8ab17f0bf0c8481d55))
* Revert "update pnpm" ([b574aa2](https://github.com/cossui-svelte/cossui-svelte/commit/b574aa259832ec0e4eec39a8d9cc19a928e1b678))
* Revert "formatting and more" ([292be39](https://github.com/cossui-svelte/cossui-svelte/commit/292be39650b8a578180afcb262ac6d780c249b7d))
