# Diagram sekwencji — Wypożyczenie narzędzia

Scenariusz: zalogowany klient klika *Wypożycz* na stronie szczegółów narzędzia,
podaje datę i liczbę sztuk, a aplikacja zapisuje wypożyczenie w bazie i zwraca
potwierdzenie.

```mermaid
sequenceDiagram
    actor Customer as Klient (przeglądarka)
    participant React as Frontend React
    participant API as Backend Spring (REST)
    participant Sec as Filtr JWT / Spring Security
    participant Svc as ItemRentalController
    participant Repo as JPA / Hibernate
    participant DB as PostgreSQL

    Customer->>React: Klik "Wypożycz" + formularz<br/>(itemId, startDate, amount)
    React->>API: POST /rentals<br/>Authorization: Bearer <JWT>
    API->>Sec: JwtAuthFilter.doFilter()
    Sec->>Sec: Dekoduj JWT, ustaw SecurityContext
    Sec->>Svc: @CustomerOnly check ok
    Svc->>Repo: itemRepository.findByIdForUpdate(itemId)
    Repo->>DB: SELECT ... FOR UPDATE
    DB-->>Repo: Item (z availableAmount)
    Repo-->>Svc: Item

    alt amount > availableAmount
        Svc-->>API: 400 Bad Request
        API-->>React: 400
        React-->>Customer: Komunikat o błędzie
    else stan magazynowy ok
        Svc->>Repo: itemRentalRepository.save(rental)
        Repo->>DB: INSERT INTO item_rental ...
        DB-->>Repo: id
        Svc->>Repo: itemRentalUpdateRepository.save(update)
        Repo->>DB: INSERT INTO item_rental_update ...
        Svc-->>API: 201 Created + ItemRental
        API-->>React: 201 + JSON
        React-->>Customer: Przekierowanie na /rentals/{id}<br/>+ powiadomienie sukcesu
    end
```

## Opis

Żądanie przechodzi przez filtr `JwtAuthFilter`, który dekoduje token JWT i
ustawia `SecurityContext`. Adnotacja `@CustomerOnly` (oparta o
`@PreAuthorize("hasRole('CUSTOMER')")`) blokuje dostęp gościom i adminom.
`findByIdForUpdate` zakłada blokadę pesymistyczną na rekordzie narzędzia, dzięki
czemu dwie równoległe transakcje nie mogą jednocześnie zarezerwować ostatniej
dostępnej sztuki. Pole `availableAmount` jest wyliczane przez Hibernate
(`@Formula`) na podstawie sumy aktywnych wypożyczeń.
