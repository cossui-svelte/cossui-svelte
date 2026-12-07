
TODO:
* Publish cossui-svelte on r/sideprojects, https://www.myvibebook.com/, echojs, hacker news, linkedin, https://svelter.me/
* implement rich-editor and split-pane
* Drawer RTL: the default swipe direction is read only once, when `Drawer` is created. If the app changes `DirectionProvider` direction at runtime, an existing side drawer keeps the old swipe direction until it is created again. The CSS (`rtl:` classes) follows the DOM `dir` at once, so swipe and animation can disagree. Cause: `getDirection()` from `@shardsui/svelte/direction-provider` returns a plain value and can only be called during component setup (`src/lib/components/ui/drawer/drawer.svelte`). Upstream's `useDirection()` is reactive. Possible fix: `@shardsui/svelte` exposes a reactive direction getter. Workaround: pass `swipeDirection` to `Drawer`, or re-create it with `{#key direction}`.

* DONE: Firefox - p-map-* don't show round corners
* DONE: add pointer to design/component library from the readme
* DONE: Build the cossui-svelte skill, deploy similar to https://www.skills.sh/cosscom/coss/coss
* DONE: review navigation category: it's a particle-only category with no component behind it.
* DONE: Docs
* DONE: range-calendar should not exist as a category
* DONE: Segmented control is missing - https://coss.com/ui/particles?tags=segmented%20control
* DONE: Topbar should bringback the search documentation
* DONE: Mobile layout needs a rework
* DONE: I don't like the file-upload visuals
* DONE: Topbar should default select the button for the matching page
* DONE: Bring origin tables 12-20, + 9-11
* DONE: on Mobile, we need a menu to browse the pages
* DONE: Add origin input-29
* DONE - Drawer nested, do not stack properly on top of each others, the position is off
* DONE tooltip css style is off - shadows
* DONE some sliders are broken
* DONE Border style is off - p-input-147  phone input
* DONE: migrate maplibre-gl 5->6 https://maplibre.org/maplibre-gl-js/docs/guides/v5-to-v6-migration-guide/
* DONE p-group-14 css bug
* DONE p-select-13 bugs, no entries in the select list
* DONE p-tree-4 carret visual overlap
* DONE Form Controls need to be rethought - first then should apply to complex elements such as sliders and number fields, second the must handle defaultValue
* DONE add the bundle version in the footer
* DONE Issue with particule generation script, the meta.class is not copied over
* DONE global.css seems off from the original code base
* DONE bring these INPUT particules  https://github.com/max-got/originui-svelte/pull/74/changes#diff-6fba7ce7af673abb0664807b5dd0eedd11491641888296d9a0ee99d431c779b7
* DONE Not a bug, Table - the outer table border should be darker
* DONE toast-12 13 have bugs
* DONE p-radio-group-6 bugs
* DONE Breadcrumb - ... is aligned, but it takes a hack
* DONE p-checkbox-group 3/4/5 create a recursive rendering issue
* DONE tooltips
* DONE GROUP bug with menu '...'
* DONE PROGRESS with a simple value - does not work
* DONE combobox multiple - when typing manually and there is a match, the matched content should disapear from the combo input
* DONE p-toogle-8 has an issue
* DONE OTPField needs a size attribute
* DONE p-combobox-9 - duplication of content on compobox
* DONE p-group-2 fails
* DONE p-group-14 css issue
* DONE p-group-22
* DONE p-timeline-8
* DONE Search all particle Lable - many of the form validations are failing, fix them
* DONE combobox with long popup won't scroll
* DONE Not a real bug - combobox-list.svelte is using a DIV rather than the scrollarea. fix it, it is commit f99d67ca16adad03890bb7126cf26f4041e676d4
* DONE p-group-23 is nor working, combobox+input filter
* DONE Drawer with style inset, shows a white bar (css issue)
* DONE Collapsible animation
* DONE MENU bug
* DONE - Drawer & Dialog-alert
* DONE - All popups, drawers and alerts are broken
* DONE - TOOLTIPS - no animations
* DONE - METER - this is not a bug.. but the ends should be round
* DONE - toplevel padding
* DONE ACCORDIONS - no animations, custom + still show an anchor
