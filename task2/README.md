Реализован компонент поиска пользователей с фильтрацией по имени.

Состояние:`useState<User[]>(INITIAL_DATA)-явное указание дженерика.
Обработчики:`handleSearch`:`React.ChangeEvent<HTMLInputElement>`
`handleClear`:`React.Mouseevent<HTMLButtonElement>`

`React.ChangeEvent<HTMLInputElement>`даёт доступ к `event.target.value` с корректной типизацией.
`React.Mouseevent<HTMLButtonElement>` позволяет типизировать событие клика.
Дженерики в `useState` необходимы когда начальное значение-пустой массив,чтобы TypeScript знал тип элементов.

Выводится сообщение "Ничего не найдено" при пустом результате.
Полное отсутствие `any`.

- Поиск пользователей по имени в реальном времени
- Кнопка очистки фильтра