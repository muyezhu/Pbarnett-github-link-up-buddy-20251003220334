export const useFlightSearchV2Flag = (): boolean => {
  const rawValue = import.meta.env?.VITE_FLAG_FS_V2;

  if (typeof rawValue === 'boolean') {
    return rawValue;
  }

  if (typeof rawValue === 'string') {
    return rawValue.trim().toLowerCase() === 'true';
  }

  return false;
};
