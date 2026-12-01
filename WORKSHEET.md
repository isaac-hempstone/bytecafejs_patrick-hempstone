# JavaScript Lab Practical Worksheet

**Team**

- Partner A: Isaac Hempstone Muga — COM/3489/26
- Partner B: Patrick — COM/3430/26

## Part 1 — Console Warm-up

| # | Expression | Prediction | Actual result |
|---|---|---|---|
| 1 | `typeof 42` | `"number"` | `"number"` |
| 2 | `typeof '42'` | `"string"` | `"string"` |
| 3 | `'5' + 3` | `"53"` | `"53"` |
| 4 | `'5' - 3` | `2` | `2` |
| 5 | `'5' * '2'` | `10` | `10` |
| 6 | `0.1 + 0.2 === 0.3` | `false` | `false` |
| 7 | `3 === '3'` | `false` | `false` |
| 8 | `3 == '3'` | `true` | `true` |
| 9 | `Boolean('0')` | `true` | `true` |
| 10 | `Boolean('')` | `false` | `false` |
| 11 | `null ?? 'none'` | `"none"` | `"none"` |
| 12 | `0 || 100` | `100` | `100` |
| 13 | `0 ?? 100` | `0` | `0` |
| 14 | `typeof null` | `"object"` | `"object"` |
| 15 | `Number('12px')` | `NaN` | `NaN` |
| 16 | `[10, 9, 1].sort()` | `[1, 9, 10]` | `[1, 10, 9]` |

### Q1.1
The `+` operator performs string concatenation when at least one operand is a string, so `'5' + 3` is `"53"`. Subtraction converts its operands to numbers, so `'5' - 3` is `2`.

### Q1.2
`sort()` converts array values to strings by default, so `"10"` is placed after `"1"` but before `"9"` lexicographically. Sort numbers correctly with `[10, 9, 1].sort((a, b) => a - b)`, which produces `[1, 9, 10]`.

### Q1.3
Use `count ?? 2` for a guest count because `0` is a valid value. `??` uses the default only for `null` or `undefined`, while `||` incorrectly replaces `0` with `2`.

### Q1.4
`a.qty` prints `5`. Objects are reference values: `b = a` makes `b` refer to the same object as `a`, so changing `b.qty` changes the object visible through `a`.

## Part 2 — Logic Functions and Tests

The implemented functions in `js/logic.js` are pure: they accept data, calculate or return new results, and do not change the original arrays or objects. The test suite contains 24 tests and all pass.

### Experiment 2b

- Change `hour < 12` to `hour <= 12`.
- Prediction: The morning boundary test will fail because `hour === 12` will now return `"Good morning"` instead of `"Good afternoon"`.
- Result: The 12:00 test turns red.

### Experiment 2h

- Replace the immutable update with `existing.qty++`; `return order;`.
- Prediction: The tests may still see the item updated, but the original array will be mutated.
- Result: The “does NOT change the original array” test turns red or exposes incorrect mutation.

### Experiment 2e

- Delete `.trim()` from `searchItems`.
- Prediction: `"  SPICED "` will no longer match items reliably.
- Result: The case and surrounding-space test turns red.

### Q2.1
Boundary tests catch mistakes at exact limits, such as 12 noon or 17:00. These are where `<` and `<=` are easily confused.

### Q2.2
Mutating the original order can change state that UI code or another function is still using. It also makes undoing, testing, and detecting changes harder.

### Q2.3
Pure functions are easier to test because they have predictable inputs and outputs, and they are reusable from other pages or features. Keeping DOM code separate also avoids mixing calculations with presentation.

## Part 3 — DOM Basics

Console experiment results:

| # | Action | Result |
|---|---|---|
| 1 | `document.querySelector('h1')` | Returns the first matching heading element |
| 2 | `document.querySelectorAll('.filter').length` | Returns the number of filter elements |
| 3 | `document.querySelector('.does-not-exist')` | Returns `null` |
| 4 | Set `h1.textContent` | The heading text changes in the live page |
| 5 | Toggle `.filter` class twice | The `is-active` class is removed and then added again |

Reloading restores the original page because changes made with DOM properties are not saved to the HTML or file.

### Q3.1
Call `isOpen(0, 10)` to test a closed Sunday or `isOpen(3, 21)` to test a closed time, passing test values instead of the current date.

### Q3.2
After misspelling `#year` as `#yaer`, `document.querySelector(...)` returns `null`; setting `.textContent` gives `Cannot read properties of null (reading 'textContent')`. Fixing the selector restores the element.

## Part 4 — Render the Menu

### Q4.1
Without `replaceChildren()`, calling `renderMenu()` twice adds duplicate rows instead of replacing the existing table body.

### Q4.2
`textContent` inserts text safely and avoids interpreting names or descriptions as HTML. It also avoids unsafe HTML injection.

### Q4.3
`button.dataset.id` is a string. It must be converted with `Number(...)` before comparison with numeric menu IDs.

## Part 5 — Events: Filters and Search

| Experiment | Prediction | Result |
|---|---|---|
| Click Snacks, then search `muf` | Only snack items with names/descriptions matching “muf” should remain | The matching snack appears |
| Search `xyz` | No items should match | The status says no items match |
| Remove `if (!button) return` | A gap between filter buttons may try to use `null.dataset.category` | The click handler throws an error |
| Change `input` to `change` | Filtering waits until the input loses focus | It no longer filters character by character |

### Q5.1
Without the guard, clicking exactly between filter buttons makes `closest('.filter')` return `null`, and reading `dataset.category` from `null` causes an error. The guard checks `event.target`'s nearest matching element.

### Q5.2
`input` fires on each text change, while `change` generally fires when editing finishes or the control loses focus. Therefore `input` provides live filtering.

## Part 6 — Bubbling, Delegation and the Order

### Events Lab

| Experiment | Prediction | Observed behavior |
|---|---|---|
| A1 — Click `button#inner` | Listeners run from the inner button to outer ancestors | Inner, middle, outer |
| A2 — Enable `stopPropagation()` | Bubbling stops after the inner/middle listener | Outer listener does not run |
| B1 — Existing Espresso button, then add and click a new drink | A direct listener would not handle the new button | Delegation handles both |
| B2 — Enable Version 2, reload, add and click | The parent listener continues to detect new buttons | The new button works |
| C1 — Type `ab` | `keydown` occurs first, then `input` | `keydown` then `input` |
| C2 — Prevent digit keys | Digits are blocked | Digit text is not inserted |

### Q6.1
`event.target` is the button that was originally clicked, so it stays the same for every bubbled listener. `event.currentTarget` is the element whose listener is currently running, so it changes at each bubbling level.

### Q6.2
`renderMenu()` replaces the menu rows whenever the filters or search change, creating new elements. Delegation lets one listener on the stable `menuBody` handle all present and future Add buttons.

### Q6.3
Without `Number(...)`, `dataset.id` is `"3"` while menu IDs are numbers. `find(m => m.id === id)` would fail to match `"3" === 3`, so no item is added.

### Q6.4
Local Storage stores an object of string keys and string values. `byteCafeOrder` contains JSON text such as `[{"id":1,"name":"Espresso","price":120,"qty":2}]`. Without `JSON.stringify`, an array/object could not be stored as usable local text and JavaScript would represent it in an unsuitable text form.

## Part 7 — Form Validation

### Q7.1
`blur` validates after the visitor leaves a field, when a complete value is available. Validating on every `input` event would show too many distracting errors while the visitor is still typing.

### Q7.2
Client-side validation improves user experience but can be bypassed or modified. The server must validate every value again for security and data integrity.

### Q7.3
The Constraint Validation API's `minLength`/`tooShort` behavior does not automatically report a value set through JavaScript or a programmatically changed value. The field must be checked against the real value or custom validity can report the constraint explicitly.

## Part 8 — Loading the Menu with Fetch

| Experiment | Observed result |
|---|---|
| Rename `menu.json` to `menu.jsn` | Fetch receives a 404, `response.ok` is false, the friendly error state appears, and the console reports an error |
| Enable 3G/Slow 4G and reload | The page shows “Loading the menu…” before the delayed response finishes |
| Close Live Server and open by double-clicking | Modules and fetch may fail because `file://` does not provide an HTTP server |
| Add A/B/C logs | Console order is `A`, `B`, `C` |

### Q8.1
The fetch promise considers the HTTP request successful even for a 404 or 500, so fetch does not enter `catch` by itself. `if (!response.ok) throw ...` converts an unsuccessful HTTP response into an error, causing `catch` to run.

### Q8.2
The first `await` waits for HTTP headers and returns a `Response`. The second `await response.json()` waits for the body to arrive and parses it into JavaScript data.

### Q8.3
`A` prints immediately before `loadMenu()` is called. `B` prints only after the fetch response body has resolved and JSON has been parsed. `C` prints after `loadMenu()` has been invoked, but because `loadMenu()` is asynchronous, C may print before B unless the call is awaited.

## Part 9 — Debug Clinic

| # | File:line | Bug | Fix | How found |
|---|---|---|---|---|
| 1 | `buggy.html:16` | Normal script runs before the body exists | Added `defer` | Console: null append error |
| 2 | `js/buggy.js:5` | Misspelled `#bil` selector | Changed to `#bill` | Selected bill element was null |
| 3 | `js/buggy.js:11` | Loop used `i <= tips.length` | Changed to `i < tips.length` | Extra undefined tip button appeared |
| 4 | `js/buggy.js:21` | `addEventListener` was called on a NodeList | Added a listener to each tip button | Console: not a function |
| 5 | `js/buggy.js:30` | Arrow function used braces but did not return | Changed to `const round = (x) => Math.round(x)` | `round(...)` produced `undefined` |
| 6 | `js/buggy.js:33` | Method was misspelled `addEventListner` | Changed to `addEventListener` | Console: not a function |
| 7 | `js/buggy.js:34` | Submit handler did not cancel form reload | Added `event.preventDefault()` | Result flashed and the page reloaded |
| 8 | `js/buggy.js:35` | Bill remained text | Converted `billInput.value` with `Number(...)` | `"1000" + ...` concatenated incorrectly |
| 9 | `js/buggy.js:38` | Assignment `people = 0` was used instead of comparison | Used `!people || people < 1` | Empty/zero people produced no validation message |
| 10 | `js/buggy.js:43` | `const total = 0` was reassigned and the value had to be calculated | Declared `const total = round(...)` after converting inputs | Assignment to constant error |
| 11 | `js/buggy.js:46` | Misspelled DOM property `innerHtml` | Changed to `textContent` | Result was not updated |

### Q9.1
The extra tip button from the off-by-one loop can produce wrong output without an initial JavaScript error. It was found by testing the page and noticing that a fifth tip appeared with `undefined%`.

## Individual Reflections

### Partner A — Isaac Hempstone Muga

The hardest idea was understanding the difference between DOM code and pure JavaScript functions. It became clear when I separated calculations into `js/logic.js`: the functions could be tested independently, then imported into `main.js` for the page.

### Partner B — Patrick

The hardest idea was event delegation and bubbling. It became clear after using one listener on a stable parent and seeing that `event.target` identifies the clicked element while `event.currentTarget` identifies the listener's element.

## Contribution Statement

We confirm that we swapped the driver and navigator roles in every part and that both of us can explain all of the code submitted.

**Isaac Hempstone Muga — COM/3489/26**  
Signature: ______________________

**Patrick — COM/3430/26**  
Signature: ______________________
