/**
 * Veröffentlichung unter einer eigenen Subdomain. Impressum und Datenschutzhinweis liegen zentral
 * auf der Startseite. Unter der alten github.io-Adresse erscheint vor dem Umzug ein Hinweis,
 * dass im Browser gespeicherte Entwürfe dort bleiben und vorher gesichert werden sollten.
 */
export const IMPRESSUM = 'https://svscoding.de/impressum/';
export const DATENSCHUTZ = 'https://svscoding.de/datenschutz/';

/** Die bisherige Adresse auf GitHub Pages; nach dem Umzug leitet GitHub sie weiter. */
export const ALTER_HOST = 'claude0815.github.io';

export function istAlteAdresse(host: string): boolean {
  return host.toLowerCase() === ALTER_HOST;
}
