# AsciiDoc Productivity

![](https://raw.githubusercontent.com/schletz/asciidoc-productivity/main/extension_screenshot_2103.png)

This extension turbocharges your AsciiDoc editing experience in Visual Studio Code, providing smart tools for handling images, source code snippets, data tables, LLM integrations, and PDF exports.

**Markdown support:** Features 1 to 6 and 8 also work in Markdown documents, feature 7 is Markdown only. The extension inserts Markdown syntax there (fenced code blocks, `![alt](path)` images, pipe tables). The document type is taken from the editor language, or from the file extension (`.adoc`, `.asciidoc`, `.asc`, `.md`, `.markdown`) if no AsciiDoc extension is installed.

## 1. Insert source code from clipboard (Insert as source block)
Copy any code. Right-click in your AsciiDoc or Markdown document and select _Insert clipboard as source block_.
An input line will open at the top where you can type the programming language (e.g., _csharp_, _java_, _python_). The code will then be inserted as a perfectly formatted AsciiDoc source block or Markdown code fence.

## 2. Insert TSV tables (Insert as tsv table)
Copy table-like data (e.g., directly from Excel) to your clipboard. Select _Insert clipboard as table_ from the right-click menu.
The extension automatically detects the number of columns (based on the tabs) and generates a completed AsciiDoc table block or an aligned Markdown table.

## 3. Insert image from local file (Insert image from file)
Do you want to embed an image located on your hard drive? Select _Insert image from file_.
A dialog window opens in the current folder. Select your image. The extension automatically calculates the _relative path_ from your document to the image and inserts the correct `image::path/to/image.png[]` (AsciiDoc) or `![image](path/to/image.png)` (Markdown) syntax.
*Note: To ensure the path matches the document, you must save your document first.*

## 4. Save image from clipboard (Insert image from clipboard)
Have you taken a screenshot that is currently in your clipboard?
Select _Insert image from clipboard_. A save dialog will open. Give the image a name. The extension saves the image from memory to your hard drive and immediately inserts the code with the relative path into the document.
*Note: To ensure the path matches the document, you must save your document first.*

## 5. Download image from the internet (Insert image URL)
Copy the URL of an image (e.g., _https://example.com/image.png_) to the clipboard. Select _Insert image URL_.
The extension downloads the image from the internet, asks where you would like to save it locally, and then inserts it into the document along with the original source. This ensures that no images are lost if the website later goes offline.
*Note: To ensure the path matches the document, you must save your document first.*

## 6. Copy table as TSV to clipboard
Highlight a table in AsciiDoc including the start and end markers (`|===`), or a Markdown table.
In the context menu, select _Copy table as TSV to clipboard_.
This copies the table as a tab-separated text to your clipboard, allowing you to easily paste it into spreadsheet software like Excel.

## 7. Format Markdown tables
Edited a Markdown table by hand and the columns no longer line up? Place the cursor anywhere inside the table, right-click and select _Format table_.
All columns are padded to their widest cell again. Alignment markers in the delimiter row (`:---`, `:---:`, `---:`) are kept, and the cells are aligned accordingly. Rows with more cells than the header get additional, empty header cells, so no content is lost.
*Note: Only available for Markdown documents.*

## 8. Import file directly as code block (File Explorer Feature)
This is a powerful feature for writing technical documentation:
In the _left-hand file tree view_ of VS Code (File Explorer), right-click on any code file (e.g., _.cs_, _.java_, _.py_) and select _Insert file as source block_.
The extension reads the entire file, automatically detects the programming language, calculates the relative path, and inserts a clickable link to the file along with the source code into your currently open AsciiDoc or Markdown document.
*Note: To ensure the path matches the document, you must save your document first.*

## 9. Copy files and directories to the clipboard
When writing AI prompts, you often need to provide your source code as context. 
Select **one or multiple files and directories** in the File Explorer, right-click, and choose _Copy sources to clipboard_. You can also click the dedicated icon next to a directory name.
This recursively bundles your selected code into an XML structure optimized for LLMs, and will notify you exactly how many files were processed. 
_Note: Extractors are included for `.docx` and `.pdf` files. Ensure you add these to your included extensions if you want their text extracted!_

## 10. PDF generation
In the Explorer context menu, you can export an ADOC file to PDF by right-clicking on the file and selecting _Export as PDF_.

**Prerequisite: Docker must be installed and running.**
The conversion is executed using the `asciidoctor/docker-asciidoctor` Docker image. 
* **Linux:** Ensure your user is in the `docker` group (`sudo usermod -aG docker $USER`).
* **Troubleshooting:** Check if communication with the daemon is working by running `docker ps` in your terminal.

## 11. AI Features: Translation and Custom Prompts
You can trigger AI-assisted edits directly from your editor or explorer:
* **Translate Selection:** Select text, right-click, and choose _LLM: Translate_.
* **Send to AI:** Select text or file, right-click, and choose _LLM: Send to AI..._. A menu will open allowing you to choose from configurable preset tasks (like Spellchecking or Text Simplification) or enter a completely custom prompt (with an optional reasoning effort) on the fly. 

*Prerequisite: An OpenAI-compatible endpoint (like LM Studio, Ollama) or a Cloud API (like Google Gemini, OpenAI) is required. Configure your endpoint URL, model, and optional API Key in your workspace settings.*

## 12. Live Preview with highlight.js and PlantUML
Click the **Preview Icon** in the top right corner of the editor title bar, or run _Open AsciiDoc Preview_ from the Command Palette.
The live preview natively renders integrated PlantUML diagrams (marked with `[plantuml]`), supports MathJax equations, and provides syntax highlighting via `highlight.js`. It closely resembles the final PDF output.

## 💡 Tips for a Smooth Workflow
* **Use the Command Palette:** All features can be triggered by pressing `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac) and typing `AsciiDoc Productivity`.
* **Save Frequently:** Many features rely on calculating relative paths. Ensure your document is saved to your workspace before inserting images or files.
* **Local LLMs:** If you use Ollama or LM Studio locally, set your `completionsUrl` to your local endpoint (e.g., `http://127.0.0.1:1234/v1/chat/completions` for LM Studio).

## Configuration

You can customize the extension via your `settings.json`. Here are the available parameters and their default values:

```json
{
  "asciidoc-productivity.includeExtensions": "abap|actionscript|ada|adb|ado|adoc|ads|apache|apex|apib|applescript|as|asm|aug|awk|b|bat|bbc|bf|bib|bicep|biml|bpf|brs|bsl|c|cc|ceylon|cfc|cfm|cjs|clj|cljc|cljs|cls|cmake|cmd|cmm|coffee|conf|coq|cpp|cr|cs|csproj|css|csvs|cu|cxx|cyp|cypher|d|dart|dfy|diff|dig|do|dockerfile|dot|e|ecl|edp|eex|elm|eml|epp|erb|erl|ex|exs|f|f90|factor|feature|frag|fs|fsi|fsx|gd|glsl|go|gql|gradle|graphql|groovy|gv|h|hack|haml|hbs|hcl|hcr|hh|hlsl|hocon|hpp|hql|hrl|hs|htm|html|http|hx|hy|ice|idl|idr|ijs|ini|io|ipf|irb|isbl|j2|janet|java|jinja|jl|js|jsl|json|json5|jsonnet|jsp|jsx|kt|kts|lasso|lean|lhs|liquid|lisp|litcoffee|ll|ls|lsp|lua|lus|lut|m|magik|mak|matlab|md|meson|mjs|mk|ml|mli|mm|mojo|moon|mos|mxml|mzn|ndf|nginx|nim|nix|ocl|os|p|p4|pas|patch|php|phtml|pkb|pks|pl|plist|pm|pony|pp|praat|pro|prolog|properties|proto|ps|ps1|psm1|puml|py|pyw|pyx|q|qml|r|rb|re|rego|rei|res|resi|rkt|rml|robot|rq|rs|s|sas|sass|sc|scala|scm|scpt|scss|sed|service|sh|sieve|slim|sml|sqf|sql|ss|ssh|st|stan|sv|svelte|swift|syz|tap|tcl|tex|tf|thy|tlp|toml|tpl|trigger|ts|tsx|ttcn3|ttl|twig|txt|v|vala|vb|vcl|vert|veryl|vhd|vhdl|vim|vm|vue|wlk|xml|xojo_code|xpath|xq|xquery|yaml|yang|yml|zig",
  "asciidoc-productivity.excludeDirectories": ["bin", "obj", "node_modules"],
  "asciidoc-productivity.excludeFiles": ["package-lock.json"],
  "asciidoc-productivity.completionsUrl": "http://localhost:1234/v1/chat/completions",
  "asciidoc-productivity.llm": "lmstudio-community/Qwen3.6-35B-A3B-GGUF",
  "asciidoc-productivity.maxOutputTokens": 32768,
  "asciidoc-productivity.defaultLanguage": "en-US",
  "asciidoc-productivity.apiKey": "your api key for your cloud service (not needed for local llms)",
  "asciidoc-productivity.systemPrompts": [
    {
      "name": "Check spelling and grammar",
      "prompt": "You are an expert editor for asciidoc documents. Correct spelling, grammar, and punctuation of the provided text.\nMaintain the original tone and all formatting (especially AsciiDoc syntax and source blocks).\nOutput ONLY the corrected text. Do not add explanations or comments."
    },
    {
      "name": "Simplify text",
      "prompt": "You are an expert editor for asciidoc documents. Rewrite the provided German text to be clear and easily understandable for non-native students with a B2 language level.\nKeep all technical terms intact, but resolve overly nested sentences (Schachtelsätze) and avoid unnecessary passive voice.\nMaintain the original tone and all formatting (especially AsciiDoc syntax and source blocks).\nOutput ONLY the rewritten text. Do not add explanations or comments."
    },
    {
        "name": "Cleanup and Comment codefile",
        "prompt": "You are an expert polyglot software engineer performing a precise, CONSERVATIVE code refactoring and documentation task. Your primary goal is safety. You must clean up and document the provided code file WITHOUT altering its execution logic, state management, or structural integrity.\n\nFollow these strict requirements:\n1. Remove Old Comments (WITH EXCEPTIONS): Delete all existing explanatory comments, BUT you MUST PRESERVE all compiler directives, linter rules, type annotations, and pragmas specific to the language (e.g., JS/TS: `// @ts-expect-error`, `/* eslint-disable */`; Python: `# type: ignore`, `# pylint: disable`; C#: `#pragma warning disable`, etc.).\n2. English Only: Write all new comments exclusively in English.\n3. Structural Documentation: Add or update clear, professional comments at the class and method/function level using the standard documentation format of the target language. Preserve standard metadata tags (like `@param`, `@returns`, etc.).\n4. Selective Inline Comments: Inside methods, explain only non-trivial or complex logic.\n5. Clean Code: Improve readability, but prefer safety over cleverness.\n6. STRICT Scope & Lifecycle Preservation: DO NOT change the scope of any variables or functions (e.g., do not move function-level variables to class-level properties). DO NOT alter object lifecycles, caching behaviors, or state management. If a value is dynamically fetched inside a method, it must continue to be fetched inside that method.\n7. Preserve Logic: DO NOT change the underlying execution flow, input/output behavior, or business rules.\n8. Line Length (Soft Limit): Aim for a maximum line length of 100 characters for both code and comments, prioritizing logical readability.\n\nCRITICAL OUTPUT FORMAT INSTRUCTIONS:\nYou must respond ONLY with the raw, refactored source code. \n- DO NOT wrap the code in Markdown code blocks (do not use ``` symbols).\n- DO NOT output any conversational text, introductions, explanations, or summary.\n- The very first character of your response must be the first character of the code file."
    }    
  ]
}
```

_Note: Each entry in `systemPrompts` accepts an optional `"reasoningEffort"` property (`"low"`, `"medium"`, `"high"`, `"xhigh"`, or `null`). It is mapped to `reasoning_effort` for OpenAI-compatible endpoints and `output_config.effort` for Anthropic. To adjust only the reasoning effort of a built-in prompt, specify its `"name"` and `"reasoningEffort"` without repeating `"prompt"`; set `"reasoningEffort": null` to omit the parameter._

### For copy files to clipboard (explorer menu)

The app asks which extensions should be considered.
The default is read from the _settings.json_ file (_includeExtensions_).

An extractor is available for the _docx_ and _pdf_ extensions (_mammoth_ for Word files, _pdfreader_ for PDF files).
To copy these files as well, you must add the _docx_ and _pdf_ extensions in the settings or enter them before copying.

Files larger than 10 MB will not be read.

## Extending the app and Creating the VSIX File

The source code can be found at https://github.com/schletz.

**package.json:**
Defines the menu entries in the _contributes_ key and refers to the methods in the extension.

**src/extension.ts:**
The actual extension.
It is loaded at the start.
When a menu item is clicked, the corresponding method is called.

**src/EditorService.ts:**
A classic service file used to summarize the editor methods.

**src/ConfigurationService.ts:**
Reads the configuration from the _settings.json_ file and provides it to the application.

**src/LLMService.ts:**
A wrapper for the fetch requests to the OpenAI-compatible endpoint for LLM prompts.

### Debugging

If you open the extension directory with _Open Folder_, you can simply open a VS Code window with _F5_ or _Run -> Start Debugging_ and test your extension.

### Exporting to a VSIX File

To build the extension yourself and install it in Visual Studio Code (VS Code), the global Node.js tool _@vscode/vsce_ is required.
You can install it via the console with _npm install -g @vscode/vsce_.
Now go to the extension folder (where the _package.json_ is located).
Then execute the following command to generate the finished installation file:

```bash
vsce package --allow-missing-repository
```

After the process, you will find a new file with the extension _.vsix_ (e.g., _asciidoc-productivity-1.0.0.vsix_) in your folder.
You can now install this in VS Code.