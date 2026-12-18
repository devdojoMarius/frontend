import { gql } from '@apollo/client';

export const GET_LANGUAGE_PROGRESS = gql`
  query GetLanguageProgress($input: GetTaskProgresses!) {
    languageProgress(input: $input) {
      languageId
      languageName
      totalTasks
      completedTasks
      totalScore
      averageScore
    }
  }
`;
