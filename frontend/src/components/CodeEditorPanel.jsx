import Editor from "@monaco-editor/react";
import { Loader2Icon, PlayIcon } from "./icons/ModernIcons";
import { LANGUAGE_CONFIG } from "../data/problems";
import { useTheme } from "../context/ThemeProvider";

function defineDarkTheme(monaco) {
  monaco.editor.defineTheme("cloud-green-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [],
    colors: {
      "editor.background": "#0B0D0C",
      "editor.lineHighlightBackground": "#121614",
      "editorCursor.foreground": "#3ECF8E",
      "editor.selectionBackground": "#3ECF8E33",
    },
  });
}

function CodeEditorPanel({
  selectedLanguage,
  code,
  isRunning,
  onLanguageChange,
  onCodeChange,
  onRunCode,
}) {
  const { isDark } = useTheme();
  const langConfig = LANGUAGE_CONFIG[selectedLanguage];

  return (
    <div className="h-full bg-base-100 flex flex-col">
      <div className="flex items-center justify-between px-4 py-2 bg-base-200 border-b border-base-300">
        <div className="flex items-center gap-2.5">
          <img src={langConfig.icon} alt={langConfig.name} className="size-5" />
          <select className="select select-sm" value={selectedLanguage} onChange={onLanguageChange}>
            {Object.entries(LANGUAGE_CONFIG).map(([key, lang]) => (
              <option key={key} value={key}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <button className="btn btn-primary btn-sm gap-2" disabled={isRunning} onClick={onRunCode}>
          {isRunning ? (
            <>
              <Loader2Icon className="size-4 animate-spin" />
              <span>Running...</span>
            </>
          ) : (
            <>
              <PlayIcon className="size-4" />
              <span>Run Code</span>
            </>
          )}
        </button>
      </div>

      <div className="flex-1">
        <Editor
          height="100%"
          language={langConfig.monacoLang}
          value={code}
          onChange={onCodeChange}
          beforeMount={defineDarkTheme}
          theme={isDark ? "cloud-green-dark" : "vs"}
          options={{
            fontFamily: "JetBrains Mono",
            fontSize: 14,
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            minimap: { enabled: false },
            padding: { top: 12, bottom: 12 },
          }}
        />
      </div>
    </div>
  );
}

export default CodeEditorPanel;
