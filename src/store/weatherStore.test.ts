import { describe, it, expect, beforeEach } from 'vitest';
import { useWeatherStore } from './weatherStore';

describe('Weather Zustand Store', () => {
  beforeEach(() => {
    // Reset state before tests if needed
  });

  it('should initialize with default states', () => {
    const state = useWeatherStore.getState();
    expect(state.currentWeather).toBeNull();
    expect(state.forecast).toBeNull();
    expect(state.isLoading).toBe(false);
    expect(state.error).toBeNull();
    expect(state.unit).toBe('C');
  });

  it('should toggle temperature unit', () => {
    const state = useWeatherStore.getState();
    expect(state.unit).toBe('C');
    
    // Toggle unit
    state.toggleUnit();
    expect(useWeatherStore.getState().unit).toBe('F');
    
    // Toggle back
    useWeatherStore.getState().toggleUnit();
    expect(useWeatherStore.getState().unit).toBe('C');
  });

  it('should toggle theme', () => {
    const state = useWeatherStore.getState();
    const initialTheme = state.theme;
    
    // Toggle theme
    state.toggleTheme();
    const newTheme = useWeatherStore.getState().theme;
    expect(newTheme).not.toBe(initialTheme);
    expect(newTheme === 'light' || newTheme === 'dark').toBe(true);
  });

  it('should clear errors', () => {
    // Inject mock error
    useWeatherStore.setState({ error: 'Mock test error' });
    expect(useWeatherStore.getState().error).toBe('Mock test error');
    
    // Clear error
    useWeatherStore.getState().clearError();
    expect(useWeatherStore.getState().error).toBeNull();
  });
});
