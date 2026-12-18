// authStore.ts
let accessToken: string | null = null;

export const authStore = {
  getAccessToken: (): string | null => {
    return accessToken;
  },
  setAccessToken: (t: string | null): void => {
    accessToken = t;
  },
};
