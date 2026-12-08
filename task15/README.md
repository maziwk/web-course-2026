# Todo-list на Angular (лабораторные №15–16, часть 1)

Мини-проект на Angular: список задач с добавлением, переключением статуса, удалением, фильтрами и счётчиками. Работа со списком вынесена в сервис `TodoService`, который внедряется в компонент через конструктор.

## Как развернуть

Здесь лежит только папка `src/`: остальные файлы проекта (`angular.json`, `package.json`, конфигурации TypeScript) создаёт Angular CLI.

1. `npm install -g @angular/cli`
2. `ng new todo-angular --style=css --routing=false` (на вопросы про SSR и прочее отвечать «No»)
3. В созданном проекте удалить `src/app/` целиком (вместе с `app.config.ts`, `app.routes.ts` и `app.spec.ts`, если они есть) и файл `src/main.ts`.
4. Скопировать из этого архива в проект папку `src/app/` и файлы `src/main.ts`, `src/index.html`, `src/styles.css`.
5. `ng serve`, открыть http://localhost:4200.

## Структура `src/app`

- `todo.model.ts` — интерфейсы, реестр фильтров и валидация текста
- `todo.service.ts` — хранение и операции над задачами (`@Injectable`)
- `app.ts`, `app.html`, `app.css` — компонент: свойства, методы и шаблон с `[(ngModel)]`, `*ngFor`, `*ngIf`

## Что где применено

- `@Component` со свойствами (`newText`, `activeFilter`, `visibleTodos`) и методами (`addTodo`, `toggleTodo`, `removeTodo`, `setFilter`)
- `[(ngModel)]` из `FormsModule` — двусторонняя привязка поля ввода
- `*ngFor` — список задач и кнопки фильтров, `*ngIf` — сообщение об ошибке и надпись «Задач нет»
- сервис `TodoService` с внедрением зависимости

## Сравнение с React

В React состояние лежит в `useState` внутри компонента, и для поля ввода нужно вручную связывать `value` и `onChange`, а в Angular то же самое делает `[(ngModel)]` одной записью в шаблоне. Для общей логики в React использовали отдельный хук `useTodos`, а здесь её место занял сервис, который Angular сам создаёт и подставляет в конструктор компонента. Шаблон в Angular отделён от класса (`app.html` рядом с `app.ts`), тогда как в React разметка и логика записаны в одном JSX-файле.
