# MatCurve — private beta

An offline, dependency-free tensile-curve analysis tool. Open `index.html` in a recent browser (or download it and open it directly). No server, API key, account, upload, telemetry, browser storage or installation is required. All measurements are held only in the open page; export any work you want to keep locally.

## Use

1. Load a synthetic demo or import/paste a CSV or TSV consisting of exactly two numeric columns (optional header).
2. Select engineering strain as decimal or percent and stress in MPa, or extension in mm and force in N. For force/extension, enter initial cross section in mm² and gauge length in mm.
3. Choose elastic-fit bounds (decimal strain, three or more points) and add a curve. Inspect up to four datasets, use elastic zoom, and export a result CSV or chart PNG.

Example format:
```csv
strain,stress_MPa
0,0
0.0005,100
0.001,200
0.0015,300
0.002,300
0.003,300
0.004,300
0.01,400
```

This example is entirely synthetic. The tool uses ordinary least-squares fitting for E and the intercept; 0.2% offset proof stress is interpolated at an eligible crossing before the measured maximum stress. The tool returns the maximum measured stress rather than an extrapolation, final recorded strain rather than fracture strain, and the trapezoidal area over the measured interval (MJ/m³). Nonmonotone strain is rejected. Data corrections (e.g. machine compliance), uncertainty estimates, compression and unloading are not implemented. Verify the fit, units, and method before using results. It is not a certified tensile testing or design tool.

Method reference: [Jönköping University, Applied Mechanics — Material properties and the tensile test](https://mechanics.ju.se/SolidMechanics/MaterialProperties.html).

Additional reading: Danielli et al., *Procedia Structural Integrity* 56 (2024), 82–89, section 2.3, [open article](https://iris.cnr.it/retrieve/947de1dc-39ed-4754-90e0-d8a656a9b71e/Danielli%202024%20-%20structural%20integrity%20procedia.pdf#page=4). General elastic-slope and offset method only, no research data reproduced.

## Privacy and reproducibility

Only synthetic demonstration inputs and explicitly attributed public factors are included. Never commit private datasets, university lab material, credentials or personal exports. The repository uses an explicit four-file allowlist in .gitignore to reduce accidental data commits. Review any new path before allowing it (Git ignores are not a security boundary). Use input files locally; the app makes no network requests and retains no inputs after reload.

## Development

The HTML is self-contained with the CSS, calculations and interface embedded in one file. Run `node --test test.mjs` (Node.js 18+). No dependencies are required. The content security policy blocks network connections. External citation links are opened only when clicked.

Keep this beta private; review before adding a public license. Do not commit measurement CSVs or personal exports.
