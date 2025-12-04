export interface Captions {
  instagram: string;
  whatsapp: string;
  facebook: string;
  linkedin: string;
  fun: string;
}

export type CaptionPlatform = keyof Captions;

export interface GeneratedContent {
  captions: Captions;
  imageUrl: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  picture: string;
}

export const ADMIN_EMAIL = "arvind36209@gmail.com";
export const CREDITS_PER_GEN = 10;
export const MONTHLY_CREDITS = 100;

// TODO: Replace with your actual Google Client ID from Google Cloud Console
// https://console.cloud.google.com/apis/credentials
export const GOOGLE_CLIENT_ID = "277987295630-fsnb0g9ccl2i5imn1h8tk3o7rb015pl3.apps.googleusercontent.com";