MEIN TODO – Version 1.2.1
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
- Erledigte Aufgaben bleiben am Tag der Erledigung sichtbar. Am nächsten Tag
  werden sie beim Öffnen der App automatisch archiviert. Manuelles Archivieren
  ist weiterhin möglich. Wiederkehrende Aufgaben werden beim Archivieren erneut
  angelegt. Der Zähler „Heute erledigt“ zählt nur den jeweiligen Kalendertag.
- Erinnerungen: Nach dem Speichern der Aufgabe kann ein Termin (Fälligkeit oder
  Wiedervorlage) mit Uhrzeit und Alarm in einer Kalenderansicht ausgewählt werden.
  Der direkte Android-Kalenderaufruf ist abhängig vom Browser und Kalender.
  Alternativ die .ics-Datei teilen bzw. in Downloads speichern und über einen
  geeigneten Kalenderimport öffnen, oder Termindaten kopieren. Ein Download
  allein bedeutet nicht, dass der Termin angelegt wurde. Google Kalender ist
  optional, falls dieser mit Samsung Kalender synchronisiert ist. Den Termin
  und den Alarm immer im Kalender bestätigen und überprüfen. Die Web-App selbst
  garantiert keine Benachrichtigung, wenn sie geschlossen ist.
- Teilen von Dateien und Übernahme aus anderen Apps sind abhängig von Browser
  und Betriebssystem. Auf Android wurde ein Web Share Target vorbereitet.
  Als Alternative Text aus der Mail kopieren, Datei anhängen bzw. teilen.
  Direkte Galerieauswahl erneut eingebaut; wenn Android ein Bild nicht
  lesbar liefert, steht die bewährte Dateiauswahl als Ausweichweg bereit.
  Die EML-Übernahme liest einfache Textinhalte, keine komplexen MIME-Mails.
- PDF: Aufgabe öffnen > PDF / Drucken; im Druckdialog als PDF speichern.
  Bilder werden in der Druckansicht angezeigt, andere Anhänge als Dateinamen.
- Beim Wechsel des Handys oder Löschen von Browserdaten können lokale Daten
  verloren gehen. Regelmäßig Einstellungen > Datensicherung erstellen nutzen
  und die JSON-Datei an einem sicheren Ort aufbewahren. Wiederherstellen
  ersetzt die aktuell gespeicherten Daten nach Bestätigung.
- Die Sicherungsdatei enthält auch Bilder/Anhänge. NICHT öffentlich hochladen.
- Das Update wurde statisch und durch automatisierte Logiktests geprüft.
  Die geräteabhängigen Änderungen (Galerie, Zurücktaste, Kalender, Wiederöffnen)
  müssen auf dem konkreten Telefon getestet werden.
- Für Updates vor dem Hochladen eine Datensicherung erstellen. Keine
  Browserdaten löschen. Die lokale Datenbank und die bisher verwendeten
  Speicherkennungen bleiben unverändert.
