# me2

Personal website of Muhammad Rayhan Hamada Budiman. Single-context personal site with a donation page presenting the owner's support channels, a tools page listing the development tools the owner uses, a projects page listing the owner's projects, each with its own themed page on this site, and an installer for omp.

## Language

### Donation

**Donation Channel**: A way for a supporter to send money to the owner. Every channel is exactly one of three kinds, told apart by where the payment happens.

**Link Channel**: A donation channel that hands the supporter off to a page hosted by someone else (e.g. Ko-fi, GitHub Sponsors). The supporter leaves the site to pay. _Avoid_: button, provider

**Embedded Channel**: A donation channel that shows a third party's payment widget inside the site. The supporter pays without leaving. _Avoid_: embed, iframe, widget

**Address Channel**: A donation channel that is an on-chain wallet address (BTC, ETH, SOL). The supporter copies the address and pays from their own wallet. _Avoid_: wallet, crypto option

### Tools

**Tool**: A development tool the owner uses, presented with a name, a short description, and one Tool Link. _Avoid_: app, utility, stack item

**Tool Category**: A named group of tools that belong together. Every tool belongs to exactly one category. _Avoid_: tag, group, section

**Tool Link**: The one destination a tool is presented with. Every tool link is exactly one of two kinds, told apart by where it points — a tool that exists in many places still has exactly one. _Avoid_: url, href

**Repository Link**: A tool link that points at the tool's source repository, where its code lives. _Avoid_: GitHub link, source link

**Page Link**: A tool link that points at the tool's own page — its homepage, documentation, or profile. _Avoid_: site, website

### Projects

**Project**: Shipped work the owner authored end to end, listed by name on the projects page. Every project has its own page on this site and exactly one Public Destination. _Avoid_: work, portfolio piece, case study

**Public Destination**: The one public place a project can be seen, and it has to be live today — a site, an app listing, or a product page. It is rarely the owner's own: client work points at the client's site, employer work at the employer's product. A project with no live destination is not listed. _Avoid_: url, link, homepage

**Project Page**: A project's own page on this site, presenting that project's description, brand and design material, themed in the project's accent colour and wordmark. _Avoid_: detail page, case study

**Project Theme**: The accent colour and monogram that theme a project page, so each project reads as its own brand. _Avoid_: skin, style, palette

### Installer

**Installer**: The script this site publishes so a Debian machine can install omp in one command. omp itself lives elsewhere; the site only serves the script. _Avoid_: install page, download, bootstrap
