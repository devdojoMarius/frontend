import { gql } from '@apollo/client';

export const GET_NEXT_TASK = gql`
  query NextTask($input: GetNextTask!) {
    nextTask(input: $input) {
      id
      name
      description
      language {
        id
        languageName
      }
    }
  }
`;

export interface Language {
  id: string;
  languageName: string | null;
}

export interface NextTask {
  id: string;
  name: string;
  description: string;
  language: Language;
}

export interface NextTaskData {
  nextTask: NextTask;
}
