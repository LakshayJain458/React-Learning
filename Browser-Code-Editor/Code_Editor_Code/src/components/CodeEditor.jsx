import React, { useState, useRef } from "react";
import Editor from "@monaco-editor/react";
import { Box, HStack } from "@chakra-ui/react";
import Lang_Selector from "./Lang_Selector";
import { CODE_SNIPPETS } from "../Languages";
import Code_Output from "./Code_Output";

function CodeEditor() {
  const editorRef = useRef();
  const [value, setValue] = useState("");
  const [language, setLanguage] = useState("java"); // Default to Java

  const onMount = (editor) => {
    editorRef.current = editor;
    editor.focus();
  };

  const onSelect = (lang) => {
    setLanguage(lang);
    setValue(CODE_SNIPPETS[lang]);
  };

  return (
    <Box
      bg="gray.900"
      border="2px solid"
      borderColor="blue.400"
      m=".5"
      p="3"
      pt="3"
      borderRadius="md"
      shadow="xl"
    >
      <HStack spacing={4}>
        <Box width="50%">
          <Lang_Selector language={language} onSelect={onSelect} />
          <Editor
            width="100%"
            height="85vh"
            theme="vs-dark"
            language={language}
            value={value}
            defaultValue={CODE_SNIPPETS[language]}
            onChange={(newValue) => setValue(newValue)}
            onMount={onMount}
          />
        </Box>
        <Code_Output editorRef={editorRef} language={language} />
      </HStack>
    </Box>
  );
}

export default CodeEditor;
