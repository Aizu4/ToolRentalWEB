# Sprawozdanie — Tool Rental

**Przedmiot:** Zaawansowane programowanie aplikacji bazodanowych
**Autor:** _(uzupełnić)_
**Repozytorium:** `tool_rental_web` (frontend) + `tool_rental_api` (backend)

---

## 1. Opis projektu i założenia

Aplikacja **Tool Rental** to webowy system wypożyczalni narzędzi budowlanych.
Niezalogowany użytkownik może przeglądać katalog narzędzi. Po założeniu konta
klient może wypożyczać narzędzia i zarządzać historią swoich wypożyczeń.
Administrator zarządza katalogiem, użytkownikami oraz wszystkimi wypożyczeniami
w systemie i ma wgląd w statystyki.

### Stos technologiczny

| Warstwa     | Technologia |
|-------------|-------------|
| Backend     | Java 26, Spring Boot 4, Spring Security, Spring Data JPA, Hibernate, QueryDSL, Lombok, JWT (jjwt), BCrypt |
| Frontend    | React 19 + TypeScript, Vite, React Router 7, Axios |
| Framework CSS / UI | **Ant Design 6** + **Tailwind CSS 4** |
| Wykresy     | `@ant-design/charts` |
| Baza danych | **PostgreSQL** (`jdbc:postgresql://localhost:5432/tool_rental`) |

### Role aplikacyjne

System rozróżnia trzy role (`Role` enum: `ADMIN`, `CUSTOMER`, `SUSPENDED`).
Wymagane przez zadanie dwie główne role to **Administrator** i
**Klient (Customer)**; `SUSPENDED` jest dodatkowym stanem zablokowanego konta.

| Funkcjonalność                                | Klient | Admin |
|-----------------------------------------------|:------:|:-----:|
| Rejestracja, logowanie                        | ✓      | ✓     |
| Przeglądanie katalogu narzędzi                | ✓      | ✓     |
| Wypożyczenie narzędzia                        | ✓      | —     |
| Anulowanie własnego wypożyczenia (PENDING)    | ✓      | —     |
| Historia własnych wypożyczeń                  | ✓      | ✓     |
| Edycja własnego profilu                       | ✓      | ✓     |
| Zarządzanie katalogiem (CRUD)                 | —      | ✓     |
| Lista i edycja wszystkich użytkowników        | —      | ✓     |
| Zawieszanie / odwieszanie kont                | —      | ✓     |
| Lista wszystkich wypożyczeń + zmiana statusu  | —      | ✓     |
| Statystyki (wykresy)                          | —      | ✓     |
| Reset bazy danych z danymi przykładowymi      | —      | ✓     |

## 2. Przypadki użycia (UML)

Diagramy w osobnych plikach (Mermaid):

- [`diagrams/use-case-admin.md`](diagrams/use-case-admin.md) — administrator
- [`diagrams/use-case-customer.md`](diagrams/use-case-customer.md) — klient

## 3. Diagram sekwencji

[`diagrams/sequence-rental.md`](diagrams/sequence-rental.md) — sekwencja
wypożyczenia narzędzia przez klienta (od kliknięcia w UI, przez filtr JWT,
kontroler i repozytorium, aż po zapis w bazie).

## 4. Struktura bazy danych

[`diagrams/er-diagram.md`](diagrams/er-diagram.md) — diagram ER z relacjami,
kluczami obcymi i ograniczeniami. Cztery tabele: `user`, `item`, `item_rental`,
`item_rental_update`. Adres klienta jest osadzony (`@Embeddable`) w wierszu
tabeli `user`. Pole `available_amount` narzędzia jest wyliczane formułą
Hibernate, a nie przechowywane w kolumnie.

## 5. Skrypt bazy danych

W katalogu `tool_rental_api/src/main/resources/db/` znajdują się dwa skrypty:

- `schema.sql` — `CREATE TABLE` dla wszystkich tabel z ograniczeniami
  (PK, FK, NOT NULL, UNIQUE, CHECK, indeksy).
- `sample-data.sql` — przykładowe dane (admin, trzech klientów, użytkownik
  zawieszony, 8 narzędzi, 7 wypożyczeń w różnych statusach).

Hasła w `sample-data.sql` są hashami BCrypt (`admin` / `password`).

### Reset bazy z poziomu aplikacji

Wymaganie 5 zakłada, że administrator może odtworzyć całą bazę z danymi
przykładowymi z poziomu aplikacji. Realizuje to:

- Endpoint **`POST /admin/db/reset`** (chroniony `@AdminOnly`) — wywołuje
  `SeedingService.wipeAndReseed()`, który kasuje wszystkie wiersze z
  `item_rental_update`, `item_rental`, `item`, `user`, resetuje sekwencje
  PostgreSQL, a następnie wywołuje `seedAll()` (5 użytkowników, 300 narzędzi, 250
  wypożyczeń z losowymi datami z ostatniego roku — żeby wykresy miały sens).
- Przycisk **„Reset DB with sample data"** na stronie `/admin/statistics` w
  panelu administratora (z potwierdzeniem `Popconfirm`).

## 6. Moduły aplikacji

### 6.1 Moduł logowania

- `POST /auth/register` — rejestracja klienta.
- `POST /auth/login` — zwraca JWT (ważny 24h, sekret w `app.jwt.secret`).
- Frontend: `LoginPage`, `RegisterPage`. Token przechowywany w `tokenStore`
  (localStorage) i automatycznie dołączany przez interceptor Axios.
- Backend: `JwtAuthFilter` dekoduje token, `UserDetailsServiceImpl` ładuje
  użytkownika, `SecurityConfig` konfiguruje Spring Security.

### 6.2 Moduły dla ról

Adnotacje `@AdminOnly`, `@CustomerOnly`, `@RequireAuth` opakowują Spring
Security `@PreAuthorize`. We frontendzie ten sam podział realizuje komponent
`ProtectedRoute` z `AuthContext`, a `MenuSider` ukrywa nieosiągalne pozycje.

### 6.3 Wybieranie, sortowanie i przeglądanie danych

Komponent `PagedTable` (`src/components/table/PagedTable.tsx`) zapewnia
sortowanie po kolumnach, wyszukiwanie po frazie i paginację. Backend wystawia
parametry `page`, `size`, `sort`, `s` na endpointach listujących
(`/items`, `/rentals`, `/users`); filtrowanie po frazie jest realizowane przez
predykaty QueryDSL.

### 6.4 Moduł statystyk (graficzny, czasowy)

Strona `/admin/statistics` (`src/pages/admin/StatisticsPage.tsx`) prezentuje
dwa wykresy zbudowane na `@ant-design/charts`:

- **Wypożyczenia w miesiącu** (`Column`) — liczba wypożyczeń pogrupowana po
  miesiącu, ostatnie 12 miesięcy. Dane z `GET /stats/rentals-per-month`.
- **Aktywne wypożyczenia w czasie** (`Area`) — dzienna liczba aktywnych
  wypożyczeń (status ≠ `CANCELLED`, gdzie `start_date ≤ dzień ≤ due_date`)
  w ostatnich 90 dniach. Dane z `GET /stats/active-rentals-over-time`.

### 6.5 Tryb połączenia z bazą danych

Plik `tool_rental_api/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/tool_rental
spring.datasource.username=tool_rental
spring.datasource.password=secret
spring.datasource.driver-class-name=org.postgresql.Driver
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.hibernate.ddl-auto=update
```

Aplikacja używa JDBC + dialektu PostgreSQL dla Hibernate, schemat synchronizowany
przy starcie (`ddl-auto=update`); skrypt referencyjny w `db/schema.sql`.

### 6.6 Kodowanie hasła

Hasła użytkowników są hashowane algorytmem **BCrypt**
(`org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder`) zanim
trafią do bazy. Implementacja jest umieszczona w setterze
`User.setPassword(rawPassword)` (encja sama hashuje przed zapisem), dzięki
czemu kod biznesowy nie może przypadkowo zapisać hasła w postaci jawnej.
W bazie kolumna `password` zawiera ciąg postaci
`$2a$10$<22-bajtowa-sól><31-znakowy-hash>`. Weryfikacja przy logowaniu odbywa
się przez `BCryptPasswordEncoder.matches`.

### 6.7 Baza danych

PostgreSQL — serwer dostępny pod `localhost:5432`, baza `tool_rental`. Wybór
podyktowany pełną zgodnością z JPA/Hibernate przez dialekt `PostgreSQLDialect`,
obsługą sekwencji, oraz powszechnym użyciem w środowiskach produkcyjnych.

## 7. Procedura instalacji i uruchamiania

### Wymagania

- **Java 26** (lub kompatybilna nowsza) w `JAVA_HOME`
- **Node.js 20+** i **npm**
- **PostgreSQL 16+** (serwer lokalny lub Docker)
- (opcjonalnie) **psql** do ręcznego uruchomienia skryptów `.sql`

### Krok 1 — backend

```bash
cd tool_rental_api
./gradlew bootRun         # uruchamia serwer na http://localhost:8080
```

Przy pierwszym starcie `DatabaseSeeder` zauważy, że baza jest pusta, i
zaseeduje dane przykładowe (5 użytkowników, 300 narzędzi, 250 wypożyczeń).

### Krok 2 — frontend

W osobnym terminalu:

```bash
cd tool_rental_web
npm install
npm run dev               # uruchamia Vite na http://localhost:5173
```

Aplikacja będzie strzelać do `http://localhost:8080` (zmienna
`VITE_API_BASE_URL` może to nadpisać).

### Krok 3 — logowanie

| Login        | Hasło      | Rola      |
|--------------|------------|-----------|
| `admin`      | `admin`    | ADMIN     |
| `user1..3`   | `password` | CUSTOMER  |
| `suspended1` | `password` | SUSPENDED |

### Krok 4 — reset bazy z aplikacji

Po zalogowaniu jako `admin` przejść do **Statistics** w menu bocznym i kliknąć
**Reset DB with sample data** → potwierdzić. Baza zostanie wyczyszczona i
ponownie zaseedowana w jednej transakcji.

### Krok 5 — ręczne odtworzenie schematu (opcjonalnie)

```bash
psql -U tool_rental -d tool_rental -f tool_rental_api/src/main/resources/db/schema.sql
psql -U tool_rental -d tool_rental -f tool_rental_api/src/main/resources/db/sample-data.sql
```

### Build produkcyjny

```bash
cd tool_rental_api && ./gradlew bootJar
cd tool_rental_web && npm run build         # artefakt w dist/
```

## 8. Źródła

- Spring Boot — <https://docs.spring.io/spring-boot/index.html>
- Spring Security — <https://docs.spring.io/spring-security/reference/index.html>
- Hibernate ORM — <https://hibernate.org/orm/documentation/>
- BCrypt (`spring-security-crypto`) —
  <https://docs.spring.io/spring-security/reference/features/authentication/password-storage.html>
- JJWT (jsonwebtoken/jjwt) — <https://github.com/jwtk/jjwt>
- PostgreSQL — <https://www.postgresql.org/docs/>
- React — <https://react.dev/>
- Vite — <https://vitejs.dev/>
- Ant Design — <https://ant.design/>
- Ant Design Charts — <https://charts.ant.design/>
- Tailwind CSS — <https://tailwindcss.com/>
- Mermaid (diagramy) — <https://mermaid.js.org/>
