import { personalInfo } from '../constants/data';
import { showToast } from './toast';

/** Copy the email address; when the clipboard is unavailable, open the mail app instead. */
export const copyEmail = async (confirmation: string) => {
  try {
    await navigator.clipboard.writeText(personalInfo.email);
    showToast(confirmation);
    return true;
  } catch {
    window.location.href = `mailto:${personalInfo.email}`;
    return false;
  }
};
