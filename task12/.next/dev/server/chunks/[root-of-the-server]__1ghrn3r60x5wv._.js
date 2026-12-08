module.exports=[(()=>{"use strict";return["[project]/app/api/transactions/route.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$container$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/container.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/http.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validation$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/validation.js [app-route] (ecmascript)");
;
;
;
;
const dynamic = 'force-dynamic';
async function GET(request) {
    try {
        const query = Object.fromEntries(request.nextUrl.searchParams);
        const { error: validationError, value } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validation$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateTransactionFilters"])(query);
        if (validationError) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsonError"])(validationError, 400);
        }
        const { transactions } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$container$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getRepositories"])();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(transactions.findAll(value));
    } catch (error) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverError"])(error);
    }
}
async function POST(request) {
    try {
        const { categories, transactions } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$container$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getRepositories"])();
        const { error: validationError, value } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validation$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateTransactionInput"])(await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readJson"])(request), categories);
        if (validationError) {
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsonError"])(validationError, 400);
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(transactions.create(value), {
            status: 201
        });
    } catch (error) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$http$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["serverError"])(error);
    }
}
}),"[project]/lib/config.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DB_FILE",
    ()=>DB_FILE
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
;
const DB_FILE = process.env.VERCEL ? '/tmp/database.sqlite' : __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), 'database.sqlite');
}),"[project]/lib/container.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getRepositories",
    ()=>getRepositories
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$lazy$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/lazy.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$repositories$2f$categoriesRepository$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/repositories/categoriesRepository.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$repositories$2f$transactionsRepository$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/repositories/transactionsRepository.js [app-route] (ecmascript)");
;
;
;
;
const getRepositories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$lazy$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createLazy"])(()=>{
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getDb"])();
    return {
        categories: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$repositories$2f$categoriesRepository$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createCategoriesRepository"])(db),
        transactions: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$repositories$2f$transactionsRepository$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createTransactionsRepository"])(db)
    };
});
}),"[project]/lib/db.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createDatabase",
    ()=>createDatabase,
    "getDb",
    ()=>getDb
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$better$2d$sqlite3__$5b$external$5d$__$28$better$2d$sqlite3$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$better$2d$sqlite3$29$__ = __turbopack_context__.i("[externals]/better-sqlite3 [external] (better-sqlite3, cjs, [project]/node_modules/better-sqlite3)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/config.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$lazy$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/lazy.js [app-route] (ecmascript)");
;
;
;
const SCHEMA = `
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK(type IN ('income', 'expense'))
);

CREATE TABLE IF NOT EXISTS transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  amount REAL NOT NULL,
  category_id INTEGER NOT NULL,
  date TEXT NOT NULL,
  comment TEXT,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
`;
const SEED_CATEGORIES = [
    {
        name: 'Еда',
        type: 'expense'
    },
    {
        name: 'Транспорт',
        type: 'expense'
    },
    {
        name: 'Зарплата',
        type: 'income'
    }
];
function seedCategories(db) {
    const { count } = db.prepare('SELECT COUNT(*) AS count FROM categories').get();
    if (count > 0) {
        return;
    }
    const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
    const insertAll = db.transaction((items)=>{
        items.forEach(({ name, type })=>insert.run(name, type));
    });
    insertAll(SEED_CATEGORIES);
}
function createDatabase(filePath) {
    const db = new __TURBOPACK__imported__module__$5b$externals$5d2f$better$2d$sqlite3__$5b$external$5d$__$28$better$2d$sqlite3$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$better$2d$sqlite3$29$__["default"](filePath);
    db.pragma('foreign_keys = ON');
    db.exec(SCHEMA);
    seedCategories(db);
    return db;
}
const getDb = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$lazy$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createLazy"])(()=>createDatabase(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$config$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DB_FILE"]));
}),"[project]/lib/http.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "jsonError",
    ()=>jsonError,
    "readJson",
    ()=>readJson,
    "serverError",
    ()=>serverError
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
function jsonError(message, status) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: message
    }, {
        status
    });
}
function serverError(error) {
    console.error(error);
    return jsonError('Внутренняя ошибка сервера', 500);
}
async function readJson(request) {
    try {
        return await request.json();
    } catch  {
        return null;
    }
}
}),"[project]/lib/lazy.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createLazy",
    ()=>createLazy
]);
function createLazy(factory) {
    let instance = null;
    return function getInstance() {
        if (instance === null) {
            instance = factory();
        }
        return instance;
    };
}
}),"[project]/lib/repositories/categoriesRepository.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createCategoriesRepository",
    ()=>createCategoriesRepository
]);
function createCategoriesRepository(db) {
    const selectAll = db.prepare('SELECT id, name, type FROM categories ORDER BY id');
    const selectById = db.prepare('SELECT id, name, type FROM categories WHERE id = ?');
    const insert = db.prepare('INSERT INTO categories (name, type) VALUES (?, ?)');
    function findAll() {
        return selectAll.all();
    }
    function findById(id) {
        return selectById.get(id);
    }
    function create({ name, type }) {
        const { lastInsertRowid } = insert.run(name, type);
        return selectById.get(lastInsertRowid);
    }
    return {
        findAll,
        findById,
        create
    };
}
}),"[project]/lib/repositories/transactionsRepository.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createTransactionsRepository",
    ()=>createTransactionsRepository
]);
const SELECT_BASE = `
SELECT t.id, t.amount, t.category_id, t.date, t.comment,
       c.name AS category_name, c.type AS type
FROM transactions t
JOIN categories c ON c.id = t.category_id
`;
function createTransactionsRepository(db) {
    const selectById = db.prepare(`${SELECT_BASE} WHERE t.id = ?`);
    const insert = db.prepare('INSERT INTO transactions (amount, category_id, date, comment) VALUES (?, ?, ?, ?)');
    const update = db.prepare('UPDATE transactions SET amount = ?, category_id = ?, date = ?, comment = ? WHERE id = ?');
    const remove = db.prepare('DELETE FROM transactions WHERE id = ?');
    function findAll(filters) {
        const conditions = [];
        const params = [];
        if (filters.categoryId !== undefined) {
            conditions.push('t.category_id = ?');
            params.push(filters.categoryId);
        }
        if (filters.type !== undefined) {
            conditions.push('c.type = ?');
            params.push(filters.type);
        }
        if (filters.from !== undefined) {
            conditions.push('t.date >= ?');
            params.push(filters.from);
        }
        if (filters.to !== undefined) {
            conditions.push('t.date <= ?');
            params.push(filters.to);
        }
        const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
        return db.prepare(`${SELECT_BASE} ${where} ORDER BY t.date DESC, t.id DESC`).all(...params);
    }
    function findById(id) {
        return selectById.get(id);
    }
    function create({ amount, categoryId, date, comment }) {
        const { lastInsertRowid } = insert.run(amount, categoryId, date, comment);
        return selectById.get(lastInsertRowid);
    }
    function updateById(id, { amount, categoryId, date, comment }) {
        const { changes } = update.run(amount, categoryId, date, comment, id);
        return changes === 0 ? undefined : selectById.get(id);
    }
    function deleteById(id) {
        return remove.run(id).changes > 0;
    }
    return {
        findAll,
        findById,
        create,
        updateById,
        deleteById
    };
}
}),"[project]/lib/validation.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TYPES",
    ()=>TYPES,
    "isValidDate",
    ()=>isValidDate,
    "parseId",
    ()=>parseId,
    "validateCategoryInput",
    ()=>validateCategoryInput,
    "validateTransactionFilters",
    ()=>validateTransactionFilters,
    "validateTransactionInput",
    ()=>validateTransactionInput
]);
const TYPES = [
    'income',
    'expense'
];
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const CATEGORY_NAME_MAX_LENGTH = 50;
const COMMENT_MAX_LENGTH = 200;
function parseId(value) {
    const id = Number(value);
    return Number.isInteger(id) && id > 0 ? id : null;
}
function isValidDate(value) {
    if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
        return false;
    }
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
function validateCategoryInput(body) {
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    if (name.length === 0) {
        return {
            error: 'Название категории обязательно'
        };
    }
    if (name.length > CATEGORY_NAME_MAX_LENGTH) {
        return {
            error: `Название категории не длиннее ${CATEGORY_NAME_MAX_LENGTH} символов`
        };
    }
    if (!TYPES.includes(body.type)) {
        return {
            error: 'Тип категории должен быть income или expense'
        };
    }
    return {
        value: {
            name,
            type: body.type
        }
    };
}
function validateTransactionInput(body, categoriesRepository) {
    const { amount, category_id: categoryId, date, comment } = body ?? {};
    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
        return {
            error: 'Сумма должна быть числом больше 0'
        };
    }
    if (!Number.isInteger(categoryId)) {
        return {
            error: 'Укажите категорию'
        };
    }
    if (!categoriesRepository.findById(categoryId)) {
        return {
            error: 'Категория не существует'
        };
    }
    if (!isValidDate(date)) {
        return {
            error: 'Дата должна быть в формате ГГГГ-ММ-ДД'
        };
    }
    let normalizedComment = null;
    if (comment !== undefined && comment !== null) {
        if (typeof comment !== 'string') {
            return {
                error: 'Комментарий должен быть строкой'
            };
        }
        const trimmedComment = comment.trim();
        if (trimmedComment.length > COMMENT_MAX_LENGTH) {
            return {
                error: `Комментарий не длиннее ${COMMENT_MAX_LENGTH} символов`
            };
        }
        normalizedComment = trimmedComment.length > 0 ? trimmedComment : null;
    }
    return {
        value: {
            amount,
            categoryId,
            date,
            comment: normalizedComment
        }
    };
}
function validateTransactionFilters(query) {
    const filters = {};
    if (query.category_id !== undefined) {
        const categoryId = parseId(query.category_id);
        if (categoryId === null) {
            return {
                error: 'category_id должен быть положительным целым числом'
            };
        }
        filters.categoryId = categoryId;
    }
    if (query.type !== undefined) {
        if (!TYPES.includes(query.type)) {
            return {
                error: 'type должен быть income или expense'
            };
        }
        filters.type = query.type;
    }
    if (query.from !== undefined) {
        if (!isValidDate(query.from)) {
            return {
                error: 'from должен быть датой в формате ГГГГ-ММ-ДД'
            };
        }
        filters.from = query.from;
    }
    if (query.to !== undefined) {
        if (!isValidDate(query.to)) {
            return {
                error: 'to должен быть датой в формате ГГГГ-ММ-ДД'
            };
        }
        filters.to = query.to;
    }
    if (filters.from !== undefined && filters.to !== undefined && filters.from > filters.to) {
        return {
            error: 'Дата from не может быть позже даты to'
        };
    }
    return {
        value: filters
    };
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1ghrn3r60x5wv._.js.map