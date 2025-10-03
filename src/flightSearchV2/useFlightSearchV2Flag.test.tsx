import React, { useEffect } from 'react';
import { render, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { useFlightSearchV2Flag } from './useFlightSearchV2Flag';

// Mock console.info
const consoleInfoSpy = vi.spyOn(console, 'info').mockImplementation(() => {});

// Test component to simulate App.tsx usage
const TestAppComponent = () => {
  useEffect(() => {
    if (useFlightSearchV2Flag()) {
      console.info('🔧 FS-V2 flag ON');
    }
  }, []);
  return null;
};

describe('useFlightSearchV2Flag', () => {
  const originalEnv = import.meta.env.VITE_FLAG_FS_V2;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    // Restore original env value
    import.meta.env.VITE_FLAG_FS_V2 = originalEnv;
    consoleInfoSpy.mockClear();
  });

  describe('Environment variable parsing', () => {
    it('should return true when VITE_FLAG_FS_V2 is boolean true', () => {
      import.meta.env.VITE_FLAG_FS_V2 = true;
      expect(useFlightSearchV2Flag()).toBe(true);
    });

    it('should return false when VITE_FLAG_FS_V2 is boolean false', () => {
      import.meta.env.VITE_FLAG_FS_V2 = false;
      expect(useFlightSearchV2Flag()).toBe(false);
    });

    it('should return true when VITE_FLAG_FS_V2 is string "true"', () => {
      import.meta.env.VITE_FLAG_FS_V2 = 'true';
      expect(useFlightSearchV2Flag()).toBe(true);
    });

    it('should return true when VITE_FLAG_FS_V2 is string "TRUE" (case insensitive)', () => {
      import.meta.env.VITE_FLAG_FS_V2 = 'TRUE';
      expect(useFlightSearchV2Flag()).toBe(true);
    });

    it('should return true when VITE_FLAG_FS_V2 is string "1"', () => {
      import.meta.env.VITE_FLAG_FS_V2 = '1';
      expect(useFlightSearchV2Flag()).toBe(true);
    });

    it('should return true when VITE_FLAG_FS_V2 is string "yes"', () => {
      import.meta.env.VITE_FLAG_FS_V2 = 'yes';
      expect(useFlightSearchV2Flag()).toBe(true);
    });

    it('should return true when VITE_FLAG_FS_V2 is string "on"', () => {
      import.meta.env.VITE_FLAG_FS_V2 = 'on';
      expect(useFlightSearchV2Flag()).toBe(true);
    });

    it('should return false when VITE_FLAG_FS_V2 is string "false"', () => {
      import.meta.env.VITE_FLAG_FS_V2 = 'false';
      expect(useFlightSearchV2Flag()).toBe(false);
    });

    it('should return false when VITE_FLAG_FS_V2 is string "0"', () => {
      import.meta.env.VITE_FLAG_FS_V2 = '0';
      expect(useFlightSearchV2Flag()).toBe(false);
    });

    it('should return false when VITE_FLAG_FS_V2 is undefined', () => {
      import.meta.env.VITE_FLAG_FS_V2 = undefined;
      expect(useFlightSearchV2Flag()).toBe(false);
    });

    it('should return false when VITE_FLAG_FS_V2 is null', () => {
      import.meta.env.VITE_FLAG_FS_V2 = null;
      expect(useFlightSearchV2Flag()).toBe(false);
    });

    it('should return false when VITE_FLAG_FS_V2 is an empty string', () => {
      import.meta.env.VITE_FLAG_FS_V2 = '';
      expect(useFlightSearchV2Flag()).toBe(false);
    });

    it('should handle whitespace in string values', () => {
      import.meta.env.VITE_FLAG_FS_V2 = '  true  ';
      expect(useFlightSearchV2Flag()).toBe(true);
    });
  });

  describe('App.tsx console.info integration', () => {
    it('should log "🔧 FS-V2 flag ON" when flag is true', async () => {
      import.meta.env.VITE_FLAG_FS_V2 = true;
      render(<TestAppComponent />);
      
      await waitFor(() => {
        expect(consoleInfoSpy).toHaveBeenCalledWith('🔧 FS-V2 flag ON');
      });
      expect(consoleInfoSpy).toHaveBeenCalledTimes(1);
    });

    it('should NOT log when flag is false', async () => {
      import.meta.env.VITE_FLAG_FS_V2 = false;
      render(<TestAppComponent />);
      
      // Wait a bit to ensure useEffect has run
      await waitFor(() => {
        expect(consoleInfoSpy).not.toHaveBeenCalled();
      });
    });

    it('should log when flag is string "true"', async () => {
      import.meta.env.VITE_FLAG_FS_V2 = 'true';
      render(<TestAppComponent />);
      
      await waitFor(() => {
        expect(consoleInfoSpy).toHaveBeenCalledWith('🔧 FS-V2 flag ON');
      });
      expect(consoleInfoSpy).toHaveBeenCalledTimes(1);
    });

    it('should NOT log when flag is undefined', async () => {
      import.meta.env.VITE_FLAG_FS_V2 = undefined;
      render(<TestAppComponent />);
      
      await waitFor(() => {
        expect(consoleInfoSpy).not.toHaveBeenCalled();
      });
    });

    it('should NOT log when flag is string "false"', async () => {
      import.meta.env.VITE_FLAG_FS_V2 = 'false';
      render(<TestAppComponent />);
      
      await waitFor(() => {
        expect(consoleInfoSpy).not.toHaveBeenCalled();
      });
    });
  });
});