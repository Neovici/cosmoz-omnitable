---
'@neovici/cosmoz-omnitable': patch
---

Load styles as one adopted stylesheet per component instead of injecting a `<style>` copy through every instance's template, so each mounted instance no longer re-parses the CSS.
