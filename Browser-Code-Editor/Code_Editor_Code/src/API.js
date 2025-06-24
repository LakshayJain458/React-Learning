import axios from "axios";
import { LANGUAGE_VERSIONS } from "./Languages";

const API_BASE_URL = axios.create({
  baseURL: "https://emkc.org/api/v2/piston",
});

export const executeCode = async (code, language) => {
  const version = LANGUAGE_VERSIONS[language];
  if (!version) {
    throw new Error(`Unsupported language: ${language}`);
  }

  try {
    const response = await API_BASE_URL.post("/execute", {
      language,
      version,
      files: [
        {
          content: code,
        }
      ],
    });
    return response.data;
  } catch (error) {
    console.error("Code execution failed:", error.response?.data || error.message);
    throw error;
  }
};
