MSK DATALENS — DATA INTELLIGENCE STUDIO
Version 1.0

WHAT IT DOES
- Imports CSV files directly in the browser.
- Profiles columns and detects numeric, date, text and empty fields.
- Reports record counts, missing values, exact duplicate rows and completeness.
- Builds an automatic chart from the first suitable text/numeric field pair.
- Generates automated dataset insights.
- Provides searchable, sortable, paginated record exploration.
- Removes exact duplicate rows and completely empty rows from the in-browser working copy.
- Exports the current working dataset to CSV.

HOW TO RUN
1. Extract this folder.
2. Open index.html in a modern browser, or host the folder on GitHub Pages.
3. Click Import dataset and choose a .csv file. Or click Explore sample dataset.

PRIVACY
All CSV parsing, analysis, cleaning and export happen locally in the browser. The app does not upload dataset contents to a server. Google Fonts are loaded from Google when internet access is available; the app remains usable if the font service is unavailable.

LIMITATIONS
- CSV import only. Export Excel workbooks as CSV before importing.
- This is a client-side tool; very large CSV files may use significant browser memory.
- Automatic insights are descriptive statistics, not financial, scientific or professional advice.
- Cleaning changes the in-memory working copy. Re-import the original file to reset it.

FILES
index.html  Application structure
style.css   Interface and responsive styling
app.js      CSV parser, analysis, charts, cleaning and export
README.txt  Project documentation

Built by Muhammad Sherjeel Kahut.
