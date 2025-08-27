import { useEffect, useMemo, useState } from "react";
import EditorNavBar from "../components/EditorNavbar";
import MonacoEditor from "@monaco-editor/react";
import { MdLightMode } from "react-icons/md";
import { AiOutlineExpandAlt } from "react-icons/ai";

const Editor = () => {
  const [tab, setTab] = useState("html");

  const [isLightMode, setIsLightMode] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Code states (controlled editors)
  const [htmlCode, setHtmlCode] = useState("# Write your code.....");
  const [cssCode, setCssCode] = useState("body { background-color: #f4f4f4; }");
  const [jsCode, setJsCode] = useState("// some comment");
  const [pythonCode, setPythonCode] = useState("# Write Python code here...");

  
  // Build iframe document whenever any code changes
  const srcDoc = useMemo(() => {
    return `
${htmlCode}
<style>${cssCode}</style>
<script>
${jsCode}
</script>`;
  }, [htmlCode, cssCode, jsCode]);

  const changeTheme = () => {
    // Toggle Monaco theme
    setIsLightMode((prev) => !prev);

    // (Optional) Body / navbar theming, made safe:
    if (typeof document !== "undefined") {
      const nav = document.querySelector(".EditorNavBar");
      if (nav) nav.style.background = !isLightMode ? "#f4f4f4" : "#141414";

      document.body.classList.toggle("lightMode", !isLightMode);
    }
  };

  return (
    <>
      <EditorNavBar />
      <div className="flex">
        {/* LEFT: Editors */}
        <div className={`left ${isExpanded ? "w-full" : "w-1/2"}`}>
          <div className="tabs flex items-center justify-between gap-2 w-full bg-[#1A1919] h-[50px] px-[40px]">
            <div className="tabs flex items-center gap-2">
              <button
                onClick={() => setTab("html")}
                className={`tab cursor-pointer p-[6px] px-[10px] text-[15px] ${
                  tab === "html" ? "bg-[#2A2A2A]" : "bg-[#1E1E1E]"
                }`}
              >
                HTML
              </button>
              <button
                onClick={() => setTab("css")}
                className={`tab cursor-pointer p-[6px] px-[10px] text-[15px] ${
                  tab === "css" ? "bg-[#2A2A2A]" : "bg-[#1E1E1E]"
                }`}
              >
                CSS
              </button>
              <button
                onClick={() => setTab("js")}
                className={`tab cursor-pointer p-[6px] px-[10px] text-[15px] ${
                  tab === "js" ? "bg-[#2A2A2A]" : "bg-[#1E1E1E]"
                }`}
              >
                JavaScript
              </button>

            <button
            onClick={() => setTab("python")}
            className={`tab cursor-pointer p-[6px] px-[10px] text-[15px] ${
            tab === "python" ? "bg-[#2A2A2A]" : "bg-[#1E1E1E]"
            }`}
            >
  Python
</button>


            </div>

            <div className="flex items-center gap-3">
              <i className="text-[20px] cursor-pointer" onClick={changeTheme} title="Toggle Theme">
                <MdLightMode />
              </i>
              <i
                className="text-[20px] cursor-pointer"
                onClick={() => setIsExpanded((p) => !p)}
                title={isExpanded ? "Split view" : "Expand editor"}
              >
                <AiOutlineExpandAlt />
              </i>
            </div>
          </div>

          {tab === "html" && (
            <MonacoEditor
              height="80vh"
              theme={isLightMode ? "vs-light" : "vs-dark"}
              language="html"
              value={htmlCode}
              onChange={(value) => setHtmlCode(value ?? "")}
              options={{ minimap: { enabled: false } }}
            />
          )}

          {tab === "css" && (
            <MonacoEditor
              height="80vh"
              theme={isLightMode ? "vs-light" : "vs-dark"}
              language="css"
              value={cssCode}
              onChange={(value) => setCssCode(value ?? "")}
              options={{ minimap: { enabled: false } }}
            />
          )}

          {tab === "js" && (
            <MonacoEditor
              height="80vh"
              theme={isLightMode ? "vs-light" : "vs-dark"}
              language="javascript"
              value={jsCode}
              onChange={(value) => setJsCode(value ?? "")}
              options={{ minimap: { enabled: false } }}
            />
          )}

          {tab === "python" && (
  <MonacoEditor
    height="80vh"
    theme={isLightMode ? "vs-light" : "vs-dark"}
    language="python"
    value={pythonCode}
    onChange={(value) => setPythonCode(value ?? "")}
    options={{ minimap: { enabled: false } }}
  />
)}

        </div>

        {/* RIGHT: Output */}
        <iframe
          id="iframe"
          title="Preview"
          srcDoc={srcDoc}
          className={`${isExpanded ? "hidden" : "w-1/2"} min-h-[82vh] bg-[#fff] text-black`}
        />
      </div>
    </>
  );
};

export default Editor;
