import { REACT_CDN, REACT_DOM_CDN } from "@/utils/constants";

type Params = {
  transformedCode: string;
};

export const buildPreviewHtml = ({ transformedCode }: Params) => {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <style>
    body { 
      margin: 0; 
      padding: 20px; 
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
      background: white;
    }
    #root { 
      min-height: 50px; 
    }
    .error { 
      color: #d32f2f; 
      background: #ffebee; 
      padding: 12px; 
      border-radius: 4px; 
      font-family: monospace; 
      white-space: pre-wrap;
    }
  </style>
</head>
<body>
  <div id="root">Loading...</div>
  <script crossorigin src="${REACT_CDN}"></script>
  <script crossorigin src="${REACT_DOM_CDN}"></script>
  <script>
    function waitForReact() {
      if (typeof React !== 'undefined' && typeof ReactDOM !== 'undefined') {
        try {
          ${transformedCode}
        } catch (err) {
          document.getElementById('root').innerHTML = 
            '<div class="error">Error: ' + err.message + '</div>';
        }
      } else {
        setTimeout(waitForReact, 100);
      }
    }
    setTimeout(waitForReact, 100);
    window.onerror = function(msg) {
      document.getElementById('root').innerHTML = 
        '<div class="error">Runtime Error: ' + msg + '</div>';
      return false;
    };
  </script>
</body>
</html>`;
};

export default buildPreviewHtml;


