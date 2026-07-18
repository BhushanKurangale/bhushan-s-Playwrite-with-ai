# Chapter 6 — Operators

JavaScript operators perform operations on values. This chapter covers assignment, arithmetic, comparison (loose vs strict), logical, and string concatenation operators — with special focus on the interview traps that trip up junior SDETs.

---

## Files

| File | Topic | What it shows |
|------|-------|---------------|
| `30_operator.js` | Assignment operator | `=` assigns right-hand value to left-hand variable |
| `31_arithmetic_op.js` | Arithmetic operators | `+`, `-`, `*`, `/` on numbers |
| `32_modulus_op.js` | Modulus operator | `%` remainder — odd/even check (`n % 2 === 0`) |
| `33_expo_op.js` | Exponentiation operator | `**` power (`10 ** 3 = 1000`) |
| `34_IQ.js` | Compound assignment | `+=`, `-=`, `*=`, `/=`, `%=` shorthand |
| `35_comparison_op.js` | Comparison operators | `>`, `<`, `>=`, `<=` returning boolean |
| `36_comparison_strict_loose.js` | Loose vs strict equality | `==` vs `===`, `!=` vs `!==` |
| `37_IQ_loose_strict.js` | Interview quick-fire | `0 == ""`, `0 == "0"`, `null == undefined` |
| `38_confusing _comp.js` | 🔥 Confusing comparisons | NaN, `[]`, `null`/`undefined`, `typeof null`, `[] == ![]` |
| `39_logical_op.js` | Logical operators | `&&`, `\|\|`, `!` on booleans |
| `40_string_concat.js` | String concatenation | `+` on strings glues them, `+=` appends |

---

## Key Concepts

### Assignment Operator

```js
let x = 10;
x = 20; // reassign — allowed with let
console.log(x); // 20
```

### Arithmetic Operators

```js
let a = 10, b = 20;
console.log(a + b); // 30  — sum
console.log(a - b); // -10 — subtraction
console.log(a * b); // 200 — multiplication
console.log(a / b); // 0.5 — division
```

### Modulus Operator

```js
console.log(10 % 3);  // 1 — remainder of 10 / 3
console.log(100 % 2); // 0 — even number
console.log(37 % 2);  // 1 — odd number
```

### Exponentiation Operator

```js
let result = 10 ** 3;
console.log(result); // 1000 — 10 raised to power 3
```

### Compound Assignment Operators

```js
let x = 10;
x += 5;  console.log(x); // 15
x -= 3;  console.log(x); // 12
x *= 2;  console.log(x); // 24
x /= 4;  console.log(x); // 6
x %= 4;  console.log(x); // 2
```

### Comparison Operators

```js
console.log(3 > 4);   // false
console.log(3 < 4);   // true
console.log(4 >= 4);  // true  (4 > 4 OR 4 === 4)
console.log(3 <= 4);  // true
```

### Loose vs Strict Equality

```js
// ==  loose  — type coercion happens
// === strict — no coercion, types must match

console.log(10 == "10");   // true  → "10" coerced to number
console.log(10 === "10");  // false → different types

console.log(10 != "10");   // false → coercion makes them equal
console.log(10 !== "10");  // true  → different types

console.log(true == 1);    // true  → true coerced to 1
console.log(true === 1);   // false → boolean vs number
```

### Interview Traps — Transitivity Broken

```js
console.log(0 == "");    // true  → both coerce to 0
console.log(0 == "0");   // true  → "0" coerced to 0
console.log("" == "0");  // false 🤯 — both strings, compared as-is
```

### Confusing Comparisons Deep Dive

```js
// null and undefined
console.log(null == undefined);   // true  → special rule
console.log(null === undefined);  // false → different types
console.log(null >= 0);           // true  → >= coerces null to 0
console.log(null > 0);            // false → gotcha!

// NaN — never equal to anything
console.log(NaN == NaN);          // false
console.log(NaN === NaN);         // false
console.log(Number.isNaN(NaN));   // true  ← correct check

// Object vs primitive
console.log([] == false);         // true  → [] → "" → 0
console.log([] == ![]);           // true  → ![] → false → 0
```

### Logical Operators

```js
let x = true, y = false;
console.log(x && y); // false — both must be true
console.log(x || y); // true  — at least one true
console.log(!x);     // false — negation
```

### String Concatenation

```js
let s = "bhushan";
s += " Nikita";
console.log(s); // "bhushan Nikita"
```

---

## How to run

```bash
node Chapter_06_operator/30_operator.js
node Chapter_06_operator/31_arithmetic_op.js
node Chapter_06_operator/32_modulus_op.js
node Chapter_06_operator/33_expo_op.js
node Chapter_06_operator/34_IQ.js
node Chapter_06_operator/35_comparison_op.js
node Chapter_06_operator/36_comparison_strict_loose.js
node Chapter_06_operator/37_IQ_loose_strict.js
node "Chapter_06_operator/38_confusing _comp.js"
node Chapter_06_operator/39_logical_op.js
node Chapter_06_operator/40_string_concat.js
```

---

## Takeaway

**Always use `===` (strict equality)** — `==` does type coercion that breaks transitivity and leads to surprising bugs. The only acceptable use of `==` is a combined null/undefined check: `if (x == null)`. Use `Number.isNaN()` to check for `NaN`, never `x === NaN`.
