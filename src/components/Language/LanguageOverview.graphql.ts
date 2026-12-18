import { gql } from '@apollo/client';

// === QUERIES ===
export const LANGUAGES_QUERY = gql`
  query Languages {
    languages {
      id
      languageName
      description
      active
    }
  }
`;

// === MUTATIONS ===
export const CREATE_LANGUAGE_MUTATION = gql`
  mutation CreateLanguage(
    $name: String!
    $description: String!
    $active: Boolean!
  ) {
    createLanguage(
      input: { languageName: $name, description: $description, active: $active }
    ) {
      id
      languageName
      description
      active
    }
  }
`;

export const UPDATE_LANGUAGE_MUTATION = gql`
  mutation UpdateLanguage(
    $id: ID!
    $name: String!
    $description: String!
    $active: Boolean!
  ) {
    updateLanguage(
      input: {
        languageId: $id
        languageName: $name
        description: $description
        active: $active
      }
    ) {
      id
      languageName
      description
      active
    }
  }
`;

// === TYPES ===
export interface Language {
  id: string;
  languageName: string;
  description: string;
  active: boolean;
}

// For the LANGUAGES_QUERY
export interface LanguagesQueryData {
  languages: Language[];
}

// For CREATE_LANGUAGE_MUTATION
export interface CreateLanguageVariables {
  name: string;
  description: string;
  active: boolean;
}

export interface CreateLanguageData {
  createLanguage: Language;
}

// For UPDATE_LANGUAGE_MUTATION
export interface UpdateLanguageVariables {
  id: string;
  name: string;
  description: string;
  active: boolean;
}

export interface UpdateLanguageData {
  updateLanguage: Language;
}
