import dynamic from "next/dynamic";

const Editor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

type EditorPaneProps = {
  code: string;
  onChange: (code: string) => void;
};

export const EditorPane = ({ code, onChange }: EditorPaneProps) => {
  return (
    <Editor
      height="100%"
      defaultLanguage="javascript"
      defaultValue={code}
      value={code}
      onChange={(val) => onChange(val ?? "")}
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        wordWrap: "on",
        theme: "vs-light",
        automaticLayout: true,
      }}
    />
  );
};

export default EditorPane;


