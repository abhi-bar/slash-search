# Slash Search (`/`) DOM Activator

A lightweight JavaScript utility that enables keyboard-driven search activation on any webpage.  
Press `/` to automatically focus the most relevant search input or search button, even across nested DOM and Shadow DOM trees.

## Features

- Detects search-related elements using keywords (`search`, `find`)
- Triggered via `/` key (similar to GitHub and Notion behavior)
- Deep DOM traversal with Shadow DOM support
- Activates:
  - Search input fields (focus with caret ready)
  - Search buttons (click simulation)
- Ignores execution when the user is already typing in a form field
- Fully resets after every `/` key press

## What It Detects

Search intent is inferred from the following attributes:
- `class`
- `id`
- `placeholder`
- `name`
- `title`

Matched keywords (case-insensitive):
- search, find



## How It Works

1. User presses `/`
2. Script checks whether the active context is a form element
3. Candidate elements are collected
4. The DOM is traversed to locate a valid search input or button
5. The first valid match is activated
6. Traversal stops immediately after activation

Each `/` key press starts a new search session.

## Supported Elements

- `<input type="search">`
- Generic `<input>` elements with search-related attributes
- `<button>` elements or nodes with `role="button"`
- Shadow DOM-based components

## Usage

Include the script in your page:

```html
<script src="slash-search.js"></script>
