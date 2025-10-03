import { renderHook } from '@testing-library/react';
import { useFlightSearchV2Flag } from '@/flightSearchV2/useFlightSearchV2Flag';
import { describe, it, expect, vi } from 'vitest';

describe('useFlightSearchV2Flag', () => {
  it('should return true when VITE_FLAG_FS_V2 is "true"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'true')
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(true);
    vi.unstubAllEnvs()
  });

  it('should return false when VITE_FLAG_FS_V2 is not "true"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'false')
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(false);
    vi.unstubAllEnvs()
  });

  it('should return false when VITE_FLAG_FS_V2 is not set', () => {
    const { result } = renderHook(() => useFlightSearchV2Flag());
    expect(result.current).toBe(false);
  });
});