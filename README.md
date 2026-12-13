# Zelda-karakterer – React + ASP.NET Core

Liten fullstack-app for å lagre karakterer fra Zelda-universet. Frontend i **React + TypeScript**, backend i **ASP.NET Core Web API** med **Entity Framework Core** og **SQLite**.

![Skjermbilde av appen](docs/screenshot.png)

## Funksjonalitet

- Registrer nye karakterer i et skjema
- Se alle lagrede karakterer (henter dem fra API-et)
- Slett karakterer

## API

| Metode | Endepunkt | Beskrivelse |
|---|---|---|
| `GET` | `/api/characters` | Alle karakterer |
| `GET` | `/api/characters/{id}` | Én karakter |
| `POST` | `/api/characters` | Ny karakter (`{ "name": "Link" }`) |
| `DELETE` | `/api/characters/{id}` | Slett karakter |

## Kjør lokalt

```bash
# Backend: http://localhost:5151 (lager Zelda.db automatisk)
cd backend
dotnet run --launch-profile http
```

```bash
# Frontend: http://localhost:5173
cd frontend
npm install
npm run dev
```

## Om prosjektet

Startet som en halvferdig øving i webutvikling (skjemaet og servicen for `POST`). Siden er den gjort ferdig og kjørbar:

- **Backend:** `Character`-modell, `ZeldaContext` (EF Core + SQLite) og `CharactersController` med GET/POST/DELETE. CORS er lagt til, og malfilene for `WeatherForecast` er fjernet.
- **Frontend:** `CharacterList`-komponent, `getCharacters`/`deleteCharacter` i servicen og styling.
- Tre små rettelser i den opprinnelige koden: feltnavnet i `ICharacter` (`bane` → `name`), API-adressen i servicen var tom, og en skrivefeil i headeren (`Content-Typee`).
