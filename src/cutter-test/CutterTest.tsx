import { t } from '../i18n/de';
import { DATENSCHUTZ, IMPRESSUM, istAlteAdresse } from '../umzug';
import { Checkliste, DxfTest, Protokoll, Testauftrag, Umgebung, Verbindung } from './Abschnitte';

/** Testseite für Stufe 0: Lässt sich ein Silhouette-Cutter direkt aus dem Browser ansteuern? */
export function CutterTest() {
  return (
    <main class="cutter-test">
      {istAlteAdresse(location.hostname) && (
        <p class="umzug-hinweis" role="note" data-testid="umzug-hinweis">
          {t.cutterTest.umzugHinweis}
        </p>
      )}
      <h1>{t.cutterTest.titel}</h1>
      <p>{t.cutterTest.beschreibung}</p>
      <p>
        <a href="https://github.com/claude0815/silhouette/blob/main/docs/machbarkeitstest/ABLAUF.md">{t.cutterTest.ablauf}</a>
      </p>
      <Umgebung />
      <Verbindung />
      <Testauftrag />
      <Protokoll />
      <DxfTest />
      <Checkliste />
      <p>
        <a href="./">{t.cutterTest.zurApp}</a> · <a href="./#ueber">{t.app.ueber}</a> · {t.app.lizenz} ·{' '}
        <a href={IMPRESSUM} target="_blank" rel="noopener">
          {t.app.impressum}
        </a>{' '}
        ·{' '}
        <a href={DATENSCHUTZ} target="_blank" rel="noopener">
          {t.app.datenschutz}
        </a>
      </p>
    </main>
  );
}
