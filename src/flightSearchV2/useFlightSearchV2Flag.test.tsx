import { useEffect } from 'react';
import { render } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { useFlightSearchV2Flag } from './useFlightSearchV2Flag';

const FlagProof = () => {
  useEffect(() => {
    if (useFlightSearchV2Flag()) {
      console.info('🔧 FS-V2 flag ON');
    }
  }, []);

  return null;
};

describe('useFlightSearchV2Flag', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it('returns false when the environment variable is not set', () => {
    vi.unstubAllEnvs();
    expect(useFlightSearchV2Flag()).toBe(false);
  });

  it('returns true when the environment variable is set to "true"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'true');
    expect(useFlightSearchV2Flag()).toBe(true);
  });

  it('returns false when the environment variable is set to "false"', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'false');
    expect(useFlightSearchV2Flag()).toBe(false);
  });
});

describe('FS-V2 flag logging proof', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it('logs to console.info when the FS-V2 flag is enabled', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'true');
    const consoleInfoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    render(<FlagProof />);

    expect(consoleInfoSpy).toHaveBeenCalledWith('🔧 FS-V2 flag ON');
  });

  it('does not log to console.info when the FS-V2 flag is disabled', () => {
    vi.stubEnv('VITE_FLAG_FS_V2', 'false');
    const consoleInfoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    render(<FlagProof />);

    expect(consoleInfoSpy).not.toHaveBeenCalledWith('🔧 FS-V2 flag ON');
  });

  it('does not log to console.info when the FS-V2 flag is undefined', () => {
    vi.unstubAllEnvs();
    const consoleInfoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

    render(<FlagProof />);

    expect(consoleInfoSpy).not.toHaveBeenCalledWith('🔧 FS-V2 flag ON');
  });
});
