import { Button, Box, Text, useToast } from "@chakra-ui/react";
import { useState } from "react";
import { executeCode } from "../API"; // adjust path as needed

function Code_Output({ editorRef, language }) {
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [output, setOutput] = useState("");
  const [isError, setIsError] = useState(false);

  const runCode = async () => {
    const code = editorRef.current.getValue();
    if (!code.trim()) {
      alert("Please write some code before running.");
      return;
    }

    try {
      setIsLoading(true);
      const result = await executeCode(code, language);
      const stderr = result.run?.stderr;
      const stdout = result.run?.output || "";
      setOutput(stderr ? stderr : stdout);
      setIsError(!!stderr);
    } catch (error) {
      console.error("Code execution failed", error);
      toast({
        title: "An error occurred.",
        description: error.message || "Unable to run code",
        status: "error",
        duration: 6000,
      });
      setIsError(true);
      setOutput("Error during code execution.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box w="50%">
      <Text
        mb={2}
        fontSize="lg"
        fontWeight="bold"
        color="white"
        textAlign="left"
      >
        Output :
      </Text>
      <Button
        variant="outline"
        colorScheme="green"
        mb={4}
        onClick={runCode}
        isLoading={isLoading}
      >
        Run Code
      </Button>
      <Box
        bg="gray.800"
        color={isError ? "red.400" : "white"}
        height="85vh"
        p={3}
        borderRadius="md"
        border="1px solid"
        borderColor={isError ? "red.500" : "gray.700"}
        shadow="md"
        overflowY="auto"
        whiteSpace="pre-wrap"
      >
        {output || " Click 'Run Code' to see the output here."}
      </Box>
    </Box>
  );
}

export default Code_Output;
