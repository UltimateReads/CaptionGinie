import { User, GOOGLE_CLIENT_ID } from "../types";

declare global {
  interface Window {
    google: any;
  }
}

let tokenClient: any;

export const initializeGoogleAuth = (callback: (user: User) => void, onError: (error: any) => void) => {
  if (typeof window === 'undefined' || !window.google) {
    console.error("Google Identity Services script not loaded");
    return;
  }

  try {
    tokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email',
      callback: async (tokenResponse: any) => {
        if (tokenResponse && tokenResponse.access_token) {
          try {
            const userInfo = await fetchGoogleUserInfo(tokenResponse.access_token);
            callback(userInfo);
          } catch (error) {
            onError(error);
          }
        } else {
            onError(new Error("No access token received"));
        }
      },
      error_callback: (error: any) => {
          onError(error);
      }
    });
  } catch (err) {
    console.error("Failed to initialize Google Auth:", err);
    onError(err);
  }
};

const fetchGoogleUserInfo = async (accessToken: string): Promise<User> => {
  const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  });

  if (!response.ok) {
    throw new Error('Failed to fetch user info');
  }

  const data = await response.json();
  
  return {
    id: data.sub,
    email: data.email,
    name: data.name,
    picture: data.picture
  };
};

export const loginWithGoogle = () => {
  if (!tokenClient) {
    throw new Error("Google Auth not initialized or Client ID missing");
  }
  // Request access token. The callback defined in initTokenClient will handle the response.
  tokenClient.requestAccessToken();
};

export const getStoredUser = (): User | null => {
  const stored = localStorage.getItem("caption_genie_user");
  return stored ? JSON.parse(stored) : null;
};

export const storeUser = (user: User) => {
  localStorage.setItem("caption_genie_user", JSON.stringify(user));
};

export const clearUser = () => {
  localStorage.removeItem("caption_genie_user");
};