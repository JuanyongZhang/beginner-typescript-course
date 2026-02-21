# Common TypeScript Errors and Fixes

## "Cannot find name 'x'"

**Cause:** Variable used before declaration or typo.
**Fix:** Declare with `let` or `const`, or fix spelling.

## "Type 'X' is not assignable to type 'Y'"

**Cause:** Wrong type. Example: passing string where number expected.
**Fix:** Use correct type or convert: `parseInt(str)`, `String(num)`.

## "Object is possibly 'null' or 'undefined'"

**Cause:** Value might be null/undefined.
**Fix:** Add check: `if (x) { ... }` or use `x ?? default`.

## "Cannot read property 'x' of undefined"

**Cause:** Accessing property on undefined object.
**Fix:** Check before access: `if (obj) obj.x` or optional chaining `obj?.x`.

## "Unexpected token" / "Missing bracket"

**Cause:** Mismatched `{}`, `[]`, or `()`.
**Fix:** Count and match them. Use editor bracket matching.

## "Module not found"

**Cause:** Import path wrong or package not installed.
**Fix:** Check path. Run `npm install` if using a package.

## "readline" or "process" not found

**Cause:** Node.js built-in. Ensure running with Node (`npx ts-node file.ts`).
**Fix:** Run in Node, not browser.
