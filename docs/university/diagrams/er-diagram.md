# Diagram encji (ER) — Struktura bazy danych

```mermaid
erDiagram
    USER ||--o{ ITEM_RENTAL : "wypożycza"
    ITEM ||--o{ ITEM_RENTAL : "jest wypożyczany w"
    ITEM_RENTAL ||--o{ ITEM_RENTAL_UPDATE : "ma historię"
    USER ||--o{ ITEM_RENTAL_UPDATE : "tworzy"

    USER {
        INTEGER  id PK
        TEXT     username UK "NOT NULL"
        TEXT     password "NOT NULL, BCrypt"
        TEXT     role "NOT NULL, ADMIN/CUSTOMER/SUSPENDED"
        TEXT     first_name
        TEXT     last_name
        TEXT     email UK
        TEXT     phone_number
        TEXT     suspension_reason
        TEXT     country
        TEXT     city
        TEXT     street_name
        TEXT     street_number
        TEXT     apartment
        TEXT     postal_code
    }

    ITEM {
        INTEGER  id PK
        TEXT     name "NOT NULL"
        TEXT     description
        TEXT     producer "NOT NULL"
        TEXT     model "NOT NULL"
        INTEGER  total_amount
        INTEGER  rent_period "NOT NULL, w dniach"
    }

    ITEM_RENTAL {
        INTEGER  id PK
        INTEGER  item_id FK "NOT NULL"
        INTEGER  user_id FK "NOT NULL"
        TEXT     start_date "NOT NULL, ISO date"
        TEXT     due_date "NOT NULL, ISO date"
        INTEGER  amount "NOT NULL, >= 1"
        TEXT     status "NOT NULL, PENDING/SENT/DELIVERED/RETURNED/CANCELLED/LOST"
    }

    ITEM_RENTAL_UPDATE {
        INTEGER  id PK
        INTEGER  rental_id FK "NOT NULL"
        TEXT     status "NOT NULL"
        INTEGER  created_by_id FK
        TEXT     created_at "NOT NULL, ISO timestamp"
    }
```

## Ograniczenia (constraints)

- **Klucze główne (PK):** każda tabela ma kolumnę `id` z `AUTOINCREMENT`.
- **Klucze obce (FK):**
  - `item_rental.item_id → item.id`
  - `item_rental.user_id → user.id`
  - `item_rental_update.rental_id → item_rental.id`
  - `item_rental_update.created_by_id → user.id`
- **Unikalność (UK):** `user.username`, `user.email`.
- **NOT NULL:** wszystkie wymagane pola oznaczone w diagramie.
- **CHECK:** `role ∈ {ADMIN, CUSTOMER, SUSPENDED}`,
  `status ∈ {PENDING, SENT, DELIVERED, RETURNED, CANCELLED, LOST}`,
  `amount >= 1`.
- **Adres (Address)** jest klasą `@Embeddable` w JPA — kolumny adresu znajdują
  się w tabeli `user` (a nie w osobnej tabeli).
- **Pole pochodne** `available_amount` w encji `Item` nie istnieje w schemacie
  — jest wyliczane formułą Hibernate na podstawie sumy aktywnych wypożyczeń.

Schemat tabel jest udokumentowany w pliku
`tool_rental_api/src/main/resources/db/schema.sql`.
