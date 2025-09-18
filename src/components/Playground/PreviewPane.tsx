import { ForwardedRef } from "react";

type PreviewPaneProps = {
  iframeRef: ForwardedRef<HTMLIFrameElement> | any;
};

export const PreviewPane = ({ iframeRef }: PreviewPaneProps) => {
  return (
    <iframe
      ref={iframeRef}
      className="w-full h-full pt-8"
      sandbox="allow-scripts allow-same-origin"
      style={{ border: 'none' }}
    />
  );
};

export default PreviewPane;


