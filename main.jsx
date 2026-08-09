@tailwind base;
@tailwind components;
@tailwind utilities;

html, body, #root {
  height: 100%;
  margin: 0;
}

* {
  box-sizing: border-box;
}

@media print {
  body > #root > div > * {
    display: none !important;
  }
  #sm-print-area {
    display: block !important;
  }
}
