import { gql } from '@apollo/client';
import { Language } from '../Language/LanguageOverview.graphql';

// === QUERY: Alle Compiler ===
export const ALL_COMPILERS_QUERY = gql`
  query AllCompilers {
    compilers {
      id
      cpuCores
      memoryTotal
      lastReportedAt
      createdAt
      language {
        languageName
      }
    }
  }
`;

// === QUERY: Einzelner Compiler ===
export const COMPILER_QUERY = gql`
  query Compiler($input: GetCompiler!) {
    compiler(input: $input) {
      id
      cpuCores
      memoryTotal
      createdAt
      language {
        languageName
      }
      analytics {
        timestamp
        averageCpu
        averageMemory
      }
    }
  }
`;

// === TYPES ===

// Compiler Model
export interface Compiler {
  id: string;
  cpuCores: number;
  memoryTotal: number;
  lastReportedAt: number;
  createdAt: number;
  language: Language;
}

export interface CompilerResourceAnalytic {
  timestamp: number;
  averageCpu: number;
  averageMemory: number;
}

export interface CompilerWithAnalytics {
  id: string;
  cpuCores: number;
  memoryTotal: number;
  createdAt: number;
  language: Language;
  analytics: CompilerResourceAnalytic[];
}

// === Apollo Result Types ===

// Query: Alle Compiler
export interface AllCompilersQueryData {
  compilers: Compiler[];
}

// Query: Einzelner Compiler
export interface CompilerQueryData {
  compiler: CompilerWithAnalytics;
}

// Query Variables
export interface CompilerQueryVariables {
  input: {
    id: string;
  };
}
