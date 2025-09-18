import { useCallback, useRef } from "react";
import { buildPreviewHtml } from "@/utils/buildPreviewHtml";

export const useIframeRunner = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const run = useCallback((transformedCode: string) => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    iframe.src = "about:blank";

    setTimeout(() => {
      const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!iframeDoc) return;

      const html = buildPreviewHtml({ transformedCode });
      iframeDoc.open();
      iframeDoc.write(html);
      iframeDoc.close();
    }, 100);
  }, []);

  return { iframeRef, run } as const;
};

export default useIframeRunner;


