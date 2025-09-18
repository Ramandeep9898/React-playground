import { useState, useCallback } from "react";
import { EditorPane } from "@/components/Playground/EditorPane";
import { PreviewPane } from "@/components/Playground/PreviewPane";
import { RunButton } from "@/components/Playground/RunButton";
import { useBabel } from "@/hooks/useBabel";
import { useIframeRunner } from "../../hooks/useIframeRunner";

export const Playground = () => {
  const [code, setCode] = useState(`function App() {
  return <h1 style={{color:  'tomato'}}>Hello World!</h1>;
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);`);

  const [compileError, setCompileError] = useState("");
  const { transform, isLoading: isBabelLoading, error: babelLoadError } = useBabel();
  const { iframeRef, run } = useIframeRunner();

  const handleRun = useCallback(() => {
    setCompileError("");
    try {
      const transformed = transform(code);
      run(transformed);
    } catch (err: unknown) {
      setCompileError(err instanceof Error ? err.message : String(err));
    }
  }, [code, run, transform]);

  return (
    <div className="grid grid-cols-2 h-screen bg-gray-100">
      <div className="border-r border-gray-300 flex flex-col bg-white">
        <div className="flex-1">
          <EditorPane code={code} onChange={setCode} />
        </div>
        <div className="border-t border-gray-300">
          <RunButton onClick={handleRun} disabled={isBabelLoading || !!babelLoadError} />
        </div>
      </div>

      <div className="relative bg-white">
        <div className="absolute top-0 left-0 right-0 bg-gray-800 text-white px-3 py-1 text-sm font-medium">
          Preview
        </div>
        <PreviewPane iframeRef={iframeRef} />
        {(compileError || babelLoadError) && (
          <div className="absolute bottom-0 left-0 right-0 bg-red-900 text-red-100 p-3 text-sm overflow-auto max-h-32">
            <strong>Compilation Error:</strong>
            <pre className="mt-1 whitespace-pre-wrap">{compileError || babelLoadError}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default Playground;


