import { describe, it, expect } from 'vitest';
import { 
  cToF, 
  formatTemp, 
  getWindDirection, 
  getAQIDetails,
  formatLocalTime
} from './helpers';

describe('Weather Utility Helpers', () => {
  describe('Temperature Conversions', () => {
    it('should convert Celsius to Fahrenheit correctly', () => {
      expect(cToF(0)).toBe(32);
      expect(cToF(100)).toBe(212);
      expect(cToF(-40)).toBe(-40);
      expect(cToF(25)).toBe(77);
    });

    it('should format Celsius temperature correctly', () => {
      expect(formatTemp(25.4, 'C')).toBe('25°C');
      expect(formatTemp(0, 'C')).toBe('0°C');
    });

    it('should format Fahrenheit temperature correctly', () => {
      expect(formatTemp(25, 'F')).toBe('77°F');
      expect(formatTemp(0, 'F')).toBe('32°F');
    });
  });

  describe('Wind Direction Heading', () => {
    it('should map wind degrees to compass headings', () => {
      expect(getWindDirection(0)).toBe('N');
      expect(getWindDirection(90)).toBe('E');
      expect(getWindDirection(180)).toBe('S');
      expect(getWindDirection(270)).toBe('W');
      expect(getWindDirection(45)).toBe('NE');
      expect(getWindDirection(22.5)).toBe('NNE');
    });
  });

  describe('Air Quality Ratings', () => {
    it('should map AQI values to proper labels and descriptions', () => {
      expect(getAQIDetails(1).label).toBe('Good');
      expect(getAQIDetails(3).label).toBe('Moderate');
      expect(getAQIDetails(5).label).toBe('Very Poor');
      expect(getAQIDetails(10).label).toBe('Unknown');
    });
  });
});
