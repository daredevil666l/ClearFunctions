import getHealthStatus from "../health";

describe('getHealthStatus', () => {
    test('should return "healthy" when health is above 50', () => {
        const character = {name: 'Маг', health: 90};
        const result = getHealthStatus(character);
        expect(result).toBe('healthy');
    });

      test('should return "healthy" when health is exactly 51', () => {
    const character = { name: 'Лучник', health: 51 };
    const result = getHealthStatus(character);
    expect(result).toBe('healthy');
  });

  test('should return "wounded" when health is exactly 50', () => {
    const character = { name: 'Мечник', health: 50 };
    const result = getHealthStatus(character);
    expect(result).toBe('wounded');
  });

  test('should return "wounded" when health is between 15 and 50', () => {
    const character = { name: 'Воин', health: 30 };
    const result = getHealthStatus(character);
    expect(result).toBe('wounded');
  });

  test('should return "wounded" when health is exactly 15', () => {
    const character = { name: 'Танк', health: 15 };
    const result = getHealthStatus(character);
    expect(result).toBe('wounded');
  });

  test('should return "critical" when health is below 15', () => {
    const character = { name: 'Маг', health: 10 };
    const result = getHealthStatus(character);
    expect(result).toBe('critical');
  });

  test('should return "critical" when health is 0', () => {
    const character = { name: 'Призрак', health: 0 };
    const result = getHealthStatus(character);
    expect(result).toBe('critical');
  });


} )