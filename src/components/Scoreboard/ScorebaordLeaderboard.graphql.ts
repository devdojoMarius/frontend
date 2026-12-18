import { gql } from '@apollo/client';

export const LEADERBOARD_QUERY = gql`
  query Leaderboard($input: GetLeaderboard!) {
    leaderboard(input: $input) {
      user {
        name
      }
      totalScore
      rank
    }
  }
`;

export interface UserRanking {
  user: { name: string };
  totalScore: number;
  rank: number;
}

export interface LeaderboardQueryData {
  leaderboard: UserRanking[];
}

export interface LeaderboardQueryArgs {
  input: {
    languageId: string;
    start: number;
    end: number;
  };
}
