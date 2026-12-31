/**
 * sql-engine.js — Zero-dependency Relational SQL Engine for Modul 05
 * Pure AST parser & evaluator (no eval/new Function) supporting:
 * SELECT [DISTINCT], FROM, INNER/LEFT JOIN ... ON, WHERE (AND/OR/NOT/IN/BETWEEN/LIKE/IS NULL),
 * GROUP BY, HAVING, ORDER BY, LIMIT/OFFSET, Aggregates (COUNT/SUM/AVG/MIN/MAX),
 * Scalar functions (ROUND, UPPER, LOWER, COALESCE, LENGTH), CASE WHEN ... THEN ... ELSE ... END,
 * CREATE TABLE, INSERT INTO, UPDATE ... SET ... WHERE, DELETE FROM ... WHERE.
 */

export class SqlError extends Error {
  constructor(message) {
    super(message);
    this.name = "SqlError";
  }
}

const KEYWORDS = new Set([
  "SELECT", "DISTINCT", "FROM", "AS", "WHERE", "AND", "OR", "NOT", "IN",
  "BETWEEN", "LIKE", "IS", "NULL", "JOIN", "INNER", "LEFT", "OUTER", "ON",
  "GROUP", "BY", "HAVING", "ORDER", "ASC", "DESC", "LIMIT", "OFFSET",
  "INSERT", "INTO", "VALUES", "UPDATE", "SET", "DELETE", "CREATE", "DROP", "TABLE",
  "IF", "EXISTS", "CASE", "WHEN", "THEN", "ELSE", "END", "TRUE", "FALSE",
  "PRIMARY", "KEY", "INTEGER", "INT", "TEXT", "REAL", "NUMERIC", "VARCHAR"
]);

/* ===========================
   1. TOKENIZER
   =========================== */
function tokenize(sql) {
  const tokens = [];
  let i = 0;
  const len = sql.length;

  while (i < len) {
    const ch = sql[i];
    if (/\s/.test(ch)) { i++; continue; }

    // Line comment --
    if (ch === "-" && sql[i + 1] === "-") {
      while (i < len && sql[i] !== "\n") i++;
      continue;
    }
    // Block comment /* ... */
    if (ch === "/" && sql[i + 1] === "*") {
      i += 2;
      while (i < len && !(sql[i] === "*" && sql[i + 1] === "/")) i++;
      i += 2;
      continue;
    }

    // String literal '...' (SQL standard single quotes; '' escapes quote)
    if (ch === "'") {
      i++;
      let out = "";
      let closed = false;
      while (i < len) {
        if (sql[i] === "'" && sql[i + 1] === "'") { out += "'"; i += 2; continue; }
        if (sql[i] === "'") { closed = true; i++; break; }
        out += sql[i++];
      }
      if (!closed) throw new SqlError("Tanda kutip tunggal (') pada teks SQL belum ditutup.");
      tokens.push({ type: "STRING", value: out });
      continue;
    }

    // Quoted identifier "..."
    if (ch === '"') {
      i++;
      let out = "";
      let closed = false;
      while (i < len) {
        if (sql[i] === '"') { closed = true; i++; break; }
        out += sql[i++];
      }
      if (!closed) throw new SqlError('Tanda kutip ganda (") belum ditutup.');
      tokens.push({ type: "IDENT", value: out });
      continue;
    }

    // Number
    if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(sql[i + 1] || ""))) {
      let num = "";
      let isFloat = false;
      while (i < len && /[0-9]/.test(sql[i])) num += sql[i++];
      if (sql[i] === "." && /[0-9]/.test(sql[i + 1] || "")) {
        isFloat = true;
        num += sql[i++];
        while (i < len && /[0-9]/.test(sql[i])) num += sql[i++];
      }
      tokens.push({ type: "NUMBER", value: isFloat ? parseFloat(num) : parseInt(num, 10) });
      continue;
    }

    // Two-char operators
    const two = sql.slice(i, i + 2);
    if (["<=", ">=", "!=", "<>", "||"].includes(two)) {
      tokens.push({ type: "OP", value: two });
      i += 2;
      continue;
    }

    // Single-char punctuation/operators
    if ("(),.;=<>+-*/%".includes(ch)) {
      tokens.push({ type: ch === ";" ? "SEMI" : "OP", value: ch });
      i++;
      continue;
    }

    // Identifier / Keyword
    if (/[A-Za-z_]/.test(ch)) {
      let word = "";
      while (i < len && /[A-Za-z0-9_]/.test(sql[i])) word += sql[i++];
      const up = word.toUpperCase();
      tokens.push({ type: KEYWORDS.has(up) ? "KW" : "IDENT", value: KEYWORDS.has(up) ? up : word, raw: word });
      continue;
    }

    throw new SqlError(`Karakter tidak dikenali dalam SQL: '${ch}'`);
  }

  tokens.push({ type: "EOF", value: "" });
  return tokens;
}

/* ===========================
   2. PARSER
   =========================== */
function parseStatements(tokens) {
  let pos = 0;
  const cur = () => tokens[pos];
  const peek = (k = 1) => tokens[pos + k] || tokens[tokens.length - 1];
  const advance = () => tokens[pos++];

  const isKw = (kw, tok = cur()) => tok.type === "KW" && tok.value === kw;
  const isOp = (op, tok = cur()) => tok.type === "OP" && tok.value === op;

  function matchKw(kw) {
    if (isKw(kw)) { pos++; return true; }
    return false;
  }
  function expectKw(kw) {
    if (!matchKw(kw)) throw new SqlError(`Sintaks SQL kurang tepat: diharapkan kata kunci '${kw}', ditemukan '${cur().value || "akhir query"}'.`);
  }
  function matchOp(op) {
    if (isOp(op)) { pos++; return true; }
    return false;
  }
  function expectOp(op) {
    if (!matchOp(op)) throw new SqlError(`Diharapkan '${op}', ditemukan '${cur().value || "akhir query"}'.`);
  }
  function expectIdent(label = "nama") {
    const t = cur();
    if (t.type === "IDENT" || t.type === "KW") {
      pos++;
      return t.raw || t.value;
    }
    throw new SqlError(`Diharapkan ${label} yang valid, ditemukan '${t.value || "akhir query"}'.`);
  }

  function parseOptionalAlias() {
    if (matchKw("AS")) return expectIdent("alias");
    if (cur().type === "IDENT") return advance().value;
    return null;
  }

  function parseProgram() {
    const stmts = [];
    while (cur().type !== "EOF") {
      while (cur().type === "SEMI") pos++;
      if (cur().type === "EOF") break;
      stmts.push(parseStatement());
      while (cur().type === "SEMI") pos++;
    }
    return stmts;
  }

  function parseStatement() {
    if (isKw("SELECT")) return parseSelect();
    if (isKw("INSERT")) return parseInsert();
    if (isKw("UPDATE")) return parseUpdate();
    if (isKw("DELETE")) return parseDelete();
    if (isKw("CREATE")) return parseCreateTable();
    if (isKw("DROP")) return parseDropTable();
    throw new SqlError(`Perintah SQL '${cur().value}' belum didukung. Gunakan SELECT, INSERT, UPDATE, DELETE, CREATE TABLE, atau DROP TABLE.`);
  }

  function parseSelect() {
    expectKw("SELECT");
    const distinct = matchKw("DISTINCT");
    const columns = [];
    while (true) {
      if (isOp("*")) {
        advance();
        columns.push({ type: "Star", table: null });
      } else if ((cur().type === "IDENT" || cur().type === "KW") && isOp(".", peek(1)) && isOp("*", peek(2))) {
        const tbl = advance().value;
        advance(); // '.'
        advance(); // '*'
        columns.push({ type: "Star", table: tbl });
      } else {
        const expr = parseExpr();
        const alias = parseOptionalAlias();
        columns.push({ type: "SelectItem", expr, alias });
      }
      if (!matchOp(",")) break;
    }

    let from = null;
    const joins = [];
    if (matchKw("FROM")) {
      const tableName = expectIdent("nama tabel");
      const alias = parseOptionalAlias();
      from = { table: tableName, alias: alias || tableName };

      while (isKw("JOIN") || isKw("INNER") || isKw("LEFT")) {
        let joinType = "INNER";
        if (matchKw("LEFT")) {
          matchKw("OUTER");
          expectKw("JOIN");
          joinType = "LEFT";
        } else {
          matchKw("INNER");
          expectKw("JOIN");
        }
        const jTable = expectIdent("nama tabel JOIN");
        const jAlias = parseOptionalAlias();
        expectKw("ON");
        const onExpr = parseExpr();
        joins.push({ joinType, table: jTable, alias: jAlias || jTable, on: onExpr });
      }
    }

    const where = matchKw("WHERE") ? parseExpr() : null;

    let groupBy = [];
    if (matchKw("GROUP")) {
      expectKw("BY");
      while (true) {
        groupBy.push(parseExpr());
        if (!matchOp(",")) break;
      }
    }

    const having = matchKw("HAVING") ? parseExpr() : null;

    let orderBy = [];
    if (matchKw("ORDER")) {
      expectKw("BY");
      while (true) {
        const expr = parseExpr();
        let dir = "ASC";
        if (matchKw("DESC")) dir = "DESC";
        else matchKw("ASC");
        orderBy.push({ expr, dir });
        if (!matchOp(",")) break;
      }
    }

    let limit = null;
    let offset = 0;
    if (matchKw("LIMIT")) {
      const limTok = cur();
      if (limTok.type !== "NUMBER") throw new SqlError("LIMIT harus diikuti bilangan bulat.");
      limit = Math.max(0, Math.trunc(advance().value));
      if (matchKw("OFFSET")) {
        const offTok = cur();
        if (offTok.type !== "NUMBER") throw new SqlError("OFFSET harus diikuti bilangan bulat.");
        offset = Math.max(0, Math.trunc(advance().value));
      }
    }

    return { type: "Select", distinct, columns, from, joins, where, groupBy, having, orderBy, limit, offset };
  }

  function parseInsert() {
    expectKw("INSERT");
    expectKw("INTO");
    const table = expectIdent("nama tabel");
    let columns = null;
    if (matchOp("(")) {
      columns = [];
      while (true) {
        columns.push(expectIdent("nama kolom"));
        if (!matchOp(",")) break;
      }
      expectOp(")");
    }
    expectKw("VALUES");
    const rows = [];
    while (true) {
      expectOp("(");
      const vals = [];
      while (true) {
        vals.push(parseExpr());
        if (!matchOp(",")) break;
      }
      expectOp(")");
      rows.push(vals);
      if (!matchOp(",")) break;
    }
    return { type: "Insert", table, columns, rows };
  }

  function parseUpdate() {
    expectKw("UPDATE");
    const table = expectIdent("nama tabel");
    expectKw("SET");
    const assignments = [];
    while (true) {
      const col = expectIdent("nama kolom");
      expectOp("=");
      const val = parseExpr();
      assignments.push({ col, val });
      if (!matchOp(",")) break;
    }
    const where = matchKw("WHERE") ? parseExpr() : null;
    return { type: "Update", table, assignments, where };
  }

  function parseDelete() {
    expectKw("DELETE");
    expectKw("FROM");
    const table = expectIdent("nama tabel");
    const where = matchKw("WHERE") ? parseExpr() : null;
    return { type: "Delete", table, where };
  }

  function parseCreateTable() {
    expectKw("CREATE");
    expectKw("TABLE");
    let ifNotExists = false;
    if (matchKw("IF")) {
      expectKw("NOT");
      expectKw("EXISTS");
      ifNotExists = true;
    }
    const table = expectIdent("nama tabel");
    expectOp("(");
    const columns = [];
    while (true) {
      const colName = expectIdent("nama kolom");
      let colType = "TEXT";
      if (!isOp(",") && !isOp(")")) {
        colType = expectIdent("tipe kolom").toUpperCase();
        if (matchOp("(")) {
          while (!isOp(")") && cur().type !== "EOF") advance();
          expectOp(")");
        }
      }
      let pk = false;
      while (!isOp(",") && !isOp(")") && cur().type !== "EOF") {
        if (matchKw("PRIMARY")) { matchKw("KEY"); pk = true; }
        else advance();
      }
      columns.push({ name: colName, type: colType, pk });
      if (!matchOp(",")) break;
    }
    expectOp(")");
    return { type: "CreateTable", table, columns, ifNotExists };
  }

  function parseDropTable() {
    expectKw("DROP");
    expectKw("TABLE");
    let ifExists = false;
    if (matchKw("IF")) {
      expectKw("EXISTS");
      ifExists = true;
    }
    const table = expectIdent("nama tabel");
    return { type: "DropTable", table, ifExists };
  }

  /* --- Expressions --- */
  function parseExpr() { return parseOr(); }

  function parseOr() {
    let left = parseAnd();
    while (matchKw("OR")) {
      left = { type: "Logical", op: "OR", left, right: parseAnd() };
    }
    return left;
  }

  function parseAnd() {
    let left = parseNot();
    while (matchKw("AND")) {
      left = { type: "Logical", op: "AND", left, right: parseNot() };
    }
    return left;
  }

  function parseNot() {
    if (matchKw("NOT")) return { type: "Not", arg: parseNot() };
    return parseComparison();
  }

  function parseComparison() {
    let left = parseAddSub();

    if (matchKw("IS")) {
      const negated = matchKw("NOT");
      expectKw("NULL");
      return { type: "IsNull", expr: left, negated };
    }

    const negated = isKw("NOT") && (isKw("IN", peek(1)) || isKw("BETWEEN", peek(1)) || isKw("LIKE", peek(1)));
    if (negated) advance();

    if (matchKw("IN")) {
      expectOp("(");
      const list = [];
      while (true) {
        list.push(parseExpr());
        if (!matchOp(",")) break;
      }
      expectOp(")");
      return { type: "In", expr: left, list, negated };
    }

    if (matchKw("BETWEEN")) {
      const low = parseAddSub();
      expectKw("AND");
      const high = parseAddSub();
      return { type: "Between", expr: left, low, high, negated };
    }

    if (matchKw("LIKE")) {
      const pattern = parseAddSub();
      return { type: "Like", expr: left, pattern, negated };
    }

    if (cur().type === "OP" && ["=", "!=", "<>", "<", "<=", ">", ">="].includes(cur().value)) {
      const op = advance().value;
      const right = parseAddSub();
      return { type: "Compare", op, left, right };
    }

    return left;
  }

  function parseAddSub() {
    let left = parseMulDiv();
    while (cur().type === "OP" && (cur().value === "+" || cur().value === "-" || cur().value === "||")) {
      const op = advance().value;
      left = { type: "BinOp", op, left, right: parseMulDiv() };
    }
    return left;
  }

  function parseMulDiv() {
    let left = parseUnary();
    while (cur().type === "OP" && (cur().value === "*" || cur().value === "/" || cur().value === "%")) {
      const op = advance().value;
      left = { type: "BinOp", op, left, right: parseUnary() };
    }
    return left;
  }

  function parseUnary() {
    if (matchOp("-")) return { type: "Unary", op: "-", arg: parseUnary() };
    if (matchOp("+")) return { type: "Unary", op: "+", arg: parseUnary() };
    return parsePrimary();
  }

  function parsePrimary() {
    const t = cur();
    if (t.type === "NUMBER") { advance(); return { type: "Literal", value: t.value }; }
    if (t.type === "STRING") { advance(); return { type: "Literal", value: t.value }; }
    if (matchKw("NULL")) return { type: "Literal", value: null };
    if (matchKw("TRUE")) return { type: "Literal", value: 1 };
    if (matchKw("FALSE")) return { type: "Literal", value: 0 };

    if (matchKw("CASE")) {
      const whens = [];
      while (matchKw("WHEN")) {
        const cond = parseExpr();
        expectKw("THEN");
        const res = parseExpr();
        whens.push({ cond, res });
      }
      const elseExpr = matchKw("ELSE") ? parseExpr() : { type: "Literal", value: null };
      expectKw("END");
      return { type: "Case", whens, elseExpr };
    }

    if (matchOp("(")) {
      const inner = parseExpr();
      expectOp(")");
      return inner;
    }

    if (t.type === "IDENT" || t.type === "KW") {
      const name = advance().raw || t.value;
      // Function call
      if (matchOp("(")) {
        const fnName = name.toUpperCase();
        const distinct = matchKw("DISTINCT");
        const args = [];
        if (!matchOp(")")) {
          if (isOp("*")) {
            advance();
            args.push({ type: "StarArg" });
          } else {
            while (true) {
              args.push(parseExpr());
              if (!matchOp(",")) break;
            }
          }
          expectOp(")");
        }
        return { type: "Func", name: fnName, distinct, args };
      }
      // Qualified column table.col
      if (matchOp(".")) {
        const col = expectIdent("nama kolom");
        return { type: "Column", table: name, col };
      }
      return { type: "Column", table: null, col: name };
    }

    throw new SqlError(`Ekspresi SQL tidak terduga di sekitar '${t.value || "akhir query"}'.`);
  }

  return parseProgram();
}

/* ===========================
   3. EVALUATOR & DATABASE
   =========================== */
const AGG_FUNCS = new Set(["COUNT", "SUM", "AVG", "MIN", "MAX"]);

function containsAggregate(node) {
  if (!node || typeof node !== "object") return false;
  if (node.type === "Func" && AGG_FUNCS.has(node.name)) return true;
  for (const v of Object.values(node)) {
    if (Array.isArray(v) && v.some(containsAggregate)) return true;
    if (v && typeof v === "object" && containsAggregate(v)) return true;
  }
  return false;
}

function exprLabel(node) {
  if (!node) return "kolom";
  if (node.type === "Column") return node.col;
  if (node.type === "Func") {
    const a = node.args.map((x) => (x.type === "StarArg" ? "*" : exprLabel(x))).join(", ");
    return `${node.name}(${node.distinct ? "DISTINCT " : ""}${a})`;
  }
  if (node.type === "BinOp") return `${exprLabel(node.left)} ${node.op} ${exprLabel(node.right)}`;
  if (node.type === "Literal") return String(node.value);
  return "hasil";
}

function sqlCompare(a, b) {
  if (a === null && b === null) return 0;
  if (a === null) return -1;
  if (b === null) return 1;
  if (typeof a === "number" && typeof b === "number") return a < b ? -1 : a > b ? 1 : 0;
  const sa = String(a);
  const sb = String(b);
  return sa < sb ? -1 : sa > sb ? 1 : 0;
}

function matchLike(val, pattern) {
  if (val === null || pattern === null) return false;
  const escaped = String(pattern).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regexStr = "^" + escaped.replace(/%/g, ".*").replace(/_/g, ".") + "$";
  return new RegExp(regexStr, "i").test(String(val));
}

function cloneDb(db) {
  const copy = {};
  for (const [name, tbl] of Object.entries(db)) {
    copy[name] = {
      name: tbl.name,
      columns: tbl.columns.map((c) => ({ ...c })),
      rows: tbl.rows.map((r) => ({ ...r }))
    };
  }
  return copy;
}

export function createDatabase(initialSchema) {
  return cloneDb(initialSchema);
}

function findTable(db, name) {
  const low = name.toLowerCase();
  const key = Object.keys(db).find((k) => k.toLowerCase() === low);
  if (!key) throw new SqlError(`Tabel '${name}' tidak ditemukan. Cek tab Skema & Data untuk daftar tabel.`);
  return db[key];
}

function resolveColumn(ctxRow, table, col, aliasesMap = null) {
  const colLow = col.toLowerCase();
  if (table) {
    const tblLow = table.toLowerCase();
    const tKey = Object.keys(ctxRow).find((k) => k.toLowerCase() === tblLow);
    if (!tKey) throw new SqlError(`Tabel atau alias '${table}' tidak ditemukan di klausa FROM/JOIN.`);
    const rowObj = ctxRow[tKey];
    if (!rowObj) return null; // NULL-padded LEFT JOIN row
    const cKey = Object.keys(rowObj).find((k) => k.toLowerCase() === colLow);
    if (!cKey) throw new SqlError(`Kolom '${col}' tidak ditemukan pada tabel '${table}'.`);
    return rowObj[cKey];
  }

  // Unqualified column lookup across tables in ctxRow
  let foundVal;
  let foundCount = 0;
  for (const rowObj of Object.values(ctxRow)) {
    if (!rowObj) continue;
    const cKey = Object.keys(rowObj).find((k) => k.toLowerCase() === colLow);
    if (cKey !== undefined) {
      foundVal = rowObj[cKey];
      foundCount++;
    }
  }
  if (foundCount === 1) return foundVal;
  if (foundCount > 1) {
    throw new SqlError(`Kolom '${col}' bersifat ambigu karena ada di beberapa tabel. Tulis nama_tabel.${col}.`);
  }
  if (aliasesMap && aliasesMap.has(colLow)) {
    return aliasesMap.get(colLow);
  }
  // Check NULL-padded LEFT JOIN tables for schema match
  throw new SqlError(`Kolom '${col}' tidak ditemukan.`);
}

function evalExpr(node, ctxRow, groupRows = null, aliasesMap = null) {
  switch (node.type) {
    case "Literal": return node.value;
    case "Column": return resolveColumn(ctxRow, node.table, node.col, aliasesMap);
    case "Unary": {
      const v = evalExpr(node.arg, ctxRow, groupRows, aliasesMap);
      if (v === null) return null;
      return node.op === "-" ? -Number(v) : +Number(v);
    }
    case "Not": {
      const v = evalExpr(node.arg, ctxRow, groupRows, aliasesMap);
      if (v === null) return null;
      return !Boolean(v);
    }
    case "Logical": {
      const l = evalExpr(node.left, ctxRow, groupRows, aliasesMap);
      const r = evalExpr(node.right, ctxRow, groupRows, aliasesMap);
      if (node.op === "AND") return Boolean(l) && Boolean(r);
      return Boolean(l) || Boolean(r);
    }
    case "IsNull": {
      const v = evalExpr(node.expr, ctxRow, groupRows, aliasesMap);
      const isN = v === null || v === undefined;
      return node.negated ? !isN : isN;
    }
    case "In": {
      const v = evalExpr(node.expr, ctxRow, groupRows, aliasesMap);
      if (v === null) return false;
      const matched = node.list.some((item) => sqlCompare(v, evalExpr(item, ctxRow, groupRows, aliasesMap)) === 0);
      return node.negated ? !matched : matched;
    }
    case "Between": {
      const v = evalExpr(node.expr, ctxRow, groupRows, aliasesMap);
      const lo = evalExpr(node.low, ctxRow, groupRows, aliasesMap);
      const hi = evalExpr(node.high, ctxRow, groupRows, aliasesMap);
      if (v === null || lo === null || hi === null) return false;
      const ok = sqlCompare(v, lo) >= 0 && sqlCompare(v, hi) <= 0;
      return node.negated ? !ok : ok;
    }
    case "Like": {
      const v = evalExpr(node.expr, ctxRow, groupRows, aliasesMap);
      const p = evalExpr(node.pattern, ctxRow, groupRows, aliasesMap);
      const ok = matchLike(v, p);
      return node.negated ? !ok : ok;
    }
    case "Compare": {
      const l = evalExpr(node.left, ctxRow, groupRows, aliasesMap);
      const r = evalExpr(node.right, ctxRow, groupRows, aliasesMap);
      if (l === null || r === null) return false;
      const c = sqlCompare(l, r);
      if (node.op === "=") return c === 0;
      if (node.op === "!=" || node.op === "<>") return c !== 0;
      if (node.op === "<") return c < 0;
      if (node.op === "<=") return c <= 0;
      if (node.op === ">") return c > 0;
      if (node.op === ">=") return c >= 0;
      return false;
    }
    case "BinOp": {
      const l = evalExpr(node.left, ctxRow, groupRows, aliasesMap);
      const r = evalExpr(node.right, ctxRow, groupRows, aliasesMap);
      if (l === null || r === null) return null;
      if (node.op === "||") return String(l) + String(r);
      if (node.op === "+") return Number(l) + Number(r);
      if (node.op === "-") return Number(l) - Number(r);
      if (node.op === "*") return Number(l) * Number(r);
      if (node.op === "/") {
        if (Number(r) === 0) return null;
        return Number(l) / Number(r);
      }
      if (node.op === "%") return Number(l) % Number(r);
      return null;
    }
    case "Case": {
      for (const w of node.whens) {
        if (Boolean(evalExpr(w.cond, ctxRow, groupRows, aliasesMap))) {
          return evalExpr(w.res, ctxRow, groupRows, aliasesMap);
        }
      }
      return evalExpr(node.elseExpr, ctxRow, groupRows, aliasesMap);
    }
    case "Func": {
      const fn = node.name;
      if (AGG_FUNCS.has(fn)) {
        const rows = groupRows || (ctxRow ? [ctxRow] : []);
        if (fn === "COUNT") {
          if (node.args.length === 1 && node.args[0].type === "StarArg") return rows.length;
          const vals = rows.map((r) => evalExpr(node.args[0], r, null, null)).filter((v) => v !== null && v !== undefined);
          if (node.distinct) return new Set(vals.map((v) => JSON.stringify(v))).size;
          return vals.length;
        }
        let vals = rows.map((r) => evalExpr(node.args[0], r, null, null)).filter((v) => v !== null && v !== undefined);
        if (node.distinct) {
          const seen = new Set();
          vals = vals.filter((v) => { const k = JSON.stringify(v); if (seen.has(k)) return false; seen.add(k); return true; });
        }
        if (vals.length === 0) return null;
        if (fn === "SUM") return vals.reduce((a, b) => a + Number(b), 0);
        if (fn === "AVG") return vals.reduce((a, b) => a + Number(b), 0) / vals.length;
        if (fn === "MIN") return vals.reduce((best, cur) => (sqlCompare(cur, best) < 0 ? cur : best));
        if (fn === "MAX") return vals.reduce((best, cur) => (sqlCompare(cur, best) > 0 ? cur : best));
      }
      const args = node.args.map((a) => evalExpr(a, ctxRow, groupRows, aliasesMap));
      if (fn === "ROUND") {
        if (args[0] === null) return null;
        const n = Number(args[0]);
        const d = args.length >= 2 ? Math.trunc(Number(args[1])) : 0;
        const f = 10 ** d;
        return Math.round((n + Number.EPSILON) * f) / f;
      }
      if (fn === "UPPER") return args[0] === null ? null : String(args[0]).toUpperCase();
      if (fn === "LOWER") return args[0] === null ? null : String(args[0]).toLowerCase();
      if (fn === "LENGTH") return args[0] === null ? null : String(args[0]).length;
      if (fn === "COALESCE") {
        for (const a of args) if (a !== null && a !== undefined) return a;
        return null;
      }
      if (fn === "ABS") return args[0] === null ? null : Math.abs(Number(args[0]));
      throw new SqlError(`Fungsi SQL '${fn}()' tidak dikenal.`);
    }
    default:
      throw new SqlError(`Ekspresi tidak didukung: ${node.type}`);
  }
}

function makeNullRow(tableDef) {
  const r = {};
  for (const col of tableDef.columns) r[col.name] = null;
  return r;
}

function executeSelect(stmt, db) {
  // 1. FROM & JOINs
  let ctxRows = [{}];
  const tableAliases = []; // [{ alias, tableDef }]

  if (stmt.from) {
    const baseTbl = findTable(db, stmt.from.table);
    tableAliases.push({ alias: stmt.from.alias, tableDef: baseTbl });
    ctxRows = baseTbl.rows.map((r) => ({ [stmt.from.alias]: r }));

    for (const j of stmt.joins) {
      const jTbl = findTable(db, j.table);
      tableAliases.push({ alias: j.alias, tableDef: jTbl });
      const nextRows = [];
      for (const leftCtx of ctxRows) {
        let matchedAny = false;
        for (const rightRow of jTbl.rows) {
          const combined = { ...leftCtx, [j.alias]: rightRow };
          if (Boolean(evalExpr(j.on, combined))) {
            nextRows.push(combined);
            matchedAny = true;
          }
        }
        if (!matchedAny && j.joinType === "LEFT") {
          nextRows.push({ ...leftCtx, [j.alias]: makeNullRow(jTbl) });
        }
      }
      ctxRows = nextRows;
    }
  }

  // 2. WHERE
  if (stmt.where) {
    ctxRows = ctxRows.filter((ctx) => Boolean(evalExpr(stmt.where, ctx)));
  }

  // 3. GROUP BY / Aggregates
  const hasAgg = stmt.columns.some((c) => c.type === "SelectItem" && containsAggregate(c.expr)) ||
                 (stmt.having && containsAggregate(stmt.having));
  const isGrouped = stmt.groupBy.length > 0 || hasAgg;

  let groups;
  if (isGrouped) {
    if (stmt.groupBy.length === 0) {
      groups = [{ rep: ctxRows[0] || {}, rows: ctxRows }];
    } else {
      const map = new Map();
      for (const ctx of ctxRows) {
        const keyVals = stmt.groupBy.map((g) => evalExpr(g, ctx));
        const key = JSON.stringify(keyVals);
        if (!map.has(key)) map.set(key, { rep: ctx, rows: [] });
        map.get(key).rows.push(ctx);
      }
      groups = Array.from(map.values());
    }
  } else {
    groups = ctxRows.map((ctx) => ({ rep: ctx, rows: [ctx] }));
  }

  // 4. Projection + collect column headers & alias values for HAVING / ORDER BY
  const outColumns = [];
  const headerSet = new Set();
  const makeUniqueHeader = (name) => {
    let h = name;
    let n = 2;
    while (headerSet.has(h)) { h = `${name}_${n++}`; }
    headerSet.add(h);
    return h;
  };

  // Determine headers once
  const colSpecs = [];
  for (const item of stmt.columns) {
    if (item.type === "Star") {
      const targets = item.table
        ? tableAliases.filter((ta) => ta.alias.toLowerCase() === item.table.toLowerCase())
        : tableAliases;
      if (item.table && targets.length === 0) throw new SqlError(`Alias tabel '${item.table}' tidak ditemukan.`);
      for (const ta of targets) {
        for (const col of ta.tableDef.columns) {
          const h = makeUniqueHeader(col.name);
          outColumns.push(h);
          colSpecs.push({ header: h, kind: "starCol", alias: ta.alias, col: col.name });
        }
      }
    } else {
      const rawName = item.alias || exprLabel(item.expr);
      const h = makeUniqueHeader(rawName);
      outColumns.push(h);
      colSpecs.push({ header: h, kind: "expr", expr: item.expr, alias: item.alias });
    }
  }

  let projected = groups.map((g) => {
    const row = {};
    const aliasesMap = new Map();
    for (const spec of colSpecs) {
      let val;
      if (spec.kind === "starCol") {
        const tblObj = g.rep[spec.alias];
        val = tblObj ? tblObj[spec.col] : null;
      } else {
        val = evalExpr(spec.expr, g.rep, isGrouped ? g.rows : null, aliasesMap);
      }
      row[spec.header] = val;
      aliasesMap.set(spec.header.toLowerCase(), val);
      if (spec.alias) aliasesMap.set(spec.alias.toLowerCase(), val);
    }
    return { row, group: g, aliasesMap };
  });

  if (isGrouped && stmt.having) {
    projected = projected.filter((p) => Boolean(evalExpr(stmt.having, p.group.rep, p.group.rows, p.aliasesMap)));
  }

  // 5. DISTINCT
  if (stmt.distinct) {
    const seen = new Set();
    projected = projected.filter((p) => {
      const key = JSON.stringify(outColumns.map((c) => p.row[c]));
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  // 6. ORDER BY (supports expressions, aliases, and 1-based column positions like ORDER BY 2 DESC)
  if (stmt.orderBy.length > 0) {
    const getOrderVal = (ob, item) => {
      if (ob.expr.type === "Literal" && typeof ob.expr.value === "number" && Number.isInteger(ob.expr.value)) {
        const colIdx = ob.expr.value - 1;
        if (colIdx >= 0 && colIdx < outColumns.length) {
          return item.row[outColumns[colIdx]];
        }
      }
      return evalExpr(ob.expr, item.group.rep, isGrouped ? item.group.rows : null, item.aliasesMap);
    };
    projected.sort((a, b) => {
      for (const ob of stmt.orderBy) {
        const va = getOrderVal(ob, a);
        const vb = getOrderVal(ob, b);
        const cmp = sqlCompare(va, vb);
        if (cmp !== 0) return ob.dir === "DESC" ? -cmp : cmp;
      }
      return 0;
    });
  }

  // 7. LIMIT / OFFSET
  let finalRows = projected.map((p) => p.row);
  if (stmt.offset > 0) finalRows = finalRows.slice(stmt.offset);
  if (stmt.limit !== null) finalRows = finalRows.slice(0, stmt.limit);

  return { type: "select", columns: outColumns, rows: finalRows };
}

function executeInsert(stmt, db) {
  const tbl = findTable(db, stmt.table);
  const colNames = stmt.columns || tbl.columns.map((c) => c.name);
  const resolvedCols = colNames.map((cn) => {
    const found = tbl.columns.find((c) => c.name.toLowerCase() === cn.toLowerCase());
    if (!found) throw new SqlError(`Kolom '${cn}' tidak ada di tabel '${tbl.name}'.`);
    return found.name;
  });
  const pkCol = tbl.columns.find((c) => c.pk)?.name || null;

  for (const valExprs of stmt.rows) {
    if (valExprs.length !== resolvedCols.length) {
      throw new SqlError(`Jumlah nilai (${valExprs.length}) tidak cocok dengan jumlah kolom (${resolvedCols.length}).`);
    }
    const newRow = makeNullRow(tbl);
    resolvedCols.forEach((cn, idx) => {
      newRow[cn] = evalExpr(valExprs[idx], {});
    });
    if (pkCol !== null && newRow[pkCol] !== null && newRow[pkCol] !== undefined) {
      const dup = tbl.rows.some((r) => sqlCompare(r[pkCol], newRow[pkCol]) === 0);
      if (dup) {
        throw new SqlError(`Pelanggaran PRIMARY KEY: nilai ${pkCol} = ${newRow[pkCol]} sudah ada di tabel '${tbl.name}'. Klik 'Reset DB' jika ingin mengulang data awal.`);
      }
    }
    tbl.rows.push(newRow);
  }
  return { type: "dml", message: `${stmt.rows.length} baris berhasil ditambahkan ke tabel '${tbl.name}'.`, affected: stmt.rows.length };
}

function executeUpdate(stmt, db) {
  const tbl = findTable(db, stmt.table);
  let count = 0;
  for (const row of tbl.rows) {
    const ctx = { [tbl.name]: row };
    if (!stmt.where || Boolean(evalExpr(stmt.where, ctx))) {
      for (const a of stmt.assignments) {
        const colDef = tbl.columns.find((c) => c.name.toLowerCase() === a.col.toLowerCase());
        if (!colDef) throw new SqlError(`Kolom '${a.col}' tidak ada di tabel '${tbl.name}'.`);
        row[colDef.name] = evalExpr(a.val, ctx);
      }
      count++;
    }
  }
  return { type: "dml", message: `${count} baris berhasil diperbarui pada tabel '${tbl.name}'.`, affected: count };
}

function executeDelete(stmt, db) {
  const tbl = findTable(db, stmt.table);
  const before = tbl.rows.length;
  tbl.rows = tbl.rows.filter((row) => {
    if (!stmt.where) return false;
    return !Boolean(evalExpr(stmt.where, { [tbl.name]: row }));
  });
  const deleted = before - tbl.rows.length;
  return { type: "dml", message: `${deleted} baris berhasil dihapus dari tabel '${tbl.name}'.`, affected: deleted };
}

function executeCreateTable(stmt, db) {
  const existing = Object.keys(db).find((k) => k.toLowerCase() === stmt.table.toLowerCase());
  if (existing) {
    if (stmt.ifNotExists) {
      return { type: "dml", message: `Tabel '${existing}' sudah ada (dilewati oleh IF NOT EXISTS).`, affected: 0 };
    }
    throw new SqlError(`Tabel '${stmt.table}' sudah ada. Gunakan 'DROP TABLE IF EXISTS ${stmt.table};' atau klik 'Reset DB'.`);
  }
  db[stmt.table] = {
    name: stmt.table,
    columns: stmt.columns.map((c) => ({ name: c.name, type: c.type, pk: Boolean(c.pk) })),
    rows: []
  };
  return { type: "dml", message: `Tabel '${stmt.table}' (${stmt.columns.length} kolom) berhasil dibuat.`, affected: 0 };
}

function executeDropTable(stmt, db) {
  const existing = Object.keys(db).find((k) => k.toLowerCase() === stmt.table.toLowerCase());
  if (!existing) {
    if (stmt.ifExists) {
      return { type: "dml", message: `Tabel '${stmt.table}' belum ada (aman dilewati).`, affected: 0 };
    }
    throw new SqlError(`Tabel '${stmt.table}' tidak ditemukan untuk dihapus.`);
  }
  delete db[existing];
  return { type: "dml", message: `Tabel '${existing}' berhasil dihapus.`, affected: 0 };
}

/**
 * Runs one or more semicolon-separated SQL statements against `db` (mutating `db` on DML/DDL).
 * Returns the last SELECT result (if any) along with all status messages and error info.
 */
export function runSQL(sql, db) {
  const messages = [];
  let lastResult = null;
  try {
    const tokens = tokenize(sql);
    const stmts = parseStatements(tokens);
    if (stmts.length === 0) {
      return { ok: true, result: null, messages: ["Tidak ada perintah SQL yang dijalankan."], error: null };
    }
    for (const stmt of stmts) {
      if (stmt.type === "Select") {
        lastResult = executeSelect(stmt, db);
      } else if (stmt.type === "Insert") {
        messages.push(executeInsert(stmt, db).message);
      } else if (stmt.type === "Update") {
        messages.push(executeUpdate(stmt, db).message);
      } else if (stmt.type === "Delete") {
        messages.push(executeDelete(stmt, db).message);
      } else if (stmt.type === "CreateTable") {
        messages.push(executeCreateTable(stmt, db).message);
      } else if (stmt.type === "DropTable") {
        messages.push(executeDropTable(stmt, db).message);
      }
    }
    return { ok: true, result: lastResult, messages, error: null };
  } catch (err) {
    return { ok: false, result: null, messages, error: err.message || String(err) };
  }
}

/* ===========================
   4. DEFAULT E-COMMERCE DATASET
   =========================== */
export const DEFAULT_ECOMMERCE_DB = {
  pelanggan: {
    name: "pelanggan",
    columns: [
      { name: "id", type: "INT", pk: true },
      { name: "nama", type: "TEXT" },
      { name: "kota", type: "TEXT" },
      { name: "tier", type: "TEXT" },
      { name: "tahun_daftar", type: "INT" }
    ],
    rows: [
      { id: 1, nama: "Rani Putri", kota: "Bandung", tier: "Gold", tahun_daftar: 2024 },
      { id: 2, nama: "Bima Sakti", kota: "Jakarta", tier: "Silver", tahun_daftar: 2025 },
      { id: 3, nama: "Citra Dewi", kota: "Jakarta", tier: "Gold", tahun_daftar: 2023 },
      { id: 4, nama: "Doni Pratama", kota: "Surabaya", tier: "Bronze", tahun_daftar: 2025 },
      { id: 5, nama: "Eka Saputra", kota: "Bandung", tier: "Silver", tahun_daftar: 2024 },
      { id: 6, nama: "Fajar Nugroho", kota: "Yogyakarta", tier: "Bronze", tahun_daftar: 2026 }
    ]
  },
  produk: {
    name: "produk",
    columns: [
      { name: "id", type: "INT", pk: true },
      { name: "nama", type: "TEXT" },
      { name: "kategori", type: "TEXT" },
      { name: "harga", type: "INT" },
      { name: "stok", type: "INT" }
    ],
    rows: [
      { id: 101, nama: "Keyboard Mekanik", kategori: "Elektronik", harga: 450000, stok: 14 },
      { id: 102, nama: "Mouse Wireless", kategori: "Elektronik", harga: 185000, stok: 25 },
      { id: 103, nama: "Stand Laptop Aluminium", kategori: "Aksesoris", harga: 160000, stok: 18 },
      { id: 104, nama: "Buku Algoritma Dasar", kategori: "Buku", harga: 95000, stok: 30 },
      { id: 105, nama: "Headset Studio", kategori: "Elektronik", harga: 390000, stok: 4 },
      { id: 106, nama: "Mousepad Deskmat XL", kategori: "Aksesoris", harga: 85000, stok: 40 },
      { id: 107, nama: "Lampu Meja LED", kategori: "Aksesoris", harga: 140000, stok: 12 }
    ]
  },
  pesanan: {
    name: "pesanan",
    columns: [
      { name: "id", type: "INT", pk: true },
      { name: "pelanggan_id", type: "INT", fk: "pelanggan.id" },
      { name: "tanggal", type: "TEXT" },
      { name: "status", type: "TEXT" }
    ],
    rows: [
      { id: 1001, pelanggan_id: 1, tanggal: "2026-12-01", status: "Selesai" },
      { id: 1002, pelanggan_id: 2, tanggal: "2026-12-03", status: "Selesai" },
      { id: 1003, pelanggan_id: 3, tanggal: "2026-12-05", status: "Selesai" },
      { id: 1004, pelanggan_id: 1, tanggal: "2026-12-08", status: "Selesai" },
      { id: 1005, pelanggan_id: 4, tanggal: "2026-12-10", status: "Dibatalkan" },
      { id: 1006, pelanggan_id: 3, tanggal: "2026-12-12", status: "Selesai" },
      { id: 1007, pelanggan_id: 5, tanggal: "2026-12-15", status: "Diproses" }
    ]
  },
  item_pesanan: {
    name: "item_pesanan",
    columns: [
      { name: "id", type: "INT", pk: true },
      { name: "pesanan_id", type: "INT", fk: "pesanan.id" },
      { name: "produk_id", type: "INT", fk: "produk.id" },
      { name: "qty", type: "INT" },
      { name: "harga_satuan", type: "INT" }
    ],
    rows: [
      { id: 1, pesanan_id: 1001, produk_id: 101, qty: 1, harga_satuan: 450000 },
      { id: 2, pesanan_id: 1001, produk_id: 106, qty: 2, harga_satuan: 85000 },
      { id: 3, pesanan_id: 1002, produk_id: 102, qty: 1, harga_satuan: 185000 },
      { id: 4, pesanan_id: 1002, produk_id: 104, qty: 2, harga_satuan: 95000 },
      { id: 5, pesanan_id: 1003, produk_id: 105, qty: 1, harga_satuan: 390000 },
      { id: 6, pesanan_id: 1003, produk_id: 103, qty: 1, harga_satuan: 160000 },
      { id: 7, pesanan_id: 1004, produk_id: 104, qty: 3, harga_satuan: 95000 },
      { id: 8, pesanan_id: 1005, produk_id: 101, qty: 1, harga_satuan: 450000 },
      { id: 9, pesanan_id: 1006, produk_id: 101, qty: 2, harga_satuan: 450000 },
      { id: 10, pesanan_id: 1007, produk_id: 102, qty: 2, harga_satuan: 185000 }
    ]
  }
};
