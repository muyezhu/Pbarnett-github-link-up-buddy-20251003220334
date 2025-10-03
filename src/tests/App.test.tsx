import { render } from '@testing-library/react';
import App from '@/App';
import * as useFlightSearchV2Flag from '@/flightSearchV2/useFlightSearchV2Flag';
import { describe, it, expect, vi } from 'vitest';

describe('App', () => {
  it('should log to console when flight search v2 flag is on', () => {
    const consoleSpy = vi.spyOn(console, 'info');
    vi.spyOn(useFlightSearchV2Flag, 'useFlightSearchV2Flag').mockReturnValue(true);

    render(<App />);

    expect(consoleSpy).toHaveBeenCalledWith('🔧 FS-V2 flag ON');
  });

  it('should not log to console when flight search v2 flag is off', () => {
    const consoleSpy = vi.spyOn(console, 'info');
    vi.spyOn(useFlightSearchV2Flag, 'useFlightSearchV2Flag').mockReturnValue(false);

    render(<App />);

    expect(consoleSpy).not.toHaveBeenCalled();
  });
});