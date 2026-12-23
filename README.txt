MEIN TODO – Version 1.0
=====================
Kostenlose installierbare Web-App (PWA), ohne Anmeldung oder Online-Datenbank.
Alle Aufgaben, Einstellungen und Anhänge werden ausschließlich lokal auf dem
jeweiligen Gerät im Browser bzw. in der installierten App gespeichert.

INSTALLATION ÜBER GITHUB PAGES
1. Neues öffentliches Repository (z. B. Mein-ToDo) auf GitHub erstellen.
   GitHub Pages ist für öffentliche Repositories im kostenlosen Plan nutzbar.
   Nur die leeren Programmdateien hochladen, niemals persönliche Sicherungen.
2. ZIP entpacken und alle enthaltenen Dateien direkt in das Hauptverzeichnis
   des Repositorys hochladen (index.html muss im Hauptverzeichnis liegen).
3. Unter Settings > Pages als Quelle "Deploy from a branch", main und /(root)
   wählen und speichern. Auf die bereitgestellte HTTPS-Adresse warten.
4. Android: Link in Chrome öffnen und über das Browsermenü "App installieren"
   oder "Zum Startbildschirm hinzufügen" auswählen.
5. iPhone: Link in Safari öffnen, Teilen > Zum Home-Bildschirm.
6. Den gleichen Link an andere Personen weitergeben. Jede Installation startet
   leer; private Aufgaben werden nicht mitgesendet.

WICHTIG
- Nach dem ersten vollständigen Laden funktioniert die App offline.
- Ein Termin ohne Uhrzeit gilt bis zum Ende des Tages. Nur nicht erledigte
  Aufgaben mit überschrittenem Fälligkeitsdatum sind überfällig.
- Erledigte Aufgaben sind grün und bleiben bis zum Archivieren sichtbar.
  Wiederkehrende Aufgaben werden beim Archivieren erneut angelegt.
- Erinnerungen: Die App ermöglicht den Download einer Kalenderdatei (.ics)
  mit Alarm. Im Kalender importieren und den Alarm prüfen. Die Web-App selbst
  garantiert keine Benachrichtigung, wenn sie geschlossen ist.
- Teilen von Dateien und Übernahme aus anderen Apps sind abhängig von Browser
  und Betriebssystem. Auf Android wurde ein Web Share Target vorbereitet.
  Als Alternative Text aus der Mail kopieren, Datei anhängen bzw. teilen.
  Die EML-Übernahme liest einfache Textinhalte, keine komplexen MIME-Mails.
- PDF: Aufgabe öffnen > PDF / Drucken; im Druckdialog als PDF speichern.
  Bilder werden in der Druckansicht angezeigt, andere Anhänge als Dateinamen.
- Beim Wechsel des Handys oder Löschen von Browserdaten können lokale Daten
  verloren gehen. Regelmäßig Einstellungen > Datensicherung erstellen nutzen
  und die JSON-Datei an einem sicheren Ort aufbewahren. Wiederherstellen
  ersetzt die aktuell gespeicherten Daten nach Bestätigung.
- Die Sicherungsdatei enthält auch Bilder/Anhänge. NICHT öffentlich hochladen.
- Diese erste Version wurde statisch und durch automatisierte Logiktests
  geprüft. Installation und geräteabhängige Funktionen (Teilen, Kamera,
  Kalenderimport und Offlinebetrieb) müssen auf Android/iPhone getestet werden.
