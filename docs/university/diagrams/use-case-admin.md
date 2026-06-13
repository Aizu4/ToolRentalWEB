# Przypadki użycia — Administrator

```mermaid
flowchart LR
    admin([Administrator])

    subgraph System["Tool Rental"]
        login[Zaloguj się]
        items_browse[Przeglądaj katalog narzędzi]
        item_create[Dodaj nowe narzędzie]
        item_edit[Edytuj narzędzie]
        item_delete[Usuń narzędzie]

        users_list[Przeglądaj listę użytkowników]
        user_edit[Edytuj dane użytkownika]
        user_suspend[Zawieś / odwieś użytkownika]
        user_rentals[Zobacz wypożyczenia użytkownika]

        rentals_all[Przeglądaj wszystkie wypożyczenia]
        rental_status[Zmień status wypożyczenia]

        stats[Przeglądaj statystyki]
        db_reset[Zresetuj bazę danych z danymi przykładowymi]
    end

    admin --> login
    admin --> items_browse
    admin --> item_create
    admin --> item_edit
    admin --> item_delete
    admin --> users_list
    admin --> user_edit
    admin --> user_suspend
    admin --> user_rentals
    admin --> rentals_all
    admin --> rental_status
    admin --> stats
    admin --> db_reset
```

## Opis

Administrator ma pełny dostęp do systemu. Po zalogowaniu może zarządzać
katalogiem (CRUD narzędzi), użytkownikami (edycja, zawieszanie), oraz wszystkimi
wypożyczeniami (zmiana statusu: `PENDING → SENT → DELIVERED → RETURNED`).
Administrator widzi również moduł statystyk (wykresy czasowe) oraz może
zresetować bazę danych do stanu początkowego z danymi przykładowymi
(`POST /admin/db/reset`).
