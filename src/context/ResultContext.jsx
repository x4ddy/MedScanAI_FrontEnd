import { createContext, useState, useContext } from "react";

const ResultContext = createContext();

export const ResultProvider = ({ children }) => {
  const [analysisResult, setAnalysisResult] = useState(null);

  return (
    <ResultContext.Provider value={{ analysisResult, setAnalysisResult }}>
      {children}
    </ResultContext.Provider>
  );
};

export const useResult = () => useContext(ResultContext);
