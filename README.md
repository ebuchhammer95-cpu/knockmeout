# knockmeout

Webapp mit **Spring Boot** (Java 21) im Backend und **React + TypeScript** (Vite) im Frontend,
gebaut mit **Gradle** (Kotlin DSL, Multi-Projekt).

```
backend/    Spring Boot 4.2 (Gradle-Subprojekt :backend)
frontend/   React 19 + TypeScript + Vite (Gradle-Subprojekt :frontend)
gradlew     Gradle-Wrapper – keine lokale Gradle-Installation nötig
```

## Voraussetzungen

Nur ein **JDK 21** (z. B. `JAVA_HOME` darauf setzen). Node.js wird von Gradle automatisch
heruntergeladen (Version in `frontend/build.gradle.kts`, landet in `frontend/.node/`).

## Starten

```bash
./gradlew dev
```

Startet Backend (http://localhost:8080) und Frontend-Dev-Server (http://localhost:5173) parallel.
Die App läuft unter **http://localhost:5173**. Strg+C beendet beides.

Einzeln:

```bash
./gradlew :backend:bootRun
./gradlew :frontend:dev
```

## Weitere Tasks

| Task                     | Zweck                                         |
|--------------------------|-----------------------------------------------|
| `./gradlew build`        | Backend kompilieren + testen, Frontend bauen  |
| `./gradlew :backend:test`| Backend-Tests                                 |
| `./gradlew :frontend:npmInstall` | npm-Abhängigkeiten installieren       |
| `./gradlew :frontend:npm_install_<paket>` | npm-Paket hinzufügen (z. B. `npm_install_axios`) |
| `./gradlew clean`        | Build-Ausgaben löschen                        |

## Wie das Frontend das Backend erreicht

Das Frontend ruft relative Pfade wie `/api/hello` auf. Der Vite-Dev-Server leitet alles unter
`/api` an `http://localhost:8080` weiter (siehe `frontend/vite.config.ts`), daher braucht das
Backend kein CORS. Neue REST-Endpunkte gehören also unter `/api/...`.

Beispiel-Endpunkt: `GET /api/hello?name=Elli` → `{"message":"Hallo, Elli!","timestamp":"..."}`
