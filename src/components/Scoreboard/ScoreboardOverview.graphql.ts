import { gql } from '@apollo/client';

export const GET_USER_RANK = gql`
  query GetUserRank($input: GetUserRank!) {
    userRank(input: $input) {
      totalScore
      rank
    }
  }
`;

export interface GetUserRankInput {
  userId: string;
  languageId: string;
}

export interface GetUserRankData {
  totalScore: number;
  rank: number;
}

export interface GetUserRankResponse {
  userRank: GetUserRankData;
}
