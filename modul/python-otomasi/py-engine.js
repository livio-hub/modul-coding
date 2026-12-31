/**
 * py-engine.js — Zero-dependency Python 3 subset interpreter for Modul 04
 * Pure AST evaluator (no eval / new Function) with Virtual File System (open/with),
 * f-strings with format specs, list comprehensions, lambda, dict/list/tuple/set,
 * and Bahasa Indonesia friendly error messages.
 */

const KEYWORDS = new Set([
  "False", "None", "True", "and", "as", "break", "continue", "def",
  "elif", "else", "except", "for", "if", "in", "is", "lambda",
  "not", "or", "pass", "return", "try", "while", "with"
]);

const TWO_CHAR_OPS = new Set([
  "==", "!=", "<=", ">=", "//", "**", "+=", "-=", "*=", "/=", "%="
]);

const THREE_CHAR_OPS = new Set(["//=", "**="]);

export class PyError extends Error {
  constructor(type, message, line = null) {
    super(line ? `${type} (baris ${line}): ${message}` : `${type}: ${message}`);
    this.pyType = type;
    this.pyMessage = message;
    this.line = line;
  }
}

/* ===========================
   1. TOKENIZER (LEXER)
   =========================== */
function tokenize(source) {
  const src = source.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const lines = src.split("\n");
  const tokens = [];
  const indentStack = [0];
  let bracketDepth = 0;

  // Join multi-line triple-quoted strings safely by scanning character-by-character
  let pos = 0;
  let line = 1;
  let atLineStart = true;

  const peek = (offset = 0) => src[pos + offset] ?? "";

  while (pos < src.length) {
    if (atLineStart) {
      // Skip blank lines and comment-only lines when not inside brackets
      let scan = pos;
      let indent = 0;
      while (scan < src.length && (src[scan] === " " || src[scan] === "\t")) {
        indent += src[scan] === "\t" ? 4 : 1;
        scan++;
      }
      if (scan >= src.length) {
        pos = scan;
        break;
      }
      if (src[scan] === "\n") {
        pos = scan + 1;
        line++;
        continue;
      }
      if (src[scan] === "#") {
        while (scan < src.length && src[scan] !== "\n") scan++;
        if (scan < src.length && src[scan] === "\n") {
          pos = scan + 1;
          line++;
        } else {
          pos = scan;
        }
        continue;
      }

      if (bracketDepth === 0) {
        const curIndent = indentStack[indentStack.length - 1];
        if (indent > curIndent) {
          indentStack.push(indent);
          tokens.push({ type: "INDENT", value: indent, line });
        } else if (indent < curIndent) {
          while (indentStack.length > 1 && indent < indentStack[indentStack.length - 1]) {
            indentStack.pop();
            tokens.push({ type: "DEDENT", value: indent, line });
          }
          if (indent !== indentStack[indentStack.length - 1]) {
            throw new PyError("IndentationError", "Indentasi tidak konsisten. Gunakan 4 spasi secara rapi.", line);
          }
        }
      }
      pos = scan;
      atLineStart = false;
      continue;
    }

    const ch = peek();

    // Spaces/tabs mid-line
    if (ch === " " || ch === "\t") {
      pos++;
      continue;
    }

    // Comment
    if (ch === "#") {
      while (pos < src.length && src[pos] !== "\n") pos++;
      continue;
    }

    // Line continuation backslash
    if (ch === "\\" && peek(1) === "\n") {
      pos += 2;
      line++;
      continue;
    }

    // Newline
    if (ch === "\n") {
      pos++;
      if (bracketDepth === 0) {
        if (tokens.length > 0 && tokens[tokens.length - 1].type !== "NEWLINE") {
          tokens.push({ type: "NEWLINE", value: "\n", line });
        }
        atLineStart = true;
      }
      line++;
      continue;
    }

    // String or f-string
    const isFString = (ch === "f" || ch === "F") && (peek(1) === '"' || peek(1) === "'");
    if (ch === '"' || ch === "'" || isFString) {
      const startLine = line;
      let prefixF = false;
      if (isFString) {
        prefixF = true;
        pos++;
      }
      const quote = src[pos];
      let triple = false;
      if (src[pos + 1] === quote && src[pos + 2] === quote) {
        triple = true;
        pos += 3;
      } else {
        pos += 1;
      }
      let out = "";
      let closed = false;
      while (pos < src.length) {
        if (triple && src[pos] === quote && src[pos + 1] === quote && src[pos + 2] === quote) {
          pos += 3;
          closed = true;
          break;
        }
        if (!triple && src[pos] === quote) {
          pos += 1;
          closed = true;
          break;
        }
        if (src[pos] === "\\") {
          const nxt = src[pos + 1];
          if (nxt === "n") { out += "\n"; pos += 2; continue; }
          if (nxt === "t") { out += "\t"; pos += 2; continue; }
          if (nxt === "r") { out += "\r"; pos += 2; continue; }
          if (nxt === "\\") { out += "\\"; pos += 2; continue; }
          if (nxt === '"') { out += '"'; pos += 2; continue; }
          if (nxt === "'") { out += "'"; pos += 2; continue; }
          if (nxt === "\n") { pos += 2; line++; continue; }
          out += "\\" + (nxt ?? "");
          pos += 2;
          continue;
        }
        if (src[pos] === "\n") {
          if (!triple) {
            throw new PyError("SyntaxError", "Teks (string) belum ditutup dengan tanda kutip.", startLine);
          }
          line++;
        }
        out += src[pos++];
      }
      if (!closed) {
        throw new PyError("SyntaxError", "Teks (string) belum ditutup dengan tanda kutip.", startLine);
      }
      tokens.push({ type: prefixF ? "FSTRING" : "STRING", value: out, line: startLine });
      continue;
    }

    // Number
    if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(peek(1)))) {
      let numStr = "";
      let isFloat = false;
      while (pos < src.length && /[0-9_]/.test(src[pos])) {
        if (src[pos] !== "_") numStr += src[pos];
        pos++;
      }
      if (src[pos] === "." && /[0-9]/.test(peek(1))) {
        isFloat = true;
        numStr += src[pos++];
        while (pos < src.length && /[0-9_]/.test(src[pos])) {
          if (src[pos] !== "_") numStr += src[pos];
          pos++;
        }
      }
      tokens.push({ type: "NUMBER", value: isFloat ? parseFloat(numStr) : parseInt(numStr, 10), isFloat, line });
      continue;
    }

    // Identifier / Keyword
    if (/[A-Za-z_]/.test(ch)) {
      let ident = "";
      while (pos < src.length && /[A-Za-z0-9_]/.test(src[pos])) {
        ident += src[pos++];
      }
      tokens.push({
        type: KEYWORDS.has(ident) ? "KEYWORD" : "IDENT",
        value: ident,
        line
      });
      continue;
    }

    // 3-char & 2-char operators
    const three = src.slice(pos, pos + 3);
    if (THREE_CHAR_OPS.has(three)) {
      tokens.push({ type: "OP", value: three, line });
      pos += 3;
      continue;
    }
    const two = src.slice(pos, pos + 2);
    if (TWO_CHAR_OPS.has(two)) {
      tokens.push({ type: "OP", value: two, line });
      pos += 2;
      continue;
    }

    // Brackets & punctuation
    if (ch === "(" || ch === "[" || ch === "{") {
      bracketDepth++;
      tokens.push({ type: "PUNC", value: ch, line });
      pos++;
      continue;
    }
    if (ch === ")" || ch === "]" || ch === "}") {
      bracketDepth = Math.max(0, bracketDepth - 1);
      tokens.push({ type: "PUNC", value: ch, line });
      pos++;
      continue;
    }
    if ("+-*/%<>=:,.".includes(ch)) {
      tokens.push({ type: "PUNC_OR_OP", value: ch, line });
      pos++;
      continue;
    }

    throw new PyError("SyntaxError", `Karakter tidak dikenali: '${ch}'`, line);
  }

  if (tokens.length > 0 && tokens[tokens.length - 1].type !== "NEWLINE") {
    tokens.push({ type: "NEWLINE", value: "\n", line });
  }
  while (indentStack.length > 1) {
    indentStack.pop();
    tokens.push({ type: "DEDENT", value: 0, line });
  }
  tokens.push({ type: "EOF", value: "", line });
  return tokens;
}

/* ===========================
   2. PARSER (RECURSIVE DESCENT)
   =========================== */
function parse(tokens) {
  let i = 0;
  const cur = () => tokens[i];
  const peek = (k = 1) => tokens[i + k] || tokens[tokens.length - 1];
  const advance = () => tokens[i++];

  function match(type, value = null) {
    const t = cur();
    if (t.type === type && (value === null || t.value === value)) {
      i++;
      return t;
    }
    return null;
  }

  const isOp = (t, ...vals) =>
    (t.type === "OP" || t.type === "PUNC" || t.type === "PUNC_OR_OP") && vals.includes(t.value);

  function matchVal(val) {
    const t = cur();
    if ((t.type === "OP" || t.type === "PUNC" || t.type === "PUNC_OR_OP" || t.type === "KEYWORD") && t.value === val) {
      i++;
      return t;
    }
    return null;
  }

  function expectVal(val, hint = "") {
    const t = matchVal(val);
    if (!t) {
      const got = cur().type === "EOF" ? "akhir kode" : `'${cur().value}'`;
      throw new PyError("SyntaxError", `Diharapkan '${val}'${hint ? " " + hint : ""}, tetapi ditemukan ${got}.`, cur().line);
    }
    return t;
  }

  function skipNewlines() {
    while (cur().type === "NEWLINE") i++;
  }

  function parseProgram() {
    const body = [];
    skipNewlines();
    while (cur().type !== "EOF") {
      body.push(parseStmt());
      skipNewlines();
    }
    return { type: "Program", body };
  }

  function parseBlock() {
    expectVal(":", "untuk memulai blok kode");
    if (cur().type !== "NEWLINE") {
      // Single-line suite e.g. `if x > 0: return x`
      const stmt = parseSimpleStmt();
      return [stmt];
    }
    skipNewlines();
    if (!match("INDENT")) {
      throw new PyError("IndentationError", "Blok kode setelah tanda ':' wajib menjorok ke kanan (4 spasi).", cur().line);
    }
    const stmts = [];
    skipNewlines();
    while (cur().type !== "DEDENT" && cur().type !== "EOF") {
      stmts.push(parseStmt());
      skipNewlines();
    }
    match("DEDENT");
    return stmts;
  }

  function parseStmt() {
    const t = cur();
    if (t.type === "KEYWORD") {
      if (t.value === "if") return parseIf();
      if (t.value === "for") return parseFor();
      if (t.value === "while") return parseWhile();
      if (t.value === "def") return parseDef();
      if (t.value === "with") return parseWith();
      if (t.value === "try") return parseTry();
    }
    return parseSimpleStmt();
  }

  function parseIf() {
    const line = advance().line;
    const test = parseExpr();
    const body = parseBlock();
    const branches = [{ test, body, line }];
    let elseBody = [];
    skipNewlines();
    while (cur().type === "KEYWORD" && cur().value === "elif") {
      const eline = advance().line;
      const etest = parseExpr();
      const ebody = parseBlock();
      branches.push({ test: etest, body: ebody, line: eline });
      skipNewlines();
    }
    if (cur().type === "KEYWORD" && cur().value === "else") {
      advance();
      elseBody = parseBlock();
    }
    return { type: "If", branches, elseBody, line };
  }

  function parseTargetList() {
    const targets = [parseTarget()];
    while (matchVal(",")) {
      if (cur().type === "KEYWORD" && cur().value === "in") break;
      if (cur().value === "=") break;
      targets.push(parseTarget());
    }
    return targets.length === 1 ? targets[0] : { type: "TupleTarget", elements: targets, line: targets[0].line };
  }

  function parseTarget() {
    if (matchVal("(")) {
      const inner = parseTargetList();
      expectVal(")");
      return inner;
    }
    const t = match("IDENT");
    if (!t) throw new PyError("SyntaxError", `Nama variabel tidak valid: '${cur().value}'`, cur().line);
    return { type: "Name", id: t.value, line: t.line };
  }

  function parseFor() {
    const line = advance().line;
    const target = parseTargetList();
    expectVal("in", "pada perulangan for");
    const iter = parseExprList();
    const body = parseBlock();
    return { type: "For", target, iter, body, line };
  }

  function parseWhile() {
    const line = advance().line;
    const test = parseExpr();
    const body = parseBlock();
    return { type: "While", test, body, line };
  }

  function parseDef() {
    const line = advance().line;
    const nameTok = match("IDENT");
    if (!nameTok) throw new PyError("SyntaxError", "Nama fungsi tidak valid setelah 'def'.", line);
    expectVal("(");
    const params = [];
    if (!matchVal(")")) {
      while (true) {
        const pTok = match("IDENT");
        if (!pTok) throw new PyError("SyntaxError", "Nama parameter fungsi tidak valid.", cur().line);
        let defaultVal = null;
        if (matchVal("=")) {
          defaultVal = parseExpr();
        }
        params.push({ name: pTok.value, defaultVal });
        if (!matchVal(",")) break;
        if (cur().value === ")") break;
      }
      expectVal(")");
    }
    const body = parseBlock();
    return { type: "Def", name: nameTok.value, params, body, line };
  }

  function parseWith() {
    const line = advance().line;
    const contextExpr = parseExpr();
    let alias = null;
    if (matchVal("as")) {
      const aTok = match("IDENT");
      if (!aTok) throw new PyError("SyntaxError", "Nama variabel setelah 'as' tidak valid.", cur().line);
      alias = aTok.value;
    }
    const body = parseBlock();
    return { type: "With", contextExpr, alias, body, line };
  }

  function parseTry() {
    const line = advance().line;
    const body = parseBlock();
    const handlers = [];
    skipNewlines();
    while (cur().type === "KEYWORD" && cur().value === "except") {
      const eline = advance().line;
      let excType = null;
      let alias = null;
      if (cur().value !== ":") {
        const tTok = match("IDENT");
        if (tTok) excType = tTok.value;
        if (matchVal("as")) {
          const aTok = match("IDENT");
          if (aTok) alias = aTok.value;
        }
      }
      const hbody = parseBlock();
      handlers.push({ excType, alias, body: hbody, line: eline });
      skipNewlines();
    }
    return { type: "Try", body, handlers, line };
  }

  function parseSimpleStmt() {
    const t = cur();
    let node;
    if (t.type === "KEYWORD") {
      if (t.value === "pass") { advance(); node = { type: "Pass", line: t.line }; }
      else if (t.value === "break") { advance(); node = { type: "Break", line: t.line }; }
      else if (t.value === "continue") { advance(); node = { type: "Continue", line: t.line }; }
      else if (t.value === "return") {
        advance();
        let value = null;
        if (cur().type !== "NEWLINE" && cur().type !== "EOF" && cur().type !== "DEDENT") {
          value = parseExprList();
        }
        node = { type: "Return", value, line: t.line };
      }
    }

    if (!node) {
      const lhs = parseExprList();
      const AUG_OPS = new Set(["+=", "-=", "*=", "/=", "//=", "%=", "**="]);
      if (isOp(cur(), "=")) {
        const line = advance().line;
        const rhs = parseExprList();
        node = { type: "Assign", target: lhs, value: rhs, line };
      } else if (cur().type === "OP" && AUG_OPS.has(cur().value)) {
        const opTok = advance();
        const rhs = parseExprList();
        node = { type: "AugAssign", target: lhs, op: opTok.value.slice(0, -1), value: rhs, line: opTok.line };
      } else {
        node = { type: "ExprStmt", expr: lhs, line: t.line };
      }
    }

    if (cur().type === "NEWLINE") advance();
    return node;
  }

  function parseExprList() {
    const first = parseExpr();
    if (isOp(cur(), ",")) {
      const elems = [first];
      while (matchVal(",")) {
        if (cur().type === "NEWLINE" || cur().type === "EOF" || isOp(cur(), "=", ":", ")", "]")) {
          break;
        }
        elems.push(parseExpr());
      }
      return { type: "Tuple", elements: elems, line: first.line };
    }
    return first;
  }

  function parseExpr() {
    if (cur().type === "KEYWORD" && cur().value === "lambda") {
      const line = advance().line;
      const params = [];
      if (!isOp(cur(), ":")) {
        while (true) {
          const pTok = match("IDENT");
          if (!pTok) throw new PyError("SyntaxError", "Parameter lambda tidak valid.", cur().line);
          params.push({ name: pTok.value, defaultVal: null });
          if (!matchVal(",")) break;
        }
      }
      expectVal(":");
      const body = parseExpr();
      return { type: "Lambda", params, body, line };
    }
    const expr = parseOr();
    if (cur().type === "KEYWORD" && cur().value === "if") {
      const line = advance().line;
      const test = parseOr();
      expectVal("else", "pada ekspresi if-else satu baris");
      const alternate = parseExpr();
      return { type: "Ternary", test, consequent: expr, alternate, line };
    }
    return expr;
  }

  function parseOr() {
    let left = parseAnd();
    while (cur().type === "KEYWORD" && cur().value === "or") {
      const line = advance().line;
      const right = parseAnd();
      left = { type: "BoolOp", op: "or", left, right, line };
    }
    return left;
  }

  function parseAnd() {
    let left = parseNot();
    while (cur().type === "KEYWORD" && cur().value === "and") {
      const line = advance().line;
      const right = parseNot();
      left = { type: "BoolOp", op: "and", left, right, line };
    }
    return left;
  }

  function parseNot() {
    if (cur().type === "KEYWORD" && cur().value === "not") {
      const line = advance().line;
      return { type: "Unary", op: "not", arg: parseNot(), line };
    }
    return parseComparison();
  }

  function parseComparison() {
    const left = parseAddSub();
    const ops = [];
    const comparators = [];

    while (true) {
      const t = cur();
      if ((t.type === "OP" && ["==", "!=", "<=", ">="].includes(t.value)) ||
          (t.type === "PUNC_OR_OP" && (t.value === "<" || t.value === ">"))) {
        ops.push(advance().value);
        comparators.push(parseAddSub());
      } else if (t.type === "KEYWORD" && t.value === "in") {
        advance();
        ops.push("in");
        comparators.push(parseAddSub());
      } else if (t.type === "KEYWORD" && t.value === "not" && peek().type === "KEYWORD" && peek().value === "in") {
        advance(); advance();
        ops.push("not in");
        comparators.push(parseAddSub());
      } else if (t.type === "KEYWORD" && t.value === "is") {
        advance();
        if (cur().type === "KEYWORD" && cur().value === "not") {
          advance();
          ops.push("is not");
        } else {
          ops.push("is");
        }
        comparators.push(parseAddSub());
      } else {
        break;
      }
    }

    if (ops.length === 0) return left;
    return { type: "Compare", left, ops, comparators, line: left.line };
  }

  function parseAddSub() {
    let left = parseMulDiv();
    while (isOp(cur(), "+", "-")) {
      const op = advance();
      const right = parseMulDiv();
      left = { type: "BinOp", op: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseMulDiv() {
    let left = parseUnary();
    while (isOp(cur(), "*", "/", "//", "%")) {
      const op = advance();
      const right = parseUnary();
      left = { type: "BinOp", op: op.value, left, right, line: op.line };
    }
    return left;
  }

  function parseUnary() {
    if (isOp(cur(), "-", "+")) {
      const op = advance();
      return { type: "Unary", op: op.value, arg: parseUnary(), line: op.line };
    }
    return parsePower();
  }

  function parsePower() {
    const left = parsePostfix();
    if (cur().type === "OP" && cur().value === "**") {
      const op = advance();
      const right = parseUnary();
      return { type: "BinOp", op: "**", left, right, line: op.line };
    }
    return left;
  }

  function parsePostfix() {
    let node = parsePrimary();
    while (true) {
      if (matchVal(".")) {
        const attr = match("IDENT");
        if (!attr) throw new PyError("SyntaxError", "Nama atribut/method tidak valid setelah '.'.", cur().line);
        node = { type: "Attr", object: node, attr: attr.value, line: attr.line };
      } else if (matchVal("(")) {
        const args = [];
        const kwargs = [];
        if (!matchVal(")")) {
          while (true) {
            // Check keyword arg: IDENT = expr
            if (cur().type === "IDENT" && isOp(peek(), "=")) {
              const k = advance().value;
              advance(); // '='
              const v = parseExpr();
              kwargs.push({ name: k, value: v });
            } else {
              const expr = parseExpr();
              // Generator expression as single argument: f(x for x in arr if cond)
              if (cur().type === "KEYWORD" && cur().value === "for") {
                const comp = parseComprehensionClauses(expr, "ListComp");
                args.push(comp);
              } else {
                args.push(expr);
              }
            }
            if (!matchVal(",")) break;
            if (isOp(cur(), ")")) break;
          }
          expectVal(")");
        }
        node = { type: "Call", callee: node, args, kwargs, line: node.line };
      } else if (matchVal("[")) {
        const line = cur().line;
        let isSlice = false;
        let start = null, stop = null, step = null;
        if (cur().value !== ":") {
          start = parseExpr();
        }
        if (matchVal(":")) {
          isSlice = true;
          if (cur().value !== ":" && cur().value !== "]") {
            stop = parseExpr();
          }
          if (matchVal(":")) {
            if (cur().value !== "]") {
              step = parseExpr();
            }
          }
        }
        expectVal("]");
        if (isSlice) {
          node = { type: "Slice", object: node, start, stop, step, line };
        } else {
          node = { type: "Subscript", object: node, index: start, line };
        }
      } else {
        break;
      }
    }
    return node;
  }

  function parseComprehensionClauses(elt, kind = "ListComp") {
    const line = cur().line;
    expectVal("for");
    const target = parseTargetList();
    expectVal("in");
    const iter = parseOr();
    let cond = null;
    if (matchVal("if")) {
      cond = parseOr();
    }
    return { type: kind, elt, target, iter, cond, line };
  }

  function parsePrimary() {
    const t = cur();
    if (t.type === "NUMBER") { advance(); return { type: "Literal", value: t.value, line: t.line }; }
    if (t.type === "STRING") { advance(); return { type: "Literal", value: t.value, line: t.line }; }
    if (t.type === "FSTRING") { advance(); return { type: "FString", raw: t.value, line: t.line }; }
    if (t.type === "KEYWORD") {
      if (t.value === "True") { advance(); return { type: "Literal", value: true, line: t.line }; }
      if (t.value === "False") { advance(); return { type: "Literal", value: false, line: t.line }; }
      if (t.value === "None") { advance(); return { type: "Literal", value: null, line: t.line }; }
    }
    if (t.type === "IDENT") { advance(); return { type: "Name", id: t.value, line: t.line }; }

    if (matchVal("(")) {
      if (matchVal(")")) return { type: "Tuple", elements: [], line: t.line };
      const first = parseExpr();
      if (cur().type === "KEYWORD" && cur().value === "for") {
        const comp = parseComprehensionClauses(first, "ListComp");
        expectVal(")");
        return comp;
      }
      if (matchVal(",")) {
        const elems = [first];
        while (cur().value !== ")") {
          elems.push(parseExpr());
          if (!matchVal(",")) break;
        }
        expectVal(")");
        return { type: "Tuple", elements: elems, line: t.line };
      }
      expectVal(")");
      return first;
    }

    if (matchVal("[")) {
      if (matchVal("]")) return { type: "List", elements: [], line: t.line };
      const first = parseExpr();
      if (cur().type === "KEYWORD" && cur().value === "for") {
        const comp = parseComprehensionClauses(first, "ListComp");
        expectVal("]");
        return comp;
      }
      const elems = [first];
      while (matchVal(",")) {
        if (cur().value === "]") break;
        elems.push(parseExpr());
      }
      expectVal("]");
      return { type: "List", elements: elems, line: t.line };
    }

    if (matchVal("{")) {
      if (matchVal("}")) return { type: "Dict", entries: [], line: t.line };
      const firstKey = parseExpr();
      if (matchVal(":")) {
        const firstVal = parseExpr();
        const entries = [{ key: firstKey, value: firstVal }];
        while (matchVal(",")) {
          if (cur().value === "}") break;
          const k = parseExpr();
          expectVal(":");
          const v = parseExpr();
          entries.push({ key: k, value: v });
        }
        expectVal("}");
        return { type: "Dict", entries, line: t.line };
      } else {
        // Set literal
        const elems = [firstKey];
        while (matchVal(",")) {
          if (cur().value === "}") break;
          elems.push(parseExpr());
        }
        expectVal("}");
        return { type: "Set", elements: elems, line: t.line };
      }
    }

    throw new PyError("SyntaxError", `Ekspresi tidak terduga: '${t.value || t.type}'`, t.line);
  }

  return parseProgram();
}

/* ===========================
   3. RUNTIME VALUE HELPERS
   =========================== */
const isTuple = (v) => v && typeof v === "object" && v.__pyType === "tuple";
const isDict = (v) => v && typeof v === "object" && v.__pyType === "dict";
const isSet = (v) => v && typeof v === "object" && v.__pyType === "set";
const isFile = (v) => v && typeof v === "object" && v.__pyType === "file";
const isPyFunc = (v) => v && typeof v === "object" && (v.__pyType === "func" || v.__pyType === "builtin");

function makeTuple(items) { return { __pyType: "tuple", items }; }
function makeDict(pairs = []) {
  const map = new Map();
  for (const [k, v] of pairs) map.set(k, v);
  return { __pyType: "dict", map };
}
function makeSet(items = []) { return { __pyType: "set", set: new Set(items) }; }

export function pyTypeName(v) {
  if (v === null) return "NoneType";
  if (typeof v === "boolean") return "bool";
  if (typeof v === "number") return Number.isInteger(v) ? "int" : "float";
  if (typeof v === "string") return "str";
  if (Array.isArray(v)) return "list";
  if (isTuple(v)) return "tuple";
  if (isDict(v)) return "dict";
  if (isSet(v)) return "set";
  if (isFile(v)) return "file";
  if (isPyFunc(v)) return "function";
  return typeof v;
}

function pyBool(v) {
  if (v === null || v === false || v === 0 || v === "") return false;
  if (Array.isArray(v)) return v.length > 0;
  if (isTuple(v)) return v.items.length > 0;
  if (isDict(v)) return v.map.size > 0;
  if (isSet(v)) return v.set.size > 0;
  return true;
}

export function pyRepr(v) {
  if (v === null) return "None";
  if (v === true) return "True";
  if (v === false) return "False";
  if (typeof v === "number") return Object.is(v, -0) ? "0" : String(v);
  if (typeof v === "string") {
    const escaped = v.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\n/g, "\\n").replace(/\t/g, "\\t");
    return `'${escaped}'`;
  }
  if (Array.isArray(v)) return "[" + v.map(pyRepr).join(", ") + "]";
  if (isTuple(v)) {
    if (v.items.length === 1) return `(${pyRepr(v.items[0])},)`;
    return "(" + v.items.map(pyRepr).join(", ") + ")";
  }
  if (isDict(v)) {
    const parts = [];
    for (const [k, val] of v.map.entries()) parts.push(`${pyRepr(k)}: ${pyRepr(val)}`);
    return "{" + parts.join(", ") + "}";
  }
  if (isSet(v)) {
    if (v.set.size === 0) return "set()";
    return "{" + Array.from(v.set).map(pyRepr).join(", ") + "}";
  }
  if (isFile(v)) return `<file '${v.name}' mode='${v.mode}'>`;
  if (isPyFunc(v)) return `<function ${v.name || "lambda"}>`;
  return String(v);
}

export function pyStr(v) {
  if (typeof v === "string") return v;
  return pyRepr(v);
}

function pyEquals(a, b) {
  if (a === b) return true;
  if ((typeof a === "boolean" && typeof b === "number") || (typeof a === "number" && typeof b === "boolean")) {
    return Number(a) === Number(b);
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((x, idx) => pyEquals(x, b[idx]));
  }
  if (isTuple(a) && isTuple(b)) {
    return a.items.length === b.items.length && a.items.every((x, idx) => pyEquals(x, b.items[idx]));
  }
  if (isDict(a) && isDict(b)) {
    if (a.map.size !== b.map.size) return false;
    for (const [k, v] of a.map.entries()) {
      if (!b.map.has(k) || !pyEquals(v, b.map.get(k))) return false;
    }
    return true;
  }
  return false;
}

function pyCompare(a, b, line) {
  if (typeof a === "number" && typeof b === "number") return a < b ? -1 : a > b ? 1 : 0;
  if (typeof a === "string" && typeof b === "string") return a < b ? -1 : a > b ? 1 : 0;
  if (typeof a === "boolean" && typeof b === "boolean") return Number(a) - Number(b);
  if (Array.isArray(a) && Array.isArray(b)) {
    const len = Math.min(a.length, b.length);
    for (let k = 0; k < len; k++) {
      const c = pyCompare(a[k], b[k], line);
      if (c !== 0) return c;
    }
    return a.length - b.length;
  }
  if (isTuple(a) && isTuple(b)) {
    const len = Math.min(a.items.length, b.items.length);
    for (let k = 0; k < len; k++) {
      const c = pyCompare(a.items[k], b.items[k], line);
      if (c !== 0) return c;
    }
    return a.items.length - b.items.length;
  }
  throw new PyError("TypeError", `Tidak bisa membandingkan tipe '${pyTypeName(a)}' dengan '${pyTypeName(b)}'.`, line);
}

function toIterable(v, line) {
  if (Array.isArray(v)) return v;
  if (isTuple(v)) return v.items;
  if (typeof v === "string") return Array.from(v);
  if (isDict(v)) return Array.from(v.map.keys());
  if (isSet(v)) return Array.from(v.set);
  if (isFile(v)) return v.readlines();
  throw new PyError("TypeError", `Objek bertipe '${pyTypeName(v)}' tidak dapat diiterasi (loop).`, line);
}

function formatSpecValue(val, spec, line) {
  if (!spec) return pyStr(val);
  // Support common Python format specs: [[fill]align][sign][0][width][,][.precision][type]
  const m = spec.match(/^([^<>=^]?[<>=^])?([+\- ])?(0)?(\d+)?(,)?(?:\.(\d+))?([dfs%])?$/);
  if (!m) return pyStr(val);
  const alignPart = m[1] || "";
  const zeroPad = m[3] === "0";
  const width = m[4] ? parseInt(m[4], 10) : 0;
  const comma = m[5] === ",";
  const prec = m[6] !== undefined ? parseInt(m[6], 10) : null;
  const type = m[7] || "";

  let out;
  if (type === "f" || (prec !== null && typeof val === "number" && type !== "%")) {
    const num = Number(val);
    if (Number.isNaN(num)) throw new PyError("ValueError", "Format angka membutuhkan nilai numerik.", line);
    const p = prec !== null ? prec : 6;
    out = num.toFixed(p);
    if (comma) {
      const parts = out.split(".");
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      out = parts.join(".");
    }
  } else if (type === "d") {
    const num = Math.trunc(Number(val));
    out = String(num);
    if (comma) out = out.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  } else if (type === "%") {
    const num = Number(val) * 100;
    const p = prec !== null ? prec : 6;
    out = num.toFixed(p) + "%";
  } else if (comma && typeof val === "number") {
    out = String(val);
    const parts = out.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    out = parts.join(".");
  } else {
    out = pyStr(val);
  }

  if (width > out.length) {
    const padLen = width - out.length;
    let fill = " ";
    let align = typeof val === "number" ? ">" : "<";
    if (alignPart) {
      if (alignPart.length === 2) { fill = alignPart[0]; align = alignPart[1]; }
      else { align = alignPart[0]; }
    } else if (zeroPad && typeof val === "number") {
      fill = "0";
      align = ">";
    }
    if (align === ">") out = fill.repeat(padLen) + out;
    else if (align === "<") out = out + fill.repeat(padLen);
    else if (align === "^") {
      const left = Math.floor(padLen / 2);
      out = fill.repeat(left) + out + fill.repeat(padLen - left);
    }
  }
  return out;
}

/* ===========================
   4. EVALUATOR
   =========================== */
class ReturnSignal { constructor(value) { this.value = value; } }
class BreakSignal {}
class ContinueSignal {}

export function runPython(code, options = {}) {
  const maxSteps = options.maxSteps || 15000;
  const initialFiles = options.files || {};
  const vfs = new Map(Object.entries(initialFiles));
  const writtenFiles = new Set();
  const stdoutChunks = [];
  let steps = 0;

  function tick(line) {
    steps++;
    if (steps > maxSteps) {
      throw new PyError("RuntimeError", "Batas eksekusi tercapai (mungkin ada loop while tanpa kondisi berhenti).", line);
    }
  }

  // Scope chain
  function createEnv(parent = null) {
    return { vars: new Map(), parent };
  }

  function envGet(env, name, line) {
    let cur = env;
    while (cur) {
      if (cur.vars.has(name)) return cur.vars.get(name);
      cur = cur.parent;
    }
    throw new PyError("NameError", `Nama '${name}' belum didefinisikan.`, line);
  }

  function envSet(env, name, val) {
    env.vars.set(name, val);
  }

  function makeBuiltin(name, fn) {
    return { __pyType: "builtin", name, fn };
  }

  function createVirtualFile(name, mode = "r", line = null) {
    if (!["r", "w", "a"].includes(mode)) {
      throw new PyError("ValueError", `Mode file '${mode}' tidak didukung. Gunakan 'r', 'w', atau 'a'.`, line);
    }
    if (mode === "r" && !vfs.has(name)) {
      throw new PyError("FileNotFoundError", `File '${name}' tidak ditemukan di ruang kerja virtual.`, line);
    }
    if (mode === "w") {
      vfs.set(name, "");
      writtenFiles.add(name);
    } else if (mode === "a") {
      if (!vfs.has(name)) vfs.set(name, "");
      writtenFiles.add(name);
    }
    let closed = false;
    const fileObj = {
      __pyType: "file",
      name,
      mode,
      read() {
        if (closed) throw new PyError("ValueError", "File sudah ditutup.");
        return vfs.get(name) ?? "";
      },
      readlines() {
        const content = fileObj.read();
        if (!content) return [];
        const raw = content.split("\n");
        const out = [];
        for (let k = 0; k < raw.length; k++) {
          if (k === raw.length - 1 && raw[k] === "") break;
          out.push(k < raw.length - 1 ? raw[k] + "\n" : raw[k]);
        }
        return out;
      },
      write(text) {
        if (closed) throw new PyError("ValueError", "File sudah ditutup.");
        if (mode === "r") throw new PyError("IOError", "File dibuka dalam mode baca ('r'), tidak bisa ditulis.");
        const s = pyStr(text);
        vfs.set(name, (vfs.get(name) ?? "") + s);
        writtenFiles.add(name);
        return s.length;
      },
      close() {
        closed = true;
        return null;
      }
    };
    return fileObj;
  }

  function callCallable(fn, args, kwargs, line) {
    if (!isPyFunc(fn)) {
      throw new PyError("TypeError", `Objek bertipe '${pyTypeName(fn)}' tidak bisa dipanggil sebagai fungsi.`, line);
    }
    if (fn.__pyType === "builtin") {
      return fn.fn(args, kwargs, line);
    }
    const callEnv = createEnv(fn.closure);
    const kwMap = new Map(Object.entries(kwargs));
    for (let idx = 0; idx < fn.params.length; idx++) {
      const p = fn.params[idx];
      if (idx < args.length) {
        envSet(callEnv, p.name, args[idx]);
      } else if (kwMap.has(p.name)) {
        envSet(callEnv, p.name, kwMap.get(p.name));
        kwMap.delete(p.name);
      } else if (p.defaultVal !== null) {
        envSet(callEnv, p.name, evalExpr(p.defaultVal, fn.closure));
      } else {
        throw new PyError("TypeError", `Fungsi '${fn.name}' kekurangan argumen '${p.name}'.`, line);
      }
    }
    if (fn.isLambda) {
      return evalExpr(fn.body, callEnv);
    }
    try {
      execBlock(fn.body, callEnv);
    } catch (sig) {
      if (sig instanceof ReturnSignal) return sig.value;
      throw sig;
    }
    return null;
  }

  const globalEnv = createEnv(null);

  // Register Python built-ins
  const builtins = {
    print: makeBuiltin("print", (args, kwargs) => {
      const sep = kwargs.sep !== undefined ? pyStr(kwargs.sep) : " ";
      const end = kwargs.end !== undefined ? pyStr(kwargs.end) : "\n";
      stdoutChunks.push(args.map(pyStr).join(sep) + end);
      return null;
    }),
    len: makeBuiltin("len", (args, _, line) => {
      const v = args[0];
      if (typeof v === "string" || Array.isArray(v)) return v.length;
      if (isTuple(v)) return v.items.length;
      if (isDict(v)) return v.map.size;
      if (isSet(v)) return v.set.size;
      throw new PyError("TypeError", `len() tidak mendukung tipe '${pyTypeName(v)}'.`, line);
    }),
    range: makeBuiltin("range", (args, _, line) => {
      let start = 0, stop = 0, step = 1;
      if (args.length === 1) { stop = Math.trunc(args[0]); }
      else if (args.length === 2) { start = Math.trunc(args[0]); stop = Math.trunc(args[1]); }
      else if (args.length === 3) { start = Math.trunc(args[0]); stop = Math.trunc(args[1]); step = Math.trunc(args[2]); }
      else throw new PyError("TypeError", "range() membutuhkan 1 sampai 3 argumen angka.", line);
      if (step === 0) throw new PyError("ValueError", "Step pada range() tidak boleh 0.", line);
      const out = [];
      if (step > 0) {
        for (let k = start; k < stop && out.length < 5000; k += step) out.push(k);
      } else {
        for (let k = start; k > stop && out.length < 5000; k += step) out.push(k);
      }
      return out;
    }),
    int: makeBuiltin("int", (args, _, line) => {
      if (args.length === 0) return 0;
      const v = args[0];
      if (typeof v === "boolean") return v ? 1 : 0;
      if (typeof v === "number") return Math.trunc(v);
      const n = parseInt(String(v).trim(), 10);
      if (Number.isNaN(n)) throw new PyError("ValueError", `Tidak bisa mengubah '${v}' menjadi int.`, line);
      return n;
    }),
    float: makeBuiltin("float", (args, _, line) => {
      if (args.length === 0) return 0.0;
      const v = args[0];
      if (typeof v === "boolean") return v ? 1.0 : 0.0;
      const n = parseFloat(String(v).trim());
      if (Number.isNaN(n)) throw new PyError("ValueError", `Tidak bisa mengubah '${v}' menjadi float.`, line);
      return n;
    }),
    str: makeBuiltin("str", (args) => (args.length === 0 ? "" : pyStr(args[0]))),
    bool: makeBuiltin("bool", (args) => (args.length === 0 ? false : pyBool(args[0]))),
    list: makeBuiltin("list", (args, _, line) => (args.length === 0 ? [] : [...toIterable(args[0], line)])),
    tuple: makeBuiltin("tuple", (args, _, line) => makeTuple(args.length === 0 ? [] : [...toIterable(args[0], line)])),
    set: makeBuiltin("set", (args, _, line) => makeSet(args.length === 0 ? [] : toIterable(args[0], line))),
    dict: makeBuiltin("dict", (args, kwargs, line) => {
      const d = makeDict();
      if (args.length === 1) {
        if (isDict(args[0])) {
          for (const [k, v] of args[0].map.entries()) d.map.set(k, v);
        } else {
          for (const pair of toIterable(args[0], line)) {
            const items = toIterable(pair, line);
            d.map.set(items[0], items[1]);
          }
        }
      }
      for (const [k, v] of Object.entries(kwargs)) d.map.set(k, v);
      return d;
    }),
    abs: makeBuiltin("abs", (args) => Math.abs(Number(args[0]))),
    round: makeBuiltin("round", (args) => {
      const n = Number(args[0]);
      if (args.length < 2 || args[1] === null) return Math.round(n);
      const factor = 10 ** Math.trunc(args[1]);
      return Math.round((n + Number.EPSILON) * factor) / factor;
    }),
    sum: makeBuiltin("sum", (args, _, line) => {
      const items = toIterable(args[0], line);
      let acc = args.length >= 2 ? args[1] : 0;
      for (const x of items) acc += x;
      return acc;
    }),
    min: makeBuiltin("min", (args, kwargs, line) => {
      const items = args.length === 1 ? toIterable(args[0], line) : args;
      if (items.length === 0) throw new PyError("ValueError", "min() menerima daftar kosong.", line);
      const keyFn = kwargs.key || null;
      let best = items[0];
      let bestKey = keyFn ? callCallable(keyFn, [best], {}, line) : best;
      for (let k = 1; k < items.length; k++) {
        const ck = keyFn ? callCallable(keyFn, [items[k]], {}, line) : items[k];
        if (pyCompare(ck, bestKey, line) < 0) { best = items[k]; bestKey = ck; }
      }
      return best;
    }),
    max: makeBuiltin("max", (args, kwargs, line) => {
      const items = args.length === 1 ? toIterable(args[0], line) : args;
      if (items.length === 0) throw new PyError("ValueError", "max() menerima daftar kosong.", line);
      const keyFn = kwargs.key || null;
      let best = items[0];
      let bestKey = keyFn ? callCallable(keyFn, [best], {}, line) : best;
      for (let k = 1; k < items.length; k++) {
        const ck = keyFn ? callCallable(keyFn, [items[k]], {}, line) : items[k];
        if (pyCompare(ck, bestKey, line) > 0) { best = items[k]; bestKey = ck; }
      }
      return best;
    }),
    sorted: makeBuiltin("sorted", (args, kwargs, line) => {
      const items = [...toIterable(args[0], line)];
      const keyFn = kwargs.key || null;
      const reverse = Boolean(kwargs.reverse);
      const decorated = items.map((item, idx) => ({
        item,
        idx,
        key: keyFn ? callCallable(keyFn, [item], {}, line) : item
      }));
      decorated.sort((a, b) => {
        const cmp = pyCompare(a.key, b.key, line);
        if (cmp !== 0) return reverse ? -cmp : cmp;
        return a.idx - b.idx;
      });
      return decorated.map((d) => d.item);
    }),
    enumerate: makeBuiltin("enumerate", (args, kwargs, line) => {
      const items = toIterable(args[0], line);
      const start = args[1] !== undefined ? args[1] : (kwargs.start !== undefined ? kwargs.start : 0);
      return items.map((x, idx) => makeTuple([start + idx, x]));
    }),
    zip: makeBuiltin("zip", (args, _, line) => {
      if (args.length === 0) return [];
      const lists = args.map((a) => toIterable(a, line));
      const len = Math.min(...lists.map((l) => l.length));
      const out = [];
      for (let k = 0; k < len; k++) out.push(makeTuple(lists.map((l) => l[k])));
      return out;
    }),
    any: makeBuiltin("any", (args, _, line) => toIterable(args[0], line).some(pyBool)),
    all: makeBuiltin("all", (args, _, line) => toIterable(args[0], line).every(pyBool)),
    type: makeBuiltin("type", (args) => `<class '${pyTypeName(args[0])}'>`),
    open: makeBuiltin("open", (args, kwargs, line) => {
      const fname = pyStr(args[0]);
      const mode = args[1] !== undefined ? pyStr(args[1]) : (kwargs.mode ? pyStr(kwargs.mode) : "r");
      return createVirtualFile(fname, mode, line);
    }),
    reversed: makeBuiltin("reversed", (args, _, line) => {
      if (args.length !== 1) throw new PyError("TypeError", "reversed() membutuhkan tepat 1 argumen.", line);
      return [...toIterable(args[0], line)].reverse();
    }),
    input: makeBuiltin("input", (args) => {
      const promptText = args.length > 0 ? pyStr(args[0]) : "";
      if (typeof options.onInput === "function") {
        return String(options.onInput(promptText) ?? "");
      }
      if (typeof window !== "undefined" && typeof window.prompt === "function") {
        const ans = window.prompt(promptText || "Masukkan input untuk Python:");
        const val = ans === null ? "" : String(ans);
        if (promptText) stdoutChunks.push(promptText + val + "\n");
        return val;
      }
      return "";
    })
  };

  for (const [k, v] of Object.entries(builtins)) envSet(globalEnv, k, v);

  function getAttr(obj, attr, line) {
    // String methods
    if (typeof obj === "string") {
      const strMethods = {
        strip: (a) => a.length ? obj.replace(new RegExp(`^[${escapeRe(a[0])}]+|[${escapeRe(a[0])}]+$`, "g"), "") : obj.trim(),
        lstrip: () => obj.trimStart(),
        rstrip: () => obj.trimEnd(),
        lower: () => obj.toLowerCase(),
        upper: () => obj.toUpperCase(),
        capitalize: () => obj.length ? obj[0].toUpperCase() + obj.slice(1).toLowerCase() : "",
        title: () => obj.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
        split: (a) => {
          if (a.length === 0 || a[0] === null) return obj.trim() ? obj.trim().split(/\s+/) : [];
          return obj.split(pyStr(a[0]));
        },
        splitlines: () => (obj === "" ? [] : obj.split(/\r?\n/)),
        join: (a) => toIterable(a[0], line).map(pyStr).join(obj),
        replace: (a) => obj.split(pyStr(a[0])).join(pyStr(a[1])),
        startswith: (a) => obj.startsWith(pyStr(a[0])),
        endswith: (a) => obj.endsWith(pyStr(a[0])),
        find: (a) => obj.indexOf(pyStr(a[0])),
        count: (a) => {
          const sub = pyStr(a[0]);
          if (!sub) return obj.length + 1;
          return obj.split(sub).length - 1;
        },
        isdigit: () => obj.length > 0 && /^[0-9]+$/.test(obj),
        isalpha: () => obj.length > 0 && /^[A-Za-z]+$/.test(obj)
      };
      if (strMethods[attr]) return makeBuiltin(`str.${attr}`, (args) => strMethods[attr](args));
    }

    // List methods
    if (Array.isArray(obj)) {
      const listMethods = {
        append: (a) => { obj.push(a[0]); return null; },
        extend: (a) => { obj.push(...toIterable(a[0], line)); return null; },
        insert: (a) => { obj.splice(Math.trunc(a[0]), 0, a[1]); return null; },
        pop: (a) => {
          if (obj.length === 0) throw new PyError("IndexError", "pop dari list kosong.", line);
          const idx = a.length ? (a[0] < 0 ? obj.length + a[0] : a[0]) : obj.length - 1;
          return obj.splice(idx, 1)[0];
        },
        remove: (a) => {
          const idx = obj.findIndex((x) => pyEquals(x, a[0]));
          if (idx < 0) throw new PyError("ValueError", `Nilai ${pyRepr(a[0])} tidak ada di list.`, line);
          obj.splice(idx, 1);
          return null;
        },
        sort: (_a, kw) => {
          const keyFn = kw.key || null;
          const reverse = Boolean(kw.reverse);
          const dec = obj.map((item, idx) => ({ item, idx, key: keyFn ? callCallable(keyFn, [item], {}, line) : item }));
          dec.sort((x, y) => {
            const c = pyCompare(x.key, y.key, line);
            return c !== 0 ? (reverse ? -c : c) : x.idx - y.idx;
          });
          obj.splice(0, obj.length, ...dec.map((d) => d.item));
          return null;
        },
        reverse: () => { obj.reverse(); return null; },
        copy: () => [...obj],
        clear: () => { obj.length = 0; return null; },
        count: (a) => obj.filter((x) => pyEquals(x, a[0])).length,
        index: (a) => {
          const idx = obj.findIndex((x) => pyEquals(x, a[0]));
          if (idx < 0) throw new PyError("ValueError", `Nilai ${pyRepr(a[0])} tidak ditemukan di list.`, line);
          return idx;
        }
      };
      if (listMethods[attr]) return makeBuiltin(`list.${attr}`, (args, kw) => listMethods[attr](args, kw));
    }

    // Dict methods
    if (isDict(obj)) {
      const dictMethods = {
        get: (a) => (obj.map.has(a[0]) ? obj.map.get(a[0]) : (a.length >= 2 ? a[1] : null)),
        keys: () => Array.from(obj.map.keys()),
        values: () => Array.from(obj.map.values()),
        items: () => Array.from(obj.map.entries()).map(([k, v]) => makeTuple([k, v])),
        pop: (a) => {
          if (obj.map.has(a[0])) { const v = obj.map.get(a[0]); obj.map.delete(a[0]); return v; }
          if (a.length >= 2) return a[1];
          throw new PyError("KeyError", `Kunci ${pyRepr(a[0])} tidak ditemukan di dictionary.`, line);
        },
        update: (a) => {
          if (a[0] && isDict(a[0])) {
            for (const [k, v] of a[0].map.entries()) obj.map.set(k, v);
          }
          return null;
        },
        copy: () => makeDict(Array.from(obj.map.entries())),
        clear: () => { obj.map.clear(); return null; }
      };
      if (dictMethods[attr]) return makeBuiltin(`dict.${attr}`, (args) => dictMethods[attr](args));
    }

    // Set methods
    if (isSet(obj)) {
      const setMethods = {
        add: (a) => { obj.set.add(a[0]); return null; },
        remove: (a) => { obj.set.delete(a[0]); return null; },
        discard: (a) => { obj.set.delete(a[0]); return null; }
      };
      if (setMethods[attr]) return makeBuiltin(`set.${attr}`, (args) => setMethods[attr](args));
    }

    // File methods
    if (isFile(obj)) {
      if (attr === "read") return makeBuiltin("file.read", () => obj.read());
      if (attr === "readlines") return makeBuiltin("file.readlines", () => obj.readlines());
      if (attr === "write") return makeBuiltin("file.write", (a) => obj.write(a[0]));
      if (attr === "close") return makeBuiltin("file.close", () => obj.close());
    }

    throw new PyError("AttributeError", `Tipe '${pyTypeName(obj)}' tidak memiliki method '.${attr}()'.`, line);
  }

  function escapeRe(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function evalSubscript(obj, key, line) {
    if (isDict(obj)) {
      if (!obj.map.has(key)) throw new PyError("KeyError", `Kunci ${pyRepr(key)} tidak ditemukan di dictionary.`, line);
      return obj.map.get(key);
    }
    const seq = typeof obj === "string" ? obj : (Array.isArray(obj) ? obj : (isTuple(obj) ? obj.items : null));
    if (seq === null) throw new PyError("TypeError", `Objek '${pyTypeName(obj)}' tidak mendukung indeks [].`, line);
    const idx = key < 0 ? seq.length + key : key;
    if (idx < 0 || idx >= seq.length) throw new PyError("IndexError", `Indeks ${key} di luar jangkauan (panjang ${seq.length}).`, line);
    return seq[idx];
  }

  function evalSlice(obj, startVal, stopVal, stepVal, line) {
    const seq = typeof obj === "string" ? Array.from(obj) : (Array.isArray(obj) ? obj : (isTuple(obj) ? obj.items : null));
    if (seq === null) throw new PyError("TypeError", `Objek '${pyTypeName(obj)}' tidak mendukung slicing.`, line);
    const len = seq.length;
    const step = stepVal === null ? 1 : Math.trunc(stepVal);
    if (step === 0) throw new PyError("ValueError", "Step pada slice tidak boleh 0.", line);

    let start, stop;
    if (step > 0) {
      start = startVal === null ? 0 : (startVal < 0 ? Math.max(0, len + startVal) : Math.min(len, startVal));
      stop = stopVal === null ? len : (stopVal < 0 ? Math.max(0, len + stopVal) : Math.min(len, stopVal));
    } else {
      start = startVal === null ? len - 1 : (startVal < 0 ? Math.max(-1, len + startVal) : Math.min(len - 1, startVal));
      stop = stopVal === null ? -1 : (stopVal < 0 ? Math.max(-1, len + stopVal) : Math.min(len - 1, stopVal));
    }
    const res = [];
    if (step > 0) {
      for (let k = start; k < stop; k += step) res.push(seq[k]);
    } else {
      for (let k = start; k > stop; k += step) res.push(seq[k]);
    }
    if (typeof obj === "string") return res.join("");
    if (isTuple(obj)) return makeTuple(res);
    return res;
  }

  function assignTarget(target, val, env, line) {
    if (target.type === "Name") {
      envSet(env, target.id, val);
      return;
    }
    if (target.type === "Subscript") {
      const obj = evalExpr(target.object, env);
      const key = evalExpr(target.index, env);
      if (isDict(obj)) { obj.map.set(key, val); return; }
      if (Array.isArray(obj)) {
        const idx = key < 0 ? obj.length + key : key;
        if (idx < 0 || idx >= obj.length) throw new PyError("IndexError", `Indeks ${key} di luar jangkauan.`, line);
        obj[idx] = val;
        return;
      }
      throw new PyError("TypeError", `Objek '${pyTypeName(obj)}' tidak mendukung pengubahan elemen [].`, line);
    }
    if (target.type === "Tuple" || target.type === "TupleTarget") {
      const items = toIterable(val, line);
      if (items.length !== target.elements.length) {
        throw new PyError("ValueError", `Jumlah nilai (${items.length}) tidak cocok dengan jumlah variabel (${target.elements.length}).`, line);
      }
      for (let k = 0; k < target.elements.length; k++) {
        assignTarget(target.elements[k], items[k], env, line);
      }
      return;
    }
    throw new PyError("SyntaxError", "Target assignment tidak valid.", line);
  }

  function evalBinOp(op, a, b, line) {
    if (op === "+") {
      if (typeof a === "string" && typeof b === "string") return a + b;
      if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
      if (typeof a === "number" && typeof b === "number") return a + b;
      throw new PyError("TypeError", `Operator '+' tidak mendukung '${pyTypeName(a)}' dan '${pyTypeName(b)}'.`, line);
    }
    if (op === "-") return Number(a) - Number(b);
    if (op === "*") {
      if (typeof a === "string" && typeof b === "number") return a.repeat(Math.max(0, Math.trunc(b)));
      if (typeof a === "number" && typeof b === "string") return b.repeat(Math.max(0, Math.trunc(a)));
      if (Array.isArray(a) && typeof b === "number") {
        const out = [];
        for (let k = 0; k < Math.trunc(b); k++) out.push(...a);
        return out;
      }
      return Number(a) * Number(b);
    }
    if (op === "/") {
      if (Number(b) === 0) throw new PyError("ZeroDivisionError", "Pembagian dengan nol tidak diperbolehkan.", line);
      return Number(a) / Number(b);
    }
    if (op === "//") {
      if (Number(b) === 0) throw new PyError("ZeroDivisionError", "Pembagian bulat dengan nol tidak diperbolehkan.", line);
      return Math.floor(Number(a) / Number(b));
    }
    if (op === "%") {
      if (Number(b) === 0) throw new PyError("ZeroDivisionError", "Modulo dengan nol tidak diperbolehkan.", line);
      const na = Number(a), nb = Number(b);
      return ((na % nb) + nb) % nb;
    }
    if (op === "**") return Number(a) ** Number(b);
    throw new PyError("SyntaxError", `Operator tidak dikenal: '${op}'.`, line);
  }

  function evalFString(raw, env, line) {
    let out = "";
    let k = 0;
    while (k < raw.length) {
      if (raw[k] === "{" && raw[k + 1] === "{") { out += "{"; k += 2; continue; }
      if (raw[k] === "}" && raw[k + 1] === "}") { out += "}"; k += 2; continue; }
      if (raw[k] === "{") {
        k++;
        let depth = 1;
        let inQ = null;
        let inner = "";
        while (k < raw.length && depth > 0) {
          const ch = raw[k];
          if (inQ) {
            if (ch === "\\" && k + 1 < raw.length) { inner += ch + raw[k + 1]; k += 2; continue; }
            if (ch === inQ) inQ = null;
            inner += ch; k++; continue;
          }
          if (ch === '"' || ch === "'") { inQ = ch; inner += ch; k++; continue; }
          if (ch === "{") depth++;
          else if (ch === "}") {
            depth--;
            if (depth === 0) { k++; break; }
          }
          inner += ch;
          k++;
        }
        // Split top-level format spec ':' (ignoring ':' inside quotes/brackets)
        let exprSrc = inner;
        let spec = "";
        let bDepth = 0;
        let q = null;
        for (let j = 0; j < inner.length; j++) {
          const c = inner[j];
          if (q) { if (c === q && inner[j - 1] !== "\\") q = null; continue; }
          if (c === '"' || c === "'") { q = c; continue; }
          if ("([{".includes(c)) bDepth++;
          else if (")]}".includes(c)) bDepth--;
          else if (c === ":" && bDepth === 0) {
            exprSrc = inner.slice(0, j);
            spec = inner.slice(j + 1);
            break;
          }
        }
        const subAst = parse(tokenize(exprSrc.trim()));
        if (!subAst.body.length || subAst.body[0].type !== "ExprStmt") {
          throw new PyError("SyntaxError", `Ekspresi di dalam f-string tidak valid: {${inner}}`, line);
        }
        const val = evalExpr(subAst.body[0].expr, env);
        out += formatSpecValue(val, spec.trim(), line);
      } else {
        out += raw[k++];
      }
    }
    return out;
  }

  function evalExpr(node, env) {
    tick(node.line);
    switch (node.type) {
      case "Literal": return node.value;
      case "FString": return evalFString(node.raw, env, node.line);
      case "Name": return envGet(env, node.id, node.line);
      case "List": return node.elements.map((e) => evalExpr(e, env));
      case "Tuple": return makeTuple(node.elements.map((e) => evalExpr(e, env)));
      case "Set": return makeSet(node.elements.map((e) => evalExpr(e, env)));
      case "Dict": {
        const d = makeDict();
        for (const entry of node.entries) {
          d.map.set(evalExpr(entry.key, env), evalExpr(entry.value, env));
        }
        return d;
      }
      case "ListComp": {
        const iter = toIterable(evalExpr(node.iter, env), node.line);
        const out = [];
        for (const item of iter) {
          tick(node.line);
          const compEnv = createEnv(env);
          assignTarget(node.target, item, compEnv, node.line);
          if (!node.cond || pyBool(evalExpr(node.cond, compEnv))) {
            out.push(evalExpr(node.elt, compEnv));
          }
        }
        return out;
      }
      case "Lambda":
        return { __pyType: "func", name: "lambda", params: node.params, body: node.body, closure: env, isLambda: true };
      case "Unary": {
        const v = evalExpr(node.arg, env);
        if (node.op === "not") return !pyBool(v);
        if (node.op === "-") return -Number(v);
        if (node.op === "+") return +Number(v);
        return v;
      }
      case "BoolOp": {
        const l = evalExpr(node.left, env);
        if (node.op === "and") return pyBool(l) ? evalExpr(node.right, env) : l;
        if (node.op === "or") return pyBool(l) ? l : evalExpr(node.right, env);
        return false;
      }
      case "Ternary":
        return pyBool(evalExpr(node.test, env)) ? evalExpr(node.consequent, env) : evalExpr(node.alternate, env);
      case "BinOp":
        return evalBinOp(node.op, evalExpr(node.left, env), evalExpr(node.right, env), node.line);
      case "Compare": {
        let leftVal = evalExpr(node.left, env);
        for (let k = 0; k < node.ops.length; k++) {
          const rightVal = evalExpr(node.comparators[k], env);
          const op = node.ops[k];
          let ok = false;
          if (op === "==") ok = pyEquals(leftVal, rightVal);
          else if (op === "!=") ok = !pyEquals(leftVal, rightVal);
          else if (op === "<") ok = pyCompare(leftVal, rightVal, node.line) < 0;
          else if (op === "<=") ok = pyCompare(leftVal, rightVal, node.line) <= 0;
          else if (op === ">") ok = pyCompare(leftVal, rightVal, node.line) > 0;
          else if (op === ">=") ok = pyCompare(leftVal, rightVal, node.line) >= 0;
          else if (op === "is") ok = leftVal === rightVal;
          else if (op === "is not") ok = leftVal !== rightVal;
          else if (op === "in" || op === "not in") {
            let found = false;
            if (typeof rightVal === "string") found = rightVal.includes(pyStr(leftVal));
            else if (isDict(rightVal)) found = rightVal.map.has(leftVal);
            else if (isSet(rightVal)) found = rightVal.set.has(leftVal);
            else found = toIterable(rightVal, node.line).some((x) => pyEquals(x, leftVal));
            ok = op === "in" ? found : !found;
          }
          if (!ok) return false;
          leftVal = rightVal;
        }
        return true;
      }
      case "Attr":
        return getAttr(evalExpr(node.object, env), node.attr, node.line);
      case "Subscript":
        return evalSubscript(evalExpr(node.object, env), evalExpr(node.index, env), node.line);
      case "Slice":
        return evalSlice(
          evalExpr(node.object, env),
          node.start ? evalExpr(node.start, env) : null,
          node.stop ? evalExpr(node.stop, env) : null,
          node.step ? evalExpr(node.step, env) : null,
          node.line
        );
      case "Call": {
        const fn = evalExpr(node.callee, env);
        const args = node.args.map((a) => evalExpr(a, env));
        const kwargs = {};
        for (const kw of node.kwargs) kwargs[kw.name] = evalExpr(kw.value, env);
        return callCallable(fn, args, kwargs, node.line);
      }
      default:
        throw new PyError("RuntimeError", `Node ekspresi tidak didukung: ${node.type}`, node.line);
    }
  }

  function execBlock(stmts, env) {
    for (const stmt of stmts) {
      execStmt(stmt, env);
    }
  }

  function execStmt(node, env) {
    tick(node.line);
    switch (node.type) {
      case "Pass": return;
      case "Break": throw new BreakSignal();
      case "Continue": throw new ContinueSignal();
      case "Return": throw new ReturnSignal(node.value ? evalExpr(node.value, env) : null);
      case "ExprStmt":
        evalExpr(node.expr, env);
        return;
      case "Assign": {
        const val = evalExpr(node.value, env);
        assignTarget(node.target, val, env, node.line);
        return;
      }
      case "AugAssign": {
        const curVal = evalExpr(node.target, env);
        const rhsVal = evalExpr(node.value, env);
        const nextVal = evalBinOp(node.op, curVal, rhsVal, node.line);
        assignTarget(node.target, nextVal, env, node.line);
        return;
      }
      case "If": {
        for (const br of node.branches) {
          if (pyBool(evalExpr(br.test, env))) {
            execBlock(br.body, env);
            return;
          }
        }
        if (node.elseBody.length) execBlock(node.elseBody, env);
        return;
      }
      case "For": {
        const items = toIterable(evalExpr(node.iter, env), node.line);
        for (const item of items) {
          tick(node.line);
          assignTarget(node.target, item, env, node.line);
          try {
            execBlock(node.body, env);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        return;
      }
      case "While": {
        while (pyBool(evalExpr(node.test, env))) {
          tick(node.line);
          try {
            execBlock(node.body, env);
          } catch (sig) {
            if (sig instanceof BreakSignal) break;
            if (sig instanceof ContinueSignal) continue;
            throw sig;
          }
        }
        return;
      }
      case "Def": {
        const fn = { __pyType: "func", name: node.name, params: node.params, body: node.body, closure: env, isLambda: false };
        envSet(env, node.name, fn);
        return;
      }
      case "With": {
        const ctx = evalExpr(node.contextExpr, env);
        if (node.alias) envSet(env, node.alias, ctx);
        try {
          execBlock(node.body, env);
        } finally {
          if (isFile(ctx)) ctx.close();
        }
        return;
      }
      case "Try": {
        try {
          execBlock(node.body, env);
        } catch (err) {
          if (err instanceof ReturnSignal || err instanceof BreakSignal || err instanceof ContinueSignal) throw err;
          let handled = false;
          for (const h of node.handlers) {
            if (!h.excType || h.excType === "Exception" || (err instanceof PyError && err.pyType === h.excType)) {
              if (h.alias) envSet(env, h.alias, err.pyMessage || err.message || String(err));
              execBlock(h.body, env);
              handled = true;
              break;
            }
          }
          if (!handled) throw err;
        }
        return;
      }
      default:
        throw new PyError("RuntimeError", `Perintah tidak didukung: ${node.type}`, node.line);
    }
  }

  let error = null;
  try {
    const tokens = tokenize(code);
    const ast = parse(tokens);
    execBlock(ast.body, globalEnv);
  } catch (err) {
    if (err instanceof PyError) {
      error = { type: err.pyType, message: err.pyMessage, line: err.line, full: err.message };
    } else {
      error = { type: "RuntimeError", message: err.message || String(err), line: null, full: err.message || String(err) };
    }
  }

  // Extract user-defined global variables (excluding built-ins)
  const variables = [];
  for (const [k, v] of globalEnv.vars.entries()) {
    if (builtins[k] === v) continue;
    variables.push({
      name: k,
      type: pyTypeName(v),
      value: pyRepr(v)
    });
  }

  const filesObj = {};
  for (const [k, v] of vfs.entries()) filesObj[k] = v;

  const stdout = stdoutChunks.join("");
  return {
    stdout,
    error,
    variables,
    files: filesObj,
    writtenFiles: Array.from(writtenFiles),
    steps
  };
}
