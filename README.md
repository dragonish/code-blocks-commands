# Code Blocks commands

**English** | [简体中文](./README-zh_CN.md) | [繁體中文](./README-zh_TW.md)

## Introduction

This is a plugin for [Obsidian](https://obsidian.md). Provide commands to insert code blocks with markup, and support triggering commands with backticks.

## Features

### Triggering commands with backticks

You can trigger the markup selection menu by using backticks:

![trigger-suggestions](./images/trigger-suggestions.gif)

### Insert code blocks with markup

You can insert code blocks with markup using the command:

![list-languages](./images/list-languages.gif)

### Other features

- The plugin will sort the markup list based on usage habits. Each markup's usage weight halves every 30 days without being used, so recently used markups are suggested first.
- Optionally show suggestions that start with the search term before other matches, ignoring their usage weight. Enabled via "Prefer prefix matches" in the plugin settings; disabled by default.
- Allow custom syntax highlighting markups. For each language:
  - Markup: **Required**, the markup of the language.
  - Language name: Optional, the name of the language.
  - Markup title: Optional, for markup that is not derived from the language name, a related title can be provided for easy retrieval.
  - Show in after-space suggestions: Optional, allows this markup to appear in the markup selection menu triggered after a space to the right of the backticks. Only takes effect when "Allow triggering the markup selection menu at empty spaces" is enabled in the plugin settings.
- Optionally show an icon label next to aliases and custom languages in the language list. Enabled via "Show language labels" in the plugin settings; disabled by default.
- Optionally include the parameters of the [Codeblock Customizer](https://github.com/mugiwara85/CodeblockCustomizer) plugin in the markup list. Enable it in the plugin settings if you have that plugin installed.
- Optionally store usage records in `usage.json` inside the plugin folder instead of `data.json`, so sync tools can exclude usage records on their own. Enable "Store usage records separately" in the plugin settings; it is disabled by default. Disabling moves the records back to `data.json` and deletes the file.

## Credits

- [PrismJS/prism](https://github.com/PrismJS/prism)

## License

[MIT](/LICENSE) license
