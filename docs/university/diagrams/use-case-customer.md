# Przypadki użycia — Klient (CUSTOMER)

```mermaid
flowchart LR
    guest([Niezalogowany])
    customer([Klient])

    subgraph System["Tool Rental"]
        register[Zarejestruj konto]
        login[Zaloguj się]
        items_browse[Przeglądaj katalog narzędzi]
        item_details[Zobacz szczegóły narzędzia]

        rent_create[Wypożycz narzędzie]
        rent_cancel[Anuluj wypożyczenie</br>w stanie PENDING]
        rent_mine[Zobacz moje wypożyczenia]
        rent_details[Zobacz szczegóły wypożyczenia]

        profile_view[Zobacz mój profil]
        profile_edit[Edytuj mój profil]
    end

    guest --> register
    guest --> login
    guest --> items_browse
    guest --> item_details

    customer --> items_browse
    customer --> item_details
    customer --> rent_create
    customer --> rent_cancel
    customer --> rent_mine
    customer --> rent_details
    customer --> profile_view
    customer --> profile_edit
```

## Opis

Niezalogowany użytkownik może przeglądać katalog narzędzi i zarejestrować nowe
konto. Zarejestrowany klient dodatkowo może wypożyczać narzędzia (jeśli stan
magazynowy `availableAmount > 0`), anulować własne wypożyczenia będące w stanie
`PENDING`, oglądać historię swoich wypożyczeń oraz edytować swoje dane
profilowe. Użytkownik z rolą `SUSPENDED` może się logować i przeglądać dane,
ale nie może wypożyczać.
