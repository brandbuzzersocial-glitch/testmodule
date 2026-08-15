"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

interface AssessmentState {
  candidateInfo: Record<string, any>;
  answers: Record<string, any>;
  currentStep: number;
}

interface AssessmentContextType {
  state: AssessmentState;
  setCandidateInfo: (info: Record<string, any>) => void;
  setAnswer: (questionId: string, answer: any) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
}

const defaultState: AssessmentState = {
  candidateInfo: {},
  answers: {},
  currentStep: 0,
};

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

const STORAGE_KEY = "bb_assessment_progress";

export function AssessmentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AssessmentState>(defaultState);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          setState(JSON.parse(saved));
        } catch (e) {
          console.error("Failed to parse saved progress", e);
        }
      }
      setIsInitialized(true);
    }
  }, []);

  // Save to local storage and DB whenever state changes, after initialization
  useEffect(() => {
    if (isInitialized && typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      
      // Auto-save to the database if the user has verified their identity
      if (state.candidateInfo?.email) {
        const timeoutId = setTimeout(() => {
          fetch('/api/candidate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: state.candidateInfo.email,
              fullName: state.candidateInfo.fullName,
              phone: state.candidateInfo.phone,
              currentStep: state.currentStep,
              answers: state.answers,
              status: state.answers['Final Challenge'] ? 'Completed' : 'In Progress' // Dynamic completion check
            })
          }).catch(console.error);
        }, 1500); // 1.5s debounce to prevent spamming the database
        
        return () => clearTimeout(timeoutId);
      }
    }
  }, [state, isInitialized]);

  const setCandidateInfo = (info: Record<string, any>) => {
    setState((prev) => ({ ...prev, candidateInfo: info }));
  };

  const setAnswer = (questionId: string, answer: any) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: answer },
    }));
  };

  const nextStep = () => {
    setState((prev) => ({ ...prev, currentStep: prev.currentStep + 1 }));
  };

  const prevStep = () => {
    setState((prev) => ({ ...prev, currentStep: Math.max(0, prev.currentStep - 1) }));
  };

  const setStep = (step: number) => {
    setState((prev) => ({ ...prev, currentStep: step }));
  };

  // Don't render children until we've attempted to load local storage to prevent hydration mismatch
  if (!isInitialized) return null;

  return (
    <AssessmentContext.Provider value={{ state, setCandidateInfo, setAnswer, nextStep, prevStep, setStep }}>
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (context === undefined) {
    throw new Error("useAssessment must be used within an AssessmentProvider");
  }
  return context;
}
