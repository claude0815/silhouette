import { describe, expect, it } from 'vitest';
import { DATENSCHUTZ, IMPRESSUM, istAlteAdresse } from './umzug';

describe('Umzug auf die eigene Subdomain', () => {
  it('erkennt nur die alte github.io-Adresse', () => {
    expect(istAlteAdresse('claude0815.github.io')).toBe(true);
    expect(istAlteAdresse('Claude0815.GitHub.io')).toBe(true);
    expect(istAlteAdresse('localhost')).toBe(false);
    expect(istAlteAdresse('schnitt.svscoding.de')).toBe(false);
  });
  it('verlinkt das zentrale Impressum und den Datenschutzhinweis', () => {
    expect(IMPRESSUM).toBe('https://svscoding.de/impressum/');
    expect(DATENSCHUTZ).toBe('https://svscoding.de/datenschutz/');
  });
});
