# STAAD.Pro Load Combination Generator

A dynamic web-based utility for structural engineers to generate `LOAD COMB` command strings for **STAAD.Pro**. This tool automates the mapping between load case IDs and their respective factors, reducing manual entry errors in the STAAD Editor.

## 🚀 Key Features

- **ID Mapping:** Associate each load case name (e.g., Dead, Live, Wind) with its specific STAAD `Primary Load Case` number.
- **Smart Formatting:** Automatically generates a descriptive title line and the technical command line required by the solver.
- **Dynamic Table Management:**
  - Insert rows anywhere with automatic re-numbering of subsequent combinations.
  - Fully editable combination IDs.
  - Headers display both Case Name and ID for quick visual verification.
- **Clean Output:** Automatically ignores empty cells, ensuring the generated text is ready for immediate use in the STAAD input file.

## 📋 Output Format

The generator produces blocks of text formatted as follows:

```text
LOAD COMB [Combo_ID] [Factor1] [Name1] + [Factor2] [Name2]
[Case_ID1] [Factor1] [Case_ID2] [Factor2]
```

## 🛠️ Installation and Usage
1. Clone this repository or download the index.html, style.css, and script.js files.

2. Open index.html in any modern web browser.

3. Configure the number of basic load cases and their IDs.

4. Input the scale factors into the generated table.

5. Click "Generate STAAD Commands" and copy the resulting text into your .std file.

## 💻 Tech Stack
- HTML5
- CSS3 (Modern, responsive UI)
- JavaScript ES6+ (Dynamic DOM manipulation)