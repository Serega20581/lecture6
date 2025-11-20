import { jest } from '@jest/globals';
import { logMessage } from './logger';

describe('logMessage', () => {
  let spy;

  beforeEach(() => {
    spy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });

  afterEach(() => {
    spy.mockRestore();
  });

  test('вызывает console.log с правильным сообщением для валидного message', () => {
    const result = logMessage('Hello');
    expect(spy).toHaveBeenCalledWith('Message: Hello');
    expect(result).toBe('Logged: Hello');
  });

  test('вызывает console.log с "Empty message" для пустого message', () => {
    const result = logMessage('');
    expect(spy).toHaveBeenCalledWith('Empty message');
    expect(result).toBe('Error: No message');
  });

  test('использует mockImplementation для добавления префикса "Test:"', () => {
    spy.mockImplementation((msg) => {
      console.info(`Test: ${msg}`);
    });

    logMessage('Hello');
    expect(spy).toHaveBeenCalledWith('Message: Hello');
  });
});