/**
 * Hook to read the flight search v2 feature flag from environment variable
 * @returns {boolean} true if VITE_FLAG_FS_V2 is enabled, false otherwise
 */
export const useFlightSearchV2Flag = (): boolean => {
  // Read the environment variable and convert to boolean
  // Treats "true", "1", "yes", "on" as true (case-insensitive)
  // Everything else is false
  const flagValue = import.meta.env.VITE_FLAG_FS_V2;
  
  if (typeof flagValue === 'boolean') {
    return flagValue;
  }
  
  if (typeof flagValue === 'string') {
    const normalizedValue = flagValue.toLowerCase().trim();
    return ['true', '1', 'yes', 'on'].includes(normalizedValue);
  }
  
  return false;
};