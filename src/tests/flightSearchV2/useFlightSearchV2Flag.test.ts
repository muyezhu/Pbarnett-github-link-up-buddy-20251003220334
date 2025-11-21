import { renderHook } from '@testing-library/react';
import { useFlightSearchV2Flag } from '@/flightSearchV2/useFlightSearchV2Flag';
import { describe, it, expect, vi, afterEach } from 'vitest';

describe('useFlightSearchV2Flag', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('should return true when VITE_FLAG_FS_V2 is "true"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'true');
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(true);
  });

  it('should return true when VITE_FLAG_FS_V2 is "TRUE"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'TRUE');
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(true);
  });

  it('should return true when VITE_FLAG_FS_V2 is "1"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', '1');
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(true);
  });
  
  it('should return true when VITE_FLAG_FS_V2 is "yes"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'yes');
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(true);
  });

  it('should return true when VITE_FLAG_FS_V2 is "on"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'on');
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(true);
  });

  it('should handle whitespace in string values', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', '  true  ');
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(true);
  });

  it('should return false when VITE_FLAG_FS_V2 is not "true"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'false');
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(false);
  });

  it('should return false when VITE_FLAG_FS_V2 is not set', () => {
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(false);
  });

  it('should return false when VITE_FLAG_FS_V2 is an empty string', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', '');
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(false);
  });
});