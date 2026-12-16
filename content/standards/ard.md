---
name: ARD
full_name: Agentic Resource Discovery
job: find
order: 1
status: early
status_note: 'v0.91 "Proposal" (Aug 26, 2026); small real use'
tagline: tool search
phrase: Search for agent tools across the web
analogy: A search engine for agent tools.
looks_like: /.well-known/ai-catalog.json
when_to_use: When you offer APIs, MCP servers or agents and want agent search registries to find them.
backers: Google-led authors (Google, Hugging Face, R.V. Guha)
reality_check: Early. [Hugging Face runs a public registry](https://huggingface.co/blog/agentic-resource-discovery-launch) and publishes a catalog at both [`ard.json`](https://huggingface.co/.well-known/ard.json) and [`ai-catalog.json`](https://huggingface.co/.well-known/ai-catalog.json). According to [a measurement of 2,837 sites on November 4, 2026](https://github.com/ards-project/ard-spec/pull/125#issuecomment-7720245993), 29 served a catalog at `ard.json` and 15 more only at `ai-catalog.json`, among them GitHub and Notion.
links:
  - label: Specification (v0.91)
    url: https://agenticresourcediscovery.org/spec/
  - label: Google's announcement
    url: https://developers.googleblog.com/announcing-the-agentic-resource-discovery-specification/
  - label: Hugging Face registry launch
    url: https://huggingface.co/blog/agentic-resource-discovery-launch
related:
  - id: ai-catalog
    note: Since December 2026 every ARD entry is an ai-catalog entry, and ARD reads its file at `ai-catalog.json` too. Serve the same file at both addresses.
last_verified: "2026-12-16"
spec_sources:
  - kind: git-path
    repo: ards-project/ard-spec
    path: spec
    pin: "a118f799770b318760682889adf2f45d0ac154f6"
---

## How it works

Today an AI assistant can only use the tools someone wired into it beforehand, like a phone that only runs its pre-installed apps. ARD flips that. A website publishes a small file at `/.well-known/ai-catalog.json` (".well-known" is just the web's agreed folder for files like this, the same idea as robots.txt) listing what it offers: an MCP server, an agent other agents can talk to, an API, a skill. Sites that already publish it at `/.well-known/ard.json`, the address earlier versions of ARD named, keep working: agents must check both.

Separate "registries" collect these files and answer plain-language searches. Say your travel agent needs a live-weather tool it has never heard of: it asks a registry, gets a ranked list, checks who published each tool, and connects. A high ranking doesn't mean a tool is trustworthy; the spec keeps relevance and trust separate. Entries can include sample questions a real user would ask, which makes search work better.

## Who's behind it

[Google announced ARD](https://developers.googleblog.com/announcing-the-agentic-resource-discovery-specification/) on June 17, 2026. The [current version is v0.91](https://agenticresourcediscovery.org/spec/), a "Proposal" dated August 26, 2026, from authors at Google and Hugging Face plus R.V. Guha (who helped create RSS and Schema.org).

Until December 2026 ARD told agents to look for `ard.json` first and called the `ai-catalog.json` address its predecessor. At a meeting on July 9, 2026 the two groups had agreed to keep them [loosely linked, at least for now](https://github.com/ards-project/ard-spec/blob/main/adr/0010-ard-and-ai-catalog-loose-coupling.md): ai-catalog the *publishing* format and ARD the *discovery* format. In December 2026 they went further: [every ARD entry is now an ai-catalog entry](https://github.com/ards-project/ard-spec/blob/main/adr/0015-ard-entry-is-a-catalog-entry.md), agreed at a working meeting on December 14, and [ARD's file is an ai-catalog file](https://github.com/ards-project/ard-spec/blob/main/adr/0016-well-known-document-is-a-catalog-document.md). Agents must now check both addresses, and a site publishing for the first time should use `ai-catalog.json`. The spec already says this, though both decisions are still marked "Proposed" in the ARD repository. The advice on the address changed twice in 2026, so tutorials show both.
