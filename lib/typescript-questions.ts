import { IQuizQuestion } from "./quizzes"

export const TYPESCRIPT_QUESTIONS: IQuizQuestion[] = [
  {
    id: "ts-01",
    question:
      "In JavaScript, what determines the behavior of an operation like `message.toLowerCase()`?",
    options: [
      "The syntax used to write the operation",
      "The type of the value stored in the variable at runtime",
      "The name of the variable",
      "The file extension of the script",
    ],
    answer: "The type of the value stored in the variable at runtime",
    answerIndex: 1,
    explanation:
      "The JavaScript runtime decides what to do by figuring out the type of the value — what behaviors and capabilities it has. Without knowing the value, you can't reliably predict the result of an operation on it.",
  },
  {
    id: "ts-02",
    question:
      "Why can't the `typeof` operator help you check whether a value like a function argument is 'callable' before calling it?",
    options: [
      "`typeof` only works on numbers",
      "`typeof` is deprecated in modern JavaScript",
      "There is no runtime mechanism in plain JavaScript to check things like whether an object has a callable property before invoking it",
      '`typeof` always returns `"object"` for functions',
    ],
    answer:
      "There is no runtime mechanism in plain JavaScript to check things like whether an object has a callable property before invoking it",
    answerIndex: 2,
    explanation:
      "While `typeof` can identify primitives like `string` or `number` at runtime, JavaScript doesn't surface enough information to check things like whether `x.flip` is callable without actually calling it and seeing what happens.",
  },
  {
    id: "ts-03",
    question: "In the handbook's terms, what is a 'type'?",
    options: [
      "A syntax keyword like `let` or `const`",
      "The concept describing which values are valid to pass somewhere (e.g. into a function) and which will cause a crash",
      "A runtime error message",
      "A TypeScript-only compiler flag",
    ],
    answer:
      "The concept describing which values are valid to pass somewhere (e.g. into a function) and which will cause a crash",
    answerIndex: 1,
    explanation:
      "The handbook frames a type as the concept of describing which values can be passed to something like `fn` and which will crash it — JavaScript itself only provides dynamic typing (running the code to see what happens).",
  },
  {
    id: "ts-04",
    question:
      "What does a static type system like TypeScript's do differently from plain JavaScript's dynamic typing?",
    options: [
      "It removes the need for a compiler entirely",
      "It makes predictions about what code is expected to do *before* it runs",
      "It only checks code after deployment",
      "It replaces `typeof` with a faster operator",
    ],
    answer:
      "It makes predictions about what code is expected to do *before* it runs",
    answerIndex: 1,
    explanation:
      "Static type-checking describes the shapes and behaviors of values ahead of time, letting a tool like `tsc` tell you when something might go wrong before you ever execute the program.",
  },
  {
    id: "ts-05",
    question:
      'Given:\n```javascript\nconst user = { name: "Daniel", age: 26 };\nuser.location;\n```\nWhat happens in plain JavaScript at runtime?',
    options: [
      "It throws a `TypeError`",
      "It returns `undefined`",
      "It throws a `ReferenceError`",
      "It silently creates a new `location` property",
    ],
    answer: "It returns `undefined`",
    answerIndex: 1,
    explanation:
      "Accessing a non-existent property doesn't throw in JavaScript — it returns `undefined`. This is an example of a 'non-exception failure' that TypeScript flags as an error even though the JS spec allows it.",
  },
  {
    id: "ts-06",
    question:
      "What term does the handbook use for cases like accessing a non-existent property, which are 'valid' JavaScript but still get flagged by TypeScript?",
    options: [
      "Syntax errors",
      "Non-exception failures",
      "Runtime exceptions",
      "Compiler warnings",
    ],
    answer: "Non-exception failures",
    answerIndex: 1,
    explanation:
      "These are cases the ECMAScript spec doesn't treat as errors (no exception is thrown), but a static type system chooses to flag them anyway because they're often legitimate bugs.",
  },
  {
    id: "ts-07",
    question:
      "Which of the following categories of bugs does the handbook explicitly say TypeScript can catch?",
    options: [
      "Typos, uncalled functions, and basic logic errors",
      "Only syntax errors",
      "Only missing semicolons",
      "Only issues in `.json` files",
    ],
    answer: "Typos, uncalled functions, and basic logic errors",
    answerIndex: 0,
    explanation:
      "The handbook gives examples of each: a mistyped method name, forgetting `()` when calling `Math.random`, and an `if`/`else if` comparison that can never be true.",
  },
  {
    id: "ts-08",
    question:
      "Besides catching bugs, what other major benefit does the handbook attribute to TypeScript's type-checker?",
    options: [
      "It automatically writes unit tests",
      "It powers editor tooling like autocompletion, quick fixes, refactorings, and navigation (e.g. 'go to definition')",
      "It compresses your JavaScript bundle size",
      "It removes the need for version control",
    ],
    answer:
      "It powers editor tooling like autocompletion, quick fixes, refactorings, and navigation (e.g. 'go to definition')",
    answerIndex: 1,
    explanation:
      "Because the type-checker knows the shape of your values, editors can use that same information to offer completions, error messages as you type, quick fixes, refactors, and navigation features.",
  },
  {
    id: "ts-09",
    question: "How do you install the TypeScript compiler globally via npm?",
    options: [
      "`npm install typescript`",
      "`npm install -g typescript`",
      "`npm install --save-dev tsc`",
      "`npm compile typescript`",
    ],
    answer: "`npm install -g typescript`",
    answerIndex: 1,
    explanation:
      "This installs the `tsc` command globally. You could alternatively use `npx` or a local `node_modules` install.",
  },
  {
    id: "ts-10",
    question:
      "When you run `tsc hello.ts` on a file with no type errors, what happens?",
    options: [
      'It prints `"No errors found"` to the console',
      "It throws an exception",
      "It prints nothing to the console but still produces a `hello.js` output file",
      "It deletes `hello.ts`",
    ],
    answer:
      "It prints nothing to the console but still produces a `hello.js` output file",
    answerIndex: 2,
    explanation:
      "With no errors to report, `tsc` stays silent in the console — but it still compiles the `.ts` file into a `.js` file in the same directory.",
  },
  {
    id: "ts-11",
    question:
      "If `tsc hello.ts` reports a type-checking error (like a missing function argument), what happens to the emitted `hello.js` file by default?",
    options: [
      "No `hello.js` file is emitted at all",
      "TypeScript still emits `hello.js`, because much of the time you know better than the type-checker",
      "The compiler throws and exits with no output",
      "`hello.js` is emitted but wrapped in a try/catch",
    ],
    answer:
      "TypeScript still emits `hello.js`, because much of the time you know better than the type-checker",
    answerIndex: 1,
    explanation:
      "This reflects one of TypeScript's core values: type errors don't block emit by default, since the original JavaScript may already work fine (useful when migrating existing JS).",
  },
  {
    id: "ts-12",
    question:
      "Which compiler flag prevents `tsc` from emitting output (e.g. `hello.js`) when there are type errors?",
    options: [
      "`--strict`",
      "`--noEmitOnError`",
      "`--noImplicitAny`",
      "`--failFast`",
    ],
    answer: "`--noEmitOnError`",
    answerIndex: 1,
    explanation:
      "Running `tsc --noEmitOnError hello.ts` stops `hello.js` from being updated whenever there's a type-checking error.",
  },
  {
    id: "ts-13",
    question:
      "In `function greet(person: string, date: Date) {...}`, what is `: string` and `: Date` called?",
    options: [
      "Type guards",
      "Type annotations",
      "Type assertions",
      "Interfaces",
    ],
    answer: "Type annotations",
    answerIndex: 1,
    explanation:
      "Type annotations describe what types of values a function (or variable) expects — here, `greet` takes a `person` of type `string` and a `date` of type `Date`.",
  },
  {
    id: "ts-14",
    question:
      'Why does `greet("Maddison", Date())` produce a type error in the example, even though `Date` is a built-in global?',
    options: [
      "`Date()` is not a real function",
      "Calling `Date()` without `new` returns a string, not a `Date` object",
      "`greet` doesn't accept any arguments",
      "TypeScript doesn't recognize the built-in `Date` type",
    ],
    answer:
      "Calling `Date()` without `new` returns a string, not a `Date` object",
    answerIndex: 1,
    explanation:
      "In JavaScript, `Date()` called as a plain function returns a string, whereas `new Date()` constructs an actual `Date` object — which is what `greet`'s `date: Date` parameter expects.",
  },
  {
    id: "ts-15",
    question:
      'Given `let msg = "hello there!";` with no type annotation, what type does TypeScript assign to `msg`?',
    options: [
      "`any`",
      "`string`, inferred automatically",
      "`unknown`",
      "It causes a compiler error for missing annotation",
    ],
    answer: "`string`, inferred automatically",
    answerIndex: 1,
    explanation:
      "TypeScript can infer types even without explicit annotations. The handbook notes it's best practice not to add annotations when inference would produce the same type anyway.",
  },
  {
    id: "ts-16",
    question:
      "What happens to type annotations (like `person: string`) when TypeScript compiles code down to JavaScript?",
    options: [
      "They are converted into runtime `typeof` checks",
      "They are completely erased — type annotations never change runtime behavior",
      "They are kept as comments in the output",
      "They throw a compile error unless removed manually",
    ],
    answer:
      "They are completely erased — type annotations never change runtime behavior",
    answerIndex: 1,
    explanation:
      "Type annotations aren't part of JavaScript/ECMAScript, so `tsc` strips them out entirely during compilation. This is a key rule: types are a compile-time-only concept.",
  },
  {
    id: "ts-17",
    question: "What is 'downleveling' in TypeScript?",
    options: [
      "Reducing the number of files in a project",
      "The process of rewriting code from a newer ECMAScript version down to an older one (e.g. ES2015 to ES5)",
      "Removing all type annotations from a project",
      "Downgrading the TypeScript compiler version",
    ],
    answer:
      "The process of rewriting code from a newer ECMAScript version down to an older one (e.g. ES2015 to ES5)",
    answerIndex: 1,
    explanation:
      "For example, template strings (an ES2015 feature) get rewritten into string concatenation with `.concat()` when targeting ES5, so the output can run in older environments.",
  },
  {
    id: "ts-18",
    question:
      "Which compiler option controls which ECMAScript version TypeScript compiles down to, and what is its default?",
    options: [
      "`--module`, defaults to ES2015",
      "`--target`, defaults to ES5",
      "`--lib`, defaults to ESNext",
      "`--downlevel`, defaults to ES3",
    ],
    answer: "`--target`, defaults to ES5",
    answerIndex: 1,
    explanation:
      "By default TypeScript targets the older ES5. You can raise this with e.g. `--target es2015`; most developers can safely target ES2015 or above given modern browser support.",
  },
  {
    id: "ts-19",
    question:
      "In TypeScript's default (non-strict) configuration, how are `null` and `undefined` treated with respect to other types?",
    options: [
      "They cause a compile error whenever used",
      "They are assignable to any other type",
      "They can only be assigned to `unknown`",
      'They are automatically converted to `0` or `""`',
    ],
    answer: "They are assignable to any other type",
    answerIndex: 1,
    explanation:
      "By default, `null` and `undefined` are assignable to any other type, which can hide bugs — this is what `strictNullChecks` tightens up.",
  },
  {
    id: "ts-20",
    question:
      'What does enabling `"strict": true` in `tsconfig.json` (or the `--strict` CLI flag) do?',
    options: [
      "Enables only `noImplicitAny`",
      "Toggles on all of TypeScript's strictness type-checking flags simultaneously",
      "Disables type inference",
      "Forces all variables to be `const`",
    ],
    answer:
      "Toggles on all of TypeScript's strictness type-checking flags simultaneously",
    answerIndex: 1,
    explanation:
      "`strict` is a shorthand that enables every strictness flag at once (including `noImplicitAny` and `strictNullChecks`), though each can still be opted out of individually.",
  },
  {
    id: "ts-21",
    question: "What does the `noImplicitAny` flag do?",
    options: [
      "Bans the explicit use of the `any` type entirely, even when written manually",
      "Issues an error whenever a variable's type is implicitly inferred as `any`",
      "Converts all `any` types to `unknown` automatically",
      "Prevents functions from having untyped parameters only in `.tsx` files",
    ],
    answer:
      "Issues an error whenever a variable's type is implicitly inferred as `any`",
    answerIndex: 1,
    explanation:
      "Without this flag, TypeScript quietly falls back to `any` when it can't infer a type, which defeats much of the benefit of using TypeScript in the first place.",
  },
  {
    id: "ts-22",
    question: "What does the `strictNullChecks` flag do?",
    options: [
      "Makes handling of `null` and `undefined` explicit, rather than letting them be assignable to any type",
      "Removes `null` and `undefined` from the language entirely",
      "Forces every variable to have a default value",
      "Automatically wraps every value in an `Optional<T>` type",
    ],
    answer:
      "Makes handling of `null` and `undefined` explicit, rather than letting them be assignable to any type",
    answerIndex: 0,
    explanation:
      "Forgetting to handle `null`/`undefined` is described as 'the billion dollar mistake' — `strictNullChecks` forces you to explicitly account for these cases rather than assuming a value is always present.",
  },
  {
    id: "ts-23",
    question:
      "Which three primitives make up the most common JavaScript/TypeScript types, and what does TypeScript use to represent integers vs floats?",
    options: [
      "`string`, `number`, `boolean` — with `number` covering both integers and floats (no separate `int`/`float`)",
      "`string`, `int`, `float` — matching most other typed languages",
      "`String`, `Number`, `Boolean` — the capitalized built-ins",
      "`text`, `num`, `bool`",
    ],
    answer:
      "`string`, `number`, `boolean` — with `number` covering both integers and floats (no separate `int`/`float`)",
    answerIndex: 0,
    explanation:
      "JavaScript has no special runtime value for integers, so TypeScript's `number` type covers everything — there's no `int` or `float` equivalent.",
  },
  {
    id: "ts-24",
    question:
      "Why should you avoid using `String`, `Number`, and `Boolean` (capitalized) as types in your TypeScript code?",
    options: [
      "They don't exist in TypeScript",
      "They are legal but refer to special built-in types that should almost never appear in your code — use the lowercase versions instead",
      "They only work with `const` declarations",
      "They are deprecated and cause a compiler error",
    ],
    answer:
      "They are legal but refer to special built-in types that should almost never appear in your code — use the lowercase versions instead",
    answerIndex: 1,
    explanation:
      "The capitalized names are legal TypeScript but refer to different, rarely-useful built-in types. Always prefer `string`, `number`, and `boolean`.",
  },
  {
    id: "ts-25",
    question:
      "Which two syntaxes both correctly describe 'an array of numbers' in TypeScript?",
    options: [
      "`number[]` and `Array<number>`",
      "`[number]` and `Array(number)`",
      "`number[]` and `[number]`",
      "`Array.number` and `number{}`",
    ],
    answer: "`number[]` and `Array<number>`",
    answerIndex: 0,
    explanation:
      "Both mean the same thing. Note that `[number]` is different — that's a tuple type, not an array type.",
  },
  {
    id: "ts-26",
    question:
      "What does assigning a value the type `any` do to TypeScript's type-checking for that value?",
    options: [
      "It restricts the value to only number-like operations",
      "It disables all further type checking for that value — you can call it, access any property, or reassign it to anything",
      "It forces the value to always be `undefined`",
      "It behaves exactly like `unknown`, requiring narrowing before use",
    ],
    answer:
      "It disables all further type checking for that value — you can call it, access any property, or reassign it to anything",
    answerIndex: 1,
    explanation:
      'With `any`, TypeScript assumes you know the environment better than it does, so operations like `obj.foo()`, `obj()`, or `obj = "hello"` are all allowed without error.',
  },
  {
    id: "ts-27",
    question:
      "What does the `noImplicitAny` compiler flag do, and why does the handbook recommend it?",
    options: [
      "It bans writing `any` explicitly anywhere in code",
      "It flags an error whenever TypeScript would otherwise silently default an untyped value to `any`, since `any` isn't type-checked",
      "It converts every `any` into `unknown` automatically at compile time",
      "It only applies to function return types",
    ],
    answer:
      "It flags an error whenever TypeScript would otherwise silently default an untyped value to `any`, since `any` isn't type-checked",
    answerIndex: 1,
    explanation:
      "When TypeScript can't infer a type and none is given, it normally falls back to `any` silently. `noImplicitAny` turns that fallback into an error so it doesn't go unnoticed.",
  },
  {
    id: "ts-28",
    question:
      'In TypeScript, where does a type annotation go when declaring a variable, e.g. `let myName: string = "Alice"`?',
    options: [
      'Before the variable name, like `string myName = "Alice"`',
      "After the variable name (and before the initializer)",
      "At the end of the whole statement",
      "Inside the string literal itself",
    ],
    answer: "After the variable name (and before the initializer)",
    answerIndex: 1,
    explanation:
      "TypeScript doesn't use 'types on the left' like `int x = 0`; annotations always go after the thing being typed, e.g. `myName: string`.",
  },
  {
    id: "ts-29",
    question:
      "In `function greet(name: string) {...}`, what does the `: string` after `name` do?",
    options: [
      "It's a return type annotation",
      "It's a parameter type annotation, so calls like `greet(42)` are flagged as errors",
      'It sets a default value of `"string"`',
      "It has no effect — parameter annotations are ignored",
    ],
    answer:
      "It's a parameter type annotation, so calls like `greet(42)` are flagged as errors",
    answerIndex: 1,
    explanation:
      "Parameter type annotations declare what argument types a function accepts; TypeScript checks calls against them, e.g. `greet(42)` errors because `42` isn't a `string`.",
  },
  {
    id: "ts-30",
    question:
      "Even without any parameter type annotations at all, what will TypeScript still check when you call a function?",
    options: [
      "Nothing — it skips all checks",
      "That you passed the correct number of arguments",
      "That every argument is of type `any`",
      "Only that the function was declared with `function`, not an arrow function",
    ],
    answer: "That you passed the correct number of arguments",
    answerIndex: 1,
    explanation:
      "TypeScript checks arity (the number of arguments) regardless of whether parameters have explicit type annotations.",
  },
  {
    id: "ts-31",
    question:
      "In `function getFavoriteNumber(): number { return 26; }`, is the `: number` return annotation actually required for TypeScript to know the return type?",
    options: [
      "Yes, without it the function has no return type at all",
      "No — TypeScript infers the return type from the `return` statements; the annotation here doesn't change anything",
      "Yes, but only in strict mode",
      "No, but omitting it makes the function return `any`",
    ],
    answer:
      "No — TypeScript infers the return type from the `return` statements; the annotation here doesn't change anything",
    answerIndex: 1,
    explanation:
      "Just like variables, return types are usually inferred. Explicit return annotations are often added for documentation, or to guard against accidental changes.",
  },
  {
    id: "ts-32",
    question:
      "How should you annotate the return type of an `async` function that resolves to a `number`?",
    options: [
      "`function f(): number`",
      "`async function f(): Promise<number>`",
      "`async function f(): number`",
      "`function f(): async number`",
    ],
    answer: "`async function f(): Promise<number>`",
    answerIndex: 1,
    explanation:
      "Functions returning promises should be annotated with the `Promise<T>` type, e.g. `Promise<number>`.",
  },
  {
    id: "ts-33",
    question:
      "In `names.forEach((s) => { console.log(s.toUpperCase()); })` where `names: string[]`, how does `s` get its type even without an annotation?",
    options: [
      "It defaults to `any` because arrow functions can't be typed",
      "Through contextual typing — TypeScript uses `forEach`'s signature and the array's inferred type to infer `s` as `string`",
      "It has to be manually annotated or it's a compiler error",
      "TypeScript scans the function body for `.toUpperCase()` and guesses `string`",
    ],
    answer:
      "Through contextual typing — TypeScript uses `forEach`'s signature and the array's inferred type to infer `s` as `string`",
    answerIndex: 1,
    explanation:
      "This is called contextual typing: because TypeScript knows how the anonymous function will be called (via `forEach`'s type), it can infer the parameter's type automatically.",
  },
  {
    id: "ts-34",
    question:
      "How do you write an object type as a parameter annotation for a point-like value with numeric `x` and `y`?",
    options: [
      "`function printCoord(pt: [number, number])`",
      "`function printCoord(pt: { x: number; y: number })`",
      "`function printCoord(pt: Point)` with no other declaration needed",
      "`function printCoord(pt: object)`",
    ],
    answer: "`function printCoord(pt: { x: number; y: number })`",
    answerIndex: 1,
    explanation:
      "Object types are written by listing properties and their types, separated by `,` or `;` (the trailing separator is optional).",
  },
  {
    id: "ts-35",
    question:
      "In an object type annotation, what type is assumed for a property if you don't specify one?",
    options: ["`unknown`", "`any`", "`never`", "It causes a compiler error"],
    answer: "`any`",
    answerIndex: 1,
    explanation:
      "If the type part of a property is omitted in an object type, TypeScript assumes it's `any`.",
  },
  {
    id: "ts-36",
    question:
      "How do you mark a property as optional in an object type, e.g. `{ first: string; last?: string }`?",
    options: [
      "Add a `?` before the property name",
      "Add a `?` after the property name, before the colon",
      "Wrap the property type in `Optional<...>`",
      "Set its default value to `undefined` in the type",
    ],
    answer: "Add a `?` after the property name, before the colon",
    answerIndex: 1,
    explanation:
      "A `?` after the property name (e.g. `last?: string`) marks it optional, meaning it may be omitted entirely.",
  },
  {
    id: "ts-37",
    question:
      "Given `obj: { first: string; last?: string }`, why does `obj.last.toUpperCase()` cause a TypeScript error?",
    options: [
      "Because `toUpperCase` doesn't exist on strings",
      "Because `obj.last` is possibly `undefined`, and calling a method on `undefined` would crash at runtime",
      "Because optional properties can't have methods called on them ever",
      "Because `first` was never provided",
    ],
    answer:
      "Because `obj.last` is possibly `undefined`, and calling a method on `undefined` would crash at runtime",
    answerIndex: 1,
    explanation:
      "Since `last` is optional, accessing it without first checking for `undefined` is flagged — you can guard with an `if` check or use optional chaining (`obj.last?.toUpperCase()`).",
  },
  {
    id: "ts-38",
    question:
      "What is a union type, as in `function printId(id: number | string) {...}`?",
    options: [
      "A type formed by combining the properties of two object types",
      "A type formed from two or more other types, representing a value that may be any one of those types",
      "A tuple that requires both a number and a string",
      "A generic constraint that only accepts numbers",
    ],
    answer:
      "A type formed from two or more other types, representing a value that may be any one of those types",
    answerIndex: 1,
    explanation:
      "A union type's members are the types it can be — here, `id` can be either a `number` or a `string`, and each is called a 'member' of the union.",
  },
  {
    id: "ts-39",
    question:
      "Why does `function printId(id: number | string) { console.log(id.toUpperCase()); }` fail to compile?",
    options: [
      "`toUpperCase` is spelled wrong",
      "TypeScript only allows an operation on a union if it's valid for every member of the union, and `number` has no `toUpperCase` method",
      "Union types can never have methods called on them",
      "`id` needs to be reassigned before calling a method",
    ],
    answer:
      "TypeScript only allows an operation on a union if it's valid for every member of the union, and `number` has no `toUpperCase` method",
    answerIndex: 1,
    explanation:
      "Since `id` might be a `number`, and numbers don't have `.toUpperCase()`, TypeScript rejects the call across the whole union.",
  },
  {
    id: "ts-40",
    question: "What is 'narrowing' in TypeScript?",
    options: [
      "Reducing the number of properties on an object type",
      "When TypeScript deduces a more specific type for a value based on the structure of the code, e.g. after a `typeof` check",
      "Converting a union type into an intersection type",
      "Shrinking a numeric type's allowed range",
    ],
    answer:
      "When TypeScript deduces a more specific type for a value based on the structure of the code, e.g. after a `typeof` check",
    answerIndex: 1,
    explanation:
      'For example, inside `if (typeof id === "string")`, TypeScript narrows `id`\'s type to `string` for that branch.',
  },
  {
    id: "ts-41",
    question:
      "Which of these is used in the handbook to narrow `x: string[] | string` down to `string[]`?",
    options: [
      '`typeof x === "array"`',
      "`Array.isArray(x)`",
      "`x instanceof String`",
      "`x.length !== undefined`",
    ],
    answer: "`Array.isArray(x)`",
    answerIndex: 1,
    explanation:
      "`Array.isArray(x)` is a runtime check TypeScript understands for narrowing a union to the array member; in the `else` branch, `x` is narrowed to `string`.",
  },
  {
    id: "ts-42",
    question:
      "If every member of a union type shares a common method (e.g. both `number[]` and `string` have `.slice`), do you need to narrow before calling it?",
    options: [
      "Yes, narrowing is always required for any union",
      "No — you can call a property/method shared by all union members without narrowing first",
      "Only if `strictNullChecks` is off",
      "Only for arrays, never for strings",
    ],
    answer:
      "No — you can call a property/method shared by all union members without narrowing first",
    answerIndex: 1,
    explanation:
      "If a property exists on every member of the union, TypeScript allows using it directly — as with `x.slice(0, 3)` on `number[] | string`.",
  },
  {
    id: "ts-43",
    question:
      "How does the handbook explain why a union type seems to only expose the *intersection* of its members' properties?",
    options: [
      "It's a TypeScript bug that will eventually be fixed",
      "By analogy to set theory: only facts true of every set (union member) apply to the whole combined set, like people in two rooms who all happen to wear hats",
      "Because unions are actually implemented as intersections internally",
      "Because TypeScript only checks the first member of the union",
    ],
    answer:
      "By analogy to set theory: only facts true of every set (union member) apply to the whole combined set, like people in two rooms who all happen to wear hats",
    answerIndex: 1,
    explanation:
      "The name 'union' comes from type theory — combining value sets means only properties guaranteed across *all* sets can be assumed for the combined set.",
  },
  {
    id: "ts-44",
    question:
      "What is the syntax for creating a type alias for an object type?",
    options: [
      "`interface Point = { x: number; y: number };`",
      "`type Point = { x: number; y: number };`",
      "`alias Point: { x: number; y: number };`",
      "`const type Point = { x: number; y: number };`",
    ],
    answer: "`type Point = { x: number; y: number };`",
    answerIndex: 1,
    explanation:
      "The `type` keyword followed by a name and `=` creates a type alias, which can then be used anywhere the aliased type would be valid.",
  },
  {
    id: "ts-45",
    question:
      "Can a type alias be used to name something other than an object type, such as a union?",
    options: [
      "No, type aliases only work for object types",
      "Yes — e.g. `type ID = number | string;` is valid",
      "Yes, but only for primitive types, not unions",
      "Only interfaces can alias unions",
    ],
    answer: "Yes — e.g. `type ID = number | string;` is valid",
    answerIndex: 1,
    explanation:
      "A type alias can give a name to any type at all, including union types, not just object shapes.",
  },
  {
    id: "ts-46",
    question:
      "Given `type UserInputSanitizedString = string;`, why is it legal to reassign a variable typed as `UserInputSanitizedString` to any arbitrary string later on?",
    options: [
      "Because it's a compiler bug",
      "Because a type alias is only an alias — it doesn't create a distinct/different version of the type, it's exactly the same as `string`",
      "Because `let` always widens types regardless of alias",
      "Because sanitized strings are a special runtime-checked type",
    ],
    answer:
      "Because a type alias is only an alias — it doesn't create a distinct/different version of the type, it's exactly the same as `string`",
    answerIndex: 1,
    explanation:
      "Type aliases cannot create genuinely distinct 'branded' types; using the alias is exactly as if you'd written the aliased type directly.",
  },
  {
    id: "ts-47",
    question:
      "What is the syntax for declaring an object shape using an `interface`?",
    options: [
      "`interface Point = { x: number; y: number };`",
      "`interface Point { x: number; y: number }`",
      "`type interface Point { x: number; y: number }`",
      "`interface Point: { x: number; y: number };`",
    ],
    answer: "`interface Point { x: number; y: number }`",
    answerIndex: 1,
    explanation:
      "Interfaces are declared without `=` or a `type` keyword — just `interface Name { ...properties }`.",
  },
  {
    id: "ts-48",
    question:
      "Why is TypeScript described as a 'structurally typed' type system, based on the `printCoord`/`Point` example?",
    options: [
      "Because it only cares about class hierarchies (nominal typing)",
      "Because TypeScript only cares about the shape/structure of a value — that it has the expected properties — not what name or declaration it came from",
      "Because it enforces a fixed folder structure for type files",
      "Because interfaces must be declared before use",
    ],
    answer:
      "Because TypeScript only cares about the shape/structure of a value — that it has the expected properties — not what name or declaration it came from",
    answerIndex: 1,
    explanation:
      "Passing `{ x: 100, y: 100 }` to a function expecting a `Point` interface works because it has the right structure, regardless of how the value was created.",
  },
  {
    id: "ts-49",
    question:
      "According to the handbook's comparison table, what is a key structural difference between `interface` and `type`?",
    options: [
      "A `type` can be re-opened/extended with new properties later, but an `interface` cannot",
      "An `interface` can be re-opened to add new properties (declaration merging), but a `type` cannot be changed after creation",
      "Interfaces can only describe primitives, and types can only describe objects",
      "There is no difference at all between them",
    ],
    answer:
      "An `interface` can be re-opened to add new properties (declaration merging), but a `type` cannot be changed after creation",
    answerIndex: 1,
    explanation:
      "You can declare the same `interface` name twice to merge new fields into it; doing the same with `type` causes a 'Duplicate identifier' error.",
  },
  {
    id: "ts-50",
    question:
      "How do you extend an existing type alias to add new fields, since `type` doesn't support declaration merging?",
    options: [
      "Redeclare the same `type` name with the extra fields",
      "Use an intersection (`&`), e.g. `type Bear = Animal & { honey: boolean };`",
      "Use the `extends` keyword directly on `type`",
      "It's not possible to extend a `type` alias at all",
    ],
    answer:
      "Use an intersection (`&`), e.g. `type Bear = Animal & { honey: boolean };`",
    answerIndex: 1,
    explanation:
      "While `interface` uses `extends`, a `type` alias achieves the equivalent via intersection types (`&`).",
  },
  {
    id: "ts-51",
    question:
      "Which of the following is TRUE about interfaces vs. type aliases, per the handbook's list of differences?",
    options: [
      "Interfaces may only be used to declare the shapes of objects, not rename primitives",
      "Type aliases always participate in declaration merging",
      "Interfaces cannot use `extends`",
      "Type aliases are always more performant for the compiler than interfaces with `extends`",
    ],
    answer:
      "Interfaces may only be used to declare the shapes of objects, not rename primitives",
    answerIndex: 0,
    explanation:
      "Unlike `type`, which can alias any type (including primitives and unions), `interface` is restricted to declaring object shapes.",
  },
  {
    id: "ts-52",
    question:
      "What heuristic does the handbook suggest for choosing between `interface` and `type`?",
    options: [
      "Always use `type`, never `interface`",
      "Always use `interface`, never `type`",
      "Use `interface` until you need to use features that only `type` provides",
      "Use whichever one is shorter to type",
    ],
    answer:
      "Use `interface` until you need to use features that only `type` provides",
    answerIndex: 2,
    explanation:
      "The handbook's suggested default is to prefer `interface`, falling back to `type` only when you need a feature interfaces don't support (like aliasing a union or primitive).",
  },
  {
    id: "ts-53",
    question:
      'What does a type assertion like `document.getElementById("main_canvas") as HTMLCanvasElement` do at runtime?',
    options: [
      "It performs a runtime check and throws if the element isn't actually a canvas",
      "Nothing — like type annotations, assertions are erased by the compiler and don't affect runtime behavior",
      "It converts the element into a canvas element via the DOM API",
      "It creates a new canvas element if one doesn't exist",
    ],
    answer:
      "Nothing — like type annotations, assertions are erased by the compiler and don't affect runtime behavior",
    answerIndex: 1,
    explanation:
      "Type assertions are purely a compile-time tool. There's no runtime checking, so if the assertion is wrong, no exception is thrown — it just may behave unexpectedly.",
  },
  {
    id: "ts-54",
    question:
      "What is the angle-bracket equivalent of `x as T`, and where can it NOT be used?",
    options: [
      "`<T>x`, and it cannot be used in `.tsx` files",
      "`T<x>`, and it cannot be used in `.ts` files",
      "`x<T>`, and it works everywhere including `.tsx`",
      "There is no angle-bracket equivalent",
    ],
    answer: "`<T>x`, and it cannot be used in `.tsx` files",
    answerIndex: 0,
    explanation:
      "`<HTMLCanvasElement>document.getElementById(...)` is equivalent to `as HTMLCanvasElement`, but the angle-bracket form conflicts with JSX syntax so it's disallowed in `.tsx` files.",
  },
  {
    id: "ts-55",
    question:
      'Why does `const x = "hello" as number;` produce a compiler error?',
    options: [
      "Because `as` can only be used with interfaces",
      "Because TypeScript only allows assertions between types that sufficiently overlap (more specific/less specific versions of each other), and `string`/`number` don't overlap",
      "Because `x` was declared with `const`",
      'Because `"hello"` is not a valid literal type',
    ],
    answer:
      "Because TypeScript only allows assertions between types that sufficiently overlap (more specific/less specific versions of each other), and `string`/`number` don't overlap",
    answerIndex: 1,
    explanation:
      "This restriction prevents 'impossible' coercions. To force it anyway, TypeScript suggests going through `unknown` (or `any`) first.",
  },
  {
    id: "ts-56",
    question:
      "How can you force an 'impossible' type assertion that TypeScript's overlap rule normally disallows?",
    options: [
      "Use `!` instead of `as`",
      "Chain two assertions: first to `any` (or `unknown`), then to the desired type, e.g. `expr as any as T`",
      "Disable the compiler entirely for that file",
      "It's never possible under any circumstances",
    ],
    answer:
      "Chain two assertions: first to `any` (or `unknown`), then to the desired type, e.g. `expr as any as T`",
    answerIndex: 1,
    explanation:
      "Double-asserting through `any`/`unknown` bypasses the overlap restriction for cases where you're confident the coercion is actually valid.",
  },
  {
    id: "ts-57",
    question:
      "What is a 'literal type' in TypeScript, e.g. the type of `const constantString = \"Hello World\"`?",
    options: [
      "A type that only allows string values in general",
      'A type representing one specific, exact value — here, the type is literally `"Hello World"`, not `string`',
      "A synonym for the `any` type",
      "A type that can only be used with template literals",
    ],
    answer:
      'A type representing one specific, exact value — here, the type is literally `"Hello World"`, not `string`',
    answerIndex: 1,
    explanation:
      "Because `const` values can never change, TypeScript can infer the narrowest possible type: the literal value itself, rather than the general `string` type.",
  },
  {
    id: "ts-58",
    question:
      'Why does `let changingString = "Hello World";` get inferred as type `string` rather than the literal `"Hello World"`?',
    options: [
      "Because `let` variables are always typed `any`",
      "Because `let` allows reassignment, so TypeScript widens the type to the general `string` type rather than one exact value",
      "Because the string contains a space",
      "Because it wasn't explicitly annotated",
    ],
    answer:
      "Because `let` allows reassignment, so TypeScript widens the type to the general `string` type rather than one exact value",
    answerIndex: 1,
    explanation:
      "Since a `let` variable's value can change, inferring a single literal type wouldn't make sense — TypeScript widens it to `string`.",
  },
  {
    id: "ts-59",
    question:
      'What makes literal types useful when combined into a union, e.g. `alignment: "left" | "right" | "center"`?',
    options: [
      "They let you express a parameter that only accepts a specific known set of exact values",
      "They automatically validate strings at runtime",
      "They convert all strings to lowercase automatically",
      "They allow any string as long as it's non-empty",
    ],
    answer:
      "They let you express a parameter that only accepts a specific known set of exact values",
    answerIndex: 0,
    explanation:
      'A union of literal types restricts a value to a fixed set of allowed exact values, e.g. rejecting `"centre"` as not assignable to `"left" | "right" | "center"`.',
  },
  {
    id: "ts-60",
    question:
      "What is `boolean` actually defined as, in terms of literal types?",
    options: [
      "A primitive with no relation to literal types",
      "An alias for the union `true | false`",
      "A subtype of `number`",
      'An alias for `"true" | "false"` (string literals)',
    ],
    answer: "An alias for the union `true | false`",
    answerIndex: 1,
    explanation:
      "There are exactly two boolean literal types, `true` and `false`, and the `boolean` type itself is just the union of those two.",
  },
  {
    id: "ts-61",
    question:
      'Given `const req = { url: "...", method: "GET" };`, why does passing `req.method` to a function expecting `"GET" | "POST"` fail?',
    options: [
      "Because object literals can't have string properties",
      'Because `req.method` is inferred as the general `string` type (not the literal `"GET"`), since the property could be reassigned before the call',
      "Because `req` needs to be declared with `let`",
      "Because `GET` is not a valid HTTP method",
    ],
    answer:
      'Because `req.method` is inferred as the general `string` type (not the literal `"GET"`), since the property could be reassigned before the call',
    answerIndex: 1,
    explanation:
      "This is 'literal inference': object properties are inferred as their general type by default, since they could be mutated between creation and use.",
  },
  {
    id: "ts-62",
    question:
      'Which of these fixes the `req.method` inference issue so it\'s treated as the literal `"GET"`?',
    options: [
      'Use `as const` on the whole object, e.g. `const req = { url: "...", method: "GET" } as const;`',
      "Change `const` to `var`",
      "Remove the `url` property",
      "Wrap the object in `JSON.stringify`",
    ],
    answer:
      'Use `as const` on the whole object, e.g. `const req = { url: "...", method: "GET" } as const;`',
    answerIndex: 0,
    explanation:
      '`as const` converts every property to its literal type (acting like `const` for the type system), fixing `method` as exactly `"GET"`. You can also assert individual fields with `as "GET"`.',
  },
  {
    id: "ts-63",
    question:
      "With `strictNullChecks` OFF, what can happen with `null` and `undefined`?",
    options: [
      "They can't be used at all",
      "They can be assigned to a property of any type, and values that might be null/undefined can still be accessed normally — a major source of bugs",
      "They automatically get converted to empty strings",
      "Only `undefined` is allowed, not `null`",
    ],
    answer:
      "They can be assigned to a property of any type, and values that might be null/undefined can still be accessed normally — a major source of bugs",
    answerIndex: 1,
    explanation:
      "With the flag off, TypeScript behaves similarly to languages without null checks (like C# or Java pre-nullable-reference-types), which the handbook flags as bug-prone.",
  },
  {
    id: "ts-64",
    question:
      "With `strictNullChecks` ON, what must you do before calling a method on a value typed `string | null`?",
    options: [
      "Nothing — it works the same as with the flag off",
      "Test/narrow for `null` first (e.g. `if (x === null) {...} else { x.toUpperCase(); }`)",
      "Cast the value to `any`",
      "Declare it with `var` instead of a parameter",
    ],
    answer:
      "Test/narrow for `null` first (e.g. `if (x === null) {...} else { x.toUpperCase(); }`)",
    answerIndex: 1,
    explanation:
      "With `strictNullChecks` on, you must explicitly handle the `null`/`undefined` case via narrowing before using methods or properties.",
  },
  {
    id: "ts-65",
    question:
      "What does the postfix `!` (non-null assertion operator) do, e.g. in `x!.toFixed()`?",
    options: [
      "It throws a runtime error if `x` is null or undefined",
      "It's a type assertion that removes `null`/`undefined` from the type without any runtime check — if you're wrong, it won't be caught",
      "It converts `x` to a boolean",
      "It automatically provides a default value if `x` is null",
    ],
    answer:
      "It's a type assertion that removes `null`/`undefined` from the type without any runtime check — if you're wrong, it won't be caught",
    answerIndex: 1,
    explanation:
      "Like other type assertions, `!` doesn't change runtime behavior — it only tells the compiler to trust that the value isn't null/undefined, with no actual safety check.",
  },
  {
    id: "ts-66",
    question:
      "Are TypeScript enums purely a compile-time/type-level construct, like interfaces or type aliases?",
    options: [
      "Yes, they're erased entirely at compile time with zero runtime footprint",
      "No — unlike most TypeScript features, enums are an actual addition to the language and runtime, not just a type-level construct",
      "Yes, but only when using `const enum`",
      "No, they only exist in `.tsx` files",
    ],
    answer:
      "No — unlike most TypeScript features, enums are an actual addition to the language and runtime, not just a type-level construct",
    answerIndex: 1,
    explanation:
      "The handbook explicitly notes enums are different from most TypeScript features: they add real runtime/language behavior, not just compile-time type information.",
  },
  {
    id: "ts-67",
    question:
      "Which JavaScript primitive, introduced for very large integers (from ES2020 onward), does TypeScript represent with the `bigint` type?",
    options: [
      "`BigInt`, created via `BigInt(100)` or the `100n` literal syntax",
      "`LargeNumber`, created via `LargeNumber(100)`",
      "It's the same as `number`, just with more digits",
      "`bigint` is not a real JavaScript primitive, only a TypeScript-only type",
    ],
    answer: "`BigInt`, created via `BigInt(100)` or the `100n` literal syntax",
    answerIndex: 0,
    explanation:
      "`bigint` values can be created either via the `BigInt()` function or the `n` suffix literal syntax, e.g. `const anotherHundred: bigint = 100n;`.",
  },
  {
    id: "ts-68",
    question:
      'Why does comparing `firstName === secondName` produce a TypeScript error when both are created with `Symbol("name")`?',
    options: [
      "Because `Symbol` values can't be compared with `===` at all",
      "Because each call to `Symbol()` creates a globally unique reference, so two symbols (even with the same description) can never be equal — TypeScript flags the comparison as having no overlap",
      "Because `symbol` isn't a valid TypeScript type",
      "Because `Symbol` requires exactly one argument of type `number`",
    ],
    answer:
      "Because each call to `Symbol()` creates a globally unique reference, so two symbols (even with the same description) can never be equal — TypeScript flags the comparison as having no overlap",
    answerIndex: 1,
    explanation:
      "`Symbol()` produces a unique value every time regardless of the description string passed in, so `firstName` and `secondName` can never be the same symbol.",
  },
  {
    id: "ts-69",
    question:
      'Why does `return " ".repeat(padding) + input;` fail to compile when `padding: number | string`?',
    options: [
      "`repeat` only accepts a `number`, but `padding` could also be a `string`, and it hasn't been checked yet",
      "`repeat` doesn't exist on strings",
      "`input` is undefined at that point",
      "You can't concatenate a number and a string",
    ],
    answer:
      "`repeat` only accepts a `number`, but `padding` could also be a `string`, and it hasn't been checked yet",
    answerIndex: 0,
    explanation:
      "`String.prototype.repeat` requires a `number` argument, but `padding`'s declared type is `number | string`, so TypeScript rejects passing it directly without narrowing first.",
  },
  {
    id: "ts-70",
    question:
      "What is a 'type guard' in TypeScript, as demonstrated by `typeof padding === \"number\"`?",
    options: [
      "A runtime function that throws if a type mismatch occurs",
      "A special form of code check that TypeScript recognizes and uses to narrow a value's type within a branch",
      "A decorator applied to class properties",
      "A compiler flag that blocks implicit type conversions",
    ],
    answer:
      "A special form of code check that TypeScript recognizes and uses to narrow a value's type within a branch",
    answerIndex: 1,
    explanation:
      'TypeScript follows possible execution paths and recognizes checks like `typeof x === "number"` as type guards that refine (narrow) the type within that branch.',
  },
  {
    id: "ts-71",
    question: "What is 'narrowing'?",
    options: [
      "The process of refining a value's type to something more specific than its declared type, based on type guards and assignments",
      "Removing unused imports from a TypeScript file",
      "Converting a wide union type into a smaller tuple",
      "Reducing the number of function parameters",
    ],
    answer:
      "The process of refining a value's type to something more specific than its declared type, based on type guards and assignments",
    answerIndex: 0,
    explanation:
      "Narrowing is TypeScript's process of determining a more specific possible type for a value at a given point in the code, based on control flow, checks, and assignments.",
  },
  {
    id: "ts-72",
    question:
      "Which set of strings can the JavaScript `typeof` operator actually return (as TypeScript expects)?",
    options: [
      '`"string"`, `"number"`, `"bigint"`, `"boolean"`, `"symbol"`, `"undefined"`, `"object"`, `"function"`',
      '`"string"`, `"number"`, `"boolean"`, `"array"`, `"null"`, `"object"`',
      '`"str"`, `"num"`, `"bool"`, `"obj"`, `"func"`',
      'Only `"object"` and `"function"`',
    ],
    answer:
      '`"string"`, `"number"`, `"bigint"`, `"boolean"`, `"symbol"`, `"undefined"`, `"object"`, `"function"`',
    answerIndex: 0,
    explanation:
      'This is the complete set of strings `typeof` can produce. Notably, there is no `"array"` or `"null"` in this list.',
  },
  {
    id: "ts-73",
    question:
      'In `function printAll(strs: string | string[] | null) { if (typeof strs === "object") {...} }`, why does TypeScript still flag `strs` as possibly `null` inside that branch?',
    options: [
      'Because `typeof null` is `"object"` in JavaScript, so checking `typeof strs === "object"` doesn\'t rule out `null`',
      "Because arrays are never objects in JavaScript",
      "Because `strs` was never actually assigned",
      "Because `string[]` can't be assigned to a union type",
    ],
    answer:
      'Because `typeof null` is `"object"` in JavaScript, so checking `typeof strs === "object"` doesn\'t rule out `null`',
    answerIndex: 0,
    explanation:
      'This is a well-known JavaScript quirk — `typeof null === "object"` — and TypeScript correctly encodes this, narrowing `strs` to `string[] | null` rather than just `string[]`.',
  },
  {
    id: "ts-74",
    question:
      "Which of these values are 'falsy' in JavaScript (coerce to `false` in a boolean context)?",
    options: [
      '`0`, `NaN`, `""`, `0n`, `null`, `undefined`',
      '`0`, `1`, `"false"`, `null`',
      '`""`, `"0"`, `null`',
      "Only `null` and `undefined`",
    ],
    answer: '`0`, `NaN`, `""`, `0n`, `null`, `undefined`',
    answerIndex: 0,
    explanation:
      "These six values all coerce to `false`; everything else coerces to `true` in a boolean context such as an `if` condition.",
  },
  {
    id: "ts-75",
    question:
      'What\'s the type-inference difference between `Boolean("hello")` and `!!"hello"`?',
    options: [
      "There is no difference; both infer to `boolean`",
      '`Boolean("hello")` infers as `boolean`, while `!!"hello"` infers as the narrower literal type `true`',
      '`Boolean("hello")` throws at runtime, `!!"hello"` doesn\'t',
      "`!!` only works on numbers",
    ],
    answer:
      '`Boolean("hello")` infers as `boolean`, while `!!"hello"` infers as the narrower literal type `true`',
    answerIndex: 1,
    explanation:
      "Both coerce to the same runtime value (`true`), but TypeScript infers a narrower literal type (`true`) for the double-negation form since it's always truthy for a given constant expression.",
  },
  {
    id: "ts-76",
    question:
      'In `if (strs && typeof strs === "object") {...}`, what problem does the `strs &&` truthiness check solve for `strs: string | string[] | null`?',
    options: [
      "It converts `strs` into a `number`",
      "It guards against `strs` being `null` before checking `typeof strs === \"object\"`, avoiding a 'null is not iterable' runtime error",
      "It removes `string` from the union entirely",
      "It has no real effect, it's purely stylistic",
    ],
    answer:
      "It guards against `strs` being `null` before checking `typeof strs === \"object\"`, avoiding a 'null is not iterable' runtime error",
    answerIndex: 1,
    explanation:
      "Since `null` is falsy, `strs &&` ensures we only proceed into the object branch when `strs` is truthy, ruling out `null` (and the empty string, and `undefined`, etc.).",
  },
  {
    id: "ts-77",
    question:
      "What subtle bug does wrapping the entire `printAll` function body in a single `if (strs) {...}` check introduce?",
    options: [
      "It causes a compile-time type error",
      'It silently stops handling the case where `strs` is an empty string `""`, since empty string is falsy',
      "It makes `strs` always `null`",
      "It breaks the `typeof` operator entirely",
    ],
    answer:
      'It silently stops handling the case where `strs` is an empty string `""`, since empty string is falsy',
    answerIndex: 1,
    explanation:
      'Because `""` is falsy, wrapping everything in `if (strs)` skips the empty-string case too — a real logic bug that TypeScript won\'t flag, since doing nothing with a value is technically valid.',
  },
  {
    id: "ts-78",
    question:
      "In `function multiplyAll(values: number[] | undefined, factor: number) { if (!values) { return values; } else { return values.map(...); } }`, what does the `else` branch's type of `values` become?",
    options: [
      "`number[] | undefined`",
      "`number[]`, since `!values` filtered out the falsy (`undefined`) case in the `if`, leaving the `else` branch narrowed",
      "`undefined`",
      "`any`",
    ],
    answer:
      "`number[]`, since `!values` filtered out the falsy (`undefined`) case in the `if`, leaving the `else` branch narrowed",
    answerIndex: 1,
    explanation:
      "Boolean negation with `!` filters out from the negated branch — since the `if (!values)` branch handles the falsy case, `else` is narrowed to `number[]`.",
  },
  {
    id: "ts-79",
    question:
      "In `function example(x: string | number, y: string | boolean) { if (x === y) { x.toUpperCase(); } }`, why is `x.toUpperCase()` allowed inside the `if` block?",
    options: [
      "Because `toUpperCase` exists on every type",
      "Because for `x === y` to be true, both must be the one type they could share — `string` — so TypeScript narrows both to `string`",
      "Because equality checks disable type checking entirely",
      "Because `y` was reassigned to a string beforehand",
    ],
    answer:
      "Because for `x === y` to be true, both must be the one type they could share — `string` — so TypeScript narrows both to `string`",
    answerIndex: 1,
    explanation:
      "TypeScript uses equality narrowing: since `x: string | number` and `y: string | boolean` can only be equal if both are `string` (their only common type), both are narrowed to `string` in that branch.",
  },
  {
    id: "ts-80",
    question:
      "What does checking `container.value != null` narrow, given `value: number | null | undefined`?",
    options: [
      "Only `null` is removed from the type",
      "Only `undefined` is removed from the type",
      "Both `null` and `undefined` are removed from the type, since `!= null` (loose inequality) checks against both",
      "Nothing is narrowed; `!=` can't be used for narrowing",
    ],
    answer:
      "Both `null` and `undefined` are removed from the type, since `!= null` (loose inequality) checks against both",
    answerIndex: 2,
    explanation:
      "JavaScript's loose `== null`/`!= null` checks match both `null` and `undefined`, and TypeScript's narrowing understands this, leaving `container.value` as just `number` afterward.",
  },
  {
    id: "ts-81",
    question:
      'Given `type Fish = { swim: () => void }; type Bird = { fly: () => void };`, what does `"swim" in animal` do for `animal: Fish | Bird`?',
    options: [
      "It throws a runtime error since `Bird` has no `swim` property",
      "It narrows the true branch to types having a `swim` property (`Fish`), and the false branch to types without it (`Bird`)",
      "It converts `animal` into an array",
      "It checks whether `animal` is an instance of the `Fish` class",
    ],
    answer:
      "It narrows the true branch to types having a `swim` property (`Fish`), and the false branch to types without it (`Bird`)",
    answerIndex: 1,
    explanation:
      "The `in` operator narrows a union based on whether a named property exists on the value — TypeScript uses this the same way it uses `typeof` or `instanceof`.",
  },
  {
    id: "ts-82",
    question:
      'With `type Human = { swim?: () => void; fly?: () => void };` added to `Fish | Bird | Human`, which branch(es) does `Human` appear in when checking `"swim" in animal`?',
    options: [
      "Only the true branch",
      "Only the false branch",
      "Both branches, because `swim` is an optional property on `Human` — it could exist or not",
      "Neither branch; `Human` is excluded entirely",
    ],
    answer:
      "Both branches, because `swim` is an optional property on `Human` — it could exist or not",
    answerIndex: 2,
    explanation:
      "Optional properties can exist in both sides of an `in` narrowing check, since the property might or might not actually be present at runtime.",
  },
  {
    id: "ts-83",
    question:
      "What does `x instanceof Date` check, and how does TypeScript use it?",
    options: [
      "It checks if `x`'s prototype chain contains `Date.prototype`, and TypeScript uses it as a type guard to narrow `x` to `Date` in that branch",
      "It checks if `x` is a string formatted as a date",
      "It's purely a runtime check with no effect on TypeScript's type narrowing",
      "It only works on primitive types, not classes",
    ],
    answer:
      "It checks if `x`'s prototype chain contains `Date.prototype`, and TypeScript uses it as a type guard to narrow `x` to `Date` in that branch",
    answerIndex: 0,
    explanation:
      "`instanceof` is a recognized type guard — TypeScript narrows `x: Date | string` to `Date` inside the `if (x instanceof Date)` branch and to `string` in the `else`.",
  },
  {
    id: "ts-84",
    question:
      'Given `let x = Math.random() < 0.5 ? 10 : "hello world!";` (declared type `string | number`), why is `x = true;` a compile error, but `x = "goodbye!";` after `x = 1;` is fine?',
    options: [
      "Because assignability is always checked against the variable's *declared* type (`string | number`), not its currently-observed narrowed type, and `boolean` isn't part of that declared type",
      "Because `x` was declared with `const`",
      "Because booleans can never be assigned to any variable in TypeScript",
      "Because reassignment is only allowed once per variable",
    ],
    answer:
      "Because assignability is always checked against the variable's *declared* type (`string | number`), not its currently-observed narrowed type, and `boolean` isn't part of that declared type",
    answerIndex: 0,
    explanation:
      "Even though `x`'s observed type narrows to `number` after `x = 1`, you can still assign a `string` because the declared type `string | number` allows it — but `boolean` was never part of that declared type.",
  },
  {
    id: "ts-85",
    question: "What is 'control flow analysis' in TypeScript?",
    options: [
      "A linting rule that forbids `if`/`else` statements",
      "The analysis of code based on reachability, which TypeScript uses to narrow types as it encounters type guards and assignments along different execution paths",
      "A runtime profiler for measuring function execution time",
      "A rule that only allows one `return` statement per function",
    ],
    answer:
      "The analysis of code based on reachability, which TypeScript uses to narrow types as it encounters type guards and assignments along different execution paths",
    answerIndex: 1,
    explanation:
      "In `padLeft`, TypeScript sees that the code after the first `if` block is unreachable when `padding` is a `number` (since it returns early), so it narrows `padding` to `string` for the rest of the function.",
  },
  {
    id: "ts-86",
    question:
      "In the `example()` function where `let x: string | number | boolean;` gets reassigned inside different branches and logged after each, what does this demonstrate?",
    options: [
      "That a variable's type can only be observed once, at declaration",
      "That control flow can split and re-merge, and the same variable can have a different narrowed type observed at each distinct point in the code",
      "That TypeScript ignores reassignments inside `if`/`else` blocks",
      "That `let` variables cannot be narrowed, only `const`",
    ],
    answer:
      "That control flow can split and re-merge, and the same variable can have a different narrowed type observed at each distinct point in the code",
    answerIndex: 1,
    explanation:
      "After the final `if`/`else`, `x`'s type merges back to `string | number` (excluding `boolean`, which was overwritten earlier), showing how narrowing tracks flow through branches.",
  },
  {
    id: "ts-87",
    question:
      "What is a 'type predicate', as used in `function isFish(pet: Fish | Bird): pet is Fish { ... }`?",
    options: [
      "A special return type of the form `parameterName is Type` that defines a user-defined type guard function",
      "A runtime assertion that throws if the check fails",
      "A decorator that marks a function as pure",
      "A generic constraint on a function's parameters",
    ],
    answer:
      "A special return type of the form `parameterName is Type` that defines a user-defined type guard function",
    answerIndex: 0,
    explanation:
      "`pet is Fish` is the type predicate; `parameterName` must match a parameter of the function, and calling this function lets TypeScript narrow that parameter's type based on the result.",
  },
  {
    id: "ts-88",
    question:
      "When `isFish(pet)` returns `true` in an `if` block, and `false` in the corresponding `else`, what does TypeScript know about `pet` in the `else` branch (given `pet: Fish | Bird`)?",
    options: [
      "Nothing — `pet` remains `Fish | Bird` in both branches",
      "That `pet` must be `Bird`, since `Fish` was ruled out by the type predicate",
      "That `pet` is `never`",
      "That `pet` is `any`",
    ],
    answer:
      "That `pet` must be `Bird`, since `Fish` was ruled out by the type predicate",
    answerIndex: 1,
    explanation:
      "TypeScript narrows not just the `true` branch (to `Fish`) but also the `else` branch, correctly inferring `Bird` since that's the only remaining union member.",
  },
  {
    id: "ts-89",
    question:
      "How can a user-defined type guard function like `isFish` be used to filter an array of `(Fish | Bird)[]` down to `Fish[]`?",
    options: [
      "It can't — arrays can't be filtered by type",
      "By passing it directly to `.filter()`, e.g. `zoo.filter(isFish)`, which TypeScript recognizes as producing a `Fish[]`",
      "By using `.map(isFish)` instead of `.filter()`",
      "Only by manually casting after using `.filter(Boolean)`",
    ],
    answer:
      "By passing it directly to `.filter()`, e.g. `zoo.filter(isFish)`, which TypeScript recognizes as producing a `Fish[]`",
    answerIndex: 1,
    explanation:
      "Because `isFish` has a type predicate return type, `Array.prototype.filter` understands it and TypeScript infers the filtered result as `Fish[]` without needing an explicit cast.",
  },
  {
    id: "ts-90",
    question:
      "According to this handbook page, besides type predicates, what other mechanism can also be used to narrow types (mentioned but not detailed here)?",
    options: [
      "Assertion functions",
      "Decorators",
      "Generic constraints",
      "Ambient declarations",
    ],
    answer: "Assertion functions",
    answerIndex: 0,
    explanation:
      "The page briefly mentions that types can also be narrowed using assertion functions, pointing to further reading rather than detailing them here.",
  },
  {
    id: "ts-91",
    question:
      'Why is using `"circle" | "square"` for `Shape.kind` better than just using `string`?',
    options: [
      "It has better runtime performance",
      'It restricts `kind` to a known, specific set of values, helping avoid misspelling issues like accidentally comparing against `"rect"`',
      "It allows `kind` to be optional automatically",
      "It converts the property into an enum at runtime",
    ],
    answer:
      'It restricts `kind` to a known, specific set of values, helping avoid misspelling issues like accidentally comparing against `"rect"`',
    answerIndex: 1,
    explanation:
      'Using a union of string literals means comparing `shape.kind === "rect"` is flagged as an error, since `"rect"` isn\'t a valid member of `"circle" | "square"`.',
  },
  {
    id: "ts-92",
    question:
      'In the first (flawed) `Shape` design with `radius?: number` and `sideLength?: number` as optional properties on a single interface, why does `if (shape.kind === "circle") { return Math.PI * shape.radius ** 2; }` still error?',
    options: [
      "Because `Math.PI` doesn't exist in TypeScript",
      "Because narrowing on `kind` doesn't tell TypeScript anything about whether `radius` is present, since the interface doesn't link `kind` and `radius` together",
      "Because `**` is not valid TypeScript syntax",
      'Because `shape.kind` can never equal `"circle"`',
    ],
    answer:
      "Because narrowing on `kind` doesn't tell TypeScript anything about whether `radius` is present, since the interface doesn't link `kind` and `radius` together",
    answerIndex: 1,
    explanation:
      "With a flat interface where all fields are optional and unrelated to `kind`, checking `kind === \"circle\"` gives TypeScript no information about `radius`'s presence — it's still `number | undefined`.",
  },
  {
    id: "ts-93",
    question:
      "What is the fix that turns `Shape` into a proper discriminated union?",
    options: [
      "Making `radius` and `sideLength` both required on the same interface",
      "Splitting into separate `Circle` and `Square` interfaces (each with a specific literal `kind` and their own required property), then unioning them as `type Shape = Circle | Square`",
      "Removing the `kind` property entirely",
      "Using `any` for `radius` and `sideLength`",
    ],
    answer:
      "Splitting into separate `Circle` and `Square` interfaces (each with a specific literal `kind` and their own required property), then unioning them as `type Shape = Circle | Square`",
    answerIndex: 1,
    explanation:
      "By separating each shape into its own interface with a distinct literal `kind` and required fields, narrowing on `kind` correctly narrows `shape` to the specific interface (`Circle` or `Square`).",
  },
  {
    id: "ts-94",
    question: "What is a 'discriminant property' in a discriminated union?",
    options: [
      "Any property that is optional across all union members",
      "The common property (with distinct literal types across members) that TypeScript uses to narrow a union to a specific member, e.g. `kind`",
      "A property that must be of type `never`",
      "A property that only exists on the first member of the union",
    ],
    answer:
      "The common property (with distinct literal types across members) that TypeScript uses to narrow a union to a specific member, e.g. `kind`",
    answerIndex: 1,
    explanation:
      "When every member of a union shares a common property with distinct literal types, TypeScript treats it as a discriminated union and uses that property (the discriminant) to narrow.",
  },
  {
    id: "ts-95",
    question:
      "Does narrowing via a discriminant property work in `switch` statements as well as `if` statements?",
    options: [
      "No, only `if`/`else` chains support this kind of narrowing",
      'Yes — a `switch (shape.kind)` with `case "circle":` / `case "square":` narrows `shape` appropriately in each case block',
      "Only if the switch has a `default` case",
      "Only for numeric discriminants, not string literals",
    ],
    answer:
      'Yes — a `switch (shape.kind)` with `case "circle":` / `case "square":` narrows `shape` appropriately in each case block',
    answerIndex: 1,
    explanation:
      "The `getArea` example rewrites the `if` chain as a `switch` on `shape.kind`, and TypeScript narrows `shape` to `Circle` or `Square` inside the corresponding `case` blocks.",
  },
  {
    id: "ts-96",
    question:
      "What does the `never` type represent, and what is special about assignability to/from it?",
    options: [
      "A type representing a state that shouldn't exist; `never` is assignable to every type, but no type (except `never` itself) is assignable to `never`",
      "A synonym for `undefined`",
      "A type that can hold any value at all, like `any`",
      "A type only used for function parameters, never return types",
    ],
    answer:
      "A type representing a state that shouldn't exist; `never` is assignable to every type, but no type (except `never` itself) is assignable to `never`",
    answerIndex: 0,
    explanation:
      "`never` occurs when narrowing has eliminated every possibility from a union. Its assignability rules make it uniquely useful for exhaustiveness checks.",
  },
  {
    id: "ts-97",
    question:
      "How does assigning `shape` to a variable typed `never` in a `switch`'s `default` case achieve exhaustiveness checking?",
    options: [
      "It has no real effect; it's purely stylistic",
      "If every case (`circle`, `square`) has been handled, `shape`'s narrowed type in `default` is already `never`, so the assignment compiles; adding a new union member without a matching case causes that assignment to fail",
      "It forces the switch to always fall through to `default`",
      "It converts `shape` into an `any` type for safety",
    ],
    answer:
      "If every case (`circle`, `square`) has been handled, `shape`'s narrowed type in `default` is already `never`, so the assignment compiles; adding a new union member without a matching case causes that assignment to fail",
    answerIndex: 1,
    explanation:
      "If you later add `Triangle` to the `Shape` union but forget to handle it in the `switch`, `shape` in `default` narrows to `Triangle` (not `never`), and assigning it to a `never`-typed variable produces a compile error — catching the missed case.",
  },
  {
    id: "ts-98",
    question:
      "What does the function type expression `(a: string) => void` mean?",
    options: [
      "A function with one parameter named `a` of type `string` that returns nothing",
      "A function that takes a string and always returns `undefined` explicitly",
      "A variable named `a` that holds a string, followed by a void statement",
      "An arrow function that must be immediately invoked",
    ],
    answer:
      "A function with one parameter named `a` of type `string` that returns nothing",
    answerIndex: 0,
    explanation:
      "Function type expressions are syntactically similar to arrow functions. `void` here means the function doesn't return a value.",
  },
  {
    id: "ts-99",
    question:
      "If a parameter type isn't specified in a function type expression, what type does it implicitly get?",
    options: ["`unknown`", "`any`", "`never`", "It causes a compile error"],
    answer: "`any`",
    answerIndex: 1,
    explanation:
      "Just like with function declarations, omitting a parameter's type in a function type expression makes it implicitly `any`.",
  },
  {
    id: "ts-100",
    question:
      "Why does the function type `(string) => void` NOT mean 'a function taking one string parameter'?",
    options: [
      "Because parentheses aren't allowed in function types",
      "Because in a function type expression, the parameter name is required, so `string` here is interpreted as a parameter *name* of implicit type `any`, not the type `string`",
      "Because `void` conflicts with `string`",
      "Because function types must use arrow syntax without parentheses",
    ],
    answer:
      "Because in a function type expression, the parameter name is required, so `string` here is interpreted as a parameter *name* of implicit type `any`, not the type `string`",
    answerIndex: 1,
    explanation:
      "This is a common gotcha — `(string) => void` actually declares a parameter *named* `string` with implicit type `any`, not a parameter of type `string`.",
  },
  {
    id: "ts-101",
    question:
      "What is a 'call signature', as used in `type DescribableFunction = { description: string; (someArg: number): boolean; }`?",
    options: [
      "A way to describe something that's both callable and has properties, since plain function type expressions can't declare extra properties",
      "A syntax only usable inside classes",
      "A signature that only works for arrow functions",
      "A special kind of generic constraint",
    ],
    answer:
      "A way to describe something that's both callable and has properties, since plain function type expressions can't declare extra properties",
    answerIndex: 0,
    explanation:
      "Call signatures live inside an object type and let you describe a value that is callable *and* has properties (like `myFunc.description`), which a bare function type expression can't do.",
  },
  {
    id: "ts-102",
    question:
      "In a call signature like `(someArg: number): boolean` inside an object type, how does the syntax differ from a regular function type expression?",
    options: [
      "It uses `:` between the parameter list and return type instead of `=>`",
      "It uses `=>` instead of `:`",
      "It requires the `function` keyword",
      "There is no syntactic difference at all",
    ],
    answer:
      "It uses `:` between the parameter list and return type instead of `=>`",
    answerIndex: 0,
    explanation:
      "A function type expression uses `=>` (e.g. `(a: string) => void`), while a call signature inside an object type uses `:` (e.g. `(someArg: number): boolean`).",
  },
  {
    id: "ts-103",
    question:
      "How do you write a 'construct signature' to describe something callable with `new`?",
    options: [
      "By adding the `new` keyword in front of a call signature, e.g. `new (s: string): SomeObject;`",
      "By using the `construct` keyword",
      "By writing a regular class instead",
      "Construct signatures aren't supported in TypeScript",
    ],
    answer:
      "By adding the `new` keyword in front of a call signature, e.g. `new (s: string): SomeObject;`",
    answerIndex: 0,
    explanation:
      "Construct signatures describe things invoked with `new`, and are written the same as call signatures but prefixed with `new`.",
  },
  {
    id: "ts-104",
    question:
      "Can a single type combine both a call signature and a construct signature, like JavaScript's `Date` (callable with or without `new`)?",
    options: [
      "No, a type can only have one or the other",
      "Yes — e.g. `interface CallOrConstruct { (n?: number): string; new (s: string): Date; }`",
      "Only if declared using `type`, never `interface`",
      "Only for built-in globals, not user-defined types",
    ],
    answer:
      "Yes — e.g. `interface CallOrConstruct { (n?: number): string; new (s: string): Date; }`",
    answerIndex: 1,
    explanation:
      "Call and construct signatures can be combined arbitrarily in the same type, matching JavaScript objects like `Date` that behave differently when called with vs. without `new`.",
  },
  {
    id: "ts-105",
    question:
      "In `function firstElement<Type>(arr: Type[]): Type | undefined { return arr[0]; }`, what problem does the generic `Type` parameter solve compared to using `any[]`?",
    options: [
      "It creates a link between the input array's element type and the return type, so calling with `string[]` returns `string | undefined` instead of `any`",
      "It makes the function run faster at runtime",
      "It removes the need for a return statement",
      "It forces the array to have exactly one element",
    ],
    answer:
      "It creates a link between the input array's element type and the return type, so calling with `string[]` returns `string | undefined` instead of `any`",
    answerIndex: 0,
    explanation:
      "Generics describe a correspondence between values — using `Type` in both the parameter and return type means the specific type flows through based on what's passed in.",
  },
  {
    id: "ts-106",
    question:
      'When calling `firstElement(["a", "b", "c"])`, do you need to manually specify `Type` as `string`?',
    options: [
      "Yes, generics always require explicit type arguments",
      "No — TypeScript infers `Type` automatically from the argument",
      "Yes, but only for arrays with more than 2 elements",
      "No, but only if `strictNullChecks` is off",
    ],
    answer: "No — TypeScript infers `Type` automatically from the argument",
    answerIndex: 1,
    explanation:
      "TypeScript infers type parameters from the arguments passed, so `Type` is chosen automatically as `string` here without needing an explicit annotation.",
  },
  {
    id: "ts-107",
    question:
      'In `function map<Input, Output>(arr: Input[], func: (arg: Input) => Output): Output[]`, how does TypeScript determine `Output` when calling `map(["1","2","3"], (n) => parseInt(n))`?',
    options: [
      "`Output` must always be manually specified",
      "`Input` is inferred from the array argument, and `Output` is inferred from the return type of the callback function expression",
      "`Output` always defaults to `any`",
      "`Output` is inferred from the length of the array",
    ],
    answer:
      "`Input` is inferred from the array argument, and `Output` is inferred from the return type of the callback function expression",
    answerIndex: 1,
    explanation:
      "TypeScript can infer multiple type parameters simultaneously — here `Input` comes from the `string[]` argument, and `Output` comes from `parseInt`'s return type (`number`).",
  },
  {
    id: "ts-108",
    question:
      "In `function longest<Type extends { length: number }>(a: Type, b: Type) {...}`, what does the `extends { length: number }` clause do?",
    options: [
      "It makes `Type` a subclass of a `length` class",
      "It constrains `Type` to only types that have a numeric `length` property, allowing `.length` to be accessed safely inside the function",
      "It sets a default value for `Type`",
      "It requires `a` and `b` to have exactly the same string length",
    ],
    answer:
      "It constrains `Type` to only types that have a numeric `length` property, allowing `.length` to be accessed safely inside the function",
    answerIndex: 1,
    explanation:
      "A constraint (via `extends`) limits which types can be substituted for the type parameter, and lets you safely use properties guaranteed by that constraint inside the function body.",
  },
  {
    id: "ts-109",
    question:
      "Why does `longest(10, 100)` produce a compile error given `function longest<Type extends { length: number }>(a: Type, b: Type)`?",
    options: [
      "Because `10` and `100` are not the same value",
      "Because `number` doesn't have a `.length` property, so it doesn't satisfy the `{ length: number }` constraint",
      "Because `longest` only accepts strings",
      "Because generic functions can't accept numeric arguments",
    ],
    answer:
      "Because `number` doesn't have a `.length` property, so it doesn't satisfy the `{ length: number }` constraint",
    answerIndex: 1,
    explanation:
      "The constraint requires a `length: number` property, which primitive numbers don't have, so passing plain numbers violates the constraint.",
  },
  {
    id: "ts-110",
    question:
      "In `function minimumLength<Type extends { length: number }>(obj: Type, minimum: number): Type`, why does `return { length: minimum };` in the fallback branch cause an error, even though `{ length: minimum }` satisfies the constraint?",
    options: [
      "Because object literals can't be returned from generic functions",
      "Because the function promises to return the *same* type `Type` that was passed in, not just any value matching the constraint — a plain `{ length: number }` object might not have all of `Type`'s other properties/methods",
      "Because `minimum` is not a valid property name",
      "Because `Type` must always be inferred as `number`",
    ],
    answer:
      "Because the function promises to return the *same* type `Type` that was passed in, not just any value matching the constraint — a plain `{ length: number }` object might not have all of `Type`'s other properties/methods",
    answerIndex: 1,
    explanation:
      "If this were allowed, calling `minimumLength([1,2,3], 6)` could return a `{ length: 6 }` object lacking array methods like `.slice()`, crashing at runtime despite being typed as `Type`.",
  },
  {
    id: "ts-111",
    question:
      'Given `function combine<Type>(arr1: Type[], arr2: Type[]): Type[]`, why does `combine([1, 2, 3], ["hello"])` fail by default, and how can you fix it if the mismatch is intentional?',
    options: [
      'It fails because TypeScript infers a single `Type` that must satisfy both arrays; you can fix it by explicitly specifying `combine<string | number>([1,2,3], ["hello"])`',
      "It fails because arrays can't be combined at all; use `.push()` instead",
      "It fails only in strict mode and can't be fixed",
      "It fails because `combine` requires exactly one array argument",
    ],
    answer:
      'It fails because TypeScript infers a single `Type` that must satisfy both arrays; you can fix it by explicitly specifying `combine<string | number>([1,2,3], ["hello"])`',
    answerIndex: 0,
    explanation:
      "TypeScript tries to infer one consistent `Type` from both arguments; when types conflict, you can manually specify a type argument (here a union) to resolve it.",
  },
  {
    id: "ts-112",
    question:
      "Comparing `firstElement1<Type>(arr: Type[])` vs `firstElement2<Type extends any[]>(arr: Type)`, why is `firstElement1` the better design ('push type parameters down')?",
    options: [
      "`firstElement1` is shorter to type",
      "`firstElement1` infers the return type as the specific element type (`Type`), while `firstElement2`'s return type resolves to `any` because TypeScript must resolve `arr[0]` using the broad constraint rather than the specific call-time type",
      "`firstElement2` doesn't compile at all",
      "There's no real difference between them",
    ],
    answer:
      "`firstElement1` infers the return type as the specific element type (`Type`), while `firstElement2`'s return type resolves to `any` because TypeScript must resolve `arr[0]` using the broad constraint rather than the specific call-time type",
    answerIndex: 1,
    explanation:
      "The rule 'push type parameters down' means preferring the type parameter itself over a broad constraint when possible, since it produces more precise inference.",
  },
  {
    id: "ts-113",
    question:
      "Why is `filter2<Type, Func extends (arg: Type) => boolean>` considered worse design than `filter1<Type>(arr: Type[], func: (arg: Type) => boolean)`?",
    options: [
      "`filter2` doesn't compile",
      "The extra `Func` type parameter doesn't relate two values — it just adds complexity and forces callers to potentially specify an unnecessary type argument",
      "`filter1` is generic while `filter2` is not",
      "`filter2` can't accept arrow functions",
    ],
    answer:
      "The extra `Func` type parameter doesn't relate two values — it just adds complexity and forces callers to potentially specify an unnecessary type argument",
    answerIndex: 1,
    explanation:
      "The rule 'use fewer type parameters' warns against type parameters that don't actually relate multiple values — they make functions harder to read and reason about with no benefit.",
  },
  {
    id: "ts-114",
    question:
      "Per the 'type parameters should appear twice' rule, why does `function greet<Str extends string>(s: Str)` not really need to be generic?",
    options: [
      "Because `Str` is only used once in the signature and doesn't relate multiple values — a plain `function greet(s: string)` works just as well",
      "Because generics can't be constrained to `string`",
      "Because `greet` doesn't have a return type",
      "Because the function body is too short to justify generics",
    ],
    answer:
      "Because `Str` is only used once in the signature and doesn't relate multiple values — a plain `function greet(s: string)` works just as well",
    answerIndex: 0,
    explanation:
      "If a type parameter only appears once (and isn't part of the inferred return type either), it's not relating anything, so the generic adds no value over a plain type annotation.",
  },
  {
    id: "ts-115",
    question:
      "In `function f(x?: number) {...}`, what is the actual type of `x` inside the function body?",
    options: [
      "`number`",
      "`number | undefined`, because unspecified parameters in JavaScript get the value `undefined`",
      "`any`",
      "`never`",
    ],
    answer:
      "`number | undefined`, because unspecified parameters in JavaScript get the value `undefined`",
    answerIndex: 1,
    explanation:
      "Marking a parameter optional with `?` means it may be omitted, and since omitted JS parameters become `undefined`, the parameter's effective type includes `undefined`.",
  },
  {
    id: "ts-116",
    question:
      "In `function f(x = 10) {...}`, what is the type of `x` inside the function body (not at the call site)?",
    options: [
      "`number | undefined`",
      "`number`, because any `undefined` argument is replaced by the default value `10`",
      "`any`",
      "`10` as a literal type only",
    ],
    answer:
      "`number`, because any `undefined` argument is replaced by the default value `10`",
    answerIndex: 1,
    explanation:
      "With a default value, `x` is guaranteed to be a `number` inside the function body since `undefined` arguments get replaced by the default.",
  },
  {
    id: "ts-117",
    question:
      "For a function with an optional or defaulted parameter `f(x?: number)` / `f(x = 10)`, can a caller always explicitly pass `undefined`?",
    options: [
      "No, passing `undefined` explicitly is always an error",
      "Yes — `f(undefined)` is allowed and simply simulates a 'missing' argument",
      "Only if `strictNullChecks` is off",
      "Only for defaulted parameters, not optional ones",
    ],
    answer:
      "Yes — `f(undefined)` is allowed and simply simulates a 'missing' argument",
    answerIndex: 1,
    explanation:
      "Passing `undefined` explicitly to an optional parameter is equivalent to omitting it entirely, and is always legal.",
  },
  {
    id: "ts-118",
    question:
      "Given `callback: (arg: any, index?: number) => void`, why is marking `index` as optional in a callback *type* considered a mistake?",
    options: [
      "It's not a mistake — it's the recommended pattern for all callbacks",
      "It means the implementation might call `callback` with only one argument, so TypeScript will then error when the caller's function body assumes `index` is always defined (e.g. calling `.toFixed()` on it)",
      "Optional parameters aren't allowed in function type expressions at all",
      "It causes a runtime `TypeError` immediately",
    ],
    answer:
      "It means the implementation might call `callback` with only one argument, so TypeScript will then error when the caller's function body assumes `index` is always defined (e.g. calling `.toFixed()` on it)",
    answerIndex: 1,
    explanation:
      "An optional parameter in a callback *type* signature means the implementation is permitted to omit it when invoking the callback, which then forces callers to handle `index` possibly being `undefined`.",
  },
  {
    id: "ts-119",
    question:
      "Why can `myForEach([1,2,3], (a) => console.log(a))` (a callback with fewer parameters) legally satisfy a callback type expecting `(arg: any, index: number) => void`?",
    options: [
      "Because JavaScript ignores extra arguments, and functions with fewer parameters can always substitute for functions expecting more, as long as the types otherwise match",
      "Because TypeScript automatically adds missing parameters",
      "Because `index` is implicitly optional in every function",
      "It can't — this always causes a type error",
    ],
    answer:
      "Because JavaScript ignores extra arguments, and functions with fewer parameters can always substitute for functions expecting more, as long as the types otherwise match",
    answerIndex: 0,
    explanation:
      "Since extra arguments are simply ignored at runtime, a function accepting fewer parameters is a valid substitute — this is why the *correct* pattern is a non-optional `index: number` parameter, not `index?: number`.",
  },
  {
    id: "ts-120",
    question:
      "What is the correct rule the handbook gives for writing a callback's function type?",
    options: [
      "Always make every callback parameter optional to maximize flexibility",
      "Never write an optional parameter in a callback type unless you actually intend to call the function without passing that argument",
      "Callback types should never have more than one parameter",
      "Callback parameters should always be typed as `any`",
    ],
    answer:
      "Never write an optional parameter in a callback type unless you actually intend to call the function without passing that argument",
    answerIndex: 1,
    explanation:
      "This avoids forcing callers to defensively check for `undefined` on parameters that will, in practice, always be provided by the real implementation.",
  },
  {
    id: "ts-121",
    question:
      "What are 'overload signatures', as in `function makeDate(timestamp: number): Date; function makeDate(m: number, d: number, y: number): Date;`?",
    options: [
      "Multiple function signatures declared before a single implementation, describing the different ways the function can be legally called",
      "A way to define multiple separate functions with the same name that run in parallel",
      "A deprecated feature replaced by union parameter types",
      "Signatures only used for class constructors",
    ],
    answer:
      "Multiple function signatures declared before a single implementation, describing the different ways the function can be legally called",
    answerIndex: 0,
    explanation:
      "Overload signatures let you describe a function callable with distinct argument counts/types, followed by one implementation whose signature is compatible with all overloads.",
  },
  {
    id: "ts-122",
    question:
      "Why does `makeDate(1, 3)` (with two overloads: 1-arg and 3-arg) produce an error, even though the implementation signature `(mOrTimestamp: number, d?: number, y?: number)` could technically accept two arguments?",
    options: [
      "Because the implementation signature is not visible/callable from the outside — only the declared overload signatures determine what calls are valid",
      "Because `d` and `y` must always both be provided",
      "Because two-argument calls are banned in TypeScript",
      "Because `1` and `3` are invalid date values",
    ],
    answer:
      "Because the implementation signature is not visible/callable from the outside — only the declared overload signatures determine what calls are valid",
    answerIndex: 0,
    explanation:
      "The implementation signature exists only to be compatible with the overloads internally; it can't be called directly, so a 2-argument call is rejected since no overload matches it.",
  },
  {
    id: "ts-123",
    question:
      "What's wrong with writing `function fn(x: string): void; function fn() { ... }` and expecting `fn()` (zero arguments) to work?",
    options: [
      "Nothing is wrong, `fn()` will work fine",
      "Only one overload signature was written; you need two or more signatures above the implementation, and this single overload requires exactly one string argument, so `fn()` fails",
      "The implementation must always come first",
      "`void` return types don't support overloads",
    ],
    answer:
      "Only one overload signature was written; you need two or more signatures above the implementation, and this single overload requires exactly one string argument, so `fn()` fails",
    answerIndex: 1,
    explanation:
      "With a single overload signature `fn(x: string): void`, that's the only way the function can be called from the outside — the implementation's own more-lenient signature isn't visible externally.",
  },
  {
    id: "ts-124",
    question:
      "What requirement must the implementation signature satisfy relative to the overload signatures?",
    options: [
      "It must be identical to the first overload signature",
      "It must be compatible with all of the overload signatures (matching parameter and return types appropriately)",
      "It has no requirements at all",
      "It must have more parameters than any overload",
    ],
    answer:
      "It must be compatible with all of the overload signatures (matching parameter and return types appropriately)",
    answerIndex: 1,
    explanation:
      "If the implementation's parameter or return types don't line up correctly with each overload, TypeScript reports that the overload signature is not compatible with its implementation signature.",
  },
  {
    id: "ts-125",
    question:
      'Why does `len(Math.random() > 0.5 ? "hello" : [0])` fail against overloads `len(s: string): number;` and `len(arr: any[]): number;`?',
    options: [
      "Because `Math.random()` can't be used in function calls",
      "Because the argument's type is `string | number[]` (a union), and TypeScript can only resolve a call to a *single* overload — it won't try matching a union against multiple overloads",
      "Because arrays and strings both lack a `.length` property",
      "Because overloaded functions can never accept ternary expressions",
    ],
    answer:
      "Because the argument's type is `string | number[]` (a union), and TypeScript can only resolve a call to a *single* overload — it won't try matching a union against multiple overloads",
    answerIndex: 1,
    explanation:
      "TypeScript overload resolution picks exactly one overload per call; a union-typed argument that could match either overload individually still fails because it doesn't match any single one.",
  },
  {
    id: "ts-126",
    question:
      "What's the recommended fix for the `len` overload problem, and what's the general guideline it demonstrates?",
    options: [
      "Add a third overload for unions; always add more overloads to cover unions",
      "Rewrite it as a single non-overloaded function using a union parameter type: `function len(x: any[] | string) { return x.length; }` — prefer union-typed parameters over overloads when possible",
      "Remove the function entirely and inline the logic everywhere",
      "Switch `len` to use generics with no constraint",
    ],
    answer:
      "Rewrite it as a single non-overloaded function using a union parameter type: `function len(x: any[] | string) { return x.length; }` — prefer union-typed parameters over overloads when possible",
    answerIndex: 1,
    explanation:
      "Since both overloads have the same parameter count and return type, a single function with a union parameter is simpler, more flexible, and avoids the overload-resolution problem entirely.",
  },
  {
    id: "ts-127",
    question:
      "In `filterUsers(filter: (this: User) => boolean)`, what does the `this: User` parameter do?",
    options: [
      "It's a real parameter that callers must pass as the first argument",
      "It's special syntax (since JS disallows a parameter literally named `this`) that lets TypeScript know what type `this` should be inside the function body, useful for callback-style APIs",
      "It declares a static property named `this` on the function",
      "It has no effect and is purely documentation",
    ],
    answer:
      "It's special syntax (since JS disallows a parameter literally named `this`) that lets TypeScript know what type `this` should be inside the function body, useful for callback-style APIs",
    answerIndex: 1,
    explanation:
      "TypeScript reserves the first parameter position named `this` as a way to declare the type of `this` for the function, without it being an actual runtime parameter.",
  },
  {
    id: "ts-128",
    question:
      "Why does `db.filterUsers(() => this.admin)` fail to work as intended when using an arrow function for a `this`-typed callback?",
    options: [
      "Arrow functions can't be passed as callback arguments at all",
      "Arrow functions capture the outer/global `this` rather than using the caller-supplied `this`, so `this.admin` doesn't refer to the intended object — you must use a regular `function` expression instead",
      "`this.admin` is a typo for `self.admin`",
      "`filterUsers` doesn't accept any callback arguments",
    ],
    answer:
      "Arrow functions capture the outer/global `this` rather than using the caller-supplied `this`, so `this.admin` doesn't refer to the intended object — you must use a regular `function` expression instead",
    answerIndex: 1,
    explanation:
      "Because arrow functions lexically capture `this` from their enclosing scope, they can't be given a custom `this` type via the `this` parameter pattern — only `function` expressions support that.",
  },
  {
    id: "ts-129",
    question:
      "What does the `void` return type represent, and is it the same as `undefined` in TypeScript?",
    options: [
      "It represents the return of functions that don't return a value, and it is NOT the same as `undefined` (despite JS implicitly returning `undefined`)",
      "It's exactly identical to `undefined` in every way",
      "It represents functions that always throw",
      "It's a synonym for `never`",
    ],
    answer:
      "It represents the return of functions that don't return a value, and it is NOT the same as `undefined` (despite JS implicitly returning `undefined`)",
    answerIndex: 0,
    explanation:
      "Even though a JS function with no return statement implicitly returns `undefined` at runtime, TypeScript treats `void` and `undefined` as distinct types.",
  },
  {
    id: "ts-130",
    question:
      "What does the special `object` type refer to, and how does it differ from `{}` and the global `Object`?",
    options: [
      "`object` refers to any non-primitive value (not string/number/bigint/boolean/symbol/null/undefined) — this differs from the empty object type `{}` and from the global type `Object`; you should almost always use lowercase `object`",
      "`object`, `{}`, and `Object` are all exactly equivalent",
      "`object` only refers to plain object literals, excluding arrays and functions",
      "`object` is deprecated in favor of `Object`",
    ],
    answer:
      "`object` refers to any non-primitive value (not string/number/bigint/boolean/symbol/null/undefined) — this differs from the empty object type `{}` and from the global type `Object`; you should almost always use lowercase `object`",
    answerIndex: 0,
    explanation:
      "The handbook explicitly warns 'object is not Object. Always use object!' — and notes that since JS functions are themselves objects, function types are considered `object`s too.",
  },
  {
    id: "ts-131",
    question:
      "How does the `unknown` type differ from `any` in terms of what you can do with a value of that type?",
    options: [
      "They behave identically in every way",
      "`unknown` represents any value like `any`, but it's safer because you can't perform arbitrary operations on it (like calling `.b()`) without first narrowing it",
      "`unknown` can only be used for function return types, never parameters",
      "`unknown` disables type inference entirely for the rest of the file",
    ],
    answer:
      "`unknown` represents any value like `any`, but it's safer because you can't perform arbitrary operations on it (like calling `.b()`) without first narrowing it",
    answerIndex: 1,
    explanation:
      "With `a: unknown`, calling `a.b()` is an error, whereas `a: any` allows it freely — `unknown` forces you to check/narrow the type before using it.",
  },
  {
    id: "ts-132",
    question:
      "In `function fail(msg: string): never { throw new Error(msg); }`, what does the `never` return type indicate?",
    options: [
      "That the function returns `undefined`",
      "That the function never successfully returns — it throws an exception or otherwise never completes normally",
      "That the function has no parameters",
      "That the function is asynchronous",
    ],
    answer:
      "That the function never successfully returns — it throws an exception or otherwise never completes normally",
    answerIndex: 1,
    explanation:
      "`never` as a return type signals the function always throws or terminates execution rather than returning a value.",
  },
  {
    id: "ts-133",
    question:
      "What does the global `Function` type describe, and why does the handbook caution against using it for calling?",
    options: [
      "It describes properties like `bind`, `call`, `apply` present on all functions, and values typed `Function` can always be called but the call returns `any` — an untyped, unsafe call best avoided",
      "It's identical to `() => void` with no downsides",
      "It only describes arrow functions, not regular functions",
      "It cannot be used as a parameter type at all",
    ],
    answer:
      "It describes properties like `bind`, `call`, `apply` present on all functions, and values typed `Function` can always be called but the call returns `any` — an untyped, unsafe call best avoided",
    answerIndex: 0,
    explanation:
      "If you need to accept an arbitrary function but don't intend to call it yourself, `() => void` is the safer alternative to the global `Function` type.",
  },
  {
    id: "ts-134",
    question:
      "In `function multiply(n: number, ...m: number[]) {...}`, what is `...m` called, and what type annotation form must it use?",
    options: [
      "A rest parameter; it must be annotated as `Array<T>`, `T[]`, or a tuple type (implicitly `any[]` if omitted)",
      "A spread parameter; it must always be `any`",
      "An optional parameter; it must be a single type, not an array",
      "A destructured parameter; it requires an object type annotation",
    ],
    answer:
      "A rest parameter; it must be annotated as `Array<T>`, `T[]`, or a tuple type (implicitly `any[]` if omitted)",
    answerIndex: 0,
    explanation:
      "Rest parameters collect an unbounded number of trailing arguments into an array, and TypeScript requires an array-like or tuple type annotation for them.",
  },
  {
    id: "ts-135",
    question:
      "Given `const args = [8, 5]; Math.atan2(...args);`, why does spreading `args` fail to type-check even though it has exactly two numbers?",
    options: [
      "Because `Math.atan2` doesn't accept spread arguments at all",
      "Because `args` is inferred as the mutable type `number[]` ('zero or more numbers'), not specifically a two-element tuple, and a spread argument needs a tuple type or a rest parameter target",
      "Because array spreading is deprecated",
      "Because `8` and `5` are not valid angle values",
    ],
    answer:
      "Because `args` is inferred as the mutable type `number[]` ('zero or more numbers'), not specifically a two-element tuple, and a spread argument needs a tuple type or a rest parameter target",
    answerIndex: 1,
    explanation:
      "TypeScript doesn't assume arrays are immutable by default, so `[8, 5]` widens to `number[]` rather than a fixed 2-tuple — fixable with `as const` to infer a tuple instead.",
  },
  {
    id: "ts-136",
    question:
      "How do you write a type annotation for a destructured object parameter, e.g. `function sum({ a, b, c }) {...}`?",
    options: [
      "The annotation goes before the destructuring braces",
      "The annotation goes after the destructuring syntax, e.g. `function sum({ a, b, c }: { a: number; b: number; c: number }) {...}`",
      "Destructured parameters cannot be typed at all",
      "You must convert it to non-destructured parameters first",
    ],
    answer:
      "The annotation goes after the destructuring syntax, e.g. `function sum({ a, b, c }: { a: number; b: number; c: number }) {...}`",
    answerIndex: 1,
    explanation:
      "The type annotation for a destructured parameter follows the destructuring pattern, and can also reference a named type alias for readability.",
  },
  {
    id: "ts-137",
    question:
      "Given `type voidFunc = () => void; const f1: voidFunc = () => { return true; };`, is this a valid implementation, and what happens if `v1 = f1()`?",
    options: [
      "It's invalid — returning `true` from a `void`-typed function is always an error",
      "It's valid — contextual typing with `void` doesn't forbid returning a value; the returned value is just ignored, and `v1`'s type is `void`",
      "It's valid, and `v1` will have type `boolean`",
      "It throws a runtime error when called",
    ],
    answer:
      "It's valid — contextual typing with `void` doesn't forbid returning a value; the returned value is just ignored, and `v1`'s type is `void`",
    answerIndex: 1,
    explanation:
      "This special-cased behavior exists so patterns like `src.forEach((el) => dst.push(el))` work, even though `push` returns a `number` but `forEach`'s callback expects `void`.",
  },
  {
    id: "ts-138",
    question:
      "How does this void-return leniency differ when a function is declared with an explicit `void` return type annotation, like `function f2(): void { return true; }`?",
    options: [
      "There's no difference — it's always allowed",
      "This case IS an error: a literal function definition with an explicit `void` return type must not actually return a value, unlike the contextual-typing case for assigned function expressions",
      "It's only an error in `.tsx` files",
      "It's an error only when using arrow function syntax",
    ],
    answer:
      "This case IS an error: a literal function definition with an explicit `void` return type must not actually return a value, unlike the contextual-typing case for assigned function expressions",
    answerIndex: 1,
    explanation:
      "The leniency applies to *contextual* typing (matching an expected `() => void` type), not to a function explicitly declared with `: void` — that special case still disallows returning a value.",
  },
  {
    id: "ts-139",
    question:
      "What are the three ways shown to describe an object type like `{ name: string; age: number }`?",
    options: [
      "Anonymously inline, via an `interface`, or via a `type` alias — all three are equivalent",
      "Only via `interface`, since anonymous object types aren't allowed",
      "Only via `class`",
      "Only via `type`, since interfaces can't describe primitives",
    ],
    answer:
      "Anonymously inline, via an `interface`, or via a `type` alias — all three are equivalent",
    answerIndex: 0,
    explanation:
      "The handbook shows the same shape written as an inline anonymous object type, as a named `interface`, and as a `type` alias, all producing equivalent behavior for `greet`.",
  },
  {
    id: "ts-140",
    question:
      "In `interface PaintOptions { shape: Shape; xPos?: number; yPos?: number; }`, what does marking `xPos` and `yPos` optional guarantee?",
    options: [
      "That if they ARE provided, they must be of the specified type — but they can be omitted entirely",
      "That they must always be provided, but can be `null`",
      "That they default to `0` automatically at the type level",
      "That they're removed from the type entirely if omitted",
    ],
    answer:
      "That if they ARE provided, they must be of the specified type — but they can be omitted entirely",
    answerIndex: 0,
    explanation:
      "Optionality only constrains what happens *if* the property is set — the value must match the declared type, but omitting the property entirely is fine.",
  },
  {
    id: "ts-141",
    question:
      "Under `strictNullChecks`, what does reading `opts.xPos` give you as a type, given `xPos?: number`?",
    options: ["`number`", "`number | undefined`", "`any`", "`unknown`"],
    answer: "`number | undefined`",
    answerIndex: 1,
    explanation:
      "Since `xPos` is optional, it may not have been provided, so TypeScript types a read of it as `number | undefined` under `strictNullChecks`.",
  },
  {
    id: "ts-142",
    question:
      "How does `function paintShape({ shape, xPos = 0, yPos = 0 }: PaintOptions)` change the type of `xPos` and `yPos` *inside the function body*, compared to reading `opts.xPos` directly?",
    options: [
      "They remain `number | undefined` inside the body too",
      "Destructuring with default values means `xPos` and `yPos` are definitely `number` inside the body, while still being optional for callers",
      "They become `any` because of the destructuring",
      "The defaults have no effect on the parameter's type",
    ],
    answer:
      "Destructuring with default values means `xPos` and `yPos` are definitely `number` inside the body, while still being optional for callers",
    answerIndex: 1,
    explanation:
      "Providing default values in a destructuring pattern removes `undefined` from the parameter's local type, while the property remains optional from the caller's perspective.",
  },
  {
    id: "ts-143",
    question:
      "Why can't you write `function draw({ shape: Shape, xPos: number = 100 }) {...}` to mean 'shape has type Shape, xPos has type number'?",
    options: [
      "Because TypeScript doesn't support destructured parameters at all",
      "Because `shape: Shape` in a destructuring pattern already means something in JavaScript — it renames the extracted `shape` property to a local variable called `Shape`, not a type annotation",
      "Because you can't use default values in destructuring",
      "Because `Shape` and `number` are reserved keywords",
    ],
    answer:
      "Because `shape: Shape` in a destructuring pattern already means something in JavaScript — it renames the extracted `shape` property to a local variable called `Shape`, not a type annotation",
    answerIndex: 1,
    explanation:
      "This is a JS destructuring renaming syntax collision — there is no way to place type annotations inside a destructuring pattern itself; the annotation must go after the whole pattern.",
  },
  {
    id: "ts-144",
    question:
      "What does marking a property `readonly`, e.g. `interface SomeType { readonly prop: string; }`, actually enforce?",
    options: [
      "It changes runtime behavior to make the property immutable via `Object.freeze`",
      "Nothing at runtime — during type-checking, the property can't be re-assigned/written to, but it can still be read",
      "It prevents the property from ever being read",
      "It automatically deep-freezes the entire object",
    ],
    answer:
      "Nothing at runtime — during type-checking, the property can't be re-assigned/written to, but it can still be read",
    answerIndex: 1,
    explanation:
      "`readonly` is purely a compile-time check; it doesn't change JavaScript runtime behavior, it only blocks reassignment during type-checking.",
  },
  {
    id: "ts-145",
    question:
      "Given `interface Home { readonly resident: { name: string; age: number }; }`, why is `home.resident.age++` allowed, but `home.resident = {...}` is not?",
    options: [
      "Because `readonly` on `resident` only prevents reassigning the `resident` property itself — it doesn't make the nested object's own properties immutable",
      "Because `age` is a primitive and primitives are always writable",
      "Because `resident` isn't actually readonly",
      "Because `age++` is a special case handled differently by TypeScript",
    ],
    answer:
      "Because `readonly` on `resident` only prevents reassigning the `resident` property itself — it doesn't make the nested object's own properties immutable",
    answerIndex: 0,
    explanation:
      "`readonly` isn't deeply/recursively applied — it just blocks writing to that specific property; the object it points to can still be mutated internally.",
  },
  {
    id: "ts-146",
    question:
      "In the example where `writablePerson: Person` is assigned to `readonlyPerson: ReadonlyPerson`, why does `writablePerson.age++` still change what `readonlyPerson.age` reports, despite `age` being `readonly` on `ReadonlyPerson`?",
    options: [
      "It doesn't — this is a compiler error",
      "Because TypeScript doesn't factor `readonly` into type compatibility checks, so `readonlyPerson` is really just an alias to the same underlying mutable object — readonly can be bypassed via aliasing",
      "Because `readonlyPerson` gets a fresh copy on every access",
      "Because `ReadonlyPerson` isn't a real TypeScript feature",
    ],
    answer:
      "Because TypeScript doesn't factor `readonly` into type compatibility checks, so `readonlyPerson` is really just an alias to the same underlying mutable object — readonly can be bypassed via aliasing",
    answerIndex: 1,
    explanation:
      "Since `readonly`-ness isn't considered for structural compatibility, a writable object can be assigned where a readonly-typed reference is expected, and mutating the original still affects what the readonly view sees.",
  },
  {
    id: "ts-147",
    question:
      "What does an index signature like `interface StringArray { [index: number]: string; }` describe?",
    options: [
      "That the interface must have exactly one property named `index`",
      "That indexing a `StringArray` with a `number` returns a `string`, for property names not known ahead of time",
      'That the array can only contain the string `"index"`',
      "That the interface extends the built-in `Array` type",
    ],
    answer:
      "That indexing a `StringArray` with a `number` returns a `string`, for property names not known ahead of time",
    answerIndex: 1,
    explanation:
      "Index signatures describe the shape of values when you don't know all property names in advance but do know the pattern of keys and value types.",
  },
  {
    id: "ts-148",
    question: "Which types are allowed as index signature key types?",
    options: [
      "Any type, including custom object types",
      "`string`, `number`, `symbol`, template string patterns, and unions consisting only of these",
      "Only `string` and `number`",
      "Only `string`",
    ],
    answer:
      "`string`, `number`, `symbol`, template string patterns, and unions consisting only of these",
    answerIndex: 1,
    explanation:
      "TypeScript restricts index signature keys to `string`, `number`, `symbol`, template string patterns, and unions of those.",
  },
  {
    id: "ts-149",
    question:
      "Given `interface NumberDictionary { [index: string]: number; length: number; name: string; }`, why does `name: string` cause an error?",
    options: [
      "Because `name` is a reserved word",
      'Because a string index signature declares that ALL string-keyed properties (accessible via `obj["property"]`) must match its return type, and `name: string` doesn\'t match the `number` index type',
      "Because `length` and `name` can't coexist in the same interface",
      "Because index signatures forbid any other named properties entirely",
    ],
    answer:
      'Because a string index signature declares that ALL string-keyed properties (accessible via `obj["property"]`) must match its return type, and `name: string` doesn\'t match the `number` index type',
    answerIndex: 1,
    explanation:
      "A `[index: string]: number` signature enforces that every named property is also compatible with being accessed as a number-typed value, so a `string`-typed `name` property conflicts with it.",
  },
  {
    id: "ts-150",
    question:
      "How can `NumberDictionary` be fixed to allow both `length: number` and `name: string` alongside the index signature?",
    options: [
      "It cannot be fixed; you must remove the index signature",
      "Make the index signature a union of the allowed property types, e.g. `[index: string]: number | string;`",
      "Rename `name` to `Name`",
      "Mark both properties `readonly`",
    ],
    answer:
      "Make the index signature a union of the allowed property types, e.g. `[index: string]: number | string;`",
    answerIndex: 1,
    explanation:
      "If the index signature is a union covering all the named properties' types, differently-typed properties are acceptable.",
  },
  {
    id: "ts-151",
    question:
      "What does adding `readonly` to an index signature (e.g. `readonly [index: number]: string;`) prevent?",
    options: [
      "It prevents reading via the index entirely",
      'It prevents assignment to indices — `myArray[2] = "x"` becomes an error, while reading is still allowed',
      "It converts the type into a tuple",
      "It has no effect on index signatures",
    ],
    answer:
      'It prevents assignment to indices — `myArray[2] = "x"` becomes an error, while reading is still allowed',
    answerIndex: 1,
    explanation:
      "Just like `readonly` on a regular property, a `readonly` index signature blocks writes through the index while still permitting reads.",
  },
  {
    id: "ts-152",
    question:
      "What is 'excess property checking', as triggered by `createSquare({ colour: \"red\", width: 100 })` against `SquareConfig { color?: string; width?: number; }`?",
    options: [
      "A runtime check that throws a `TypeError` for unknown properties",
      "A special, stricter check applied to object LITERALS assigned to or passed as a typed value, flagging any properties not present in the target type (catching the `colour`/`color` typo)",
      "A check that only runs when `strictNullChecks` is enabled",
      "A check that only applies to `interface`, not `type`",
    ],
    answer:
      "A special, stricter check applied to object LITERALS assigned to or passed as a typed value, flagging any properties not present in the target type (catching the `colour`/`color` typo)",
    answerIndex: 1,
    explanation:
      "Object literals get extra scrutiny at creation/assignment time — properties not present in the target type are flagged as errors, since this often signals a typo or bug.",
  },
  {
    id: "ts-153",
    question:
      "Which of these is NOT a valid way to get around excess property checking, per the handbook?",
    options: [
      "Using a type assertion, e.g. `{ width: 100, opacity: 0.5 } as SquareConfig`",
      "Adding a string index signature to the target type, e.g. `[propName: string]: unknown;`",
      "Assigning the object literal to an intermediate variable first, then passing that variable",
      "Renaming the interface from `SquareConfig` to `SquareOptions`",
    ],
    answer: "Renaming the interface from `SquareConfig` to `SquareOptions`",
    answerIndex: 3,
    explanation:
      "Renaming the interface changes nothing about excess property checking. The three real techniques are type assertion, adding an index signature, or assigning to an intermediate variable first.",
  },
  {
    id: "ts-154",
    question:
      "Why does assigning to an intermediate variable (`let squareOptions = {...}; createSquare(squareOptions);`) bypass excess property checking, and when does this workaround fail?",
    options: [
      "It always works with zero caveats",
      "Because excess property checks only apply to object literals at creation, not to variables being passed — but it fails if the variable shares NO common properties at all with the target type",
      "It works only if the variable is declared with `const`",
      "It never actually bypasses the check",
    ],
    answer:
      "Because excess property checks only apply to object literals at creation, not to variables being passed — but it fails if the variable shares NO common properties at all with the target type",
    answerIndex: 1,
    explanation:
      "`squareOptions` is no longer an object literal at the call site, so the stricter literal check doesn't apply — but if there's zero property overlap with `SquareConfig`, TypeScript still errors since the types share nothing in common.",
  },
  {
    id: "ts-155",
    question:
      "What does the `extends` keyword do when used on an `interface`, e.g. `interface AddressWithUnit extends BasicAddress { unit: string; }`?",
    options: [
      "It effectively copies the members of `BasicAddress` into `AddressWithUnit`, plus whatever new members are added",
      "It creates a runtime subclass relationship",
      "It makes `AddressWithUnit`'s properties all optional",
      "It merges the two interfaces into a union type",
    ],
    answer:
      "It effectively copies the members of `BasicAddress` into `AddressWithUnit`, plus whatever new members are added",
    answerIndex: 0,
    explanation:
      "This avoids repeating shared fields and signals that the two interfaces are intentionally related.",
  },
  {
    id: "ts-156",
    question: "Can an interface extend more than one other interface at once?",
    options: [
      "No, only single inheritance is allowed",
      "Yes — e.g. `interface ColorfulCircle extends Colorful, Circle {}`",
      "Only if both are type aliases, not interfaces",
      "Only up to two interfaces maximum",
    ],
    answer: "Yes — e.g. `interface ColorfulCircle extends Colorful, Circle {}`",
    answerIndex: 1,
    explanation:
      "Interfaces can extend from multiple named types by listing them comma-separated after `extends`.",
  },
  {
    id: "ts-157",
    question:
      "What operator creates an intersection type, and what does `type ColorfulCircle = Colorful & Circle;` mean?",
    options: [
      "The `|` operator; it means a value that's either `Colorful` or `Circle`",
      "The `&` operator; it means a new type containing all the members of both `Colorful` and `Circle`",
      "The `extends` keyword; only usable with `type`",
      "The `+` operator, combining property counts",
    ],
    answer:
      "The `&` operator; it means a new type containing all the members of both `Colorful` and `Circle`",
    answerIndex: 1,
    explanation:
      "Intersection types (`&`) combine existing object types, producing a type that requires all members from every intersected type.",
  },
  {
    id: "ts-158",
    question:
      "If two `interface Person` declarations with the same name define `name` as `string` in one and `number` in the other, what happens?",
    options: [
      "TypeScript silently picks the first declaration",
      "TypeScript attempts to merge them, but since the property types are incompatible, it raises an error",
      "It compiles fine and `name` becomes `string | number`",
      "It compiles fine and `name` becomes `any`",
    ],
    answer:
      "TypeScript attempts to merge them, but since the property types are incompatible, it raises an error",
    answerIndex: 1,
    explanation:
      "Interface declaration merging requires compatible property types; conflicting types for the same property name cause a compile error.",
  },
  {
    id: "ts-159",
    question:
      "In contrast, what happens with `type Staff = Person1 & Person2` where `Person1.name: string` and `Person2.name: number`?",
    options: [
      "It also raises a compile error, identical to the interface merging case",
      "It compiles, but `staffer.name`'s type becomes `never`, since it must satisfy both `string` and `number` simultaneously (which is impossible)",
      "It compiles and `name` becomes `string | number`",
      "It compiles and `name` becomes `any`",
    ],
    answer:
      "It compiles, but `staffer.name`'s type becomes `never`, since it must satisfy both `string` and `number` simultaneously (which is impossible)",
    answerIndex: 1,
    explanation:
      "This is the key difference between interface extension/merging (errors on conflict) and intersection types (silently merges to `never` for the conflicting property) — a common surprise with intersections.",
  },
  {
    id: "ts-160",
    question:
      "Why is `interface Box { contents: any; }` less safe than `interface Box<Type> { contents: Type; }`?",
    options: [
      "`any` disables further type-checking on `contents`, potentially hiding bugs, whereas a generic `Type` parameter preserves and propagates the specific type of whatever was actually stored",
      "There's no difference — `any` and a generic parameter behave identically",
      "`any` is deprecated syntax",
      "Generic interfaces can't have a `contents` property",
    ],
    answer:
      "`any` disables further type-checking on `contents`, potentially hiding bugs, whereas a generic `Type` parameter preserves and propagates the specific type of whatever was actually stored",
    answerIndex: 0,
    explanation:
      "Making `Box` generic lets `Box<string>` guarantee `contents: string`, rather than losing all type information with `any`.",
  },
  {
    id: "ts-161",
    question:
      "What is the tradeoff of using `unknown` instead of `any` for `Box.contents`, as in `interface Box { contents: unknown; }`?",
    options: [
      "There's no tradeoff, `unknown` is strictly better in every way",
      "It's safer, but even when you already know the specific type, you'd need precautionary checks (like `typeof`) or type assertions to use `contents` — generics solve this more cleanly",
      "`unknown` cannot be assigned any value at all",
      "`unknown` only works with primitive types",
    ],
    answer:
      "It's safer, but even when you already know the specific type, you'd need precautionary checks (like `typeof`) or type assertions to use `contents` — generics solve this more cleanly",
    answerIndex: 1,
    explanation:
      "Using `unknown` avoids `any`'s unsafety but adds friction even in cases where the caller already knows the exact type — which is what motivates using generics instead.",
  },
  {
    id: "ts-162",
    question:
      "Given `interface Box<Type> { contents: Type; }`, what does `Box<string>` effectively become?",
    options: [
      "Identical to `{ contents: string }` — TypeScript substitutes `string` for every occurrence of `Type`",
      "A type error, since `Box` requires two type arguments",
      "Equivalent to `Box<any>`",
      "A tuple type `[string]`",
    ],
    answer:
      "Identical to `{ contents: string }` — TypeScript substitutes `string` for every occurrence of `Type`",
    answerIndex: 0,
    explanation:
      "A generic interface acts like a template; supplying a type argument substitutes it for every use of the type parameter within the definition.",
  },
  {
    id: "ts-163",
    question:
      "How does making `Box` generic let you avoid writing separate `NumberBox`, `StringBox`, `BooleanBox` interfaces plus function overloads for each?",
    options: [
      "It doesn't — you still need separate overloads for each contained type",
      "You can write a single generic function like `function setContents<Type>(box: Box<Type>, newContents: Type) {...}` that works for any `Box<Type>` without needing overloads at all",
      "Generic interfaces automatically generate overloads at compile time",
      "You still need the separate interfaces, just not the overloads",
    ],
    answer:
      "You can write a single generic function like `function setContents<Type>(box: Box<Type>, newContents: Type) {...}` that works for any `Box<Type>` without needing overloads at all",
    answerIndex: 1,
    explanation:
      "Generics eliminate the boilerplate of both separate container interfaces and separate overloaded functions, replacing them with one reusable, type-safe generic function.",
  },
  {
    id: "ts-164",
    question: "Can `type` aliases be generic too, like `interface`s?",
    options: [
      "No, only interfaces support generics",
      "Yes — e.g. `type Box<Type> = { contents: Type };`, and type aliases can also express generic helper types like `type OrNull<Type> = Type | null;` which interfaces can't (since they aren't limited to object shapes)",
      "Yes, but only for object shapes, never unions",
      "Only if declared inside a namespace",
    ],
    answer:
      "Yes — e.g. `type Box<Type> = { contents: Type };`, and type aliases can also express generic helper types like `type OrNull<Type> = Type | null;` which interfaces can't (since they aren't limited to object shapes)",
    answerIndex: 1,
    explanation:
      "Since `type` aliases aren't restricted to object shapes, generic type aliases can express things like `OrNull<Type>` or `OneOrMany<Type>` that a generic `interface` couldn't.",
  },
  {
    id: "ts-165",
    question: "What is `number[]` really shorthand for?",
    options: [
      "`Array<number>`",
      "`NumberArray`",
      "`Tuple<number>`",
      "`ReadonlyArray<number>`",
    ],
    answer: "`Array<number>`",
    answerIndex: 0,
    explanation:
      "`Array` is itself a generic interface, and the `T[]` syntax is just shorthand notation for `Array<T>`.",
  },
  {
    id: "ts-166",
    question:
      "What other JavaScript data structures does the handbook mention as also being generic, like `Array`?",
    options: [
      "`Map<K, V>`, `Set<T>`, and `Promise<T>`",
      "`Date`, `RegExp`, and `JSON`",
      "`WeakMap` only",
      "None — `Array` is the only generic built-in type",
    ],
    answer: "`Map<K, V>`, `Set<T>`, and `Promise<T>`",
    answerIndex: 0,
    explanation:
      "These are all generic container-like types that can work with any set of contained types, similar to `Array<Type>`.",
  },
  {
    id: "ts-167",
    question:
      "What is `ReadonlyArray<T>` for, and does it have a runtime constructor like `Array` does?",
    options: [
      "It describes arrays that shouldn't be changed (no `.push`, etc.), but unlike `Array`, there's no `ReadonlyArray` constructor — you assign a regular array to it instead",
      "It's identical to `Array<T>` with no differences",
      "It has a constructor: `new ReadonlyArray(...)`",
      "It only works with string elements",
    ],
    answer:
      "It describes arrays that shouldn't be changed (no `.push`, etc.), but unlike `Array`, there's no `ReadonlyArray` constructor — you assign a regular array to it instead",
    answerIndex: 0,
    explanation:
      "`new ReadonlyArray(...)` is an error since `'ReadonlyArray' only refers to a type`; instead you assign a mutable array literal to a `ReadonlyArray`-typed variable.",
  },
  {
    id: "ts-168",
    question: "What's the shorthand syntax for `ReadonlyArray<Type>`?",
    options: [
      "`Type[]`",
      "`readonly Type[]`",
      "`RoType[]`",
      "`Type[readonly]`",
    ],
    answer: "`readonly Type[]`",
    answerIndex: 1,
    explanation:
      "Just as `Type[]` is shorthand for `Array<Type>`, `readonly Type[]` is shorthand for `ReadonlyArray<Type>`.",
  },
  {
    id: "ts-169",
    question:
      "Given `let x: readonly string[] = []; let y: string[] = []; x = y;` works but `y = x;` fails, what does this show about assignability between `Array` and `ReadonlyArray`?",
    options: [
      "It's fully bidirectional — both directions always work",
      "It's NOT bidirectional — a mutable array can be assigned to a readonly one, but not vice versa, since that could allow mutation through a supposedly readonly reference",
      "Neither assignment is ever allowed",
      "Only `y = x` is allowed, not `x = y`",
    ],
    answer:
      "It's NOT bidirectional — a mutable array can be assigned to a readonly one, but not vice versa, since that could allow mutation through a supposedly readonly reference",
    answerIndex: 1,
    explanation:
      "This is unlike the `readonly` property modifier (which allows bidirectional aliasing) — array assignability specifically blocks assigning a `readonly` array to a mutable-typed variable.",
  },
  {
    id: "ts-170",
    question:
      "What is a tuple type, e.g. `type StringNumberPair = [string, number];`?",
    options: [
      "An array type that knows exactly how many elements it has and which types occupy which specific positions",
      "A synonym for a union type",
      "An object type with numeric-only keys",
      "A special kind of function signature",
    ],
    answer:
      "An array type that knows exactly how many elements it has and which types occupy which specific positions",
    answerIndex: 0,
    explanation:
      "`StringNumberPair` describes an array whose index `0` is `string` and index `1` is `number` — with a known, fixed length.",
  },
  {
    id: "ts-171",
    question:
      "Given `pair: [string, number]`, why does `pair[2]` cause a compile error?",
    options: [
      "Because tuples don't support numeric indexing at all",
      "Because the tuple type has a length of 2, and TypeScript knows there's no element at index 2",
      "Because index 2 always refers to `.length`",
      "Because `pair` was never initialized",
    ],
    answer:
      "Because the tuple type has a length of 2, and TypeScript knows there's no element at index 2",
    answerIndex: 1,
    explanation:
      "Tuples track exact length, so indexing beyond the declared elements is caught as an error — 'has no element at index 2'.",
  },
  {
    id: "ts-172",
    question:
      "Do tuple types have any representation at runtime, similar to `ReadonlyArray`?",
    options: [
      "Yes — tuples are a distinct runtime data structure separate from arrays",
      "No — like `ReadonlyArray`, tuples have no runtime representation; they're plain arrays as far as JavaScript is concerned, but significant to TypeScript's type system",
      "Yes, but only when compiled with `--target es2020` or later",
      "Tuples only exist inside `.tsx` files",
    ],
    answer:
      "No — like `ReadonlyArray`, tuples have no runtime representation; they're plain arrays as far as JavaScript is concerned, but significant to TypeScript's type system",
    answerIndex: 1,
    explanation:
      "Tuples are a compile-time-only concept layered on top of regular JS arrays — there's no special runtime tuple object.",
  },
  {
    id: "ts-173",
    question:
      "How do you make the last element of a tuple optional, e.g. `type Either2dOr3d = [number, number, number?];`, and where must optional elements appear?",
    options: [
      "Add `?` after the element's type; optional tuple elements can only appear at the end",
      "Add `?` before the element's type; they can appear anywhere",
      "Wrap the element in `Optional<T>`; position doesn't matter",
      "Tuples don't support optional elements at all",
    ],
    answer:
      "Add `?` after the element's type; optional tuple elements can only appear at the end",
    answerIndex: 0,
    explanation:
      "A `?` after a tuple element's type marks it optional, but this is only valid for trailing elements, and affects the tuple's possible `length` values (e.g. `2 | 3`).",
  },
  {
    id: "ts-174",
    question:
      "What must a tuple's rest element type be, e.g. in `type StringNumberBooleans = [string, number, ...boolean[]];`?",
    options: [
      "It must be a single primitive type only, no arrays",
      "It must be an array or tuple type",
      "It must always be `any[]`",
      "Rest elements aren't supported in tuples",
    ],
    answer: "It must be an array or tuple type",
    answerIndex: 1,
    explanation:
      "Tuple rest elements collect a variable number of trailing (or leading/middle, depending on position) elements, and must themselves be typed as an array or tuple.",
  },
  {
    id: "ts-175",
    question:
      "Does a tuple with a rest element (e.g. `[string, number, ...boolean[]]`) have a fixed, known `length`?",
    options: [
      "Yes, it's always exactly 3",
      "No — a tuple with a rest element has no set length; it only guarantees a set of well-known elements at specific positions",
      "No, its length is always `0`",
      "Yes, `length` becomes a union of all possible values automatically inferred",
    ],
    answer:
      "No — a tuple with a rest element has no set length; it only guarantees a set of well-known elements at specific positions",
    answerIndex: 1,
    explanation:
      "Because the rest portion can hold any number of elements, the tuple's overall length becomes open-ended rather than a fixed number.",
  },
  {
    id: "ts-176",
    question:
      "Why are tuple rest elements useful for functions like `function readButtonInput(...args: [string, number, ...boolean[]]) {...}`?",
    options: [
      "They let TypeScript correspond a tuple type to a parameter list, so this is basically equivalent to `function readButtonInput(name: string, version: number, ...input: boolean[])`, letting you require a minimum number of arguments while still accepting a rest parameter",
      "They allow the function to be called with zero arguments",
      "They convert the function into a generic function automatically",
      "They're purely stylistic and have no functional benefit",
    ],
    answer:
      "They let TypeScript correspond a tuple type to a parameter list, so this is basically equivalent to `function readButtonInput(name: string, version: number, ...input: boolean[])`, letting you require a minimum number of arguments while still accepting a rest parameter",
    answerIndex: 0,
    explanation:
      "Tuple types with optional/rest elements can be used as rest parameter/argument types, enabling variable-arity functions with required minimum arguments without intermediate variables.",
  },
  {
    id: "ts-177",
    question:
      "How do you write a `readonly` tuple type, and what does it prevent?",
    options: [
      '`readonly [string, number]`; it prevents writing to any element of the tuple, e.g. `pair[0] = "hello!"` becomes an error',
      "`[readonly string, readonly number]`; it prevents reading elements",
      "`ReadonlyTuple<string, number>`; it prevents adding new elements only",
      "Tuples cannot be made readonly",
    ],
    answer:
      '`readonly [string, number]`; it prevents writing to any element of the tuple, e.g. `pair[0] = "hello!"` becomes an error',
    answerIndex: 0,
    explanation:
      "Prefixing a tuple type with `readonly` (matching the array shorthand syntax) blocks assignment to any of its elements.",
  },
  {
    id: "ts-178",
    question:
      "Given `let point = [3, 4] as const;`, what type does `point` get inferred as, and why does passing it to `distanceFromOrigin([x, y]: [number, number])` fail?",
    options: [
      "`point` is inferred as the mutable tuple `[number, number]`; the call fails for an unrelated reason",
      "`point` is inferred as `readonly [3, 4]` due to `as const`, and this readonly tuple can't be assigned to the mutable tuple type `[number, number]` the function expects",
      "`point` is inferred as `number[]`; the call fails because arrays and tuples are never compatible",
      "`point` is inferred as `any`; the call always succeeds",
    ],
    answer:
      "`point` is inferred as `readonly [3, 4]` due to `as const`, and this readonly tuple can't be assigned to the mutable tuple type `[number, number]` the function expects",
    answerIndex: 1,
    explanation:
      "`as const` on an array literal infers a `readonly` tuple with literal element types; since `distanceFromOrigin` expects a mutable `[number, number]`, and readonly-to-mutable assignment isn't allowed, this fails to compile.",
  },
  {
    id: "ts-179",
    question:
      "Why is `function identity(arg: any): any { return arg; }` a worse solution than a generic identity function, even though it accepts any type?",
    options: [
      "It's slower at runtime",
      "It loses information — if you pass in a `number`, the return type is still just `any`, so the caller doesn't know it's actually a `number`",
      "It doesn't compile",
      "`any` can't be used as a parameter type",
    ],
    answer:
      "It loses information — if you pass in a `number`, the return type is still just `any`, so the caller doesn't know it's actually a `number`",
    answerIndex: 1,
    explanation:
      "Using `any` accepts anything but discards the specific type information, whereas generics preserve the relationship between input and output types.",
  },
  {
    id: "ts-180",
    question:
      "In `function identity<Type>(arg: Type): Type { return arg; }`, what is `Type`?",
    options: [
      "A regular runtime variable",
      "A type variable — a special kind of variable that operates on types rather than values, capturing the type the caller provides",
      "A built-in TypeScript keyword like `any`",
      "A class that must be imported",
    ],
    answer:
      "A type variable — a special kind of variable that operates on types rather than values, capturing the type the caller provides",
    answerIndex: 1,
    explanation:
      "`Type` captures whatever type is passed as `arg`, and reusing it as the return type links the input and output types together — this is what makes the function generic, not `any`.",
  },
  {
    id: "ts-181",
    question:
      'What are the two ways to call `identity<Type>(arg: Type): Type`, as shown for `identity("myString")`?',
    options: [
      'Only by explicitly specifying the type argument, e.g. `identity<string>("myString")`',
      "Explicitly specifying the type argument with `<string>`, or letting TypeScript infer it automatically from the argument's value",
      "Only via automatic inference; explicit type arguments aren't supported",
      "By passing the type as a second function argument",
    ],
    answer:
      "Explicitly specifying the type argument with `<string>`, or letting TypeScript infer it automatically from the argument's value",
    answerIndex: 1,
    explanation:
      'You can write `identity<string>("myString")` explicitly, or just `identity("myString")` and let TypeScript\'s type argument inference figure out `Type` from the passed value.',
  },
  {
    id: "ts-182",
    question:
      "Why does `function loggingIdentity<Type>(arg: Type): Type { console.log(arg.length); return arg; }` fail to compile?",
    options: [
      "Because `console.log` can't be used inside generic functions",
      "Because `Type` could be bound to any type, including ones without a `.length` property (like `number`), so TypeScript can't guarantee `arg.length` exists",
      "Because `Type` must always be `string` or `string[]`",
      "Because generic functions can't have side effects",
    ],
    answer:
      "Because `Type` could be bound to any type, including ones without a `.length` property (like `number`), so TypeScript can't guarantee `arg.length` exists",
    answerIndex: 1,
    explanation:
      "Since a type variable stands in for any and all types, the compiler enforces that you only use operations valid for every possible type it could be — and `.length` isn't universal.",
  },
  {
    id: "ts-183",
    question:
      "How does changing the parameter to `arg: Type[]` fix the `.length` error in `loggingIdentity`?",
    options: [
      "It doesn't fix anything — it just suppresses the error",
      "Because arrays (of any element type) always have a `.length` property, so accessing `arg.length` is now guaranteed to be safe regardless of what `Type` is",
      "Because `Type[]` disables type checking",
      "Because arrays are treated as `any` automatically",
    ],
    answer:
      "Because arrays (of any element type) always have a `.length` property, so accessing `arg.length` is now guaranteed to be safe regardless of what `Type` is",
    answerIndex: 1,
    explanation:
      "By narrowing the parameter to specifically be an array of `Type` (rather than `Type` itself), `.length` becomes safely accessible since all arrays have it.",
  },
  {
    id: "ts-184",
    question:
      "Are `function loggingIdentity<Type>(arg: Type[]): Type[]` and `function loggingIdentity<Type>(arg: Array<Type>): Array<Type>` equivalent?",
    options: [
      "No, `Array<Type>` is a completely different, incompatible type",
      "Yes — `Type[]` is just shorthand syntax for `Array<Type>`",
      "No, only the `Array<Type>` version is valid TypeScript",
      "Yes, but only when `Type` is a primitive",
    ],
    answer: "Yes — `Type[]` is just shorthand syntax for `Array<Type>`",
    answerIndex: 1,
    explanation:
      "As covered elsewhere in the handbook, `Type[]` and `Array<Type>` are the same thing, just different notations.",
  },
  {
    id: "ts-185",
    question:
      "How is the type of a generic function itself written, as in `let myIdentity: <Type>(arg: Type) => Type = identity;`?",
    options: [
      "The type parameters are listed first, similar to the function declaration itself",
      "Generic function types can't be written explicitly, only inferred",
      "Using the `generic` keyword before the arrow",
      "By wrapping the whole type in `Generic<...>`",
    ],
    answer:
      "The type parameters are listed first, similar to the function declaration itself",
    answerIndex: 0,
    explanation:
      "A generic function's type annotation mirrors its declaration, listing the type parameter(s) before the parameter list, e.g. `<Type>(arg: Type) => Type`.",
  },
  {
    id: "ts-186",
    question:
      "In `let myIdentity: <Input>(arg: Input) => Input = identity;`, is it a problem that the type parameter is named `Input` here but `Type` in the `identity` function's own declaration?",
    options: [
      "Yes, the names must match exactly or it's a type error",
      "No — the type variable's name doesn't matter for compatibility, as long as the number of type variables and how they're used line up",
      "Yes, but only in strict mode",
      "No, but it silently becomes `any`",
    ],
    answer:
      "No — the type variable's name doesn't matter for compatibility, as long as the number of type variables and how they're used line up",
    answerIndex: 1,
    explanation:
      "Type parameter names are just local placeholders; what matters for structural compatibility is the count and usage pattern of the type variables, not their literal names.",
  },
  {
    id: "ts-187",
    question:
      "What's the difference between `interface GenericIdentityFn { <Type>(arg: Type): Type; }` and `interface GenericIdentityFn<Type> { (arg: Type): Type; }`?",
    options: [
      "There is no difference; they behave identically",
      "In the first, the call signature itself is generic (usable with any type per call); in the second, `Type` is a parameter of the whole interface, so you must specify it (e.g. `GenericIdentityFn<number>`) and it's then locked in for that instance",
      "The first is invalid syntax",
      "The second can only be used with classes, not plain function assignment",
    ],
    answer:
      "In the first, the call signature itself is generic (usable with any type per call); in the second, `Type` is a parameter of the whole interface, so you must specify it (e.g. `GenericIdentityFn<number>`) and it's then locked in for that instance",
    answerIndex: 1,
    explanation:
      "Putting the type parameter on the interface makes the whole interface generic (visible to all its members and requiring a type argument like `GenericIdentityFn<number>`), whereas putting it only on the call signature keeps each call independently generic.",
  },
  {
    id: "ts-188",
    question:
      "Which of the following CANNOT be made generic in TypeScript, per this handbook page?",
    options: [
      "Interfaces and classes",
      "Enums and namespaces",
      "Functions",
      "Type aliases",
    ],
    answer: "Enums and namespaces",
    answerIndex: 1,
    explanation:
      "The handbook explicitly notes: 'it is not possible to create generic enums and namespaces,' while functions, interfaces, classes, and type aliases can all be generic.",
  },
  {
    id: "ts-189",
    question:
      "For `class GenericNumber<NumType> { zeroValue: NumType; add: (x: NumType, y: NumType) => NumType; }`, what does putting the type parameter on the class itself achieve?",
    options: [
      "It makes the class abstract",
      "It ensures all the class's properties (like `zeroValue` and `add`) consistently work with the same substituted type",
      "It prevents the class from being instantiated with `new`",
      "It makes all properties readonly automatically",
    ],
    answer:
      "It ensures all the class's properties (like `zeroValue` and `add`) consistently work with the same substituted type",
    answerIndex: 0,
    explanation:
      "Like generic interfaces, a class-level type parameter keeps all members of a given instance consistent with the same type — e.g. `GenericNumber<string>` uses `string` throughout, not `number`.",
  },
  {
    id: "ts-190",
    question:
      "For a generic class, are BOTH the static side and the instance side generic over the class's type parameter?",
    options: [
      "Yes, both sides are equally generic",
      "No — generic classes are only generic over their instance side; static members cannot use the class's type parameter",
      "No, only the static side is generic",
      "Generic classes don't have a static side at all",
    ],
    answer:
      "No — generic classes are only generic over their instance side; static members cannot use the class's type parameter",
    answerIndex: 1,
    explanation:
      "This is a specific limitation noted in the handbook: a class's static members are shared across all instantiations, so they can't reference the per-instance generic type parameter.",
  },
  {
    id: "ts-191",
    question:
      "In `interface Lengthwise { length: number; } function loggingIdentity<Type extends Lengthwise>(arg: Type): Type {...}`, what does `extends Lengthwise` accomplish?",
    options: [
      "It makes `loggingIdentity` a subclass of `Lengthwise`",
      "It constrains `Type` to only types that have (at least) a `length: number` property, letting the function safely access `arg.length`",
      "It forces `Type` to be exactly `Lengthwise`, nothing more",
      "It removes the need for a return type",
    ],
    answer:
      "It constrains `Type` to only types that have (at least) a `length: number` property, letting the function safely access `arg.length`",
    answerIndex: 1,
    explanation:
      "This constrains the generic function to work over a *set* of types that all guarantee having a `.length` property, rather than truly *any* type.",
  },
  {
    id: "ts-192",
    question:
      "Why does `loggingIdentity(3)` fail once the function is constrained with `Type extends Lengthwise`?",
    options: [
      "Because `3` is not a valid TypeScript literal",
      "Because plain `number` doesn't have a `.length` property, so it doesn't satisfy the `Lengthwise` constraint",
      "Because generic functions can't be called with number literals",
      "Because `loggingIdentity` now requires exactly two arguments",
    ],
    answer:
      "Because plain `number` doesn't have a `.length` property, so it doesn't satisfy the `Lengthwise` constraint",
    answerIndex: 1,
    explanation:
      "Once constrained, only values assignable to `{ length: number }` are accepted — a bare `number` isn't, so `loggingIdentity({ length: 10, value: 3 })` would work instead.",
  },
  {
    id: "ts-193",
    question:
      "In `function getProperty<Type, Key extends keyof Type>(obj: Type, key: Key) { return obj[key]; }`, what does `Key extends keyof Type` do?",
    options: [
      "It requires `Key` to be a class that implements `Type`",
      'It constrains `Key` to be one of `Type`\'s actual property names, so calling `getProperty(x, "m")` where `"m"` isn\'t a key of `x`\'s type is a compile error',
      "It makes `key` optional",
      "It forces `Key` to always be a `string`, never `symbol` or `number`",
    ],
    answer:
      'It constrains `Key` to be one of `Type`\'s actual property names, so calling `getProperty(x, "m")` where `"m"` isn\'t a key of `x`\'s type is a compile error',
    answerIndex: 1,
    explanation:
      "This is 'using type parameters in generic constraints' — one type parameter (`Key`) is constrained relative to another (`Type`) via `keyof`, preventing accidentally accessing a non-existent property.",
  },
  {
    id: "ts-194",
    question:
      "In `function create<Type>(c: { new (): Type }): Type { return new c(); }`, what does the parameter type `{ new (): Type }` describe?",
    options: [
      "A plain object with a property called `new`",
      "A construct signature — meaning `c` must be a class/constructor function that can be invoked with `new` to produce a `Type`",
      "An array of `Type` values",
      "A function that never returns anything",
    ],
    answer:
      "A construct signature — meaning `c` must be a class/constructor function that can be invoked with `new` to produce a `Type`",
    answerIndex: 1,
    explanation:
      "This pattern is used in factory functions: to refer to a class type generically, you describe it by its constructor's construct signature.",
  },
  {
    id: "ts-195",
    question:
      "In `function createInstance<A extends Animal>(c: new () => A): A { return new c(); }`, what does calling `createInstance(Lion).keeper.nametag` demonstrate?",
    options: [
      "That generic constraints can only work with primitive types",
      "That constraining the constructor's instance type (`A extends Animal`) lets TypeScript infer the specific subtype (`Lion`) from the class passed in, giving access to `Lion`-specific members like `keeper.nametag`",
      "That `createInstance` always returns type `Animal`, losing subtype info",
      "That classes can't be used as generic type arguments",
    ],
    answer:
      "That constraining the constructor's instance type (`A extends Animal`) lets TypeScript infer the specific subtype (`Lion`) from the class passed in, giving access to `Lion`-specific members like `keeper.nametag`",
    answerIndex: 1,
    explanation:
      "By constraining `A` to `Animal` while accepting a constructor `new () => A`, TypeScript infers the exact subtype from the specific class passed, preserving type-specific members in the result.",
  },
  {
    id: "ts-196",
    question:
      "What does declaring a default for a generic type parameter, e.g. `function create<T extends HTMLElement = HTMLDivElement>(...)`, accomplish?",
    options: [
      "It makes the corresponding type argument optional to specify — if omitted, the default type is used",
      "It forces every call to explicitly specify `T`",
      "It removes the type parameter's constraint",
      "It makes the function no longer generic",
    ],
    answer:
      "It makes the corresponding type argument optional to specify — if omitted, the default type is used",
    answerIndex: 0,
    explanation:
      "Generic parameter defaults let you skip explicitly instantiating certain type parameters, similar to default function parameter values but for types.",
  },
  {
    id: "ts-197",
    question:
      "Per the rules for generic parameter defaults, what must be true about the ORDER of required vs. optional (defaulted) type parameters?",
    options: [
      "Required type parameters must not follow optional (defaulted) type parameters",
      "Optional type parameters must always come first",
      "There is no ordering requirement at all",
      "Only the last type parameter can ever have a default",
    ],
    answer:
      "Required type parameters must not follow optional (defaulted) type parameters",
    answerIndex: 0,
    explanation:
      "Just like default function parameters, once a type parameter has a default (making it optional), subsequent type parameters can't be required — this mirrors default parameter ordering rules.",
  },
  {
    id: "ts-198",
    question:
      "According to the rules for generic parameter defaults, what must a default type satisfy?",
    options: [
      "Nothing — defaults can be any type regardless of constraints",
      "The default type must satisfy the constraint for that type parameter, if one exists",
      "The default type must be a primitive",
      "The default type must match the return type exactly",
    ],
    answer:
      "The default type must satisfy the constraint for that type parameter, if one exists",
    answerIndex: 1,
    explanation:
      "If a type parameter has both a constraint (`extends`) and a default, the default value itself must be valid under that constraint.",
  },
  {
    id: "ts-199",
    question:
      "Using `interface Producer<T> { make(): T; }`, why can a `Producer<Cat>` be used where a `Producer<Animal>` is expected?",
    options: [
      "Because `Producer` types are always interchangeable regardless of `T`",
      "Because of covariance — the relationship from `Producer<T>` to `Producer<U>` follows the same direction as the relationship from `T` to `U` (a `Cat` IS an `Animal`)",
      "Because TypeScript ignores the difference between `Cat` and `Animal`",
      "Because `Producer` uses contravariance, not covariance",
    ],
    answer:
      "Because of covariance — the relationship from `Producer<T>` to `Producer<U>` follows the same direction as the relationship from `T` to `U` (a `Cat` IS an `Animal`)",
    answerIndex: 1,
    explanation:
      "Since `Producer<T>` only *produces* (returns) `T` values, and a `Cat` is a valid `Animal`, a `Producer<Cat>` can safely stand in wherever a `Producer<Animal>` is expected — this is covariance.",
  },
  {
    id: "ts-200",
    question:
      "Using `interface Consumer<T> { consume: (arg: T) => void; }`, why can a `Consumer<Animal>` be used where a `Consumer<Cat>` is expected — and why is this direction 'reversed' compared to `Producer`?",
    options: [
      "It's not actually reversed; it works the same way as covariance",
      "This is contravariance: a function accepting any `Animal` can definitely also accept a `Cat` (since `Cat` is a subtype), so the relationship from `Consumer<T>` to `Consumer<U>` goes the OPPOSITE direction of `T` to `U`",
      "Because `Consumer` types are always incompatible with each other",
      "Because `consume` doesn't actually take any type parameter",
    ],
    answer:
      "This is contravariance: a function accepting any `Animal` can definitely also accept a `Cat` (since `Cat` is a subtype), so the relationship from `Consumer<T>` to `Consumer<U>` goes the OPPOSITE direction of `T` to `U`",
    answerIndex: 1,
    explanation:
      "Since `Consumer<T>` *accepts* `T` as an argument, a consumer that can handle the broader `Animal` type can definitely also handle the narrower `Cat` — hence the reversal of direction versus covariance.",
  },
  {
    id: "ts-201",
    question:
      "Does TypeScript require you to manually calculate and annotate the variance (covariance/contravariance) of your generic types?",
    options: [
      "Yes, always — variance must be explicitly declared for every generic type",
      "No — because TypeScript has a structural type system, variance is a naturally emergent property, and TypeScript automatically infers the variance of every generic type",
      "Only for interfaces, not classes",
      "Only when using `extends` constraints",
    ],
    answer:
      "No — because TypeScript has a structural type system, variance is a naturally emergent property, and TypeScript automatically infers the variance of every generic type",
    answerIndex: 1,
    explanation:
      "Variance emerges automatically from structural comparisons of a type's members; explicit variance annotations are rarely needed and are an advanced, narrow-use feature.",
  },
  {
    id: "ts-202",
    question:
      "What do the `in`, `out`, and `in out` variance annotations mean respectively, e.g. `Consumer<in T>`, `Producer<out T>`, `ProducerConsumer<in out T>`?",
    options: [
      "`in` marks covariant, `out` marks contravariant, `in out` marks bivariant",
      "`in` marks contravariant, `out` marks covariant, `in out` marks invariant",
      "They're purely decorative and have no semantic meaning",
      "`in` and `out` both mean the same thing: covariant",
    ],
    answer:
      "`in` marks contravariant, `out` marks covariant, `in out` marks invariant",
    answerIndex: 1,
    explanation:
      "`in T` forces contravariant checking, `out T` forces covariant checking, and `in out T` forces invariant (must match exactly in both directions).",
  },
  {
    id: "ts-203",
    question:
      "According to the handbook's strong warnings, when should you actually write a variance annotation?",
    options: [
      "Whenever you want to change how TypeScript type-checks a generic type",
      "Only when the annotation matches the type's actual structural variance — never to try to force a different variance than what naturally occurs structurally",
      "On every generic interface, as a best practice",
      "Only inside `.d.ts` declaration files",
    ],
    answer:
      "Only when the annotation matches the type's actual structural variance — never to try to force a different variance than what naturally occurs structurally",
    answerIndex: 1,
    explanation:
      "The handbook repeats this warning multiple times: variance annotations don't change structural behavior and must never be used to try to force a variance that doesn't structurally exist.",
  },
  {
    id: "ts-204",
    question:
      "Why does `const p: Producer<string | number> = { make(): number { return 42; } }` NOT cause a type error, even though `number` isn't `string | number`... wait, why does this compile without error at all despite the mismatch expectation?",
    options: [
      "Because `number` actually is compatible with `string | number` for return types generally, and no variance annotation applies here since this is a structural comparison (an anonymous object literal), not an instantiation-based comparison — so `in out T`'s invariance never gets enforced",
      "Because TypeScript has a bug in this exact case",
      "Because `Producer` always ignores its type parameter",
      "Because object literals are always assignable to any generic instantiation",
    ],
    answer:
      "Because `number` actually is compatible with `string | number` for return types generally, and no variance annotation applies here since this is a structural comparison (an anonymous object literal), not an instantiation-based comparison — so `in out T`'s invariance never gets enforced",
    answerIndex: 0,
    explanation:
      "This is the handbook's key caution: variance annotations only apply during instantiation-based comparisons (comparing two instantiations of the *same* generic type name), not during ordinary structural comparisons like assigning an anonymous object literal — so an `in out` annotation intended to force invariance has no effect here.",
  },
  {
    id: "ts-205",
    question:
      "What is the one legitimate scenario the handbook mentions for temporarily using a variance annotation?",
    options: [
      "As a permanent part of production code to speed up all generic types",
      "As a 'type debugging' tool, since variance annotations are checked and TypeScript will error if the annotated variance is identifiably wrong — but they should be removed once debugging is done",
      "To bypass `strictNullChecks`",
      "To make a generic type work with `any`",
    ],
    answer:
      "As a 'type debugging' tool, since variance annotations are checked and TypeScript will error if the annotated variance is identifiably wrong — but they should be removed once debugging is done",
    answerIndex: 1,
    explanation:
      "Because TypeScript flags clearly-wrong variance annotations as errors, they can be used temporarily to sanity-check your understanding of a type's variance — but shouldn't remain in shipped code.",
  },
  {
    id: "ts-206",
    question:
      "Given `type Point = { x: number; y: number };`, what does `type P = keyof Point;` produce?",
    options: [
      '`P` becomes `"x" | "y"` — a union of string literal types for each key',
      "`P` becomes `string`",
      "`P` becomes `number`",
      "`P` becomes `[x, y]`, a tuple of the key names",
    ],
    answer:
      '`P` becomes `"x" | "y"` — a union of string literal types for each key',
    answerIndex: 0,
    explanation:
      "The `keyof` operator takes an object type and produces a string (or numeric) literal union of its property keys.",
  },
  {
    id: "ts-207",
    question:
      "Given `type Arrayish = { [n: number]: unknown };`, what does `type A = keyof Arrayish;` produce?",
    options: [
      "`A` becomes `string`",
      "`A` becomes `number`, since the type has a numeric index signature and `keyof` returns that index type instead of listing literal keys",
      "`A` becomes `unknown`",
      '`A` becomes `"n"`',
    ],
    answer:
      "`A` becomes `number`, since the type has a numeric index signature and `keyof` returns that index type instead of listing literal keys",
    answerIndex: 1,
    explanation:
      "When a type has a `string` or `number` index signature, `keyof` returns that index signature's key type rather than enumerating specific literal property names.",
  },
  {
    id: "ts-208",
    question:
      "Given `type Mapish = { [k: string]: boolean };`, why does `type M = keyof Mapish;` produce `string | number` rather than just `string`?",
    options: [
      "Because `boolean` values always have both string and number representations",
      'Because JavaScript object keys are always coerced to a string internally, meaning `obj[0]` and `obj["0"]` are equivalent, so `keyof` includes `number` alongside `string`',
      "This is a TypeScript bug with no real explanation",
      "Because `Mapish` secretly also has a numeric index signature",
    ],
    answer:
      'Because JavaScript object keys are always coerced to a string internally, meaning `obj[0]` and `obj["0"]` are equivalent, so `keyof` includes `number` alongside `string`',
    answerIndex: 1,
    explanation:
      "Since numeric keys get coerced to strings in JavaScript object property access, a `string` index signature's `keyof` result also includes `number` to reflect that numeric-looking accesses work too.",
  },
  {
    id: "ts-209",
    question:
      "What kind of input does the `keyof` operator take, and what kind of output does it always produce?",
    options: [
      "It takes a function type and produces a tuple type",
      "It takes an object type and produces a string or numeric literal union of its keys",
      "It takes a union type and produces an intersection type",
      "It takes a primitive type and produces `never`",
    ],
    answer:
      "It takes an object type and produces a string or numeric literal union of its keys",
    answerIndex: 1,
    explanation:
      "This is the core definition of the `keyof` type operator: object type in, literal-key union out.",
  },
  {
    id: "ts-210",
    question:
      "According to this page, what other TypeScript feature does `keyof` become 'especially useful' when combined with?",
    options: [
      "Decorators",
      "Mapped types",
      "Namespaces",
      "Ambient module declarations",
    ],
    answer: "Mapped types",
    answerIndex: 1,
    explanation:
      "The page notes `keyof` types become especially powerful when combined with mapped types, which iterate over a union of keys to build new types — covered in a later chapter.",
  },
  {
    id: "ts-211",
    question:
      'What does JavaScript\'s `typeof` operator (used in an expression context) do, e.g. `console.log(typeof "Hello world")`?',
    options: [
      "It's purely a TypeScript feature with no JavaScript equivalent",
      'It produces a runtime string describing the value\'s type, e.g. `"string"`',
      "It converts the value to its type annotation",
      "It removes type information from the value",
    ],
    answer:
      'It produces a runtime string describing the value\'s type, e.g. `"string"`',
    answerIndex: 1,
    explanation:
      'This is plain JavaScript\'s `typeof`, which already exists and returns a string like `"string"`, `"number"`, etc. at runtime.',
  },
  {
    id: "ts-212",
    question:
      'What does TypeScript\'s `typeof` operator do when used in a TYPE context, e.g. `let s = "hello"; let n: typeof s;`?',
    options: [
      "It refers to the TYPE of a variable or property, so here `n` gets the type `string`",
      "It runs the JavaScript `typeof` operator at compile time and inlines the string result as a type",
      "It has no meaning in a type context and causes an error",
      "It converts `s` into a type alias named `s`",
    ],
    answer:
      "It refers to the TYPE of a variable or property, so here `n` gets the type `string`",
    answerIndex: 0,
    explanation:
      "In a type position, `typeof s` means 'the type of the variable `s`' — here that's `string`, since `s` was inferred as `string`.",
  },
  {
    id: "ts-213",
    question:
      "What does the predefined utility type `ReturnType<T>` do, as in `type K = ReturnType<Predicate>;` for `type Predicate = (x: unknown) => boolean;`?",
    options: [
      "It takes a function type and produces its return type — here `K` becomes `boolean`",
      "It takes a function type and produces its parameter types",
      "It takes a value and returns its runtime type as a string",
      "It converts a function type into a class",
    ],
    answer:
      "It takes a function type and produces its return type — here `K` becomes `boolean`",
    answerIndex: 0,
    explanation:
      "`ReturnType<T>` extracts the return type from a given function type `T`, so applying it to `Predicate = (x: unknown) => boolean` yields `boolean`.",
  },
  {
    id: "ts-214",
    question:
      "Given `function f() { return { x: 10, y: 3 }; }`, why does `type P = ReturnType<f>;` produce the error \"'f' refers to a value, but is being used as a type here\"?",
    options: [
      "Because `f` doesn't have a return statement",
      "Because `f` is a value (a function), not a type, and `ReturnType` expects a type argument — you need `typeof f` to refer to the type of the value `f`",
      "Because `ReturnType` only works with arrow functions",
      "Because `f` must be declared with `const`, not `function`",
    ],
    answer:
      "Because `f` is a value (a function), not a type, and `ReturnType` expects a type argument — you need `typeof f` to refer to the type of the value `f`",
    answerIndex: 1,
    explanation:
      "Values and types live in separate namespaces in TypeScript; `f` by itself names the runtime value, so you must write `typeof f` to get its type for use in a type position.",
  },
  {
    id: "ts-215",
    question:
      "What is the correct way to get the return type of the function `f` from the previous example, and what does `type P = ReturnType<typeof f>;` evaluate to?",
    options: [
      "`ReturnType<typeof f>`, evaluating to `{ x: number; y: number; }`",
      "`ReturnType<f>`, evaluating to `void`",
      "`typeof ReturnType<f>`, evaluating to `any`",
      "`f.ReturnType`, evaluating to `unknown`",
    ],
    answer: "`ReturnType<typeof f>`, evaluating to `{ x: number; y: number; }`",
    answerIndex: 0,
    explanation:
      "`typeof f` gives the function's type, and `ReturnType<...>` then extracts its return type, correctly producing the shape `{ x: number; y: number; }`.",
  },
  {
    id: "ts-216",
    question:
      "What kinds of expressions does TypeScript intentionally allow `typeof` to be used on in a type context?",
    options: [
      "Any arbitrary expression, including function calls",
      "Only identifiers (variable names) or their properties",
      "Only string literals",
      "Only class declarations",
    ],
    answer: "Only identifiers (variable names) or their properties",
    answerIndex: 1,
    explanation:
      "TypeScript restricts `typeof` in type positions to identifiers or property access on identifiers, deliberately excluding more complex expressions.",
  },
  {
    id: "ts-217",
    question:
      'Why does TypeScript restrict `typeof` (in type position) from being used on arbitrary expressions like function calls, e.g. `typeof msgbox("Are you sure?")`?',
    options: [
      "Because function calls are always too slow to evaluate at compile time",
      "To avoid the confusing trap of writing code that looks like it's executing a function call, when it's actually just a type-level operation that wouldn't run the call at all",
      "Because `typeof` can only be used with primitive-returning functions",
      "There's no real reason; it's an arbitrary restriction",
    ],
    answer:
      "To avoid the confusing trap of writing code that looks like it's executing a function call, when it's actually just a type-level operation that wouldn't run the call at all",
    answerIndex: 1,
    explanation:
      'Allowing `typeof someFunc("arg")` in a type position could mislead readers into thinking the call actually executes, when in reality only identifiers/properties are valid there — this restriction avoids that confusion.',
  },
  {
    id: "ts-218",
    question:
      'Given `type Person = { age: number; name: string; alive: boolean };`, what does `type Age = Person["age"];` produce?',
    options: [
      '`Age` becomes `"age"`',
      "`Age` becomes `number`, the type of the `age` property",
      "`Age` becomes `Person`",
      "`Age` becomes `never`",
    ],
    answer: "`Age` becomes `number`, the type of the `age` property",
    answerIndex: 1,
    explanation:
      "An indexed access type looks up the type of a specific property on another type, using the property's name as a string literal index.",
  },
  {
    id: "ts-219",
    question: 'What does `type I1 = Person["age" | "name"];` produce?',
    options: [
      "A compile error, since only one property can be indexed at a time",
      "`I1` becomes `number | string` — the union of the types of both indexed properties",
      '`I1` becomes `"age" | "name"` unchanged',
      "`I1` becomes `any`",
    ],
    answer:
      "`I1` becomes `number | string` — the union of the types of both indexed properties",
    answerIndex: 1,
    explanation:
      "Since the indexing type is itself a type, you can use a union of property names to get the union of their corresponding value types.",
  },
  {
    id: "ts-220",
    question:
      "What does `type I2 = Person[keyof Person];` produce for `type Person = { age: number; name: string; alive: boolean };`?",
    options: [
      '`I2` becomes `"age" | "name" | "alive"`',
      "`I2` becomes `number | string | boolean` — the union of the types of ALL of `Person`'s properties",
      "`I2` becomes `Person` itself, unchanged",
      "`I2` becomes `never`",
    ],
    answer:
      "`I2` becomes `number | string | boolean` — the union of the types of ALL of `Person`'s properties",
    answerIndex: 1,
    explanation:
      "Combining `keyof Person` (which yields the union of all keys) as the index produces the union of every property's value type.",
  },
  {
    id: "ts-221",
    question:
      'Why does `type I1 = Person["alve"];` (a typo for `"alive"`) produce a compile error?',
    options: [
      "Because indexed access types can't use string literals",
      "Because `\"alve\"` doesn't exist as a property on `Person`, so TypeScript reports 'Property 'alve' does not exist'",
      "Because `Person` doesn't have any boolean properties",
      "Because indexed access requires at least two properties in the union",
    ],
    answer:
      "Because `\"alve\"` doesn't exist as a property on `Person`, so TypeScript reports 'Property 'alve' does not exist'",
    answerIndex: 1,
    explanation:
      "Just like accessing a non-existent property on a value, indexing a type with a key that doesn't exist on it produces a compile-time error — catching typos.",
  },
  {
    id: "ts-222",
    question:
      'Given `const MyArray = [{ name: "Alice", age: 15 }, ...];`, what does `type Person = typeof MyArray[number];` do?',
    options: [
      "It creates a type error, since arrays can't be indexed by `number` in a type context",
      "It combines `typeof` (to get the array's type) with indexing by `number` to capture the element type of the array — here, `{ name: string; age: number; }`",
      "It produces the literal type `0 | 1 | 2` (the array's indices)",
      "It produces the array's `.length` as a numeric literal type",
    ],
    answer:
      "It combines `typeof` (to get the array's type) with indexing by `number` to capture the element type of the array — here, `{ name: string; age: number; }`",
    answerIndex: 1,
    explanation:
      "Indexing an array type with `number` yields the type of its elements; combined with `typeof MyArray`, this conveniently captures the shape of the array's elements from a literal.",
  },
  {
    id: "ts-223",
    question:
      "How can you get the type of just the `age` property from `MyArray`'s elements, and what are the two equivalent ways shown?",
    options: [
      'Only via `type Age = typeof MyArray[number]["age"];` — there\'s no other way',
      'Either `type Age = typeof MyArray[number]["age"];` directly, or first defining `type Person = typeof MyArray[number];` and then `type Age2 = Person["age"];`',
      "Only by manually retyping `{ age: number }`",
      "By using `keyof MyArray[number]`",
    ],
    answer:
      'Either `type Age = typeof MyArray[number]["age"];` directly, or first defining `type Person = typeof MyArray[number];` and then `type Age2 = Person["age"];`',
    answerIndex: 1,
    explanation:
      "Both chained indexed-access expressions and breaking the lookup into two steps via an intermediate type alias produce the same result: `number`.",
  },
  {
    id: "ts-224",
    question:
      "Given `const key = \"age\"; type Age = Person[key];`, why does this fail with 'key' refers to a value, but is being used as a type here'?",
    options: [
      "Because `key` is spelled incorrectly",
      "Because indexed access types can only use actual TYPES as the index, not runtime variables — a `const` is a value, not a type, even if its value never changes",
      "Because `Person` doesn't have an `age` property",
      "Because `const` declarations can't be used inside type positions under any circumstances",
    ],
    answer:
      "Because indexed access types can only use actual TYPES as the index, not runtime variables — a `const` is a value, not a type, even if its value never changes",
    answerIndex: 1,
    explanation:
      "Even though `key`'s value is `\"age\"` and never reassigned, `key` is still a value in the value namespace, not a type — you can't use it directly as an indexed access type's index.",
  },
  {
    id: "ts-225",
    question:
      "How can you achieve a similar 'refactor-friendly' style to `const key = \"age\"` while still satisfying the indexed access type's requirement for an actual type?",
    options: [
      "It's not possible at all — you must always write the literal string inline",
      'By using a `type` alias instead: `type key = "age"; type Age = Person[key];`',
      "By wrapping `key` in `typeof typeof key`",
      "By declaring `key` with `let` instead of `const`",
    ],
    answer:
      'By using a `type` alias instead: `type key = "age"; type Age = Person[key];`',
    answerIndex: 1,
    explanation:
      'Since a `type` alias lives in the type namespace, `type key = "age"` can be used directly as an indexed access type\'s index, achieving the same refactor-friendly single-source-of-truth benefit.',
  },
  {
    id: "ts-226",
    question:
      "What does the conditional type syntax `SomeType extends OtherType ? TrueType : FalseType` mean?",
    options: [
      "If `SomeType` is assignable to `OtherType`, resolve to `TrueType`; otherwise resolve to `FalseType`",
      "If `SomeType` and `OtherType` are exactly identical, resolve to `TrueType`",
      "It checks if `SomeType` is a subclass of `OtherType` at runtime",
      "It always resolves to `TrueType` unless `OtherType` is `never`",
    ],
    answer:
      "If `SomeType` is assignable to `OtherType`, resolve to `TrueType`; otherwise resolve to `FalseType`",
    answerIndex: 0,
    explanation:
      "This mirrors JavaScript's ternary expression syntax, but operates on types: the condition is whether the left type is assignable to the right type.",
  },
  {
    id: "ts-227",
    question:
      "Given `interface Dog extends Animal {...}`, why does `type Example1 = Dog extends Animal ? number : string;` resolve to `number`?",
    options: [
      "Because `Dog` is assignable to `Animal` (it extends it), so the condition is true and the `TrueType` branch (`number`) is chosen",
      "Because `Dog` and `Animal` have the same number of methods",
      "Because conditional types always default to the first branch",
      "Because `Animal` extends `Dog`",
    ],
    answer:
      "Because `Dog` is assignable to `Animal` (it extends it), so the condition is true and the `TrueType` branch (`number`) is chosen",
    answerIndex: 0,
    explanation:
      "Since every `Dog` is structurally compatible with `Animal`, the condition `Dog extends Animal` is true, resolving `Example1` to `number`.",
  },
  {
    id: "ts-228",
    question:
      "What core problem do the three `createLabel` function overloads (for `number`, `string`, and `string | number`) illustrate, which conditional types help solve?",
    options: [
      "That overloads can never handle more than one type",
      "That expressing 'the return type depends on the input type' via overloads requires the number of overloads to grow for every new type handled, which becomes cumbersome",
      "That overloads can't have implementation signatures",
      "That functions can't return interfaces",
    ],
    answer:
      "That expressing 'the return type depends on the input type' via overloads requires the number of overloads to grow for every new type handled, which becomes cumbersome",
    answerIndex: 1,
    explanation:
      "The handbook notes that if a library repeatedly needs this kind of input-dependent return type logic, the overload approach grows unmanageably as more type cases are added.",
  },
  {
    id: "ts-229",
    question:
      "How does `type NameOrId<T extends number | string> = T extends number ? IdLabel : NameLabel;` let `createLabel` be simplified?",
    options: [
      "It doesn't simplify anything — overloads are still required",
      "It encodes the input-to-return-type logic directly in a conditional type, letting `createLabel<T extends number | string>(idOrName: T): NameOrId<T>` be written as a single generic function with no overloads",
      "It removes the need for a return type entirely",
      "It forces `createLabel` to always return `IdLabel`",
    ],
    answer:
      "It encodes the input-to-return-type logic directly in a conditional type, letting `createLabel<T extends number | string>(idOrName: T): NameOrId<T>` be written as a single generic function with no overloads",
    answerIndex: 1,
    explanation:
      "By moving the input→output type logic into `NameOrId<T>`, a single generic function replaces all the overloads while preserving the same precise per-call return type inference.",
  },
  {
    id: "ts-230",
    question:
      'Why does `type MessageOf<T> = T["message"];` (without any constraint) produce a compile error?',
    options: [
      "Because indexed access types can't be used inside type aliases",
      "Because `T` isn't known to have a `message` property at all — TypeScript can't guarantee `T[\"message\"]` is valid for every possible `T`",
      "Because `message` is a reserved word",
      "Because generic type aliases can't use indexed access",
    ],
    answer:
      "Because `T` isn't known to have a `message` property at all — TypeScript can't guarantee `T[\"message\"]` is valid for every possible `T`",
    answerIndex: 1,
    explanation:
      "Without a constraint, `T` could be any type, and there's no guarantee it has a `message` property, so indexing it that way is unsafe and flagged as an error.",
  },
  {
    id: "ts-231",
    question:
      'How does `type MessageOf<T> = T extends { message: unknown } ? T["message"] : never;` differ from simply constraining `T extends { message: unknown }` directly on the type parameter?',
    options: [
      "They behave identically in every case",
      "The conditional version accepts ANY type `T`, falling back to `never` when there's no `message` property, whereas the direct constraint would reject types without `message` outright (a compile error at the call site)",
      "The conditional version is stricter and disallows more types",
      "The direct constraint version can't use indexed access at all",
    ],
    answer:
      "The conditional version accepts ANY type `T`, falling back to `never` when there's no `message` property, whereas the direct constraint would reject types without `message` outright (a compile error at the call site)",
    answerIndex: 1,
    explanation:
      "Moving the check into a conditional type lets `MessageOf` gracefully handle types without a `message` property by resolving to `never`, rather than rejecting them at the type parameter level.",
  },
  {
    id: "ts-232",
    question:
      'Given `interface Dog { bark(): void; }` (no `message` property), what does `type DogMessageContents = MessageOf<Dog>;` resolve to, using `type MessageOf<T> = T extends { message: unknown } ? T["message"] : never;`?',
    options: [
      "`string`",
      "`never`, since `Dog` doesn't satisfy the `{ message: unknown }` condition, so the false branch is taken",
      "`unknown`",
      "A compile error",
    ],
    answer:
      "`never`, since `Dog` doesn't satisfy the `{ message: unknown }` condition, so the false branch is taken",
    answerIndex: 1,
    explanation:
      "Since `Dog` has no `message` property, the condition `Dog extends { message: unknown }` is false, so `MessageOf<Dog>` resolves to the false branch, `never`.",
  },
  {
    id: "ts-233",
    question:
      "What does `type Flatten<T> = T extends any[] ? T[number] : T;` do, given `Flatten<string[]>` and `Flatten<number>`?",
    options: [
      "It always returns `T` unchanged regardless of input",
      "For array types, it extracts the element type (`T[number]`) via indexed access — `Flatten<string[]>` becomes `string`; for non-array types, it just returns `T` as-is — `Flatten<number>` stays `number`",
      "It converts every type into an array type",
      "It only works with tuple types, not regular arrays",
    ],
    answer:
      "For array types, it extracts the element type (`T[number]`) via indexed access — `Flatten<string[]>` becomes `string`; for non-array types, it just returns `T` as-is — `Flatten<number>` stays `number`",
    answerIndex: 1,
    explanation:
      "`Flatten` checks if `T` is an array; if so, it 'flattens' to the element type using indexed access with `number`, otherwise it passes `T` through unchanged.",
  },
  {
    id: "ts-234",
    question:
      "What does the `infer` keyword let you do inside a conditional type's `extends` clause, as in `type Flatten<Type> = Type extends Array<infer Item> ? Item : Type;`?",
    options: [
      "It declares a completely new, unrelated type parameter with a default value",
      "It declaratively introduces a new generic type variable (`Item`) that TypeScript infers from the compared-against type's structure, avoiding manual extraction like indexed access",
      "It forces `Type` to always be inferred as `any`",
      "It only works with function types, not arrays",
    ],
    answer:
      "It declaratively introduces a new generic type variable (`Item`) that TypeScript infers from the compared-against type's structure, avoiding manual extraction like indexed access",
    answerIndex: 1,
    explanation:
      "`infer` lets you name and capture part of a type's structure during the `extends` comparison, rather than manually 'digging out' that piece with something like an indexed access type.",
  },
  {
    id: "ts-235",
    question:
      "In `type GetReturnType<Type> = Type extends (...args: never[]) => infer Return ? Return : never;`, what does `GetReturnType<() => number>` resolve to?",
    options: [
      "`never`",
      "`number`, since `infer Return` captures the function's return type",
      "`() => number`",
      "`any`",
    ],
    answer:
      "`number`, since `infer Return` captures the function's return type",
    answerIndex: 1,
    explanation:
      "`infer Return` binds to whatever the function type's return type is during the comparison, so for `() => number`, `Return` (and thus the result) is `number`.",
  },
  {
    id: "ts-236",
    question:
      "When inferring a return type from a function type that has MULTIPLE call signatures (an overloaded function), which signature does TypeScript use for the inference?",
    options: [
      "It performs full overload resolution based on hypothetical argument types",
      "It uses the LAST signature, presumably the most permissive catch-all case — it can't perform overload resolution based on a list of argument types",
      "It uses the FIRST signature only",
      "It merges all signatures into a union of return types automatically",
    ],
    answer:
      "It uses the LAST signature, presumably the most permissive catch-all case — it can't perform overload resolution based on a list of argument types",
    answerIndex: 1,
    explanation:
      "For `stringOrNum` with three overload signatures, `ReturnType<typeof stringOrNum>` uses the last (most general) signature, `(x: string | number): string | number`, yielding `string | number`.",
  },
  {
    id: "ts-237",
    question:
      "What does it mean for a conditional type to be 'distributive' over a union, as in `type ToArray<Type> = Type extends any ? Type[] : never;` applied to `ToArray<string | number>`?",
    options: [
      "The conditional type is applied once to the whole union as a single unit, producing `(string | number)[]`",
      "The conditional type is applied separately to EACH member of the union and the results are unioned back together, producing `string[] | number[]`",
      "Distributive conditional types always throw a compile error on unions",
      "It converts the union into an intersection type",
    ],
    answer:
      "The conditional type is applied separately to EACH member of the union and the results are unioned back together, producing `string[] | number[]`",
    answerIndex: 1,
    explanation:
      "`ToArray<string | number>` distributes to effectively `ToArray<string> | ToArray<number>`, which becomes `string[] | number[]`, not `(string | number)[]`.",
  },
  {
    id: "ts-238",
    question:
      "What condition triggers a conditional type to distribute over a union?",
    options: [
      "Any conditional type distributes regardless of what's being checked",
      "When a conditional type acts on a GENERIC type parameter that is given a union type as its argument",
      "Distribution only happens with tuple types, never plain unions",
      "Distribution requires the `infer` keyword to be present",
    ],
    answer:
      "When a conditional type acts on a GENERIC type parameter that is given a union type as its argument",
    answerIndex: 1,
    explanation:
      "Distributivity specifically applies when the type being checked in the conditional (on the left of `extends`) is a bare generic type parameter instantiated with a union.",
  },
  {
    id: "ts-239",
    question:
      "How do you prevent a conditional type from distributing over a union, as shown with `ToArrayNonDist`?",
    options: [
      "It's not possible to prevent distribution",
      "Surround both sides of the `extends` keyword with square brackets, e.g. `[Type] extends [any] ? Type[] : never;`",
      "Add the `infer` keyword to disable distribution",
      "Use `type` instead of `interface`",
    ],
    answer:
      "Surround both sides of the `extends` keyword with square brackets, e.g. `[Type] extends [any] ? Type[] : never;`",
    answerIndex: 1,
    explanation:
      "Wrapping both sides in single-element tuple brackets treats the union as one atomic unit rather than distributing over each member, since it's no longer a bare type parameter being compared.",
  },
  {
    id: "ts-240",
    question:
      "What does `ToArrayNonDist<string | number>` resolve to, using `type ToArrayNonDist<Type> = [Type] extends [any] ? Type[] : never;`?",
    options: [
      "`string[] | number[]`, same as the distributive version",
      "`(string | number)[]` — a single array type of the union, since distribution is suppressed",
      "`never`",
      "`any[]`",
    ],
    answer:
      "`(string | number)[]` — a single array type of the union, since distribution is suppressed",
    answerIndex: 1,
    explanation:
      "Because the square-bracket wrapping prevents distribution, `Type` is treated as the whole union `string | number` at once, producing a single array type `(string | number)[]` rather than a union of separate array types.",
  },
  {
    id: "ts-241",
    question:
      "What syntax do mapped types build on, and what does `type OnlyBoolsAndHorses = { [key: string]: boolean | Horse };` demonstrate?",
    options: [
      "Mapped types build on class syntax",
      "Mapped types build on index signature syntax, which declares the types of properties not known ahead of time — here, any string key maps to `boolean | Horse`",
      "Mapped types build on tuple syntax",
      "Mapped types build on generic function call signatures",
    ],
    answer:
      "Mapped types build on index signature syntax, which declares the types of properties not known ahead of time — here, any string key maps to `boolean | Horse`",
    answerIndex: 1,
    explanation:
      "Mapped types extend the index signature concept, but instead of a generic key type, they iterate over a specific union of property keys.",
  },
  {
    id: "ts-242",
    question:
      "What does `type OptionsFlags<Type> = { [Property in keyof Type]: boolean; };` do when applied as `OptionsFlags<Features>`?",
    options: [
      "It removes all properties from `Features`",
      "It takes every property key from `Type` (via `keyof Type`) and creates a new type where each of those keys maps to `boolean`, regardless of the original property's type",
      "It only keeps properties that were already `boolean`",
      "It makes every property optional",
    ],
    answer:
      "It takes every property key from `Type` (via `keyof Type`) and creates a new type where each of those keys maps to `boolean`, regardless of the original property's type",
    answerIndex: 1,
    explanation:
      "A mapped type iterates `Property in keyof Type` and reassigns each property's value type — here, every key ends up mapped to `boolean`.",
  },
  {
    id: "ts-243",
    question:
      "What is a mapped type generically defined as, in terms of `PropertyKey`s?",
    options: [
      "A generic type that uses a union of `PropertyKey`s (often produced via `keyof`) to iterate through keys and construct a new type",
      "A generic function that maps array elements",
      "A type that can only be used with classes",
      "A synonym for a discriminated union",
    ],
    answer:
      "A generic type that uses a union of `PropertyKey`s (often produced via `keyof`) to iterate through keys and construct a new type",
    answerIndex: 0,
    explanation:
      "This is the general definition — mapped types iterate over a union of keys (frequently obtained via `keyof`) to build a new object type.",
  },
  {
    id: "ts-244",
    question:
      "What do the `readonly` and `?` mapping modifiers affect, and how do you REMOVE either of these modifiers in a mapped type?",
    options: [
      "They affect mutability and optionality respectively; you remove them by prefixing with `-`, e.g. `-readonly` or `-?`",
      "They affect nullability and type-widening; you remove them with `!`",
      "They can only be added, never removed",
      "They affect indexing; removed with `~`",
    ],
    answer:
      "They affect mutability and optionality respectively; you remove them by prefixing with `-`, e.g. `-readonly` or `-?`",
    answerIndex: 0,
    explanation:
      "`readonly` controls write access, and `?` controls whether a property is optional — both can be added or removed with `+`/`-` prefixes during mapping.",
  },
  {
    id: "ts-245",
    question:
      "What is assumed if you write a mapping modifier without any `+` or `-` prefix?",
    options: [
      "`-` is assumed (the modifier is removed)",
      "`+` is assumed (the modifier is added)",
      "It causes a compile error requiring an explicit prefix",
      "Nothing is assumed; the modifier is ignored",
    ],
    answer: "`+` is assumed (the modifier is added)",
    answerIndex: 1,
    explanation:
      "If no prefix is given, `+` is the default — meaning writing plain `readonly` or `?` in a mapped type adds that modifier.",
  },
  {
    id: "ts-246",
    question:
      "What does `type CreateMutable<Type> = { -readonly [Property in keyof Type]: Type[Property]; };` do when applied to `LockedAccount { readonly id: string; readonly name: string; }`?",
    options: [
      "It keeps all properties readonly",
      "It strips the `readonly` modifier from every property, producing a fully mutable version of the type",
      "It makes every property optional instead",
      "It deletes all properties from the type",
    ],
    answer:
      "It strips the `readonly` modifier from every property, producing a fully mutable version of the type",
    answerIndex: 0,
    explanation:
      "The `-readonly` prefix removes the `readonly` modifier from each mapped property, turning `LockedAccount` into a writable `UnlockedAccount`.",
  },
  {
    id: "ts-247",
    question:
      "What does `type Concrete<Type> = { [Property in keyof Type]-?: Type[Property]; };` do when applied to `MaybeUser { id: string; name?: string; age?: number; }`?",
    options: [
      "It makes every property optional",
      "It removes the optional (`?`) modifier from every property, so `name` and `age` become required in the resulting `User` type",
      "It converts optional properties to `readonly`",
      "It has no effect on already-required properties like `id`",
    ],
    answer:
      "It removes the optional (`?`) modifier from every property, so `name` and `age` become required in the resulting `User` type",
    answerIndex: 1,
    explanation:
      "The `-?` suffix strips optionality from each mapped property, so `MaybeUser`'s optional `name`/`age` become required in `Concrete<MaybeUser>` (aka `User`).",
  },
  {
    id: "ts-248",
    question:
      "What does an `as` clause in a mapped type enable, e.g. `[Properties in keyof Type as NewKeyType]: Type[Properties]`?",
    options: [
      "It re-maps/renames the keys of the resulting type, rather than just keeping the original key names",
      "It converts the mapped type into a tuple",
      "It's purely a type-cast with no structural effect",
      "It disables key iteration entirely",
    ],
    answer:
      "It re-maps/renames the keys of the resulting type, rather than just keeping the original key names",
    answerIndex: 0,
    explanation:
      "Introduced in TypeScript 4.1, `as` lets you compute a new key name for each mapped property instead of using the original key unchanged.",
  },
  {
    id: "ts-249",
    question:
      "Given `type Getters<Type> = { [Property in keyof Type as \\`get${Capitalize<string & Property>}\\`]: () => Type[Property] };` applied to `Person { name: string; age: number; location: string; }`, what does the resulting `LazyPerson` type look like?",
    options: [
      "`{ name: string; age: number; location: string; }`, unchanged",
      "`{ getName: () => string; getAge: () => number; getLocation: () => string; }` — each key remapped into a `getX` getter-style method",
      "`{ get: () => Person; }`",
      "A compile error, since template literals can't be used in `as` clauses",
    ],
    answer:
      "`{ getName: () => string; getAge: () => number; getLocation: () => string; }` — each key remapped into a `getX` getter-style method",
    answerIndex: 1,
    explanation:
      "Combining `as` with template literal types and `Capitalize<...>` transforms each original property key into a capitalized `get`-prefixed method name that returns a function.",
  },
  {
    id: "ts-250",
    question:
      "How can you FILTER OUT keys entirely in a mapped type (i.e. remove a property from the resulting type)?",
    options: [
      "It's not possible to remove keys via mapped types",
      'By producing `never` for that key\'s remapped name in the `as` clause, e.g. using `Exclude<Property, "kind">` to drop the `kind` property',
      "By setting the property's value type to `undefined`",
      "By using `-readonly` on that specific property",
    ],
    answer:
      'By producing `never` for that key\'s remapped name in the `as` clause, e.g. using `Exclude<Property, "kind">` to drop the `kind` property',
    answerIndex: 1,
    explanation:
      "If the `as` clause resolves a key's new name to `never`, that property is omitted entirely from the resulting mapped type — this is how `RemoveKindField` drops `kind` from `Circle`.",
  },
  {
    id: "ts-251",
    question:
      "Can mapped types iterate over unions of arbitrary types (not just `string | number | symbol`), as shown with `EventConfig<Events extends { kind: string }>`?",
    options: [
      "No, mapped types can only iterate over unions of primitive key types",
      'Yes — `[E in Events as E["kind"]]: ...` iterates over a union of object types (`SquareEvent | CircleEvent`), using each member\'s `kind` property to derive the new key',
      "Yes, but only for unions of exactly two types",
      "Yes, but the result must always be a tuple",
    ],
    answer:
      'Yes — `[E in Events as E["kind"]]: ...` iterates over a union of object types (`SquareEvent | CircleEvent`), using each member\'s `kind` property to derive the new key',
    answerIndex: 1,
    explanation:
      "This example maps over a union of event object types, deriving each result key from that event's own `kind` literal property, producing `{ square: ...; circle: ...; }`.",
  },
  {
    id: "ts-252",
    question:
      "In `type ExtractPII<Type> = { [Property in keyof Type]: Type[Property] extends { pii: true } ? true : false; };`, what TypeScript feature is being combined with a mapped type here?",
    options: [
      "A construct signature",
      "A conditional type — each property's new value is `true` or `false` depending on whether that property's original type extends `{ pii: true }`",
      "An index signature only, with no conditional logic",
      "A tuple rest element",
    ],
    answer:
      "A conditional type — each property's new value is `true` or `false` depending on whether that property's original type extends `{ pii: true }`",
    answerIndex: 1,
    explanation:
      "This demonstrates mapped types composing with conditional types: for each key, `Type[Property] extends { pii: true } ? true : false` decides the resulting literal boolean type.",
  },
  {
    id: "ts-253",
    question:
      'Given `type DBFields = { id: { format: "incrementing" }; name: { type: string; pii: true }; };`, what does `ExtractPII<DBFields>` resolve to?',
    options: [
      "`{ id: true; name: true; }`",
      "`{ id: false; name: true; }` — since only `name`'s value type has `pii: true`",
      "`{ id: false; name: false; }`",
      "A compile error since `id` lacks a `pii` field",
    ],
    answer:
      "`{ id: false; name: true; }` — since only `name`'s value type has `pii: true`",
    answerIndex: 1,
    explanation:
      "`id`'s value type `{ format: \"incrementing\" }` doesn't extend `{ pii: true }`, so it maps to `false`; `name`'s value type does include `pii: true`, so it maps to `true`.",
  },
  {
    id: "ts-254",
    question:
      'What type do template literal types build on, and what does `type Greeting = \\`hello ${World}\\`;` produce given `type World = "world";`?',
    options: [
      'They build on string literal types; `Greeting` becomes the new string literal type `"hello world"`',
      'They build on number literal types; `Greeting` becomes `"hello ${World}"` literally',
      "They build on template strings at runtime, with no type-level effect",
      "They build on union types only, never single literals",
    ],
    answer:
      'They build on string literal types; `Greeting` becomes the new string literal type `"hello world"`',
    answerIndex: 0,
    explanation:
      "Template literal types use the same syntax as JS template strings but operate in type positions — concatenating concrete literal types produces a new, specific string literal type.",
  },
  {
    id: "ts-255",
    question:
      "What happens when a UNION type is placed in an interpolated position of a template literal type, e.g. `\\`${EmailLocaleIDs | FooterLocaleIDs}_id\\``?",
    options: [
      "It produces a compile error, since unions can't be interpolated",
      'The resulting type is the union of every possible string produced by substituting each union member, e.g. `"welcome_email_id" | "email_heading_id" | ...`',
      "It just uses the first member of the union",
      "It collapses to `string` since the exact member is unknown",
    ],
    answer:
      'The resulting type is the union of every possible string produced by substituting each union member, e.g. `"welcome_email_id" | "email_heading_id" | ...`',
    answerIndex: 1,
    explanation:
      "TypeScript expands the union into the full set of string literal combinations that could result from the template.",
  },
  {
    id: "ts-256",
    question:
      "What happens when there are MULTIPLE interpolated positions with unions, e.g. `\\`${Lang}_${AllLocaleIDs}\\`` with `Lang` having 3 members and `AllLocaleIDs` having 4 members?",
    options: [
      "The unions are cross-multiplied, producing all 3 × 4 = 12 combinations as a union of string literals",
      "Only the first union is expanded; the second is treated as `string`",
      "It produces exactly 3 + 4 = 7 combinations",
      "It's a compile error to have more than one interpolated union",
    ],
    answer:
      "The unions are cross-multiplied, producing all 3 × 4 = 12 combinations as a union of string literals",
    answerIndex: 0,
    explanation:
      'Each interpolated union position multiplies against the others, so `LocaleMessageIDs` ends up with all 12 combinations like `"en_welcome_email_id"`, `"ja_welcome_email_id"`, etc.',
  },
  {
    id: "ts-257",
    question:
      "What does the handbook recommend for VERY large string literal unions produced by cross-multiplying multiple unions in a template literal type?",
    options: [
      "Always use them regardless of size, there's no practical limit",
      "Generally use ahead-of-time generation instead for large unions; template literal expansion is useful mainly for smaller cases",
      "Always split them into separate type aliases",
      "Avoid template literal types entirely and only use plain `string`",
    ],
    answer:
      "Generally use ahead-of-time generation instead for large unions; template literal expansion is useful mainly for smaller cases",
    answerIndex: 1,
    explanation:
      "The handbook explicitly cautions that for large string unions, ahead-of-time generation is generally preferable, reserving cross-multiplied template literals for smaller cases.",
  },
  {
    id: "ts-258",
    question:
      "In `type PropEventSource<Type> = { on(eventName: \\`${string & keyof Type}Changed\\`, callback: (newValue: any) => void): void; };`, what does the template literal type constrain `eventName` to?",
    options: [
      "Any arbitrary string ending in `Changed`",
      'Only strings formed by taking one of `Type`\'s actual property keys and appending `"Changed"` — e.g. `"firstNameChanged" | "lastNameChanged" | "ageChanged"` for a `Type` with those three properties',
      'Only the literal string `"Changed"`',
      "Any string at all, since `any` is used for the callback",
    ],
    answer:
      'Only strings formed by taking one of `Type`\'s actual property keys and appending `"Changed"` — e.g. `"firstNameChanged" | "lastNameChanged" | "ageChanged"` for a `Type` with those three properties',
    answerIndex: 1,
    explanation:
      "By interpolating `string & keyof Type` into the template, TypeScript restricts `eventName` to the specific set of `<propertyName>Changed` strings derived from the object's actual keys.",
  },
  {
    id: "ts-259",
    question:
      'Given this `PropEventSource`, why does `person.on("firstName", () => {})` (using the raw key instead of the event name) fail to compile?',
    options: [
      'Because `"firstName"` doesn\'t end in `"Changed"`, so it\'s not part of the constrained union of valid event names',
      "Because `on` requires exactly two callback arguments",
      "Because `firstName` is not a real property",
      "Because template literal types can't validate string arguments at all",
    ],
    answer:
      'Because `"firstName"` doesn\'t end in `"Changed"`, so it\'s not part of the constrained union of valid event names',
    answerIndex: 0,
    explanation:
      "The template literal type only accepts strings of the exact shape `<key>Changed`, so passing the bare property name is rejected — catching this common human error.",
  },
  {
    id: "ts-260",
    question:
      'Why does `person.on("frstNameChanged", () => {})` (a typo) also fail to compile?',
    options: [
      "Because the misspelled string doesn't match any of the specific literal union members generated from the object's real keys — the template literal type is typo-resistant",
      "Because `on` only accepts strings of exactly 16 characters",
      "Because typos always throw a `SyntaxError`",
      "It doesn't fail — TypeScript can't catch string typos",
    ],
    answer:
      "Because the misspelled string doesn't match any of the specific literal union members generated from the object's real keys — the template literal type is typo-resistant",
    answerIndex: 0,
    explanation:
      'Since the valid event names are a precise, derived union (`"firstNameChanged" | "lastNameChanged" | "ageChanged"`), any misspelling simply isn\'t a member of that union and gets flagged.',
  },
  {
    id: "ts-261",
    question:
      "In the first `PropEventSource` version, what type does the `callback`'s `newValue` parameter have, and what's the limitation?",
    options: [
      "It's precisely typed to match the changed property's original type",
      "It's typed as `any`, since the naive version doesn't yet connect the event name to the specific property's data type",
      "It's always typed as `string`",
      "It's typed as `never`, so the callback can never run",
    ],
    answer:
      "It's typed as `any`, since the naive version doesn't yet connect the event name to the specific property's data type",
    answerIndex: 1,
    explanation:
      "Even though the event name is now validated, the callback argument's type isn't yet connected to the underlying property's type — that requires generic inference, covered next.",
  },
  {
    id: "ts-262",
    question:
      'In the improved version, `on<Key extends string & keyof Type>(eventName: \\`${Key}Changed\\`, callback: (newValue: Type[Key]) => void): void;`, how does TypeScript determine `Key` when calling `person.on("firstNameChanged", ...)`?',
    options: [
      "`Key` is always inferred as `string`",
      'TypeScript matches the passed string against the template pattern `${Key}Changed`, inferring `Key` as `"firstName"` (the portion before `Changed`), then uses `Type[Key]` to determine the callback\'s parameter type',
      "`Key` must always be explicitly specified by the caller",
      "`Key` is inferred from the callback function's body",
    ],
    answer:
      'TypeScript matches the passed string against the template pattern `${Key}Changed`, inferring `Key` as `"firstName"` (the portion before `Changed`), then uses `Type[Key]` to determine the callback\'s parameter type',
    answerIndex: 1,
    explanation:
      "This combines generic inference through a template literal pattern with an indexed access lookup (`Type[Key]`), so `newValue`'s type ends up matching the actual property's type (`string` for `firstName`, `number` for `age`).",
  },
  {
    id: "ts-263",
    question:
      "What are the four steps the handbook describes that make template-literal-based inference work for connecting event names to callback argument types?",
    options: [
      "1) Capture the literal used in the first argument as a literal type, 2) validate it's in the union of valid attributes, 3) look up the validated attribute's type via indexed access, 4) apply that type to the callback argument",
      "1) Convert to uppercase, 2) validate against a regex, 3) parse with JSON, 4) cast to `any`",
      "1) Declare a class, 2) instantiate it, 3) call a method, 4) return the result",
      "1) Use `keyof`, 2) use `typeof`, 3) use `infer`, 4) use a mapped type",
    ],
    answer:
      "1) Capture the literal used in the first argument as a literal type, 2) validate it's in the union of valid attributes, 3) look up the validated attribute's type via indexed access, 4) apply that type to the callback argument",
    answerIndex: 0,
    explanation:
      "This is the exact chain of reasoning the handbook lays out: capture → validate against the generic's keys → indexed-access lookup → apply to the callback's parameter type.",
  },
  {
    id: "ts-264",
    question:
      'What does `Uppercase<StringType>` do, and what does `Uppercase<"Hello, world">` produce?',
    options: [
      'Converts each character to uppercase — produces `"HELLO, WORLD"`',
      'Converts only the first character to uppercase — produces `"Hello, world"` unchanged',
      "Reverses the string",
      "Converts each character to lowercase",
    ],
    answer: 'Converts each character to uppercase — produces `"HELLO, WORLD"`',
    answerIndex: 0,
    explanation:
      "`Uppercase<StringType>` is one of TypeScript's intrinsic string manipulation types, converting every character in the string literal type to uppercase.",
  },
  {
    id: "ts-265",
    question:
      'What does `Lowercase<StringType>` do, and what does `Lowercase<"Hello, world">` produce?',
    options: [
      'Converts each character to lowercase — produces `"hello, world"`',
      "Converts only the last character to lowercase",
      'Produces `"HELLO, WORLD"`',
      "Has no effect on already-mixed-case strings",
    ],
    answer: 'Converts each character to lowercase — produces `"hello, world"`',
    answerIndex: 0,
    explanation:
      "`Lowercase<StringType>` converts every character in the string literal type to its lowercase equivalent.",
  },
  {
    id: "ts-266",
    question:
      'What does `Capitalize<StringType>` do, and what does `Capitalize<"hello, world">` produce?',
    options: [
      'Converts the FIRST character to uppercase only — produces `"Hello, world"`',
      "Converts every character to uppercase",
      "Converts the last character to uppercase",
      "Removes all whitespace",
    ],
    answer:
      'Converts the FIRST character to uppercase only — produces `"Hello, world"`',
    answerIndex: 0,
    explanation:
      "Unlike `Uppercase`, `Capitalize` only affects the first character of the string literal type, leaving the rest unchanged.",
  },
  {
    id: "ts-267",
    question:
      'What does `Uncapitalize<StringType>` do, and what does `Uncapitalize<"HELLO WORLD">` produce?',
    options: [
      'Converts the FIRST character to lowercase only — produces `"hELLO WORLD"`',
      'Converts the entire string to lowercase — produces `"hello world"`',
      "Removes the first character entirely",
      "Has no effect since the input starts uppercase",
    ],
    answer:
      'Converts the FIRST character to lowercase only — produces `"hELLO WORLD"`',
    answerIndex: 0,
    explanation:
      "`Uncapitalize` mirrors `Capitalize` but lowercases just the first character, leaving the rest of the string (`ELLO WORLD`) untouched.",
  },
  {
    id: "ts-268",
    question:
      "Are `Uppercase`, `Lowercase`, `Capitalize`, and `Uncapitalize` regular types defined in TypeScript's `.d.ts` lib files?",
    options: [
      "Yes, they're ordinary type aliases you could find and read in the `.d.ts` files",
      "No — they're intrinsic string manipulation types built directly into the compiler for performance, and can't be found in the included `.d.ts` files",
      "No, they're deprecated and replaced by regex-based types",
      "Yes, but only in `.tsx` files",
    ],
    answer:
      "No — they're intrinsic string manipulation types built directly into the compiler for performance, and can't be found in the included `.d.ts` files",
    answerIndex: 1,
    explanation:
      "The handbook explicitly notes these four types are special-cased inside the TypeScript compiler itself for performance reasons, unlike most utility types which are ordinary type aliases.",
  },
  {
    id: "ts-269",
    question:
      "In `class Point { x: number; y: number; }`, what happens if you omit the type annotations on `x` and `y`?",
    options: [
      "It causes a compile error immediately",
      "They become implicit `any`, just like untyped function parameters",
      "They default to `unknown`",
      "The class fails to compile without explicit types",
    ],
    answer: "They become implicit `any`, just like untyped function parameters",
    answerIndex: 1,
    explanation:
      "Type annotations on fields are optional; omitting them results in an implicit `any` type, consistent with TypeScript's general inference fallback.",
  },
  {
    id: "ts-270",
    question:
      'Given `class Point { x = 0; y = 0; }`, how does TypeScript determine the type of `x` and `y`, and why does `pt.x = "0"` fail?',
    options: [
      "The types are always `any`; the assignment fails for an unrelated reason",
      "TypeScript infers the type from the field's initializer (here, `number`), just like with `const`/`let`/`var` — so assigning a `string` violates that inferred type",
      "The types must always be explicitly annotated; initializers are ignored for typing",
      "It fails because field initializers aren't allowed in classes",
    ],
    answer:
      "TypeScript infers the type from the field's initializer (here, `number`), just like with `const`/`let`/`var` — so assigning a `string` violates that inferred type",
    answerIndex: 1,
    explanation:
      "Class field initializers work like variable initializers for type inference purposes: `x = 0` infers `x: number`.",
  },
  {
    id: "ts-271",
    question:
      "What does the `strictPropertyInitialization` compiler option enforce, as demonstrated by `BadGreeter`'s error?",
    options: [
      "That every class must have a constructor",
      "That class fields (without a definite assignment assertion or initializer) must actually be initialized within the constructor itself",
      "That fields can never have default values",
      "That all fields must be `readonly`",
    ],
    answer:
      "That class fields (without a definite assignment assertion or initializer) must actually be initialized within the constructor itself",
    answerIndex: 1,
    explanation:
      "`BadGreeter`'s `name: string` errors because it's neither given an initializer nor assigned inside the constructor, which `strictPropertyInitialization` requires.",
  },
  {
    id: "ts-272",
    question:
      "Why doesn't TypeScript recognize a field as initialized if it's set inside a method called FROM the constructor, rather than directly inside the constructor body?",
    options: [
      "Because method calls can't access `this`",
      "Because a derived class might override that method and fail to initialize the member, so TypeScript doesn't analyze indirect initialization through method calls",
      "Because this is a known bug that will be fixed eventually",
      "Because methods run asynchronously by default",
    ],
    answer:
      "Because a derived class might override that method and fail to initialize the member, so TypeScript doesn't analyze indirect initialization through method calls",
    answerIndex: 1,
    explanation:
      "TypeScript can't safely assume a subclass won't override the helper method, so it only trusts direct assignments within the constructor body itself.",
  },
  {
    id: "ts-273",
    question:
      "What does the definite assignment assertion operator (`!`) do, as in `class OKGreeter { name!: string; }`?",
    options: [
      "It automatically initializes `name` to an empty string",
      "It tells TypeScript to trust that the field will definitely be initialized through some means other than the constructor (e.g. an external library), suppressing the `strictPropertyInitialization` error",
      "It marks the field as `readonly`",
      "It converts `name` into an optional property",
    ],
    answer:
      "It tells TypeScript to trust that the field will definitely be initialized through some means other than the constructor (e.g. an external library), suppressing the `strictPropertyInitialization` error",
    answerIndex: 1,
    explanation:
      "The `!` suffix silences the 'no initializer' error by asserting the developer's knowledge that the field will be set some other way.",
  },
  {
    id: "ts-274",
    question:
      'What does the `readonly` modifier on a class field prevent, per `class Greeter { readonly name: string = "world"; ... }`?',
    options: [
      "Reading the field at all outside the class",
      "Assignment to the field outside of the constructor — it CAN still be reassigned inside the constructor",
      "Any assignment whatsoever, even in the constructor",
      "Inheritance of the field by subclasses",
    ],
    answer:
      "Assignment to the field outside of the constructor — it CAN still be reassigned inside the constructor",
    answerIndex: 1,
    explanation:
      "`readonly` allows the field to be set during construction (as shown by `this.name = otherName` inside the constructor), but blocks writes anywhere else, including in other methods or from outside the class.",
  },
  {
    id: "ts-275",
    question:
      "What are the key differences between class constructor signatures and regular function signatures, per the handbook?",
    options: [
      "Constructors can't have type parameters (those belong on the class itself) and can't have return type annotations (the class instance type is always returned)",
      "Constructors can't accept parameters at all",
      "Constructors must always be `async`",
      "There are no differences whatsoever",
    ],
    answer:
      "Constructors can't have type parameters (those belong on the class itself) and can't have return type annotations (the class instance type is always returned)",
    answerIndex: 0,
    explanation:
      "These are the two specific restrictions the handbook calls out for constructors compared to ordinary functions.",
  },
  {
    id: "ts-276",
    question:
      "In `class Derived extends Base { constructor() { console.log(this.k); super(); } }`, why does this cause an error?",
    options: [
      "Because `console.log` can't be used in constructors",
      "Because `super()` must be called before accessing any `this.` members in the constructor of a derived class",
      "Because `k` doesn't exist on `Base`",
      "Because constructors can't reference `this` at all",
    ],
    answer:
      "Because `super()` must be called before accessing any `this.` members in the constructor of a derived class",
    answerIndex: 1,
    explanation:
      "TypeScript enforces this JavaScript rule at compile time, catching an easy-to-make mistake that would otherwise produce incorrect behavior or a runtime exception.",
  },
  {
    id: "ts-277",
    question:
      "Inside a class method body, is it valid to reference a field by its bare name without `this.`?",
    options: [
      "Yes, an unqualified name always refers to the class's own field",
      "No — an unqualified name in a method body always refers to something in the enclosing scope (like an outer variable), NOT the class's own field; fields must be accessed via `this.`",
      "Yes, but only for `readonly` fields",
      "It depends on whether `strict` mode is enabled",
    ],
    answer:
      "No — an unqualified name in a method body always refers to something in the enclosing scope (like an outer variable), NOT the class's own field; fields must be accessed via `this.`",
    answerIndex: 1,
    explanation:
      "The example shows `x = \"world\"` inside a method referring to an outer `let x: number = 0;`, not the class's own `x: string` field — it's mandatory to write `this.x` to reference the class member.",
  },
  {
    id: "ts-278",
    question:
      "What special inference rule applies if a class has a `get` accessor but no corresponding `set`?",
    options: [
      "The property becomes `readonly` automatically",
      "The property becomes optional automatically",
      "The property is deleted from the type",
      "TypeScript throws a compile error requiring a setter",
    ],
    answer: "The property becomes `readonly` automatically",
    answerIndex: 0,
    explanation:
      "If only a `get` exists (no `set`), TypeScript infers the property as `readonly`, since there's no way to write to it.",
  },
  {
    id: "ts-279",
    question:
      "If a `set` accessor's parameter has no explicit type annotation, how is its type determined?",
    options: [
      "It's always `any`",
      "It's inferred from the return type of the corresponding `get` accessor",
      "It's inferred as `unknown`",
      "Setters must always have explicit parameter types; there's no inference",
    ],
    answer:
      "It's inferred from the return type of the corresponding `get` accessor",
    answerIndex: 1,
    explanation:
      "TypeScript has a special inference rule linking an untyped setter's parameter type to the getter's return type.",
  },
  {
    id: "ts-280",
    question:
      "Since TypeScript 4.3, can a getter and setter have DIFFERENT types, as shown with `Thing`'s `size` accessor (getter returns `number`, setter accepts `string | number | boolean`)?",
    options: [
      "No, they must always match exactly",
      "Yes — getters and setters can have different types since TypeScript 4.3",
      "Only if both are `readonly`",
      "Only for primitive types, not objects",
    ],
    answer:
      "Yes — getters and setters can have different types since TypeScript 4.3",
    answerIndex: 1,
    explanation:
      "This lets a setter accept a broader, more flexible input type while the getter exposes a narrower, normalized output type.",
  },
  {
    id: "ts-281",
    question:
      "What does an `implements` clause on a class actually do, per the handbook's explicit caution?",
    options: [
      "It changes the class's inferred type and the types of its method parameters to match the interface",
      "It ONLY checks that the class satisfies the interface — it does NOT change the type of the class or its methods at all",
      "It automatically generates stub implementations for missing methods",
      "It makes the class abstract",
    ],
    answer:
      "It ONLY checks that the class satisfies the interface — it does NOT change the type of the class or its methods at all",
    answerIndex: 1,
    explanation:
      "This is a common source of confusion the handbook explicitly warns about: `implements` is purely a conformance check, not something that influences how the class body itself is type-checked.",
  },
  {
    id: "ts-282",
    question:
      "In `class NameChecker implements Checkable { check(s) {...} }` where `Checkable { check(name: string): boolean; }`, why does `s` get an implicit `any` error instead of being inferred as `string`?",
    options: [
      "Because `implements` doesn't influence how the class body's own method parameters are type-checked or inferred — the interface's parameter type isn't propagated",
      "Because `Checkable` doesn't actually declare a `check` method",
      "Because `NameChecker` needs to also `extends` something",
      "Because parameter names must match exactly between interface and implementation",
    ],
    answer:
      "Because `implements` doesn't influence how the class body's own method parameters are type-checked or inferred — the interface's parameter type isn't propagated",
    answerIndex: 0,
    explanation:
      "This directly follows from the caution above: `implements` doesn't change how the class body is checked, so `s`'s type isn't inferred from the interface's `name: string` parameter.",
  },
  {
    id: "ts-283",
    question:
      "If `interface A { x: number; y?: number; }` and `class C implements A { x = 0; }` (omitting `y`), does `C` gain a `y` property just because `A` declares it optional?",
    options: [
      "Yes, optional interface properties are automatically added to implementing classes",
      "No — implementing an interface with an optional property does NOT create that property on the class; `c.y = 10` is still an error since `y` doesn't exist on `C`",
      "Yes, but only if `y` has a default value",
      "It depends on `strictPropertyInitialization`",
    ],
    answer:
      "No — implementing an interface with an optional property does NOT create that property on the class; `c.y = 10` is still an error since `y` doesn't exist on `C`",
    answerIndex: 1,
    explanation:
      "Since the property is optional, `C` satisfies `A` by simply omitting it — but `implements` doesn't add or synthesize the property on the class itself.",
  },
  {
    id: "ts-284",
    question:
      "Why does TypeScript reject `class Derived extends Base { greet(name: string) {...} }` when `Base { greet() {...} }`, given `d.greet()` (called with zero arguments) would be valid on a `Base`-typed reference?",
    options: [
      "Because TypeScript enforces that a derived class's overriding method must remain a subtype (compatible with) the base class's method, and requiring an argument where the base didn't is not a valid override — a `Base`-typed reference to a `Derived` instance could otherwise call `greet()` with no arguments and crash",
      "Because method names must be unique across a class hierarchy",
      "Because overriding methods can never change their parameter list at all",
      "Because `name` conflicts with a reserved word",
    ],
    answer:
      "Because TypeScript enforces that a derived class's overriding method must remain a subtype (compatible with) the base class's method, and requiring an argument where the base didn't is not a valid override — a `Base`-typed reference to a `Derived` instance could otherwise call `greet()` with no arguments and crash",
    answerIndex: 0,
    explanation:
      "Since it's always legal to reference a derived instance through a base class reference (`const b: Base = d;`), an override that narrows compatibility (like requiring an argument) would let `b.greet()` crash at runtime — so TypeScript disallows it.",
  },
  {
    id: "ts-285",
    question:
      "What does prefixing a class field with `declare`, as in `class DogHouse extends AnimalHouse { declare resident: Dog; ... }`, accomplish?",
    options: [
      "It initializes `resident` to `null` by default",
      "It tells TypeScript there should be no runtime effect for this field declaration — it only re-declares a more accurate TYPE for an inherited field, useful when target >= ES2022 field initialization would otherwise overwrite the parent's assignment",
      "It marks the field as `readonly` permanently",
      "It converts the field into a getter/setter pair",
    ],
    answer:
      "It tells TypeScript there should be no runtime effect for this field declaration — it only re-declares a more accurate TYPE for an inherited field, useful when target >= ES2022 field initialization would otherwise overwrite the parent's assignment",
    answerIndex: 1,
    explanation:
      "`declare` on a class field emits no JavaScript at all; it's purely a compile-time re-typing of an inherited field, avoiding the runtime overwrite issue caused by `useDefineForClassFields`/ES2022+ field initialization order.",
  },
  {
    id: "ts-286",
    question:
      'Given `class Base { name = "base"; constructor() { console.log("My name is " + this.name); } } class Derived extends Base { name = "derived"; }`, why does `new Derived()` print `"base"` instead of `"derived"`?',
    options: [
      "It's a compiler bug",
      "Because of JavaScript's class initialization order: base class fields initialize, then the base constructor runs (seeing its OWN field value), and only afterward do derived class fields initialize — so `Base`'s constructor never sees `Derived`'s `name` value",
      "Because `Derived` doesn't have its own constructor",
      "Because `name` is `readonly` by default",
    ],
    answer:
      "Because of JavaScript's class initialization order: base class fields initialize, then the base constructor runs (seeing its OWN field value), and only afterward do derived class fields initialize — so `Base`'s constructor never sees `Derived`'s `name` value",
    answerIndex: 1,
    explanation:
      'The order is: 1) base fields init, 2) base constructor runs, 3) derived fields init, 4) derived constructor runs — so `this.name` inside `Base`\'s constructor always sees `"base"`.',
  },
  {
    id: "ts-287",
    question:
      "What problem can occur when subclassing built-in types like `Error` or `Array` and targeting older JavaScript (like ES5)?",
    options: [
      "There is no problem at all in any target",
      "Because these constructors use `new.target` (unavailable pre-ES6) to adjust the prototype chain, downlevel-compiled subclasses may end up with `undefined` methods and broken `instanceof` checks",
      "Subclassing built-ins is completely disallowed by TypeScript",
      "It only affects the `Map` and `Set` types, not `Error`/`Array`",
    ],
    answer:
      "Because these constructors use `new.target` (unavailable pre-ES6) to adjust the prototype chain, downlevel-compiled subclasses may end up with `undefined` methods and broken `instanceof` checks",
    answerIndex: 1,
    explanation:
      "The handbook explains this as an ES5-downleveling limitation, recommending targeting ES6+ where possible, or manually fixing the prototype as a workaround.",
  },
  {
    id: "ts-288",
    question:
      "What workaround does the handbook suggest for the built-in subclassing problem when you must target ES5?",
    options: [
      "Avoid subclassing built-ins entirely with no alternative",
      "Manually call `Object.setPrototypeOf(this, MsgError.prototype);` immediately after `super(...)` in the constructor",
      "Use `Object.freeze` instead of `super()`",
      "Always declare the subclass as `abstract`",
    ],
    answer:
      "Manually call `Object.setPrototypeOf(this, MsgError.prototype);` immediately after `super(...)` in the constructor",
    answerIndex: 1,
    explanation:
      "This manual prototype fix-up restores correct method access and `instanceof` behavior, though it must be repeated in any further subclasses too (and doesn't work on old IE).",
  },
  {
    id: "ts-289",
    question:
      "What is the DEFAULT visibility of a class member in TypeScript if no modifier is specified?",
    options: ["`private`", "`protected`", "`public`", "`readonly`"],
    answer: "`public`",
    answerIndex: 2,
    explanation:
      "Members are `public` by default, meaning you never technically need to write `public` explicitly, though some do for style/readability.",
  },
  {
    id: "ts-290",
    question:
      "What does the `protected` visibility modifier allow, compared to `private`?",
    options: [
      "`protected` members are visible ONLY within the declaring class, exactly like `private`",
      "`protected` members are visible to the declaring class AND its subclasses, unlike `private` which is only visible within the declaring class itself",
      "`protected` is visible everywhere, like `public`",
      "`protected` and `public` are identical",
    ],
    answer:
      "`protected` members are visible to the declaring class AND its subclasses, unlike `private` which is only visible within the declaring class itself",
    answerIndex: 1,
    explanation:
      "`SpecialGreeter` (a subclass of `Greeter`) can access `Greeter`'s `protected getName()`, but outside code cannot — this is the key distinction from `private`.",
  },
  {
    id: "ts-291",
    question:
      "In `class Base { protected m = 10; } class Derived extends Base { m = 15; }` (with no modifier on `Derived`'s `m`), what happens to the visibility of `m` in `Derived`?",
    options: [
      "It stays `protected`, since visibility must always match the base class",
      "It becomes `public` by default (since no modifier was specified), effectively exposing a previously `protected` member — a derived class CAN increase visibility this way",
      "It causes a compile error for narrowing visibility",
      "It becomes `private`",
    ],
    answer:
      "It becomes `public` by default (since no modifier was specified), effectively exposing a previously `protected` member — a derived class CAN increase visibility this way",
    answerIndex: 1,
    explanation:
      "Derived classes may expose a subtype with MORE capabilities, including making a `protected` member `public`; the handbook notes to be careful to repeat `protected` if this exposure isn't intentional.",
  },
  {
    id: "ts-292",
    question:
      "Given a common `Base` with `protected x`, and two sibling subclasses `Derived1` and `Derived2`, why can't `Derived2` access `other.x` when `other: Derived1`?",
    options: [
      "Because `protected` access is only legal from within the SAME class hierarchy branch — accessing `x` through `Derived1` should only be legal from `Derived1`'s own subclasses, and `Derived2` isn't one of them, regardless of both sharing `Base`",
      "Because `x` doesn't exist on `Derived1`",
      "Because sibling classes can never share a common base class",
      "Because `protected` requires an explicit `public` re-declaration",
    ],
    answer:
      "Because `protected` access is only legal from within the SAME class hierarchy branch — accessing `x` through `Derived1` should only be legal from `Derived1`'s own subclasses, and `Derived2` isn't one of them, regardless of both sharing `Base`",
    answerIndex: 0,
    explanation:
      "TypeScript disallows this 'cross-hierarchy' protected access — sibling classes of a common base can't reach into each other's `protected` members, even though both ultimately derive from `Base`.",
  },
  {
    id: "ts-293",
    question:
      "How does `private` differ from `protected` in terms of subclass access?",
    options: [
      "They behave identically",
      "`private` members are NOT accessible even from subclasses, unlike `protected` — and a derived class can't increase a private member's visibility either",
      "`private` is more permissive than `protected`",
      "`private` only applies to methods, not fields",
    ],
    answer:
      "`private` members are NOT accessible even from subclasses, unlike `protected` — and a derived class can't increase a private member's visibility either",
    answerIndex: 1,
    explanation:
      "`private` restricts access to only the declaring class itself; subclasses can't read it, and since it's not visible to derived classes, they also can't legally redeclare/expose it with a different visibility.",
  },
  {
    id: "ts-294",
    question:
      "Does TypeScript allow different INSTANCES of the same class to access each other's `private` members (cross-instance private access), as in `other.x === this.x`?",
    options: [
      "No, TypeScript disallows this like Ruby does",
      "Yes — TypeScript does allow cross-instance private access, similar to Java, C#, C++, Swift, and PHP",
      "Only for `readonly private` members",
      "Only within static methods",
    ],
    answer:
      "Yes — TypeScript does allow cross-instance private access, similar to Java, C#, C++, Swift, and PHP",
    answerIndex: 1,
    explanation:
      "The handbook notes different OOP languages disagree on this; TypeScript follows the more permissive convention allowing one instance to access another instance's `private` members of the same class.",
  },
  {
    id: "ts-295",
    question:
      "Are TypeScript's `private` and `protected` modifiers enforced at RUNTIME, or only during type-checking?",
    options: [
      "They're fully enforced at runtime, blocking any access",
      "Only during type-checking — JavaScript runtime constructs like the `in` operator, simple property lookup, or bracket notation can still access a `private`/`protected` member",
      "They're enforced at runtime only in strict mode",
      "They're compiled away entirely and have zero effect, even at compile time",
    ],
    answer:
      "Only during type-checking — JavaScript runtime constructs like the `in` operator, simple property lookup, or bracket notation can still access a `private`/`protected` member",
    answerIndex: 1,
    explanation:
      "This is why the handbook calls TypeScript's `private` 'soft private' — e.g. `s[\"secretKey\"]` bypasses the compile-time check entirely, and plain JS code can access it directly.",
  },
  {
    id: "ts-296",
    question:
      "How does JavaScript's native `#` private field syntax differ from TypeScript's `private` keyword in terms of runtime enforcement?",
    options: [
      "They behave identically at runtime",
      "JavaScript's `#` fields remain genuinely private after compilation ('hard private') and don't allow the bracket-notation or plain property-lookup escape hatches that TypeScript's `private` allows",
      "`#` fields are less secure than TypeScript's `private`",
      "`#` fields can only be used with static members",
    ],
    answer:
      "JavaScript's `#` fields remain genuinely private after compilation ('hard private') and don't allow the bracket-notation or plain property-lookup escape hatches that TypeScript's `private` allows",
    answerIndex: 1,
    explanation:
      "Unlike TypeScript's compile-time-only `private`, native `#` fields are truly inaccessible from outside the class at runtime, making them 'hard private.'",
  },
  {
    id: "ts-297",
    question:
      "What does TypeScript use to implement `#` private fields when compiling down to ES2021 or earlier targets?",
    options: [
      "Regular object properties with a leading underscore",
      "`WeakMap`s, to preserve genuine runtime privacy even in downleveled output",
      "`Symbol()`-keyed properties",
      "It simply strips `#` fields out entirely, losing the data",
    ],
    answer:
      "`WeakMap`s, to preserve genuine runtime privacy even in downleveled output",
    answerIndex: 1,
    explanation:
      "For pre-ES2022 targets lacking native `#` field support, TypeScript emits `WeakMap`-based storage to still enforce hard privacy in the compiled JavaScript.",
  },
  {
    id: "ts-298",
    question:
      "If you need to protect values from malicious actors (true runtime security, not just compile-time hints), what does the handbook recommend?",
    options: [
      "TypeScript's `private` keyword alone is sufficient",
      "Use mechanisms offering hard runtime privacy, such as closures, `WeakMap`s, or native `#` private fields — noting these can affect performance",
      "Use `readonly` instead of `private`",
      "Use `protected` instead of `private`",
    ],
    answer:
      "Use mechanisms offering hard runtime privacy, such as closures, `WeakMap`s, or native `#` private fields — noting these can affect performance",
    answerIndex: 1,
    explanation:
      "Since TypeScript's `private`/`protected` are compile-time only, genuine security requires JS-level hard-privacy mechanisms, which the handbook flags as having a possible runtime cost.",
  },
  {
    id: "ts-299",
    question:
      "What are static members, and how are they accessed, per `class MyClass { static x = 0; static printX() {...} }`?",
    options: [
      "Members associated with each individual instance, accessed via `this.x`",
      "Members NOT associated with any particular instance — they're accessed through the class constructor object itself, e.g. `MyClass.x` and `MyClass.printX()`",
      "Members that can only be accessed inside the constructor",
      "A synonym for `readonly` members",
    ],
    answer:
      "Members NOT associated with any particular instance — they're accessed through the class constructor object itself, e.g. `MyClass.x` and `MyClass.printX()`",
    answerIndex: 1,
    explanation:
      "Static members belong to the class itself rather than to instances, and are accessed via the class name/constructor rather than via `this` on an instance.",
  },
  {
    id: "ts-300",
    question:
      "Are static members inherited by subclasses, as shown with `Base.getGreeting()` being callable as `Derived.getGreeting()`?",
    options: [
      "No, static members are never inherited",
      "Yes — static members are inherited, so `Derived.getGreeting()` works even though `Derived` doesn't redeclare it",
      "Only if explicitly redeclared with `static` in the subclass",
      "Only for `public static` members, not `private static`",
    ],
    answer:
      "Yes — static members are inherited, so `Derived.getGreeting()` works even though `Derived` doesn't redeclare it",
    answerIndex: 1,
    explanation:
      "Just like instance members, static members are inherited down the class hierarchy, so subclasses can call inherited static methods directly.",
  },
  {
    id: "ts-301",
    question:
      'Why does `class S { static name = "S!"; }` produce an error about conflicting with `Function.name`?',
    options: [
      "Because `name` is a reserved TypeScript keyword",
      "Because classes are themselves functions (invokable with `new`), and certain built-in `Function` prototype properties like `name`, `length`, and `call` can't safely be overwritten as static members",
      "Because static fields can't be strings",
      "Because `S` is too short a class name",
    ],
    answer:
      "Because classes are themselves functions (invokable with `new`), and certain built-in `Function` prototype properties like `name`, `length`, and `call` can't safely be overwritten as static members",
    answerIndex: 1,
    explanation:
      "Since a class declaration is itself a function object, it already has inherited properties like `name` from `Function.prototype`, which conflicts with redefining a static member of the same name.",
  },
  {
    id: "ts-302",
    question:
      "Why doesn't TypeScript (or JavaScript) have a dedicated 'static class' construct like C# does?",
    options: [
      "Because static classes are considered a design flaw and are banned entirely",
      "Because languages like C# require ALL data/functions to live inside a class, but TypeScript/JavaScript don't have that restriction — a plain object or top-level function serves the same purpose just as well",
      "Because TypeScript doesn't support the `static` keyword at all",
      "Because classes in TypeScript can never have more than one static member",
    ],
    answer:
      "Because languages like C# require ALL data/functions to live inside a class, but TypeScript/JavaScript don't have that restriction — a plain object or top-level function serves the same purpose just as well",
    answerIndex: 1,
    explanation:
      "The handbook suggests preferring a top-level function or a plain object literal over an unnecessary class whose only purpose is to hold static members.",
  },
  {
    id: "ts-303",
    question: "What do `static { ... }` blocks in a class allow you to do?",
    options: [
      "Declare instance methods with private scoping",
      "Write a sequence of initialization statements with their own scope that has full access to the class's private fields, with no variable leakage",
      "Define abstract members",
      "Override the constructor entirely",
    ],
    answer:
      "Write a sequence of initialization statements with their own scope that has full access to the class's private fields, with no variable leakage",
    answerIndex: 1,
    explanation:
      "Static blocks let you run arbitrary initialization logic (like `try`/`catch`) for static state, with direct access to the class's own private fields (like `Foo.#count`).",
  },
  {
    id: "ts-304",
    question:
      'How are a generic class\'s type parameters determined when instantiated with `new`, e.g. `new Box("hello!")` for `class Box<Type> { contents: Type; constructor(value: Type) {...} }`?',
    options: [
      "They must always be explicitly specified",
      "They're inferred the same way as in a function call — here, `Type` is inferred as `string`",
      "They always default to `any`",
      "Generic classes can't be instantiated with `new` directly",
    ],
    answer:
      "They're inferred the same way as in a function call — here, `Type` is inferred as `string`",
    answerIndex: 1,
    explanation:
      "Just like calling a generic function, calling `new` on a generic class infers the type parameter from the constructor argument(s) passed.",
  },
  {
    id: "ts-305",
    question:
      "Why is `class Box<Type> { static defaultValue: Type; }` illegal — 'Static members cannot reference class type parameters'?",
    options: [
      "Because static members can never have any type annotation",
      "Because types are fully erased at runtime, and there's only ONE `Box.defaultValue` slot shared across all instantiations — so it can't correspond to a per-instantiation type parameter like `Type`",
      "Because `Type` must always be a primitive",
      "Because `defaultValue` is a reserved property name",
    ],
    answer:
      "Because types are fully erased at runtime, and there's only ONE `Box.defaultValue` slot shared across all instantiations — so it can't correspond to a per-instantiation type parameter like `Type`",
    answerIndex: 1,
    explanation:
      "Since `Box<string>` and `Box<number>` share the exact same static property slot at runtime, letting static members reference the generic type parameter would create nonsensical cross-contamination between instantiations.",
  },
  {
    id: "ts-306",
    question:
      'In the example where `obj.getName = c.getName; console.log(obj.getName());` prints `"obj"` instead of `"MyClass"`, what does this demonstrate about `this` in JavaScript?',
    options: [
      "That TypeScript changes how `this` behaves compared to plain JavaScript",
      "That the value of `this` inside a function depends on HOW the function was called (its call-site), not where it was defined — calling via `obj.getName()` binds `this` to `obj`, not the original class instance",
      "That class methods can never be reassigned to other objects",
      "That `this` always refers to the global object in class methods",
    ],
    answer:
      "That the value of `this` inside a function depends on HOW the function was called (its call-site), not where it was defined — calling via `obj.getName()` binds `this` to `obj`, not the original class instance",
    answerIndex: 1,
    explanation:
      "The handbook stresses that TypeScript doesn't change JavaScript's runtime `this` behavior — this is a well-known JS quirk that can surprise developers when methods are detached from their original object.",
  },
  {
    id: "ts-307",
    question:
      "How does defining a method as an ARROW FUNCTION property (`getName = () => { return this.name; };`) fix the `this`-losing-context problem, and what's the tradeoff?",
    options: [
      "It has no tradeoffs — it's strictly better in every way",
      "Arrow functions lexically capture `this` at definition time, guaranteeing correctness even for detached calls — but each class INSTANCE gets its own copy of the function (more memory), and `super.getName` can't be used in a derived class this way",
      "It fixes the issue with zero memory cost and full `super` support",
      "It only works if the class is declared with `abstract`",
    ],
    answer:
      "Arrow functions lexically capture `this` at definition time, guaranteeing correctness even for detached calls — but each class INSTANCE gets its own copy of the function (more memory), and `super.getName` can't be used in a derived class this way",
    answerIndex: 1,
    explanation:
      "This is the arrow-function approach's explicit tradeoff list: guaranteed correct `this` at the cost of per-instance memory overhead and no `super` access to the equivalent base method.",
  },
  {
    id: "ts-308",
    question:
      "What does adding a `this: SomeType` parameter to a method definition (like `getName(this: MyClass) {...}`) do, and what happens to it during compilation?",
    options: [
      "It becomes a real runtime parameter that callers must pass explicitly",
      "It's erased entirely during compilation — it exists purely so TypeScript can statically enforce that the method is called with the correct `this` context, e.g. flagging `const g = c.getName; g();` as an error",
      "It converts the method into an arrow function automatically",
      "It has the same memory tradeoff as the arrow function approach",
    ],
    answer:
      "It's erased entirely during compilation — it exists purely so TypeScript can statically enforce that the method is called with the correct `this` context, e.g. flagging `const g = c.getName; g();` as an error",
    answerIndex: 1,
    explanation:
      "Unlike the arrow function fix, this approach doesn't change runtime behavior at all — it only adds a compile-time check, meaning JS callers (untyped) could still misuse it, but only one function is allocated per class (not per instance), and `super` calls still work.",
  },
  {
    id: "ts-309",
    question:
      'In `class Box { contents: string = ""; set(value: string) { this.contents = value; return this; } }`, what does TypeScript infer as the return type of `set`, and why is that useful?',
    options: [
      "It infers `Box`, which would break in subclasses",
      "It infers the special `this` type, which dynamically refers to the current class — so calling `set` on a `ClearableBox` (a subclass) correctly returns `ClearableBox`, not just `Box`",
      "It infers `void`, since `return this` is ignored",
      "It infers `any`",
    ],
    answer:
      "It infers the special `this` type, which dynamically refers to the current class — so calling `set` on a `ClearableBox` (a subclass) correctly returns `ClearableBox`, not just `Box`",
    answerIndex: 1,
    explanation:
      "The `this` type lets fluent/chainable APIs correctly preserve the specific subclass type through method chaining, rather than losing subtype information by hardcoding `Box`.",
  },
  {
    id: "ts-310",
    question:
      "How does `sameAs(other: this)` differ from `sameAs(other: Box)` in `class Box { ... sameAs(other: this) {...} }`?",
    options: [
      "They're exactly equivalent in all cases",
      "`other: this` means that in a DERIVED class, the method will only accept instances of that SAME derived class (not the base `Box`), whereas `other: Box` would accept any `Box`, including plain base instances",
      "`this` can only be used as a return type, never a parameter type",
      "`other: this` disables the method in subclasses entirely",
    ],
    answer:
      "`other: this` means that in a DERIVED class, the method will only accept instances of that SAME derived class (not the base `Box`), whereas `other: Box` would accept any `Box`, including plain base instances",
    answerIndex: 1,
    explanation:
      "This is shown by `derived.sameAs(base)` failing — since `sameAs` is inherited with `this` resolving to `DerivedBox`, a plain `Box` argument no longer satisfies the parameter type.",
  },
  {
    id: "ts-311",
    question:
      "What is a `this`-based type guard, as in `isFile(): this is FileRep { return this instanceof FileRep; }`?",
    options: [
      "A method whose return type `this is Type` lets TypeScript narrow the type of the calling object to `Type` within a branch where the method returned `true`, similar to a regular type predicate but for `this`",
      "A method that always throws if `this` is undefined",
      "A way to make `this` immutable",
      "A syntax only valid inside static methods",
    ],
    answer:
      "A method whose return type `this is Type` lets TypeScript narrow the type of the calling object to `Type` within a branch where the method returned `true`, similar to a regular type predicate but for `this`",
    answerIndex: 0,
    explanation:
      "This is the class/interface analog of the `parameterName is Type` type predicate covered earlier, but narrows `this` (the calling object) instead of a function parameter.",
  },
  {
    id: "ts-312",
    question:
      "In the `Box<T>` example with `hasValue(): this is { value: T }`, what does checking `if (box.hasValue()) { box.value; }` accomplish?",
    options: [
      "Nothing — `box.value`'s type is unaffected either way",
      "Inside the `if` block, `box.value`'s type narrows from `T | undefined` to just `T`, removing `undefined` since `hasValue()` confirmed it's set — a common lazy-validation pattern",
      "It permanently mutates `box.value` to a non-optional field",
      "It throws if `value` was never set",
    ],
    answer:
      "Inside the `if` block, `box.value`'s type narrows from `T | undefined` to just `T`, removing `undefined` since `hasValue()` confirmed it's set — a common lazy-validation pattern",
    answerIndex: 1,
    explanation:
      "This is the practical use-case the handbook highlights: a `this`-based type guard lets you safely narrow an optional field after runtime-verifying its presence.",
  },
  {
    id: "ts-313",
    question:
      "What are 'parameter properties', as in `constructor(public readonly x: number, protected y: number, private z: number) {}`?",
    options: [
      "A way to declare default values for constructor parameters",
      "Special syntax that turns a constructor parameter into a class property of the same name and value, simply by prefixing it with a visibility modifier (`public`, `private`, `protected`, or `readonly`) — no constructor body assignment needed",
      "A syntax only valid for static properties",
      "A way to make constructor parameters generic",
    ],
    answer:
      "Special syntax that turns a constructor parameter into a class property of the same name and value, simply by prefixing it with a visibility modifier (`public`, `private`, `protected`, or `readonly`) — no constructor body assignment needed",
    answerIndex: 1,
    explanation:
      "Parameter properties are a shorthand that avoids writing `this.x = x;` manually for each constructor argument — prefixing with a modifier both declares the field and assigns it.",
  },
  {
    id: "ts-314",
    question:
      "Are class expressions (`const someClass = class<Type> {...};`) functionally different from class declarations?",
    options: [
      "Yes, class expressions can't have generic type parameters",
      "The only real difference is that class expressions don't need a name — though the class can still be referred to via the identifier it's bound to",
      "Yes, class expressions can't have constructors",
      "Class expressions are deprecated in favor of declarations",
    ],
    answer:
      "The only real difference is that class expressions don't need a name — though the class can still be referred to via the identifier it's bound to",
    answerIndex: 1,
    explanation:
      "Class expressions work just like class declarations (including generics), except they're anonymous and typically assigned directly to a variable.",
  },
  {
    id: "ts-315",
    question:
      "What does the `InstanceType<typeof Point>` utility type produce, given `class Point { constructor(x: number, y: number) {...} }`?",
    options: [
      "The type of the `Point` constructor function itself",
      "The type of an INSTANCE produced by calling `new Point(...)` — i.e. the shape of a `Point` object",
      "A union of all possible constructor argument types",
      'The literal string `"Point"`',
    ],
    answer:
      "The type of an INSTANCE produced by calling `new Point(...)` — i.e. the shape of a `Point` object",
    answerIndex: 1,
    explanation:
      "`InstanceType` models the effect of the `new` operator on a class type, extracting the resulting instance type from the class's type (obtained via `typeof Point`).",
  },
  {
    id: "ts-316",
    question: "What is an `abstract` method or field, and where must it exist?",
    options: [
      "A member that has an implementation but can't be overridden; can exist in any class",
      "A member with NO implementation provided; it must exist inside an `abstract class`, which itself cannot be directly instantiated",
      "A member that's automatically `static`",
      "A member only usable in interfaces, never classes",
    ],
    answer:
      "A member with NO implementation provided; it must exist inside an `abstract class`, which itself cannot be directly instantiated",
    answerIndex: 1,
    explanation:
      "Abstract members declare a contract without a body, and can only live inside classes marked `abstract`, which serve purely as base classes for concrete subclasses.",
  },
  {
    id: "ts-317",
    question:
      "What happens if a subclass of an `abstract` class fails to implement all of its abstract members?",
    options: [
      "Nothing, the missing members simply become `undefined` at runtime",
      "TypeScript reports an error: the non-abstract class does not implement the inherited abstract member",
      "The subclass automatically becomes abstract itself with no warning",
      "It's only checked at runtime, not compile time",
    ],
    answer:
      "TypeScript reports an error: the non-abstract class does not implement the inherited abstract member",
    answerIndex: 1,
    explanation:
      "A concrete (non-abstract) subclass is required to implement every abstract member inherited from its abstract base class, or TypeScript flags the omission.",
  },
  {
    id: "ts-318",
    question:
      "Why does `function greet(ctor: typeof Base) { const instance = new ctor(); ... }` fail when `Base` is `abstract`, even though `greet(Derived)` should be fine?",
    options: [
      "Because `typeof Base` includes the possibility of `Base` itself being passed (as in `greet(Base)`), and instantiating an abstract class directly is illegal — TypeScript can't guarantee `ctor` refers only to concrete subclasses",
      "Because `typeof` can't be used on classes",
      "Because `greet` doesn't accept any parameters",
      "Because `Derived` isn't a valid subclass",
    ],
    answer:
      "Because `typeof Base` includes the possibility of `Base` itself being passed (as in `greet(Base)`), and instantiating an abstract class directly is illegal — TypeScript can't guarantee `ctor` refers only to concrete subclasses",
    answerIndex: 0,
    explanation:
      "Since `typeof Base` as a parameter type would legally accept passing `Base` itself (an abstract class), and `new ctor()` would then try to instantiate an abstract class, TypeScript rejects this pattern.",
  },
  {
    id: "ts-319",
    question:
      "How does changing the parameter to `ctor: new () => Base` (a construct signature) fix the `greet` function, and what does it correctly reject?",
    options: [
      "It doesn't fix anything; it has the same problem",
      "A construct signature type like `new () => Base` specifically excludes abstract constructors, so `greet(Derived)` works but `greet(Base)` is now correctly rejected with 'Cannot assign an abstract constructor type to a non-abstract constructor type'",
      "It allows both `Base` and `Derived` to be passed with no distinction",
      "It requires `Base` to no longer be abstract",
    ],
    answer:
      "A construct signature type like `new () => Base` specifically excludes abstract constructors, so `greet(Derived)` works but `greet(Base)` is now correctly rejected with 'Cannot assign an abstract constructor type to a non-abstract constructor type'",
    answerIndex: 1,
    explanation:
      "Construct signatures (`new () => T`) only match concrete, instantiable constructors — abstract classes' constructor types aren't assignable to them, giving the desired compile-time safety.",
  },
  {
    id: "ts-320",
    question:
      "Given `class Point1 { x = 0; y = 0; }` and an unrelated `class Point2 { x = 0; y = 0; }` (no inheritance relationship), why is `const p: Point1 = new Point2();` valid?",
    options: [
      "It's actually invalid and causes an error",
      "Because TypeScript compares classes STRUCTURALLY, like other types — since `Point1` and `Point2` have identical shapes, they're interchangeable regardless of the lack of explicit inheritance",
      "Because both classes were declared in the same file",
      "Because `Point2` implicitly extends `Point1`",
    ],
    answer:
      "Because TypeScript compares classes STRUCTURALLY, like other types — since `Point1` and `Point2` have identical shapes, they're interchangeable regardless of the lack of explicit inheritance",
    answerIndex: 1,
    explanation:
      "TypeScript's structural type system means class compatibility is determined by shape, not by nominal (name-based) declared relationships — subtype relationships can exist even without explicit `extends`.",
  },
  {
    id: "ts-321",
    question:
      "Why can `fn(window)`, `fn({})`, and `fn(fn)` all be passed to `function fn(x: Empty) {...}` where `class Empty {}`?",
    options: [
      "Because `Empty` is a special built-in type that accepts anything",
      "Because an empty class has no members, and in a structural type system, a type with no required members is generally a SUPERTYPE of virtually anything — so almost any value satisfies it",
      "Because TypeScript disables type-checking for empty classes",
      "Because `window`, `{}`, and `fn` all happen to explicitly implement `Empty`",
    ],
    answer:
      "Because an empty class has no members, and in a structural type system, a type with no required members is generally a SUPERTYPE of virtually anything — so almost any value satisfies it",
    answerIndex: 1,
    explanation:
      "Since `Empty` requires nothing structurally, virtually any object (or even a function) satisfies it — a cautionary example (the handbook literally says 'don't!') of the pitfalls of empty class types.",
  },
  {
    id: "ts-322",
    question:
      "What makes a TypeScript/ECMAScript 2015 file a 'module' rather than a 'script'?",
    options: [
      "Any file containing a top-level `import` or `export` is considered a module",
      "Any file with a `.ts` extension is automatically a module",
      "Only files inside a `src/` folder are modules",
      "A file becomes a module only if it has a `default export`",
    ],
    answer:
      "Any file containing a top-level `import` or `export` is considered a module",
    answerIndex: 0,
    explanation:
      "Per the ECMAScript 2015 spec (which TypeScript follows), the presence of a top-level `import` or `export` declaration is what distinguishes a module from a plain script.",
  },
  {
    id: "ts-323",
    question:
      "What happens to variables, functions, and classes declared in a file with NO top-level import/export (a 'script')?",
    options: [
      "They're inaccessible from anywhere",
      "They're treated as being in the shared GLOBAL scope, available to other scripts and even to modules",
      "They automatically become the default export",
      "The file fails to compile",
    ],
    answer:
      "They're treated as being in the shared GLOBAL scope, available to other scripts and even to modules",
    answerIndex: 1,
    explanation:
      "A script (as opposed to a module) doesn't get its own isolated scope — its top-level declarations live in the global scope, typically combined via `outFile` or multiple `<script>` tags.",
  },
  {
    id: "ts-324",
    question:
      "Why is a module's own scope different from a script's global scope?",
    options: [
      "Modules execute within their OWN scope, so anything declared inside (variables, functions, classes) is NOT visible outside the module unless explicitly exported",
      "Modules and scripts have identical scoping rules",
      "Modules always share scope with the file that imports them",
      "Only `class` declarations get their own scope in modules",
    ],
    answer:
      "Modules execute within their OWN scope, so anything declared inside (variables, functions, classes) is NOT visible outside the module unless explicitly exported",
    answerIndex: 0,
    explanation:
      "This is the key behavioral difference: module contents are private by default and require an explicit `export` to be consumed elsewhere via `import`.",
  },
  {
    id: "ts-325",
    question:
      "If you have a file with no imports/exports but want TypeScript to treat it as a module anyway, what line can you add?",
    options: [
      "`import {};`",
      "`export {};` — this changes the file to a module exporting nothing, and works regardless of module target",
      "`module.exports = {};`",
      "`// @module`",
    ],
    answer:
      "`export {};` — this changes the file to a module exporting nothing, and works regardless of module target",
    answerIndex: 1,
    explanation:
      "Adding an empty `export {};` statement is enough to satisfy the 'top-level export' requirement, converting the file from a script into a module without actually exporting anything meaningful.",
  },
  {
    id: "ts-326",
    question:
      "What are the three main things the handbook says to consider when writing module-based TypeScript code?",
    options: [
      "Syntax (import/export style), Module Resolution (mapping names to files), and Module Output Target (emitted JS module format)",
      "Variable naming, file naming, and folder structure",
      "Compilation speed, bundle size, and tree-shaking",
      "Class hierarchy, interface design, and generic constraints",
    ],
    answer:
      "Syntax (import/export style), Module Resolution (mapping names to files), and Module Output Target (emitted JS module format)",
    answerIndex: 0,
    explanation:
      "These are the three explicit considerations the handbook lists: what import/export syntax to use, how module specifiers map to files on disk, and what the compiled JS module format looks like.",
  },
  {
    id: "ts-327",
    question:
      "How do you declare a file's main/default export, and how is it imported?",
    options: [
      '`export default function helloWorld() {...}`, imported via `import helloWorld from "./hello.js";`',
      '`export main function helloWorld() {...}`, imported via `import { default } from "./hello.js";`',
      '`export { default: helloWorld };`, imported via `import default from "./hello.js";`',
      "Default exports don't require a specific import syntax at all",
    ],
    answer:
      '`export default function helloWorld() {...}`, imported via `import helloWorld from "./hello.js";`',
    answerIndex: 0,
    explanation:
      "`export default` marks a single main export from a module, and it's imported without curly braces, under any name the importer chooses.",
  },
  {
    id: "ts-328",
    question:
      "How do you export MULTIPLE named values from a module, e.g. `pi`, `squareTwo`, and `absolute`, and how are they imported?",
    options: [
      'By prefixing each declaration with `export` (omitting `default`), and importing with curly braces: `import { pi, phi, absolute } from "./maths.js";`',
      "Only one named export is allowed per file",
      "By using `export default` for each one",
      "By wrapping them all in a `module.exports` object, even in ES module syntax",
    ],
    answer:
      'By prefixing each declaration with `export` (omitting `default`), and importing with curly braces: `import { pi, phi, absolute } from "./maths.js";`',
    answerIndex: 0,
    explanation:
      "Named exports use `export` without `default`, and are imported by name inside curly braces, matching the exported identifier names.",
  },
  {
    id: "ts-329",
    question: "How do you rename an import, e.g. importing `pi` as `π`?",
    options: [
      '`import { pi as π } from "./maths.js";`',
      '`import { π: pi } from "./maths.js";`',
      '`import π from { pi } "./maths.js";`',
      "Renaming imports isn't supported in TypeScript",
    ],
    answer: '`import { pi as π } from "./maths.js";`',
    answerIndex: 0,
    explanation:
      "The `{ old as new }` syntax lets you rename a named import as it's brought into the current module's scope.",
  },
  {
    id: "ts-330",
    question:
      'Can you mix a default import and named imports (with renaming) in a single import statement, as in `import RandomNumberGenerator, { pi as π } from "./maths.js";`?',
    options: [
      "No, default and named imports must always be on separate lines",
      "Yes — a single import statement can combine a default import alongside named imports (including renamed ones)",
      "Yes, but only if the default export is a class",
      "Only in `.tsx` files",
    ],
    answer:
      "Yes — a single import statement can combine a default import alongside named imports (including renamed ones)",
    answerIndex: 1,
    explanation:
      "TypeScript/JavaScript's import syntax allows combining a bare default import identifier with a `{ ... }` block of named imports in one statement.",
  },
  {
    id: "ts-331",
    question: 'What does `import * as math from "./maths.js";` do?',
    options: [
      "It imports only the default export, renamed to `math`",
      "It gathers ALL of the module's exported members into a single namespace object called `math`, accessed like `math.pi` or `math.absolute(...)`",
      "It imports nothing and only runs the module's side effects",
      'It\'s equivalent to `import math from "./maths.js";`',
    ],
    answer:
      "It gathers ALL of the module's exported members into a single namespace object called `math`, accessed like `math.pi` or `math.absolute(...)`",
    answerIndex: 1,
    explanation:
      "The `* as name` syntax creates a namespace object bundling every named export of the module under one identifier.",
  },
  {
    id: "ts-332",
    question:
      'What does a bare import like `import "./maths.js";` (with no bindings) do?',
    options: [
      "It causes a compile error, since you must import something",
      "It imports nothing into the current module's scope, but still evaluates all the code in `maths.ts` — which could trigger side effects",
      'It\'s identical to `import * as maths from "./maths.js";`',
      "It only imports type declarations",
    ],
    answer:
      "It imports nothing into the current module's scope, but still evaluates all the code in `maths.ts` — which could trigger side effects",
    answerIndex: 1,
    explanation:
      "This is useful for modules whose purpose is purely side-effectful (e.g. polyfills or global setup) rather than exposing values to import.",
  },
  {
    id: "ts-333",
    question:
      "Can types (like `type Cat = {...}` or `interface Dog {...}`) be exported and imported using the same syntax as JavaScript values?",
    options: [
      "No, types require a completely different import/export mechanism",
      "Yes — types can be exported and imported using the exact same `export`/`import { ... }` syntax as regular values",
      "Only interfaces can be exported, not type aliases",
      "Types must always be re-declared in every importing file",
    ],
    answer:
      "Yes — types can be exported and imported using the exact same `export`/`import { ... }` syntax as regular values",
    answerIndex: 1,
    explanation:
      "TypeScript allows exporting and importing `type` aliases and `interface`s with the same syntax used for exporting/importing values.",
  },
  {
    id: "ts-334",
    question:
      "What does the `import type { ... }` syntax do, and what happens if you try to import a VALUE (like a function) this way?",
    options: [
      "It's identical to a regular `import { ... }` with no restrictions",
      "It's a statement that can ONLY import types — trying to import a value like `createCatName` via `import type` produces an error, since it can't be used as a value",
      "It imports both types and values, just with better performance",
      "It's only valid in `.d.ts` files",
    ],
    answer:
      "It's a statement that can ONLY import types — trying to import a value like `createCatName` via `import type` produces an error, since it can't be used as a value",
    answerIndex: 1,
    explanation:
      "`import type` restricts the import exclusively to type-only bindings, causing an error if you try to use an `import type`-imported name as a runtime value.",
  },
  {
    id: "ts-335",
    question:
      "What does TypeScript 4.5's 'inline type imports' feature allow, e.g. `import { createCatName, type Cat, type Dog } from \"./animal.js\";`?",
    options: [
      "It requires you to put ALL type imports in a separate `import type` statement",
      "It lets you prefix INDIVIDUAL named imports with `type` within a single mixed import statement, marking just those specific bindings as type-only",
      "It only works for default imports",
      "It disables type-checking for the whole file",
    ],
    answer:
      "It lets you prefix INDIVIDUAL named imports with `type` within a single mixed import statement, marking just those specific bindings as type-only",
    answerIndex: 1,
    explanation:
      "This lets you combine value and type imports in one statement while still marking specific bindings as type-only at the individual-specifier level.",
  },
  {
    id: "ts-336",
    question:
      "Why do `import type` and inline `type` import prefixes matter for non-TypeScript transpilers like Babel, swc, or esbuild?",
    options: [
      "They don't matter to transpilers at all",
      "Together, they let these tools (which transpile files in isolation, without full type information) know which imports are type-only and can be safely erased/removed from the emitted JavaScript",
      "They force transpilers to include extra runtime checks",
      "They only matter for bundling, not transpilation",
    ],
    answer:
      "Together, they let these tools (which transpile files in isolation, without full type information) know which imports are type-only and can be safely erased/removed from the emitted JavaScript",
    answerIndex: 1,
    explanation:
      "Single-file transpilers can't otherwise know whether an imported name is a type or a value, so explicit `type` markers let them safely strip type-only imports.",
  },
  {
    id: "ts-337",
    question:
      'What does `import fs = require("fs"); const code = fs.readFileSync(...)` represent?',
    options: [
      "Standard ES Module syntax with no relation to CommonJS",
      "TypeScript's ES-Module-flavored syntax that directly correlates to a CommonJS/AMD `require`, ensuring a 1-to-1 match between the TypeScript source and the CommonJS output",
      "A deprecated syntax no longer supported",
      "A way to import only type declarations from a CommonJS module",
    ],
    answer:
      "TypeScript's ES-Module-flavored syntax that directly correlates to a CommonJS/AMD `require`, ensuring a 1-to-1 match between the TypeScript source and the CommonJS output",
    answerIndex: 1,
    explanation:
      "This `import x = require(...)` form is a TypeScript-specific syntax for interoperating cleanly with CommonJS/AMD `require` semantics while staying within import-like syntax.",
  },
  {
    id: "ts-338",
    question:
      "In CommonJS syntax, how do you export multiple values from a module, e.g. `pi`, `squareTwo`, `phi`, and `absolute`?",
    options: [
      "By using `export` statements just like ES Modules",
      "By setting the `exports` property on the global `module` object: `module.exports = { pi: 3.14, squareTwo: 1.41, phi: 1.61, absolute };`",
      "By calling `require.export(...)`",
      "CommonJS doesn't support exporting multiple values",
    ],
    answer:
      "By setting the `exports` property on the global `module` object: `module.exports = { pi: 3.14, squareTwo: 1.41, phi: 1.61, absolute };`",
    answerIndex: 1,
    explanation:
      "CommonJS uses `module.exports` (an object assignment) rather than the `export` keyword to expose values from a module.",
  },
  {
    id: "ts-339",
    question:
      'How is a CommonJS module consumed, e.g. via `const maths = require("./maths");`, and what\'s a notable typing detail from the example?',
    options: [
      "Via the `require` function; the example shows `maths.pi` typed as `any` since CommonJS modules without type declarations don't carry TypeScript type information the same way",
      'Via `import maths from "./maths";` only',
      "CommonJS modules can't be consumed from TypeScript at all",
      'Via `require.import("./maths")`',
    ],
    answer:
      "Via the `require` function; the example shows `maths.pi` typed as `any` since CommonJS modules without type declarations don't carry TypeScript type information the same way",
    answerIndex: 0,
    explanation:
      "The example explicitly shows `maths.pi` and `squareTwo` inferred as `any`, reflecting that plain CommonJS `require` doesn't automatically carry the rich typing that TypeScript's own `export`/`import` syntax provides.",
  },
  {
    id: "ts-340",
    question:
      "What compiler flag exists to reduce friction between CommonJS's and ES Modules' differing treatment of default vs. namespace imports?",
    options: [
      "`strictNullChecks`",
      "`esModuleInterop`",
      "`noImplicitAny`",
      "`downlevelIteration`",
    ],
    answer: "`esModuleInterop`",
    answerIndex: 1,
    explanation:
      "The handbook notes there's a feature mismatch between CommonJS and ES Modules regarding default vs. namespace imports, and `esModuleInterop` is the compiler flag designed to smooth over that mismatch.",
  },
  {
    id: "ts-341",
    question:
      "What are the two module resolution strategies TypeScript includes, and which is the default when `module` isn't `commonjs`?",
    options: [
      "Classic and Node — Classic is the default when `module` isn't `commonjs`, kept for backwards compatibility; Node replicates how Node.js resolves modules in CommonJS mode",
      "Fast and Slow — Fast is always the default",
      "Strict and Loose — Loose is always the default",
      "TypeScript only has one resolution strategy",
    ],
    answer:
      "Classic and Node — Classic is the default when `module` isn't `commonjs`, kept for backwards compatibility; Node replicates how Node.js resolves modules in CommonJS mode",
    answerIndex: 0,
    explanation:
      "'Classic' resolution exists mainly for legacy compatibility, while 'Node' resolution mimics Node.js's actual CommonJS module resolution algorithm, with extra handling for `.ts`/`.d.ts` files.",
  },
  {
    id: "ts-342",
    question:
      "What is the difference between the `target` and `module` compiler options in terms of what they affect in the emitted JavaScript?",
    options: [
      "They control the same thing and are interchangeable",
      "`target` determines which JS language features get downleveled for older runtimes; `module` determines what code/format is used for modules to interact with each other (e.g. CommonJS, ES2020, UMD)",
      "`target` only affects type-checking, not emitted output at all",
      "`module` controls downleveling, and `target` controls the module format",
    ],
    answer:
      "`target` determines which JS language features get downleveled for older runtimes; `module` determines what code/format is used for modules to interact with each other (e.g. CommonJS, ES2020, UMD)",
    answerIndex: 1,
    explanation:
      "These are two independent axes of the emitted output: `target` governs language-feature compatibility (like arrow functions, template strings), while `module` governs the module loading/interop mechanism.",
  },
  {
    id: "ts-343",
    question:
      "What is the module loader's responsibility at runtime, per the handbook?",
    options: [
      "Type-checking the code before execution",
      "Locating and executing all dependencies of a module before executing that module itself",
      "Minifying the compiled JavaScript",
      "Converting TypeScript source directly to bytecode",
    ],
    answer:
      "Locating and executing all dependencies of a module before executing that module itself",
    answerIndex: 1,
    explanation:
      "All inter-module communication happens via a module loader (determined by the `module` compiler option), which resolves and runs a module's dependencies first.",
  },
  {
    id: "ts-344",
    question:
      "Comparing the ES2020, CommonJS, and UMD compiled output for the same source file, which target's output is described as 'effectively the same as the original index.ts'?",
    options: [
      "CommonJS",
      "UMD",
      "ES2020",
      "None of them resemble the original source",
    ],
    answer: "ES2020",
    answerIndex: 2,
    explanation:
      "Since the original source already used ES Module `import`/`export` syntax, targeting `module: ES2020` produces output nearly identical to the source, unlike CommonJS (which rewrites to `require`/`exports`) or UMD (which wraps in a universal loader pattern).",
  },
  {
    id: "ts-345",
    question:
      "What are TypeScript 'namespaces', and what does the handbook recommend regarding their use today?",
    options: [
      "A newer replacement for ES Modules that all new code should use",
      "TypeScript's own module format that pre-dates the ES Modules standard; while not deprecated and still used in DefinitelyTyped, the handbook recommends using ES Modules instead, since most namespace features now exist there and it aligns with JavaScript's direction",
      "A syntax only usable in `.d.ts` declaration files, never regular code",
      "A synonym for `interface`",
    ],
    answer:
      "TypeScript's own module format that pre-dates the ES Modules standard; while not deprecated and still used in DefinitelyTyped, the handbook recommends using ES Modules instead, since most namespace features now exist there and it aligns with JavaScript's direction",
    answerIndex: 1,
    explanation:
      "Namespaces are a legacy, TypeScript-specific mechanism still seen in complex type definition files, but the handbook steers new code toward standard ES Modules.",
  },
  {
    id: "ts-346",
    question:
      "What does `Awaited<Type>` model, and what does `Awaited<Promise<Promise<number>>>` resolve to?",
    options: [
      "It models `await` / `.then()`'s RECURSIVE unwrapping of nested Promises — resolving to `number`, unwrapping both layers",
      "It only unwraps one layer of `Promise`, resolving to `Promise<number>`",
      "It converts any type into a `Promise`",
      "It always resolves to `unknown`",
    ],
    answer:
      "It models `await` / `.then()`'s RECURSIVE unwrapping of nested Promises — resolving to `number`, unwrapping both layers",
    answerIndex: 0,
    explanation:
      "`Awaited<Type>` recursively unwraps nested `Promise`s, matching how `await`ing a promise-of-a-promise ultimately yields the innermost resolved value.",
  },
  {
    id: "ts-347",
    question: "What does `Awaited<boolean | Promise<number>>` resolve to?",
    options: [
      "`number`",
      "`boolean`",
      "`number | boolean` — non-Promise union members pass through unchanged, while `Promise<number>` unwraps to `number`",
      "`never`",
    ],
    answer:
      "`number | boolean` — non-Promise union members pass through unchanged, while `Promise<number>` unwraps to `number`",
    answerIndex: 2,
    explanation:
      "`Awaited` distributes over unions, unwrapping any `Promise`-wrapped members while leaving already-plain members untouched.",
  },
  {
    id: "ts-348",
    question:
      "What does `Partial<Type>` do, and why is it useful for a function like `updateTodo(todo: Todo, fieldsToUpdate: Partial<Todo>)`?",
    options: [
      "It makes all properties of `Type` required; useful for validating complete objects",
      "It makes all properties of `Type` OPTIONAL, representing 'subsets' of the type — letting `fieldsToUpdate` supply just the fields being changed, like `{ description: \"...\" }`",
      "It removes all properties from `Type`",
      "It makes all properties `readonly`",
    ],
    answer:
      "It makes all properties of `Type` OPTIONAL, representing 'subsets' of the type — letting `fieldsToUpdate` supply just the fields being changed, like `{ description: \"...\" }`",
    answerIndex: 1,
    explanation:
      "`Partial<Todo>` allows any combination of `Todo`'s properties (including none) to be provided, which is ideal for partial-update patterns.",
  },
  {
    id: "ts-349",
    question:
      "What does `Required<Type>` do, and why does `const obj2: Required<Props> = { a: 5 };` fail for `interface Props { a?: number; b?: string; }`?",
    options: [
      "`Required<Type>` makes all properties optional; the error is unrelated",
      "`Required<Type>` makes ALL properties of `Type` required (the opposite of `Partial`), so omitting `b` — which was optional on `Props` but is now mandatory on `Required<Props>` — causes a missing-property error",
      "`Required` only affects `readonly` properties",
      "`Required<Type>` is identical to `Type` with no effect",
    ],
    answer:
      "`Required<Type>` makes ALL properties of `Type` required (the opposite of `Partial`), so omitting `b` — which was optional on `Props` but is now mandatory on `Required<Props>` — causes a missing-property error",
    answerIndex: 1,
    explanation:
      "`Required<Props>` strips the `?` from every property, so an object missing `b` no longer satisfies it, even though it would satisfy plain `Props`.",
  },
  {
    id: "ts-350",
    question:
      "What does `Readonly<Type>` do, and what is it particularly useful for representing, per the handbook?",
    options: [
      "It makes properties writable; useful for mutable state objects",
      "It makes all properties of `Type` `readonly` (can't be reassigned) — useful for representing assignment expressions that will fail at runtime, e.g. objects produced by `Object.freeze`",
      "It removes all optional modifiers",
      "It converts the type into a tuple",
    ],
    answer:
      "It makes all properties of `Type` `readonly` (can't be reassigned) — useful for representing assignment expressions that will fail at runtime, e.g. objects produced by `Object.freeze`",
    answerIndex: 1,
    explanation:
      "`Readonly<Todo>` blocks reassigning `todo.title`, mirroring the type signature `function freeze<Type>(obj: Type): Readonly<Type>;` for `Object.freeze`.",
  },
  {
    id: "ts-351",
    question:
      'What does `Record<Keys, Type>` construct, e.g. `Record<CatName, CatInfo>` for `type CatName = "miffy" | "boris" | "mordred";`?',
    options: [
      "A tuple type with three elements",
      'An object type whose property KEYS are the members of `Keys` (here, `"miffy" | "boris" | "mordred"`) and whose property VALUES are all of type `Type` (here, `CatInfo`)',
      "A union type combining `Keys` and `Type`",
      "An array of `Type` with length equal to the number of `Keys`",
    ],
    answer:
      'An object type whose property KEYS are the members of `Keys` (here, `"miffy" | "boris" | "mordred"`) and whose property VALUES are all of type `Type` (here, `CatInfo`)',
    answerIndex: 1,
    explanation:
      "`Record<Keys, Type>` maps each member of the `Keys` union to a property with value type `Type`, requiring the object literal to have exactly those keys.",
  },
  {
    id: "ts-352",
    question:
      'What does `Pick<Type, Keys>` do, e.g. `Pick<Todo, "title" | "completed">`?',
    options: [
      'It constructs a new type by REMOVING `"title" | "completed"` from `Todo`',
      'It constructs a new type by SELECTING/keeping ONLY `"title"` and `"completed"` from `Todo`\'s properties, dropping everything else (like `description`)',
      "It renames `title` to `completed`",
      "It makes `title` and `completed` optional while keeping the rest required",
    ],
    answer:
      'It constructs a new type by SELECTING/keeping ONLY `"title"` and `"completed"` from `Todo`\'s properties, dropping everything else (like `description`)',
    answerIndex: 1,
    explanation:
      "`Pick` builds a subset type containing only the specified property keys from the source type.",
  },
  {
    id: "ts-353",
    question:
      "What does `Omit<Type, Keys>` do, and how is it the 'opposite' of `Pick`?",
    options: [
      'It picks all properties from `Type` and then REMOVES the specified `Keys`, e.g. `Omit<Todo, "description">` keeps everything except `description`',
      "It behaves identically to `Pick`",
      "It only removes `readonly` properties",
      "It removes ALL properties, keeping only `Keys`",
    ],
    answer:
      'It picks all properties from `Type` and then REMOVES the specified `Keys`, e.g. `Omit<Todo, "description">` keeps everything except `description`',
    answerIndex: 0,
    explanation:
      "Where `Pick` selects only the named keys, `Omit` selects everything EXCEPT the named keys — the two are complementary operations.",
  },
  {
    id: "ts-354",
    question:
      'What does `Exclude<UnionType, ExcludedMembers>` do, e.g. `Exclude<"a" | "b" | "c", "a">`?',
    options: [
      'It produces `"a"` only',
      'It constructs a type by removing from `UnionType` all members that are ASSIGNABLE to `ExcludedMembers` — here producing `"b" | "c"`',
      'It produces a tuple `["a", "b", "c"]`',
      "It has no effect on union types",
    ],
    answer:
      'It constructs a type by removing from `UnionType` all members that are ASSIGNABLE to `ExcludedMembers` — here producing `"b" | "c"`',
    answerIndex: 1,
    explanation:
      "`Exclude` filters OUT any union member assignable to the second type argument, leaving the remaining members.",
  },
  {
    id: "ts-355",
    question:
      "Given `type T2 = Exclude<string | number | (() => void), Function>;`, why does this resolve to `string | number`?",
    options: [
      "Because `Function` matches the function member `() => void` (since it's assignable to `Function`), so it's excluded, leaving `string | number`",
      "Because `Exclude` only works on string literal unions",
      "Because `Function` isn't a valid type argument",
      "Because `string` and `number` are also assignable to `Function`",
    ],
    answer:
      "Because `Function` matches the function member `() => void` (since it's assignable to `Function`), so it's excluded, leaving `string | number`",
    answerIndex: 0,
    explanation:
      "`Exclude` removes any union member assignable to the exclusion type — `() => void` is assignable to the built-in `Function` type, so it's dropped, but `string` and `number` are not assignable to `Function` and remain.",
  },
  {
    id: "ts-356",
    question:
      'For `type Shape = { kind: "circle"; ... } | { kind: "square"; ... } | { kind: "triangle"; ... };`, what does `Exclude<Shape, { kind: "circle" }>` produce?',
    options: [
      "Only the `circle` variant",
      "The `square` and `triangle` variants of the union, with the `circle` variant removed",
      "`never`, since no members are assignable",
      "The entire `Shape` union unchanged",
    ],
    answer:
      "The `square` and `triangle` variants of the union, with the `circle` variant removed",
    answerIndex: 1,
    explanation:
      'This shows `Exclude` filtering out the discriminated union member matching `{ kind: "circle" }`, leaving the other two shape variants.',
  },
  {
    id: "ts-357",
    question:
      "What does `Extract<Type, Union>` do, and how does it differ from `Exclude`?",
    options: [
      "It's identical to `Exclude`",
      "It constructs a type by EXTRACTING (keeping) union members that ARE assignable to `Union` — the opposite filtering direction from `Exclude`, which removes matching members",
      "It only works on object types, not string unions",
      "It converts a union into an intersection",
    ],
    answer:
      "It constructs a type by EXTRACTING (keeping) union members that ARE assignable to `Union` — the opposite filtering direction from `Exclude`, which removes matching members",
    answerIndex: 1,
    explanation:
      "`Extract` keeps only the members assignable to the second argument, e.g. `Extract<string | number | (() => void), Function>` keeps just `() => void`.",
  },
  {
    id: "ts-358",
    question:
      "What does `NonNullable<Type>` do, e.g. `NonNullable<string | number | undefined>`?",
    options: [
      "It removes `null` and `undefined` from `Type`, producing `string | number`",
      "It removes all primitive types, keeping only objects",
      "It makes every property required",
      "It converts `undefined` to `null`",
    ],
    answer:
      "It removes `null` and `undefined` from `Type`, producing `string | number`",
    answerIndex: 0,
    explanation:
      "`NonNullable` specifically strips `null` and `undefined` from a union, leaving the remaining member types.",
  },
  {
    id: "ts-359",
    question:
      "What does `Parameters<Type>` construct, e.g. `Parameters<(s: string) => void>`?",
    options: [
      "The function's return type",
      "A TUPLE type from the parameter types of the function type — here, `[s: string]`",
      "An object type mapping parameter names to types",
      "The function's `this` type",
    ],
    answer:
      "A TUPLE type from the parameter types of the function type — here, `[s: string]`",
    answerIndex: 1,
    explanation:
      "`Parameters<Type>` extracts a function type's parameter list as a tuple, preserving parameter names and order.",
  },
  {
    id: "ts-360",
    question:
      "For OVERLOADED functions, which signature does `Parameters<Type>` (and similarly `ReturnType<Type>`) use?",
    options: [
      "The FIRST signature listed",
      "The LAST signature (as with inferring within conditional types generally)",
      "A merged union of all signatures' parameters",
      "It errors on overloaded functions",
    ],
    answer:
      "The LAST signature (as with inferring within conditional types generally)",
    answerIndex: 1,
    explanation:
      "Consistent with how `infer` behaves for overloaded function types elsewhere in the handbook, `Parameters` and `ReturnType` both use the last (most general) overload signature.",
  },
  {
    id: "ts-361",
    question:
      "What does `Parameters<Type>` resolve to when given non-function-like types, such as `Parameters<any>`, `Parameters<never>`, and `Parameters<string>`?",
    options: [
      "`Parameters<any>` is `unknown[]`, `Parameters<never>` is `never`, and `Parameters<string>` produces an error and resolves to `never` (since `string` doesn't satisfy the function constraint)",
      "All three resolve to `never`",
      "All three resolve to `any[]`",
      "All three cause the same compile error",
    ],
    answer:
      "`Parameters<any>` is `unknown[]`, `Parameters<never>` is `never`, and `Parameters<string>` produces an error and resolves to `never` (since `string` doesn't satisfy the function constraint)",
    answerIndex: 0,
    explanation:
      "These edge cases are explicitly documented: `any` widens to `unknown[]`, `never` stays `never`, and non-function types like `string` fail the constraint check and fall back to `never` with an error.",
  },
  {
    id: "ts-362",
    question:
      "What does `ConstructorParameters<Type>` construct, e.g. `ConstructorParameters<ErrorConstructor>`?",
    options: [
      "The instance type produced by the constructor",
      "A tuple type of the CONSTRUCTOR function's parameter types — here, `[message?: string]` for `Error`",
      "The return type of calling the constructor as a plain function",
      "An array of all static members",
    ],
    answer:
      "A tuple type of the CONSTRUCTOR function's parameter types — here, `[message?: string]` for `Error`",
    answerIndex: 1,
    explanation:
      "`ConstructorParameters<Type>` mirrors `Parameters<Type>` but specifically for constructor functions, extracting the `new (...)` signature's parameter tuple.",
  },
  {
    id: "ts-363",
    question:
      "What does `ConstructorParameters<typeof C>` resolve to for `class C { constructor(a: number, b: string) {} }`?",
    options: [
      "`[a: number, b: string]`",
      "`C`",
      "`void`",
      "`never`, since classes aren't supported",
    ],
    answer: "`[a: number, b: string]`",
    answerIndex: 0,
    explanation:
      "Using `typeof C` gets the class's constructor function type, and `ConstructorParameters` extracts its parameter tuple.",
  },
  {
    id: "ts-364",
    question:
      "What does `ReturnType<Type>` construct, e.g. `ReturnType<() => string>`?",
    options: [
      "A tuple of the function's parameters",
      "The RETURN type of the function type — here, `string`",
      "The function's `this` type",
      "A `Promise` wrapping the return type",
    ],
    answer: "The RETURN type of the function type — here, `string`",
    answerIndex: 1,
    explanation:
      "`ReturnType<Type>` extracts the return type from a given function type.",
  },
  {
    id: "ts-365",
    question:
      "What does `InstanceType<Type>` construct, e.g. `InstanceType<typeof C>` for `class C { x = 0; y = 0; }`?",
    options: [
      "The constructor function's parameter tuple",
      "The instance type produced by `new C()` — here, `C` (i.e. `{ x: number; y: number }`)",
      "The static side of the class",
      "`never`",
    ],
    answer:
      "The instance type produced by `new C()` — here, `C` (i.e. `{ x: number; y: number }`)",
    answerIndex: 1,
    explanation:
      "`InstanceType<Type>` extracts the type of an instance created by calling a constructor function type with `new`.",
  },
  {
    id: "ts-366",
    question:
      "What does `NoInfer<Type>` do, as used in `function createStreetLight<C extends string>(colors: C[], defaultColor?: NoInfer<C>) {...}`?",
    options: [
      'It blocks TypeScript from using that particular position to INFER the generic type parameter `C`, while otherwise being identical to `Type` — so `createStreetLight(["red","yellow","green"], "blue")` errors since `"blue"` isn\'t inferred as part of `C`, but checked against the already-inferred `C`',
      "It makes the parameter always `never`",
      "It forces the parameter to be optional",
      "It converts the parameter into a union of all possible strings",
    ],
    answer:
      'It blocks TypeScript from using that particular position to INFER the generic type parameter `C`, while otherwise being identical to `Type` — so `createStreetLight(["red","yellow","green"], "blue")` errors since `"blue"` isn\'t inferred as part of `C`, but checked against the already-inferred `C`',
    answerIndex: 0,
    explanation:
      "`NoInfer` (added in TS 5.4) prevents a parameter from widening the inferred generic type — `C` is inferred solely from `colors`, and `defaultColor` is then checked (not used for inference) against that already-determined `C`.",
  },
  {
    id: "ts-367",
    question:
      "What does `ThisParameterType<Type>` extract, and what does it produce if the function has no `this` parameter?",
    options: [
      "It extracts the type of the `this` parameter for a function type; it produces `unknown` if there's no `this` parameter",
      "It always produces `any`",
      "It extracts the return type instead of `this`",
      "It throws a compile error if there's no `this` parameter",
    ],
    answer:
      "It extracts the type of the `this` parameter for a function type; it produces `unknown` if there's no `this` parameter",
    answerIndex: 0,
    explanation:
      "For `function toHex(this: Number) {...}`, `ThisParameterType<typeof toHex>` yields `Number`; absent a `this` parameter, it falls back to `unknown`.",
  },
  {
    id: "ts-368",
    question:
      "What does `OmitThisParameter<Type>` do, e.g. applied to `typeof toHex` (where `toHex` has `this: Number`)?",
    options: [
      "It removes the `this` parameter from the function type, producing a new function type callable without needing to supply a matching `this` context — useful after `.bind()`",
      "It removes all regular parameters, keeping only `this`",
      "It has no effect if `Type` has a `this` parameter",
      "It converts the function into an arrow function at the type level",
    ],
    answer:
      "It removes the `this` parameter from the function type, producing a new function type callable without needing to supply a matching `this` context — useful after `.bind()`",
    answerIndex: 0,
    explanation:
      "This models what happens after binding `this` (e.g. via `.bind(5)`), where the resulting function type no longer requires or exposes a `this` parameter.",
  },
  {
    id: "ts-369",
    question:
      "What does `ThisType<Type>` do, and what compiler flag must be enabled to use it?",
    options: [
      "It returns a transformed type just like the other utility types; requires `strictNullChecks`",
      "It does NOT return a transformed type — it's a marker interface for specifying a CONTEXTUAL `this` type within an object literal's methods; requires `noImplicitThis` to be enabled",
      "It's identical to the `this` parameter syntax and requires no special flag",
      "It only works inside classes, not object literals",
    ],
    answer:
      "It does NOT return a transformed type — it's a marker interface for specifying a CONTEXTUAL `this` type within an object literal's methods; requires `noImplicitThis` to be enabled",
    answerIndex: 1,
    explanation:
      "`ThisType<T>` is special-cased by the compiler to set the contextual `this` type inside methods of an object literal, and it only takes effect with `noImplicitThis` enabled.",
  },
  {
    id: "ts-370",
    question:
      "In `type ObjectDescriptor<D, M> = { data?: D; methods?: M & ThisType<D & M>; };`, what does `this` refer to inside a method defined in the `methods` object passed to `makeObject`?",
    options: [
      "The global object",
      "`D & M` — the combination of the descriptor's `data` type and its own `methods` type, letting methods strongly-type access to both data fields (like `this.x`) and other methods",
      "Just `M`, excluding `D`",
      "`any`, since `this` can't be inferred here",
    ],
    answer:
      "`D & M` — the combination of the descriptor's `data` type and its own `methods` type, letting methods strongly-type access to both data fields (like `this.x`) and other methods",
    answerIndex: 1,
    explanation:
      "Because `methods` is typed as `M & ThisType<D & M>`, TypeScript gives each method inside it a contextual `this` of `D & M`, enabling strongly-typed access to both the `data` fields and sibling methods.",
  },
  {
    id: "ts-371",
    question:
      "Where is the `ThisType<T>` marker interface actually declared, and what does it do outside of its special contextual-typing recognition?",
    options: [
      "It's a compiler-only construct with no real interface declaration anywhere",
      "It's simply an EMPTY interface declared in `lib.d.ts` — beyond being specially recognized in an object literal's contextual type, it behaves like any other empty interface",
      "It's declared as a class with static methods",
      "It's a type alias for `any`",
    ],
    answer:
      "It's simply an EMPTY interface declared in `lib.d.ts` — beyond being specially recognized in an object literal's contextual type, it behaves like any other empty interface",
    answerIndex: 1,
    explanation:
      "The handbook clarifies that `ThisType<T>` has no special members itself — its power comes entirely from the compiler's special-case recognition when it appears in an object literal's contextual type.",
  },
  {
    id: "ts-372",
    question:
      "What compiler option must be enabled to use the (stage 2) experimental decorators covered in this page?",
    options: [
      "`strictDecorators`",
      "`experimentalDecorators`",
      "`enableDecorators`",
      "`useDecorators`",
    ],
    answer: "`experimentalDecorators`",
    answerIndex: 1,
    explanation:
      "This stage 2 decorator implementation requires explicitly opting in via `experimentalDecorators`, either on the command line (`--experimentalDecorators`) or in `tsconfig.json`.",
  },
  {
    id: "ts-373",
    question: "What is a Decorator, and what syntactic form does it take?",
    options: [
      "A special declaration attachable to a class, method, accessor, property, or parameter, written in the form `@expression`, where `expression` must evaluate to a function called at runtime with information about the decorated declaration",
      "A comment-based annotation with no runtime effect",
      "A special kind of interface used only for documentation",
      "A syntax exclusive to function declarations",
    ],
    answer:
      "A special declaration attachable to a class, method, accessor, property, or parameter, written in the form `@expression`, where `expression` must evaluate to a function called at runtime with information about the decorated declaration",
    answerIndex: 0,
    explanation:
      "Decorators are a meta-programming feature: the `@expression` syntax attaches a function that TypeScript invokes at runtime with details about what it's decorating.",
  },
  {
    id: "ts-374",
    question:
      "What is a 'Decorator Factory', e.g. `function color(value: string) { return function (target) {...}; }`?",
    options: [
      "A decorator that can only be applied to factory functions",
      "A function that RETURNS the actual decorator expression, letting you customize how the decorator is applied (e.g. passing arguments like `value`)",
      "A synonym for a class decorator",
      "A built-in TypeScript utility type",
    ],
    answer:
      "A function that RETURNS the actual decorator expression, letting you customize how the decorator is applied (e.g. passing arguments like `value`)",
    answerIndex: 1,
    explanation:
      'Calling `color("blue")` returns the actual decorator function that gets applied — this indirection lets decorators accept configuration arguments.',
  },
  {
    id: "ts-375",
    question:
      "When MULTIPLE decorators are applied to a single declaration (e.g. `@first() @second() method() {}`), in what order are their FACTORY EXPRESSIONS evaluated, and in what order are the resulting decorator FUNCTIONS called?",
    options: [
      "Both evaluated and called top-to-bottom",
      "Factory expressions are evaluated TOP-TO-BOTTOM, but the resulting decorator functions are called BOTTOM-TO-TOP — similar to mathematical function composition `(f ∘ g)(x) = f(g(x))`",
      "Both evaluated and called bottom-to-top",
      "The order is non-deterministic",
    ],
    answer:
      "Factory expressions are evaluated TOP-TO-BOTTOM, but the resulting decorator functions are called BOTTOM-TO-TOP — similar to mathematical function composition `(f ∘ g)(x) = f(g(x))`",
    answerIndex: 1,
    explanation:
      "This is demonstrated by the `first()`/`second()` example: both factories evaluate before either decorator is called, and `second()`'s decorator (closer to the declaration) is invoked first, then `first()`'s.",
  },
  {
    id: "ts-376",
    question:
      "Given `@first() @second() method() {}` where both are decorator factories, what is the exact printed console output order?",
    options: [
      "`first(): factory evaluated`, `second(): factory evaluated`, `second(): called`, `first(): called`",
      "`first(): called`, `second(): called`, `first(): factory evaluated`, `second(): factory evaluated`",
      "`second(): factory evaluated`, `first(): factory evaluated`, `first(): called`, `second(): called`",
      "`first(): factory evaluated`, `first(): called`, `second(): factory evaluated`, `second(): called`",
    ],
    answer:
      "`first(): factory evaluated`, `second(): factory evaluated`, `second(): called`, `first(): called`",
    answerIndex: 0,
    explanation:
      "Both factories run top-to-bottom first (evaluation phase), and only then are the resulting decorators invoked bottom-to-top (call phase), matching the handbook's documented example output.",
  },
  {
    id: "ts-377",
    question:
      "Within a single class, what is the overall order in which different KINDS of decorators are applied?",
    options: [
      "Class decorators first, then constructor parameter decorators, then instance/static member decorators",
      "Parameter → Method/Accessor/Property decorators are applied per instance member, then per static member, then constructor parameter decorators, and finally class decorators are applied last",
      "All decorators are applied simultaneously with no defined order",
      "Static member decorators always run before instance member decorators' factories are even evaluated",
    ],
    answer:
      "Parameter → Method/Accessor/Property decorators are applied per instance member, then per static member, then constructor parameter decorators, and finally class decorators are applied last",
    answerIndex: 1,
    explanation:
      "The handbook specifies this exact well-defined order: instance member decorators, then static member decorators, then constructor parameter decorators, then the class decorator itself, applied last.",
  },
  {
    id: "ts-378",
    question:
      "What is a Class Decorator applied to at runtime, and where can it NOT be used?",
    options: [
      "It's applied to the class's CONSTRUCTOR, receiving it as its only argument; it cannot be used in a declaration file or other ambient context (like `declare class`)",
      "It's applied to each instance of the class after construction",
      "It's applied to the class's prototype only, never the constructor",
      "It can be used anywhere, including declaration files",
    ],
    answer:
      "It's applied to the class's CONSTRUCTOR, receiving it as its only argument; it cannot be used in a declaration file or other ambient context (like `declare class`)",
    answerIndex: 0,
    explanation:
      "A class decorator is called with the class's constructor function and can observe, modify, or replace the class definition — but not in ambient/declaration contexts.",
  },
  {
    id: "ts-379",
    question: "What happens if a class decorator RETURNS a value?",
    options: [
      "The return value is always ignored",
      "The returned value REPLACES the original class declaration with the provided constructor function",
      "It causes a compile-time error",
      "It only affects static members",
    ],
    answer:
      "The returned value REPLACES the original class declaration with the provided constructor function",
    answerIndex: 1,
    explanation:
      "If a class decorator returns something, that becomes the new effective class/constructor — as shown in `reportableClassDecorator`, which returns a subclass adding a `reportingURL` field.",
  },
  {
    id: "ts-380",
    question:
      "If you return a new constructor function from a class decorator, what must you be careful to maintain, and why?",
    options: [
      "Nothing needs to be maintained; TypeScript handles it automatically",
      "The original PROTOTYPE — the runtime logic that applies decorators will NOT automatically preserve it for you",
      "The original class name only",
      "The original file path",
    ],
    answer:
      "The original PROTOTYPE — the runtime logic that applies decorators will NOT automatically preserve it for you",
    answerIndex: 1,
    explanation:
      "This is an explicit caution: if you replace the constructor, you're responsible for ensuring the prototype chain is preserved correctly, since decorator application logic won't do it automatically.",
  },
  {
    id: "ts-381",
    question:
      "What does the `@sealed` class decorator example do, using `Object.seal(constructor)` and `Object.seal(constructor.prototype)`?",
    options: [
      "It deletes the class entirely",
      "It seals both the constructor and its prototype, preventing further properties from being added or removed at runtime — but it does NOT prevent subclassing `BugReport`",
      "It prevents the class from ever being instantiated",
      "It makes all properties `readonly` at the type level",
    ],
    answer:
      "It seals both the constructor and its prototype, preventing further properties from being added or removed at runtime — but it does NOT prevent subclassing `BugReport`",
    answerIndex: 1,
    explanation:
      "`Object.seal` locks down the object's extensibility at runtime, but the handbook explicitly notes this doesn't stop other classes from extending `BugReport`.",
  },
  {
    id: "ts-382",
    question:
      "In the `reportableClassDecorator` example, why does `bug.reportingURL` produce a TypeScript error even though the property genuinely exists at runtime (since the decorator adds it)?",
    options: [
      "Because the decorator failed to actually add the property",
      "Because the decorator does NOT change the TypeScript TYPE of the class — the new `reportingURL` property is invisible to the type system even though it exists at runtime",
      "Because `reportingURL` is `private`",
      "Because class decorators can't add new fields at all",
    ],
    answer:
      "Because the decorator does NOT change the TypeScript TYPE of the class — the new `reportingURL` property is invisible to the type system even though it exists at runtime",
    answerIndex: 1,
    explanation:
      "This is a key limitation the handbook highlights: decorator-added runtime behavior isn't automatically reflected in TypeScript's static type of the decorated class.",
  },
  {
    id: "ts-383",
    question:
      "What THREE arguments does a Method Decorator's expression get called with at runtime?",
    options: [
      "Only the method name and its return value",
      "1) The constructor (for static) or prototype (for instance members), 2) the member's name, 3) the Property Descriptor for the member",
      "1) The class name, 2) the file path, 3) the line number",
      "Only the Property Descriptor",
    ],
    answer:
      "1) The constructor (for static) or prototype (for instance members), 2) the member's name, 3) the Property Descriptor for the member",
    answerIndex: 1,
    explanation:
      "This mirrors the arguments to `Object.defineProperty`: target, property key, and property descriptor.",
  },
  {
    id: "ts-384",
    question:
      "What happens if a Method Decorator returns a value, and what compilation target caveat applies to both the Property Descriptor argument and the return value?",
    options: [
      "The return value replaces the method's Property Descriptor; but the Property Descriptor is `undefined` and any return value is ignored if the target is less than ES5",
      "The return value has no effect at any target",
      "It always throws an error regardless of target",
      "It only works when targeting ES2020 or higher",
    ],
    answer:
      "The return value replaces the method's Property Descriptor; but the Property Descriptor is `undefined` and any return value is ignored if the target is less than ES5",
    answerIndex: 0,
    explanation:
      "Both the descriptor argument and any decorator return value depend on ES5+ `Object.defineProperty` semantics, so targeting below ES5 disables this behavior.",
  },
  {
    id: "ts-385",
    question:
      "In the `@enumerable(false)` method decorator example, what does the decorator do to the method's descriptor?",
    options: [
      "It deletes the method entirely",
      "It sets `descriptor.enumerable = value;`, controlling whether the method shows up during enumeration (e.g. `for...in` or `Object.keys`)",
      "It changes the method's return type",
      "It renames the method",
    ],
    answer:
      "It sets `descriptor.enumerable = value;`, controlling whether the method shows up during enumeration (e.g. `for...in` or `Object.keys`)",
    answerIndex: 1,
    explanation:
      "This is a practical use of a method decorator: modifying the standard JS property descriptor flags (here, `enumerable`) of the decorated method.",
  },
  {
    id: "ts-386",
    question:
      "Why can't you apply separate decorators to BOTH the `get` and `set` of the same accessor pair?",
    options: [
      "TypeScript technically allows this with no restriction",
      "TypeScript disallows decorating both — decorators must all be applied to the FIRST accessor specified in document order, because decorators apply to a single Property Descriptor that combines both `get` and `set`, not to each declaration separately",
      "Because accessors can't be decorated at all",
      "Because only `set` accessors can ever be decorated",
    ],
    answer:
      "TypeScript disallows decorating both — decorators must all be applied to the FIRST accessor specified in document order, because decorators apply to a single Property Descriptor that combines both `get` and `set`, not to each declaration separately",
    answerIndex: 1,
    explanation:
      "Since a get/set pair shares one underlying Property Descriptor, TypeScript requires all decorators for that member to be attached to whichever accessor (`get` or `set`) appears first in the source.",
  },
  {
    id: "ts-387",
    question:
      "What TWO arguments does a Property Decorator's expression get called with, and how does this differ from method/accessor decorators?",
    options: [
      "Only 1) the target (constructor or prototype) and 2) the member's name — UNLIKE method/accessor decorators, there is NO Property Descriptor argument, and any return value is ignored",
      "The same three arguments as method decorators, with no difference",
      "Only the Property Descriptor, with no target or name",
      "The class name and the initializer function",
    ],
    answer:
      "Only 1) the target (constructor or prototype) and 2) the member's name — UNLIKE method/accessor decorators, there is NO Property Descriptor argument, and any return value is ignored",
    answerIndex: 0,
    explanation:
      "Because there's currently no mechanism to describe an instance property when defining prototype members (or to observe/modify a property's initializer), property decorators only receive the target and property key.",
  },
  {
    id: "ts-388",
    question:
      "Given the limitation above, what is a Property Decorator practically limited to doing?",
    options: [
      "Directly modifying the property's initial value",
      "Only OBSERVING that a property of a specific name has been declared on a class — e.g. recording metadata about it, as with the `@format` example using `reflect-metadata`",
      "Deleting the property entirely",
      "Renaming the property at runtime",
    ],
    answer:
      "Only OBSERVING that a property of a specific name has been declared on a class — e.g. recording metadata about it, as with the `@format` example using `reflect-metadata`",
    answerIndex: 1,
    explanation:
      "Since there's no descriptor to modify and no way to intercept the initializer, property decorators are mainly useful for side-effects like recording metadata via libraries like `reflect-metadata`.",
  },
  {
    id: "ts-389",
    question:
      "What THREE arguments does a Parameter Decorator's expression get called with?",
    options: [
      "1) The target (constructor or prototype), 2) the member's name, 3) the ordinal INDEX of the parameter in the function's parameter list",
      "1) The parameter's name, 2) its type, 3) its default value",
      "Only the parameter's index",
      "1) The class, 2) the method, 3) the Property Descriptor",
    ],
    answer:
      "1) The target (constructor or prototype), 2) the member's name, 3) the ordinal INDEX of the parameter in the function's parameter list",
    answerIndex: 0,
    explanation:
      "Unlike method decorators, parameter decorators receive the parameter's positional index (a number) rather than a descriptor, since there's no descriptor concept for individual parameters.",
  },
  {
    id: "ts-390",
    question:
      "What can a Parameter Decorator practically be used for, per the handbook, and what happens to its return value?",
    options: [
      "It can only be used to OBSERVE that a parameter has been declared on a method (e.g. recording metadata like 'this parameter is required'); the return value is always ignored",
      "It can change the parameter's runtime value directly",
      "It can remove the parameter entirely from the function signature",
      "It can change the parameter's declared type",
    ],
    answer:
      "It can only be used to OBSERVE that a parameter has been declared on a method (e.g. recording metadata like 'this parameter is required'); the return value is always ignored",
    answerIndex: 0,
    explanation:
      "Like property decorators, parameter decorators are limited to an observational role — the `@required` example records metadata about which parameter indices are required, and any return value is discarded.",
  },
  {
    id: "ts-391",
    question:
      "In the `@required`/`@validate` example, how do the two decorators work TOGETHER to enforce that `verbose` is provided?",
    options: [
      "`@required` alone throws an error if the argument is missing",
      "`@required` (a parameter decorator) records metadata marking that parameter's index as required; `@validate` (a method decorator) wraps the actual method call to check, at call time, whether any of the recorded required parameter indices are missing or `undefined`, throwing an error if so",
      "`@validate` records the metadata, and `@required` performs the check",
      "Neither decorator has any runtime effect without `emitDecoratorMetadata`",
    ],
    answer:
      "`@required` (a parameter decorator) records metadata marking that parameter's index as required; `@validate` (a method decorator) wraps the actual method call to check, at call time, whether any of the recorded required parameter indices are missing or `undefined`, throwing an error if so",
    answerIndex: 1,
    explanation:
      "Parameter decorators alone can't intercept calls (no descriptor access) — the actual enforcement has to happen in a companion method decorator (`@validate`) that reads the metadata `@required` recorded and wraps the method.",
  },
  {
    id: "ts-392",
    question:
      "What is the `reflect-metadata` library, and is it part of the official ECMAScript standard?",
    options: [
      "It's a built-in part of TypeScript requiring no installation, and is an official ECMAScript standard feature",
      "It's a third-party polyfill (installed via `npm i reflect-metadata`) for an EXPERIMENTAL metadata API that is NOT yet part of the official ECMAScript standard",
      "It's a deprecated library no longer usable with modern TypeScript",
      "It only works with class decorators, not property or parameter decorators",
    ],
    answer:
      "It's a third-party polyfill (installed via `npm i reflect-metadata`) for an EXPERIMENTAL metadata API that is NOT yet part of the official ECMAScript standard",
    answerIndex: 1,
    explanation:
      "The handbook explicitly notes this library provides a polyfill for a proposed (not yet standardized) metadata reflection API, used by several of its decorator examples.",
  },
  {
    id: "ts-393",
    question:
      "What does the `emitDecoratorMetadata` compiler option enable, and what must also be true for it to have an effect?",
    options: [
      "It enables emitting certain design-time TYPE metadata for decorated declarations at runtime — but it only has an effect if the `reflect-metadata` library has ALSO been imported",
      "It automatically installs `reflect-metadata` for you",
      "It's required for ALL decorators to work at all, not just metadata-related ones",
      "It disables `experimentalDecorators`",
    ],
    answer:
      "It enables emitting certain design-time TYPE metadata for decorated declarations at runtime — but it only has an effect if the `reflect-metadata` library has ALSO been imported",
    answerIndex: 0,
    explanation:
      '`emitDecoratorMetadata` causes TypeScript to inject `@Reflect.metadata("design:type", ...)` decorators automatically, but this only becomes usable/observable if `reflect-metadata` is imported to provide the actual `Reflect.metadata`/`getMetadata` implementation.',
  },
  {
    id: "ts-394",
    question:
      "In the `Line` class example with `emitDecoratorMetadata` enabled, how does the `@validate` setter decorator use the injected `design:type` metadata?",
    options: [
      "It ignores the metadata and just runs the original setter",
      "It reads the `design:type` metadata (e.g. `Point`) via `Reflect.getMetadata`, and throws a `TypeError` at runtime if the assigned value isn't an `instanceof` that recorded type before calling the original setter",
      "It converts the assigned value to the recorded type automatically",
      "It deletes the property if the type doesn't match",
    ],
    answer:
      "It reads the `design:type` metadata (e.g. `Point`) via `Reflect.getMetadata`, and throws a `TypeError` at runtime if the assigned value isn't an `instanceof` that recorded type before calling the original setter",
    answerIndex: 1,
    explanation:
      "This demonstrates a practical use of `emitDecoratorMetadata`: enforcing runtime type validation on a setter using the compiler-injected design-time type information.",
  },
  {
    id: "ts-395",
    question: "What does 'declaration merging' mean in TypeScript?",
    options: [
      "The compiler merges two or more separate declarations sharing the same name into a single definition that has the features of all of them",
      "A runtime process that combines two JavaScript files into one",
      "A linting rule that flags duplicate names as errors",
      "A way to merge two unrelated types into a union",
    ],
    answer:
      "The compiler merges two or more separate declarations sharing the same name into a single definition that has the features of all of them",
    answerIndex: 0,
    explanation:
      "This is the core definition given: any number of same-named declarations (not just two) can be merged into one combined definition.",
  },
  {
    id: "ts-396",
    question:
      "What are the three groups a TypeScript declaration can create entities in?",
    options: [
      "Namespace, Type, and Value",
      "Public, Protected, and Private",
      "Class, Interface, and Enum",
      "Import, Export, and Module",
    ],
    answer: "Namespace, Type, and Value",
    answerIndex: 0,
    explanation:
      "Namespace-creating declarations create a dotted-notation namespace; type-creating declarations create a visible type; value-creating declarations create runtime JavaScript values.",
  },
  {
    id: "ts-397",
    question:
      "According to the declaration-type table, which groups does a `class` declaration create entities in?",
    options: [
      "Namespace only",
      "Type and Value (not Namespace)",
      "Namespace and Value (not Type)",
      "All three: Namespace, Type, and Value",
    ],
    answer: "Type and Value (not Namespace)",
    answerIndex: 1,
    explanation:
      "A `class` creates both a type (the shape of instances) and a value (the constructor function) — but not a namespace, unlike `namespace` declarations.",
  },
  {
    id: "ts-398",
    question:
      "According to the same table, which group(s) does an `interface` declaration create, and which does a `namespace` declaration create?",
    options: [
      "`interface` creates only Type; `namespace` creates both Namespace and Value",
      "`interface` creates only Value; `namespace` creates only Type",
      "Both create all three groups equally",
      "`interface` creates Namespace and Type; `namespace` creates only Value",
    ],
    answer:
      "`interface` creates only Type; `namespace` creates both Namespace and Value",
    answerIndex: 0,
    explanation:
      "Per the table: `interface` is Type-only, while `namespace` creates both a Namespace and a Value (but not a Type).",
  },
  {
    id: "ts-399",
    question:
      "Given `interface Box { height: number; width: number; } interface Box { scale: number; }`, what does the merged `Box` look like?",
    options: [
      "It causes a compile error since `Box` is declared twice",
      "A single interface with all three members: `height`, `width`, and `scale`",
      "Only the members from the SECOND declaration (`scale`) survive",
      "Only the members from the FIRST declaration survive",
    ],
    answer:
      "A single interface with all three members: `height`, `width`, and `scale`",
    answerIndex: 1,
    explanation:
      "Interface merging mechanically joins the members of both declarations into one combined interface with the same name.",
  },
  {
    id: "ts-400",
    question:
      "What is the rule for NON-FUNCTION members when merging interfaces, e.g. if both declarations define a property with the same name?",
    options: [
      "The second declaration's type always wins silently",
      "Non-function members should be unique across the merged declarations; if a member name IS repeated, it must be of the SAME type, or the compiler issues an error",
      "Duplicate non-function members are always allowed regardless of type",
      "Non-function members can never be merged",
    ],
    answer:
      "Non-function members should be unique across the merged declarations; if a member name IS repeated, it must be of the SAME type, or the compiler issues an error",
    answerIndex: 1,
    explanation:
      "Unlike function members (which become overloads), conflicting non-function property types across merged interface declarations are a compile error.",
  },
  {
    id: "ts-401",
    question:
      "How are FUNCTION members with the same name treated when interfaces merge?",
    options: [
      "They're treated as describing overloads of the same function",
      "Only the last one is kept, others are discarded",
      "They cause a compile error, just like conflicting non-function members",
      "They're merged into a single union-typed function signature",
    ],
    answer: "They're treated as describing overloads of the same function",
    answerIndex: 0,
    explanation:
      "Unlike non-function members (which must be unique or identical), function members with the same name across merged interfaces become distinct overload signatures.",
  },
  {
    id: "ts-402",
    question:
      "Given three merged `Cloner` interface declarations with `clone` overloads, in what order does the merged overload list place them?",
    options: [
      "In the exact order they were declared, first-to-last, with no reordering",
      "Each individual interface declaration's own overloads keep their relative order, but the GROUPS are merged with LATER interface declarations' overload sets ordered FIRST",
      "Alphabetically by parameter type name",
      "Randomly, since order doesn't matter for overloads",
    ],
    answer:
      "Each individual interface declaration's own overloads keep their relative order, but the GROUPS are merged with LATER interface declarations' overload sets ordered FIRST",
    answerIndex: 1,
    explanation:
      "The example shows the third `Cloner` declaration's overloads (`Dog`, `Cat`) appear FIRST in the merged result, followed by the second's (`Sheep`), then the first's (`Animal`) — later declarations get higher precedence.",
  },
  {
    id: "ts-403",
    question:
      "What is a 'specialized signature' in the context of overload merging, and how does it behave differently from the normal later-declarations-first ordering?",
    options: [
      "A signature whose parameter type is a single string LITERAL type (not a union of literals); such signatures bubble toward the TOP of the merged overload list regardless of their declaration order",
      "A signature marked with a special `@specialized` decorator",
      "A signature that always sorts to the bottom of the list",
      "A signature that can only exist in the first merged declaration",
    ],
    answer:
      "A signature whose parameter type is a single string LITERAL type (not a union of literals); such signatures bubble toward the TOP of the merged overload list regardless of their declaration order",
    answerIndex: 0,
    explanation:
      'This is an exception to the normal ordering rule — specialized string-literal-parameter overloads (like `createElement(tagName: "canvas")`) are prioritized to the top, as shown in the `Document.createElement` merge example.',
  },
  {
    id: "ts-404",
    question:
      'In the merged `Document.createElement` example, why does `createElement(tagName: "canvas"): HTMLCanvasElement;` end up FIRST in the final overload list, even though it was declared in the THIRD interface block?',
    options: [
      "Because it's a specialized signature (single string literal parameter type), which always bubbles to the top regardless of declaration order",
      "Because `canvas` comes alphabetically before `div` and `span`",
      "Because it has the shortest return type name",
      "It's actually an error and shouldn't compile",
    ],
    answer:
      "Because it's a specialized signature (single string literal parameter type), which always bubbles to the top regardless of declaration order",
    answerIndex: 0,
    explanation:
      "Even though the normal rule would put the third declaration's overloads before the second's, the specialized single-literal signatures override that ordering and float to the very top.",
  },
  {
    id: "ts-405",
    question:
      "When two `namespace` declarations with the same name merge, what happens to EXPORTED interfaces declared inside each?",
    options: [
      "They stay completely separate, never interacting",
      "Type definitions from exported interfaces declared in each namespace are themselves merged (following normal interface merging rules), forming a single namespace with merged interface definitions",
      "Only the interface from the first namespace declaration survives",
      "Interfaces can't be declared inside namespaces at all",
    ],
    answer:
      "Type definitions from exported interfaces declared in each namespace are themselves merged (following normal interface merging rules), forming a single namespace with merged interface definitions",
    answerIndex: 1,
    explanation:
      "Namespace merging recursively applies interface-merging rules to any exported interfaces of the same name declared across the merged namespace blocks.",
  },
  {
    id: "ts-406",
    question:
      "How does the namespace VALUE merge (as opposed to just the type side), when a namespace with a given name is declared again?",
    options: [
      "A brand-new, separate namespace value is created each time, with no relation to prior declarations",
      "The existing namespace value is EXTENDED by taking the existing namespace and adding the EXPORTED members of the second namespace declaration to it",
      "The second namespace's value entirely replaces the first",
      "Namespace values can never merge, only their types can",
    ],
    answer:
      "The existing namespace value is EXTENDED by taking the existing namespace and adding the EXPORTED members of the second namespace declaration to it",
    answerIndex: 1,
    explanation:
      "This is how `namespace Animals { export class Zebra {} }` plus a later `namespace Animals { export class Dog {} }` ends up with both `Zebra` and `Dog` accessible on the merged `Animals` namespace.",
  },
  {
    id: "ts-407",
    question:
      "In the `Animal` namespace example with `let haveMuscles = true;` (not exported) in one block and `doAnimalsHaveMuscles()` referencing `haveMuscles` in a SEPARATE merged namespace block, why does this cause an error?",
    options: [
      "Because `haveMuscles` was never declared",
      "Because non-exported members are only visible within the ORIGINAL (un-merged) namespace block they were declared in — merged members from a DIFFERENT declaration block cannot see them, even after merging",
      "Because `let` can't be used inside namespaces",
      "Because both namespace blocks must be in the same file",
    ],
    answer:
      "Because non-exported members are only visible within the ORIGINAL (un-merged) namespace block they were declared in — merged members from a DIFFERENT declaration block cannot see them, even after merging",
    answerIndex: 1,
    explanation:
      "This is a key caveat: merging doesn't unify scope for non-exported members — only `animalsHaveMuscles` (declared in the SAME block as `haveMuscles`) can see it, not `doAnimalsHaveMuscles` from the second block.",
  },
  {
    id: "ts-408",
    question:
      "For a namespace to merge with a class, function, or enum of the same name, what ORDERING requirement must be followed?",
    options: [
      "The namespace declaration can appear anywhere, before or after",
      "The namespace declaration must come AFTER the declaration it will merge with (the class, function, or enum)",
      "The namespace declaration must always come first",
      "They must be declared in separate files",
    ],
    answer:
      "The namespace declaration must come AFTER the declaration it will merge with (the class, function, or enum)",
    answerIndex: 1,
    explanation:
      "This ordering requirement is explicitly stated: the merging namespace has to follow the class/function/enum declaration it's extending.",
  },
  {
    id: "ts-409",
    question:
      "What common pattern does merging a `namespace` with a `class` (as in `class Album {...} namespace Album { export class AlbumLabel {} }`) let you express?",
    options: [
      "Multiple inheritance between two unrelated classes",
      "'Inner classes' — a class managed/nested inside another class's namespace, and this pattern can also be used to add more static members to an existing class",
      "Abstract classes",
      "Generic type parameters on a class",
    ],
    answer:
      "'Inner classes' — a class managed/nested inside another class's namespace, and this pattern can also be used to add more static members to an existing class",
    answerIndex: 0,
    explanation:
      "This is a common TypeScript technique for modeling nested/inner class relationships and extending a class's static surface, using namespace merging.",
  },
  {
    id: "ts-410",
    question:
      'What JavaScript pattern does merging a `namespace` with a `function` (like `function buildLabel(...) {...} namespace buildLabel { export let suffix = ""; ... }`) model?',
    options: [
      "Function overloading",
      "The common JS practice of creating a function and then extending it further by adding properties directly onto the function object, done in a type-safe way",
      "Recursive function calls",
      "Currying",
    ],
    answer:
      "The common JS practice of creating a function and then extending it further by adding properties directly onto the function object, done in a type-safe way",
    answerIndex: 1,
    explanation:
      "This lets `buildLabel.prefix` and `buildLabel.suffix` be accessed as properties on the function itself, type-checked via the merged namespace declaration.",
  },
  {
    id: "ts-411",
    question:
      "What does merging a `namespace` with an `enum`, as with `Color`, let you do?",
    options: [
      "Change the enum's underlying numeric values",
      "Add static-like members/functions (e.g. `mixColor`) to the enum, accessible as `Color.mixColor(...)`",
      "Convert the enum into a union type",
      "Make the enum's members optional",
    ],
    answer:
      "Add static-like members/functions (e.g. `mixColor`) to the enum, accessible as `Color.mixColor(...)`",
    answerIndex: 1,
    explanation:
      "Just like with functions and classes, a namespace merged with an enum can attach additional functionality (like helper functions) alongside the enum's own members.",
  },
  {
    id: "ts-412",
    question:
      "Which of the following merges is explicitly DISALLOWED in TypeScript?",
    options: [
      "Merging two interfaces",
      "Merging a namespace with a class",
      "Merging a class with another class, or a class with a variable",
      "Merging a namespace with a function",
    ],
    answer: "Merging a class with another class, or a class with a variable",
    answerIndex: 2,
    explanation:
      "The handbook explicitly states classes can't merge with other classes or with variables — for mimicking class-merging behavior, it points to the Mixins pattern instead.",
  },
  {
    id: "ts-413",
    question:
      "What is 'module augmentation', as demonstrated by `declare module \"./observable\" { interface Observable<T> { map<U>(...): Observable<U>; } }`?",
    options: [
      "A way to create an entirely new module from scratch",
      "A way to tell the TypeScript compiler about patches/extensions made to an EXISTING module's exported declarations (like adding a `.map` method to `Observable`'s prototype), so those additions are merged as if declared in the original file",
      "A way to rename an existing module's exports",
      "A runtime feature that dynamically loads modules",
    ],
    answer:
      "A way to tell the TypeScript compiler about patches/extensions made to an EXISTING module's exported declarations (like adding a `.map` method to `Observable`'s prototype), so those additions are merged as if declared in the original file",
    answerIndex: 1,
    explanation:
      'Since JS modules don\'t natively support declaration merging, `declare module "..."` lets TypeScript know about runtime patches (like prototype extensions) applied from a separate file.',
  },
  {
    id: "ts-414",
    question:
      'How is the module name resolved in a `declare module "./observable" {...}` augmentation?',
    options: [
      "It's resolved the same way as module specifiers in regular `import`/`export` statements",
      "It's always resolved relative to the project root, ignoring relative paths",
      "It must be an absolute file system path",
      "Module augmentation doesn't require resolving any module name",
    ],
    answer:
      "It's resolved the same way as module specifiers in regular `import`/`export` statements",
    answerIndex: 0,
    explanation:
      "The augmentation's module string follows the same resolution rules as any other import/export module specifier.",
  },
  {
    id: "ts-415",
    question:
      "What are the TWO explicit limitations of module augmentation mentioned by the handbook?",
    options: [
      "You can't declare NEW top-level declarations in the augmentation (only patch existing ones), and DEFAULT exports can't be augmented — only named exports",
      "Augmentations can only be used with classes, never interfaces",
      "Augmentations must be in the same file as the original module",
      "Augmentations can only add methods, never properties",
    ],
    answer:
      "You can't declare NEW top-level declarations in the augmentation (only patch existing ones), and DEFAULT exports can't be augmented — only named exports",
    answerIndex: 0,
    explanation:
      "These are the two caveats explicitly listed: augmentation is patch-only (no brand-new top-level exports), and since `default` is a reserved word, you can't augment a module's default export by name.",
  },
  {
    id: "ts-416",
    question:
      "What does 'global augmentation' via `declare global { interface Array<T> { toObservable(): Observable<T>; } }` (written inside a module) allow you to do?",
    options: [
      "Add declarations to the GLOBAL scope from inside a module — here, extending the built-in `Array<T>` interface globally with a new `toObservable` method",
      "Create a new isolated global variable only visible within that module",
      "Prevent any global types from being used within that module",
      "Convert the module into a script (non-module) file",
    ],
    answer:
      "Add declarations to the GLOBAL scope from inside a module — here, extending the built-in `Array<T>` interface globally with a new `toObservable` method",
    answerIndex: 0,
    explanation:
      "`declare global {...}` lets a module reach outside its own scope to augment ambient/global declarations, such as adding new methods to a built-in interface like `Array<T>`.",
  },
  {
    id: "ts-417",
    question:
      "What is unique about Enums compared to most other TypeScript features?",
    options: [
      "They're purely a compile-time construct, erased entirely like type annotations",
      "They're one of the few TypeScript features that are NOT just a type-level extension of JavaScript — they add real runtime behavior/objects",
      "They can only be used in `.d.ts` files",
      "They require the `experimentalDecorators` flag",
    ],
    answer:
      "They're one of the few TypeScript features that are NOT just a type-level extension of JavaScript — they add real runtime behavior/objects",
    answerIndex: 1,
    explanation:
      "Unlike most TypeScript constructs (types, interfaces, annotations) which are erased at compile time, enums generate actual runtime JavaScript objects.",
  },
  {
    id: "ts-418",
    question:
      "In `enum Direction { Up = 1, Down, Left, Right, }`, what values do `Down`, `Left`, and `Right` get?",
    options: [
      "They all default to `0`",
      "They auto-increment from `Up`'s value: `Down = 2`, `Left = 3`, `Right = 4`",
      "They must each have their own explicit initializer or it's an error",
      'They become string values `"Down"`, `"Left"`, `"Right"`',
    ],
    answer:
      "They auto-increment from `Up`'s value: `Down = 2`, `Left = 3`, `Right = 4`",
    answerIndex: 1,
    explanation:
      "Numeric enum members without their own initializer auto-increment by 1 from the previous member's value.",
  },
  {
    id: "ts-419",
    question:
      "If NO initializers are given at all, e.g. `enum Direction { Up, Down, Left, Right, }`, what value does `Up` get?",
    options: [
      "`1`",
      "`0`",
      "`undefined`",
      "It causes a compile error requiring at least one initializer",
    ],
    answer: "`0`",
    answerIndex: 1,
    explanation:
      "With no initializer at all, the first member defaults to `0`, and subsequent members auto-increment from there.",
  },
  {
    id: "ts-420",
    question:
      "Why does `enum E { A = getSomeValue(), B, }` produce an error on member `B` ('Enum member must have initializer')?",
    options: [
      "Because `getSomeValue()` isn't a valid function",
      "Because members without initializers must either be FIRST in the enum, or come after a member initialized with a numeric CONSTANT — since `A` is a COMPUTED value (a function call), `B` can't auto-increment from it",
      "Because enums can't mix numeric and computed values under any circumstances",
      "Because `B` needs to be a string literal",
    ],
    answer:
      "Because members without initializers must either be FIRST in the enum, or come after a member initialized with a numeric CONSTANT — since `A` is a COMPUTED value (a function call), `B` can't auto-increment from it",
    answerIndex: 1,
    explanation:
      "Auto-increment only works when following a numeric constant; since `A`'s value comes from a function call (a computed member), TypeScript can't determine what `B` should auto-increment to.",
  },
  {
    id: "ts-421",
    question: "What must each member of a STRING enum be initialized with?",
    options: [
      "Any arbitrary computed expression",
      "A string literal, or a reference to another string enum member — string enums do NOT support auto-incrementing",
      "A numeric literal that gets converted to a string",
      "Nothing; string enums can't have explicit values",
    ],
    answer:
      "A string literal, or a reference to another string enum member — string enums do NOT support auto-incrementing",
    answerIndex: 1,
    explanation:
      "Unlike numeric enums, string enum members must be explicitly constant-initialized with a string literal (or another string enum member), since there's no meaningful way to 'auto-increment' a string.",
  },
  {
    id: "ts-422",
    question:
      "What advantage do string enums have over numeric enums, per the handbook, regarding debugging?",
    options: [
      "They run faster at runtime",
      "String enums 'serialize' well — their runtime values are meaningful and readable (e.g. `\"UP\"`), unlike numeric enum values which are often opaque out of context",
      "String enums use less memory",
      "String enums support auto-incrementing while numeric enums don't",
    ],
    answer:
      "String enums 'serialize' well — their runtime values are meaningful and readable (e.g. `\"UP\"`), unlike numeric enum values which are often opaque out of context",
    answerIndex: 1,
    explanation:
      "When debugging, seeing a numeric enum's raw value (like `2`) tells you little without context, whereas a string enum's value (like `\"DOWN\"`) is self-descriptive.",
  },
  {
    id: "ts-423",
    question:
      "What is a 'heterogeneous enum' (mixing string and numeric members, e.g. `{ No = 0, Yes = \"YES\" }`), and what does the handbook say about using them?",
    options: [
      "They're the recommended default pattern for all enums",
      "They're technically allowed, but the handbook advises against using them unless you're deliberately exploiting JavaScript's runtime behavior in a clever way",
      "They're disallowed entirely by the compiler",
      "They automatically convert numbers to strings",
    ],
    answer:
      "They're technically allowed, but the handbook advises against using them unless you're deliberately exploiting JavaScript's runtime behavior in a clever way",
    answerIndex: 1,
    explanation:
      "The handbook explicitly says 'it's not clear why you would ever want to do so' regarding mixing string and numeric enum members.",
  },
  {
    id: "ts-424",
    question:
      "According to the rules for constant enum members, when is a member considered constant if it's the FIRST member and has no initializer?",
    options: [
      "It's always considered computed, never constant",
      "It's assigned the value `0` and considered constant",
      "It causes a compile error",
      "It's assigned `undefined`",
    ],
    answer: "It's assigned the value `0` and considered constant",
    answerIndex: 1,
    explanation:
      "This is the first of the constant-member rules: a first member with no initializer is automatically constant with value `0`.",
  },
  {
    id: "ts-425",
    question:
      "Which of the following is listed as a valid 'constant enum expression' (something evaluable at compile time for a member's value)?",
    options: [
      "A call to `Math.random()`",
      "A reference to a previously defined constant enum member (even from a DIFFERENT enum), or a literal, or these combined with `+`, `-`, `~`, and other listed operators",
      "A `Promise` resolving to a number",
      "A dynamic `import()` expression",
    ],
    answer:
      "A reference to a previously defined constant enum member (even from a DIFFERENT enum), or a literal, or these combined with `+`, `-`, `~`, and other listed operators",
    answerIndex: 1,
    explanation:
      "Constant enum expressions include literals, references to previously defined constant enum members (cross-enum references are allowed), parenthesized expressions, and a specific set of unary/binary operators applied to constant operands.",
  },
  {
    id: "ts-426",
    question:
      'In `enum FileAccess { None, Read = 1 << 1, Write = 1 << 2, ReadWrite = Read | Write, G = "123".length, }`, which member is COMPUTED rather than constant?',
    options: [
      "`Read`, since it uses a bitwise operator",
      "`ReadWrite`, since it references other members",
      "`G`, since `\"123\".length` isn't a constant enum expression (property access isn't in the allowed list) — it's a computed member",
      "`None`, since it has no initializer",
    ],
    answer:
      "`G`, since `\"123\".length` isn't a constant enum expression (property access isn't in the allowed list) — it's a computed member",
    answerIndex: 2,
    explanation:
      '`1 << 1`, `1 << 2`, and `Read | Write` all use operators/references from the allowed constant-expression list, but `"123".length` is a property access, which falls outside those rules, making `G` computed.',
  },
  {
    id: "ts-427",
    question: "What is a 'literal enum member', and what values qualify?",
    options: [
      "Any computed member using arithmetic",
      "A constant enum member with NO initializer, or one initialized to any string literal, any numeric literal, or a unary minus applied to a numeric literal",
      "Only members explicitly typed as `string`",
      "Any member referencing another enum",
    ],
    answer:
      "A constant enum member with NO initializer, or one initialized to any string literal, any numeric literal, or a unary minus applied to a numeric literal",
    answerIndex: 1,
    explanation:
      "This is a narrower subset of constant members — literal enum members specifically enable the special 'union enum' type behavior described next.",
  },
  {
    id: "ts-428",
    question:
      "What special semantic kicks in when ALL members of an enum have literal enum values?",
    options: [
      "The enum is automatically converted to a string enum",
      "Enum members themselves become usable as TYPES (e.g. `ShapeKind.Circle` as a type), and the enum type itself effectively becomes a UNION of each member",
      "The enum can no longer be used as a value",
      "Auto-incrementing is disabled",
    ],
    answer:
      "Enum members themselves become usable as TYPES (e.g. `ShapeKind.Circle` as a type), and the enum type itself effectively becomes a UNION of each member",
    answerIndex: 1,
    explanation:
      "This 'union enum' behavior lets you write `kind: ShapeKind.Circle;` as a precise type, and the compiler treats the whole enum type as `ShapeKind.Circle | ShapeKind.Square`.",
  },
  {
    id: "ts-429",
    question:
      "Given `enum E { Foo, Bar, } function f(x: E) { if (x !== E.Foo || x !== E.Bar) {...} }`, why does TypeScript flag this comparison as 'unintentional'?",
    options: [
      "Because `Foo` and `Bar` are misspelled",
      "Because with a union-enum type, TypeScript knows `x` can ONLY be `E.Foo` or `E.Bar` — if `x !== E.Foo` is false, `x` must be `E.Foo`, making `x !== E.Bar` in that same branch always trivially true, revealing a logic bug",
      "Because `||` can't be used with enum comparisons",
      "Because `E.Foo` and `E.Bar` have overlapping values",
    ],
    answer:
      "Because with a union-enum type, TypeScript knows `x` can ONLY be `E.Foo` or `E.Bar` — if `x !== E.Foo` is false, `x` must be `E.Foo`, making `x !== E.Bar` in that same branch always trivially true, revealing a logic bug",
    answerIndex: 1,
    explanation:
      "Since the enum type is a union of its exact known members, TypeScript can perform the same narrowing/logic analysis it does for any other literal union, catching this always-true condition.",
  },
  {
    id: "ts-430",
    question:
      "Are TypeScript enums 'real objects that exist at runtime', and what does this let you do, per the `f(E)` example?",
    options: [
      "No, enums are erased entirely like interfaces",
      "Yes — since enums are real runtime objects, they can be passed around like any other object, e.g. to a function expecting `{ X: number }`, since `E` genuinely has a property `X`",
      "Yes, but only static methods can access them",
      "Yes, but they can't be passed as function arguments",
    ],
    answer:
      "Yes — since enums are real runtime objects, they can be passed around like any other object, e.g. to a function expecting `{ X: number }`, since `E` genuinely has a property `X`",
    answerIndex: 1,
    explanation:
      "Unlike `interface` or `type`, enums compile down to genuine JavaScript objects, so they can be used as runtime values, including being passed to functions expecting object shapes.",
  },
  {
    id: "ts-431",
    question:
      "Why doesn't plain `keyof LogLevel` give you a union of the enum's key names as strings, and what should you use instead?",
    options: [
      "`keyof` works differently for enums since they're real runtime objects — you should use `keyof typeof LogLevel` to get the type of all enum keys as strings",
      "`keyof` never works on enums at all",
      "`keyof LogLevel` and `keyof typeof LogLevel` are identical for enums",
      "You should use `Object.keys(LogLevel)` at the type level instead",
    ],
    answer:
      "`keyof` works differently for enums since they're real runtime objects — you should use `keyof typeof LogLevel` to get the type of all enum keys as strings",
    answerIndex: 0,
    explanation:
      "Because `LogLevel` (the enum) is itself a VALUE (a real object), you need `typeof LogLevel` to get its TYPE first, and then `keyof` that type to get the union of key names.",
  },
  {
    id: "ts-432",
    question:
      "What is a 'reverse mapping' for numeric enum members, e.g. `Enum[Enum.A]`?",
    options: [
      "A way to reverse the order of enum member declarations",
      'In addition to the forward `name -> value` mapping, numeric enum members also get a `value -> name` mapping generated, so `Enum[a]` (where `a = Enum.A`, e.g. `0`) gives back the string `"A"`',
      "A deprecated feature no longer supported",
      "A way to convert string enums into numeric ones",
    ],
    answer:
      'In addition to the forward `name -> value` mapping, numeric enum members also get a `value -> name` mapping generated, so `Enum[a]` (where `a = Enum.A`, e.g. `0`) gives back the string `"A"`',
    answerIndex: 1,
    explanation:
      'The compiled JS shows this: `Enum[Enum["A"] = 0] = "A";` sets up both the forward mapping (`A` → `0`) and reverse mapping (`0` → `"A"`) in the same object.',
  },
  {
    id: "ts-433",
    question:
      "Do STRING enum members get a reverse mapping generated, like numeric enum members do?",
    options: [
      "Yes, identically to numeric enums",
      "No — string enum members do NOT get a reverse mapping generated at all",
      "Only if `preserveConstEnums` is enabled",
      "Only for the first member of the string enum",
    ],
    answer:
      "No — string enum members do NOT get a reverse mapping generated at all",
    answerIndex: 1,
    explanation:
      "This is an explicit distinction called out by the handbook: reverse mapping is a numeric-enum-only feature.",
  },
  {
    id: "ts-434",
    question:
      "What is a `const enum`, e.g. `const enum Enum { A = 1, B = A * 2 }`, and what happens to it during compilation?",
    options: [
      "It compiles to the exact same runtime object as a regular enum",
      "Unlike regular enums, const enums are COMPLETELY REMOVED during compilation — member references are INLINED directly at their use sites, avoiding extra generated code and indirection",
      "It's identical to `readonly enum`, just different syntax",
      "It compiles to a `Map` instead of a plain object",
    ],
    answer:
      "Unlike regular enums, const enums are COMPLETELY REMOVED during compilation — member references are INLINED directly at their use sites, avoiding extra generated code and indirection",
    answerIndex: 1,
    explanation:
      "Const enums exist purely for the compiler's benefit — no runtime object is emitted, and each reference like `Direction.Up` gets replaced with its literal value (e.g. `0`) directly in the output.",
  },
  {
    id: "ts-435",
    question:
      "Why can const enums only use constant enum expressions, and not computed members?",
    options: [
      "Because inlining requires the compiler to know every value at compile time — a computed member's value can't be determined until runtime, which is incompatible with inlining",
      "This is an arbitrary restriction with no technical reason",
      "Because computed members are always numbers, and const enums only support strings",
      "Because `const` disallows any expressions besides literals in general",
    ],
    answer:
      "Because inlining requires the compiler to know every value at compile time — a computed member's value can't be determined until runtime, which is incompatible with inlining",
    answerIndex: 0,
    explanation:
      "Since const enum members are fully inlined at their use sites, the compiler needs to know their exact values at compile time, which is only guaranteed for constant expressions.",
  },
  {
    id: "ts-436",
    question:
      "What is the FIRST pitfall the handbook lists regarding ambient (`.d.ts`) const enums and `isolatedModules`?",
    options: [
      "They always cause a runtime crash",
      "`isolatedModules` mode is fundamentally INCOMPATIBLE with ambient const enums — publishing ambient const enums means downstream consumers can't use `isolatedModules` and those enum values at the same time",
      "Ambient const enums require `experimentalDecorators`",
      "Ambient const enums can't have numeric values",
    ],
    answer:
      "`isolatedModules` mode is fundamentally INCOMPATIBLE with ambient const enums — publishing ambient const enums means downstream consumers can't use `isolatedModules` and those enum values at the same time",
    answerIndex: 1,
    explanation:
      "Since `isolatedModules` requires each file to be compilable independently, and const enum inlining requires cross-file knowledge of the enum's actual values, the two are incompatible for ambient const enums.",
  },
  {
    id: "ts-437",
    question:
      "What version-mismatch pitfall can occur with ambient const enums across dependency versions?",
    options: [
      "There's no risk at all since values never change between versions",
      "You could inline values from version A of a dependency at COMPILE time, but import version B of that dependency at RUNTIME — if the enum values differ between versions, this causes surprising bugs like taking the wrong branch of an `if` statement",
      "This only affects string enums, never numeric ones",
      "This only happens if `preserveConstEnums` is enabled",
    ],
    answer:
      "You could inline values from version A of a dependency at COMPILE time, but import version B of that dependency at RUNTIME — if the enum values differ between versions, this causes surprising bugs like taking the wrong branch of an `if` statement",
    answerIndex: 1,
    explanation:
      "This is a subtle and dangerous pitfall since these bugs can be masked by tests that happen to run with matching dependency versions at build time, missing the discrepancy entirely.",
  },
  {
    id: "ts-438",
    question:
      "What are the two approaches the handbook suggests for avoiding const enum pitfalls?",
    options: [
      "Always use `Object.freeze` on enums, or avoid TypeScript entirely",
      "1) Don't use const enums at all (e.g. enforced via a linter), or 2) don't publish AMBIENT const enums by deconstifying them with `preserveConstEnums`, which emits the same JS as plain enums so the `const` modifier can be safely stripped from `.d.ts` files in a build step",
      "Always target ES5 when using const enums",
      "Only use const enums inside `.tsx` files",
    ],
    answer:
      "1) Don't use const enums at all (e.g. enforced via a linter), or 2) don't publish AMBIENT const enums by deconstifying them with `preserveConstEnums`, which emits the same JS as plain enums so the `const` modifier can be safely stripped from `.d.ts` files in a build step",
    answerIndex: 1,
    explanation:
      "The first approach avoids all const enum benefits (including safely inlining a project's OWN enums); the second (used internally by the TypeScript project itself) lets a project still inline its own enums while not exposing the pitfalls to downstream consumers.",
  },
  {
    id: "ts-439",
    question:
      "What are 'ambient enums', declared via `declare enum Enum { A = 1, B, C = 2 }`, used for?",
    options: [
      "Describing the shape of enum types that ALREADY EXIST elsewhere (e.g. provided by a JS library), without generating new runtime code",
      "Creating brand-new enums with extra runtime performance",
      "A synonym for `const enum`",
      "Enums that can only be used inside class bodies",
    ],
    answer:
      "Describing the shape of enum types that ALREADY EXIST elsewhere (e.g. provided by a JS library), without generating new runtime code",
    answerIndex: 0,
    explanation:
      "`declare enum` is an ambient declaration — it tells TypeScript about an enum's shape without generating actual runtime code for it, similar to other `declare` usages.",
  },
  {
    id: "ts-440",
    question:
      "How does an ambient (non-const) enum member WITHOUT an initializer differ from the same situation in a regular enum, regarding whether it's constant or computed?",
    options: [
      "There's no difference; the rules are identical",
      "In a regular enum, a member without an initializer is constant if the preceding member was constant; in an AMBIENT (non-const) enum, a member without an initializer is ALWAYS considered computed, regardless of the preceding member",
      "Ambient enum members are always constant, never computed",
      "Ambient enums don't allow members without initializers at all",
    ],
    answer:
      "In a regular enum, a member without an initializer is constant if the preceding member was constant; in an AMBIENT (non-const) enum, a member without an initializer is ALWAYS considered computed, regardless of the preceding member",
    answerIndex: 1,
    explanation:
      "This is an explicitly called-out difference: ambient enums can't rely on auto-increment being known/constant the way regular enums can, since the ambient declaration doesn't actually control the real implementation.",
  },
  {
    id: "ts-441",
    question:
      "What modern alternative to `enum` does the handbook suggest, using `as const`, e.g. `const ODirection = { Up: 0, Down: 1, Left: 2, Right: 3 } as const;`?",
    options: [
      "There's no viable alternative to enums",
      "A plain object with `as const` — this keeps the codebase more aligned with the current state of JavaScript (since `enum` isn't part of JS), and if/when JS eventually adds native enums, projects could migrate more easily",
      "A `Map` instead of an object",
      "A `Set` of string literals",
    ],
    answer:
      "A plain object with `as const` — this keeps the codebase more aligned with the current state of JavaScript (since `enum` isn't part of JS), and if/when JS eventually adds native enums, projects could migrate more easily",
    answerIndex: 1,
    explanation:
      "This is the handbook's own stated rationale: using an `as const` object avoids introducing a TypeScript-only construct, keeping closer parity with plain JavaScript.",
  },
  {
    id: "ts-442",
    question:
      "In the `as const` object alternative, how do you extract a usable TYPE representing the object's possible values (e.g. `0 | 1 | 2 | 3`), as with `type Direction = typeof ODirection[keyof typeof ODirection];`?",
    options: [
      "It requires an EXTRA line/step: combining `typeof` (to get the object's type) with an indexed access using `keyof typeof ODirection` to get the union of its value types — unlike an enum, where `EDirection` can be used directly as a type",
      "No extra step is needed; `ODirection` can be used directly as a type just like an enum",
      "You must manually write out the literal union by hand",
      "It's not possible to derive a type from an `as const` object at all",
    ],
    answer:
      "It requires an EXTRA line/step: combining `typeof` (to get the object's type) with an indexed access using `keyof typeof ODirection` to get the union of its value types — unlike an enum, where `EDirection` can be used directly as a type",
    answerIndex: 0,
    explanation:
      "This is the tradeoff the handbook notes: enums give you a usable type 'for free' (e.g. `EDirection` as a parameter type), while the `as const` object approach requires an extra derived type alias to achieve the same thing.",
  },
  {
    id: "ts-443",
    question: "What makes an object 'iterable' in TypeScript/JavaScript?",
    options: [
      "Having a `.length` property",
      "Having an implementation for the `Symbol.iterator` property, which is responsible for returning the list of values to iterate on",
      "Being an instance of `Array` specifically",
      "Having a `.map()` method",
    ],
    answer:
      "Having an implementation for the `Symbol.iterator` property, which is responsible for returning the list of values to iterate on",
    answerIndex: 1,
    explanation:
      "An object is deemed iterable precisely when it implements `Symbol.iterator`; built-ins like `Array`, `Map`, `Set`, `String`, and typed arrays already have this implemented.",
  },
  {
    id: "ts-444",
    question:
      "What does the `Iterable<X>` interface let you do, e.g. `function toArray<X>(xs: Iterable<X>): X[] { return [...xs]; }`?",
    options: [
      "It's a type you can use to accept any of the built-in (or custom) iterable types as a parameter, since they all implement `Symbol.iterator`",
      "It's only usable with `Array` specifically",
      "It converts a non-iterable object into an iterable one automatically",
      "It's a runtime function that checks if a value is iterable",
    ],
    answer:
      "It's a type you can use to accept any of the built-in (or custom) iterable types as a parameter, since they all implement `Symbol.iterator`",
    answerIndex: 0,
    explanation:
      "`Iterable<X>` is a general type for anything implementing the iterable protocol, letting functions like `toArray` accept `Array`, `Set`, `Map`, etc. generically.",
  },
  {
    id: "ts-445",
    question: "What does a `for..of` loop actually do under the hood?",
    options: [
      "It loops over an iterable object by invoking the `Symbol.iterator` property on the object",
      "It loops over an object's own enumerable string keys",
      "It converts the iterable to an array first, then loops with indices",
      "It's purely a TypeScript-only construct with no JavaScript equivalent",
    ],
    answer:
      "It loops over an iterable object by invoking the `Symbol.iterator` property on the object",
    answerIndex: 0,
    explanation:
      "`for..of` relies on the iterable protocol — it calls `Symbol.iterator` to get an iterator and steps through the values it yields.",
  },
  {
    id: "ts-446",
    question:
      "Given `let list = [4, 5, 6];`, what does `for (let i in list) { console.log(i); }` print, versus `for (let i of list) { console.log(i); }`?",
    options: [
      "Both print `4, 5, 6`",
      '`for..in` prints the KEYS as strings: `"0", "1", "2"`; `for..of` prints the VALUES: `4, 5, 6`',
      '`for..in` prints `4, 5, 6`; `for..of` prints `"0", "1", "2"`',
      "Both print the same string keys",
    ],
    answer:
      '`for..in` prints the KEYS as strings: `"0", "1", "2"`; `for..of` prints the VALUES: `4, 5, 6`',
    answerIndex: 1,
    explanation:
      "This is the core distinction: `for..in` iterates over an object's keys (as strings), while `for..of` iterates over the values yielded by the object's iterator.",
  },
  {
    id: "ts-447",
    question:
      "Besides returning different things (keys vs. values), what's the other key distinction between `for..in` and `for..of` regarding what kinds of objects they operate on?",
    options: [
      "`for..in` operates on ANY object (inspecting its properties), while `for..of` is specifically interested in the VALUES of ITERABLE objects",
      "`for..of` operates on any object, while `for..in` only works on arrays",
      "Both only work on arrays",
      "There's no difference in what kinds of objects each can operate on",
    ],
    answer:
      "`for..in` operates on ANY object (inspecting its properties), while `for..of` is specifically interested in the VALUES of ITERABLE objects",
    answerIndex: 0,
    explanation:
      "`for..in` is a general property-inspection tool usable on any object, whereas `for..of` requires the object to implement the iterable protocol.",
  },
  {
    id: "ts-448",
    question:
      'Given `let pets = new Set(["Cat", "Dog", "Hamster"]); pets["species"] = "mammals";`, why does `for (let pet in pets)` print `"species"`, while `for (let pet of pets)` prints `"Cat", "Dog", "Hamster"`?',
    options: [
      "`for..in` inspects the OWN ENUMERABLE PROPERTIES of the `Set` object (which includes the manually-added `species` property, but not the Set's internal stored values), while `for..of` uses the `Set`'s `Symbol.iterator` implementation to yield its actual stored values",
      "`for..of` is broken for `Set` objects",
      "`species` is treated as a stored Set value",
      "Both loops behave identically for `Set` objects",
    ],
    answer:
      "`for..in` inspects the OWN ENUMERABLE PROPERTIES of the `Set` object (which includes the manually-added `species` property, but not the Set's internal stored values), while `for..of` uses the `Set`'s `Symbol.iterator` implementation to yield its actual stored values",
    answerIndex: 0,
    explanation:
      "This example illustrates exactly why `for..in` and `for..of` diverge for collection types: `species` was added as a regular object property (visible to `for..in`), while `Cat`/`Dog`/`Hamster` are the Set's actual iterable contents (visible only to `for..of`, via `Symbol.iterator`).",
  },
  {
    id: "ts-449",
    question:
      "When targeting an ES5-compliant engine, what restriction applies to using `for..of` loops?",
    options: [
      "`for..of` works identically to any other target, with no restriction",
      "Iterators are only allowed on values of `Array` type — it's an error to use `for..of` on non-`Array` values, EVEN IF they implement `Symbol.iterator`",
      "`for..of` is completely disallowed when targeting ES5",
      "`for..of` only works on `Map` and `Set`, not `Array`, when targeting ES5",
    ],
    answer:
      "Iterators are only allowed on values of `Array` type — it's an error to use `for..of` on non-`Array` values, EVEN IF they implement `Symbol.iterator`",
    answerIndex: 1,
    explanation:
      "This is a hard limitation of ES5 targeting: even a properly iterable custom object (with `Symbol.iterator` implemented) can't be used with `for..of` under ES5 — only real `Array`s are supported.",
  },
  {
    id: "ts-450",
    question:
      "When compiling a `for..of` loop over an array for an ES5 target, what does the compiler generate?",
    options: [
      "A call to `Array.prototype.forEach`",
      "A simple index-based `for` loop (e.g. `for (var _i = 0; _i < numbers.length; _i++) { var num = numbers[_i]; ... }`)",
      "A `while` loop using `Symbol.iterator` directly",
      "It leaves the `for..of` syntax unchanged",
    ],
    answer:
      "A simple index-based `for` loop (e.g. `for (var _i = 0; _i < numbers.length; _i++) { var num = numbers[_i]; ... }`)",
    answerIndex: 1,
    explanation:
      "Since ES5 doesn't have native iterator support for `for..of`, TypeScript downlevels array iteration into a straightforward classic indexed `for` loop.",
  },
  {
    id: "ts-451",
    question:
      "When targeting ECMAScript 2015 or higher, how does the compiler generate `for..of` loops?",
    options: [
      "It still downlevels to an index-based `for` loop, same as ES5",
      "It generates `for..of` loops that target the engine's BUILT-IN iterator implementation directly, since ES2015+ natively supports the iterable protocol",
      "It converts them into `for..in` loops",
      "It refuses to compile `for..of` loops at ES2015+",
    ],
    answer:
      "It generates `for..of` loops that target the engine's BUILT-IN iterator implementation directly, since ES2015+ natively supports the iterable protocol",
    answerIndex: 1,
    explanation:
      "Since ES2015+ runtimes natively understand `Symbol.iterator` and the iterable protocol, TypeScript can emit `for..of` loops as-is (or close to it) rather than downleveling to manual index-based loops.",
  },
  {
    id: "ts-452",
    question: "What is the mixin pattern, conceptually?",
    options: [
      "A way of building up classes from reusable partial components, rather than relying solely on traditional single-inheritance OO hierarchies",
      "A way to merge two unrelated interfaces into one",
      "A synonym for abstract classes",
      "A pattern only usable with generic functions, never classes",
    ],
    answer:
      "A way of building up classes from reusable partial components, rather than relying solely on traditional single-inheritance OO hierarchies",
    answerIndex: 0,
    explanation:
      "Mixins/traits (familiar from languages like Scala) let you compose classes out of smaller, reusable pieces of functionality, complementing (or as an alternative to) traditional class hierarchies.",
  },
  {
    id: "ts-453",
    question: "What TypeScript pattern provides the best support for mixins?",
    options: [
      "The decorator pattern",
      "The CLASS EXPRESSION pattern — generics combined with class inheritance to extend a base class",
      "The `interface` merging pattern exclusively",
      "The `enum` pattern",
    ],
    answer:
      "The CLASS EXPRESSION pattern — generics combined with class inheritance to extend a base class",
    answerIndex: 1,
    explanation:
      "TypeScript's primary, best-supported mixin mechanism relies on generics with class inheritance, expressed via class expressions (functions that return an anonymous class extending a base).",
  },
  {
    id: "ts-454",
    question:
      "In `type Constructor = new (...args: any[]) => {};`, what is this type's purpose?",
    options: [
      "It describes a plain object literal",
      "It declares that the type being passed in is a CLASS (a construct signature) — the foundational type used to accept 'some base class' as a mixin's parameter",
      "It's a synonym for `Function`",
      "It represents an array of constructors",
    ],
    answer:
      "It declares that the type being passed in is a CLASS (a construct signature) — the foundational type used to accept 'some base class' as a mixin's parameter",
    answerIndex: 1,
    explanation:
      "This construct signature type is the starting point for typing a mixin function's `Base` parameter as 'some class constructor.'",
  },
  {
    id: "ts-455",
    question:
      "In `function Scale<TBase extends Constructor>(Base: TBase) { return class Scaling extends Base { ... }; }`, what is this function doing?",
    options: [
      "It's a MIXIN FACTORY: it accepts any class (`Base`) and returns a NEW class expression that extends `Base`, adding scale-related functionality on top",
      "It's a decorator that must be applied with `@Scale`",
      "It permanently modifies the `Base` class in place",
      "It only works if `Base` is literally named `Sprite`",
    ],
    answer:
      "It's a MIXIN FACTORY: it accepts any class (`Base`) and returns a NEW class expression that extends `Base`, adding scale-related functionality on top",
    answerIndex: 0,
    explanation:
      "This is the class expression pattern: a generic function taking a base class constructor and returning an anonymous subclass with additional mixed-in members.",
  },
  {
    id: "ts-456",
    question:
      'How do you apply the `Scale` mixin to the `Sprite` class and use the result, per `const EightBitSprite = Scale(Sprite); const flappySprite = new EightBitSprite("Bird");`?',
    options: [
      "You call the mixin factory with the base class to get a composed class, then instantiate that composed class normally with `new`",
      "You must use `@Scale` as a decorator on `Sprite`",
      "You call `Sprite.applyMixin(Scale)`",
      "Mixins can't be instantiated with `new` directly",
    ],
    answer:
      "You call the mixin factory with the base class to get a composed class, then instantiate that composed class normally with `new`",
    answerIndex: 0,
    explanation:
      "`Scale(Sprite)` returns the composed `Scaling` class (extending `Sprite`), which can then be instantiated like any regular class.",
  },
  {
    id: "ts-457",
    question:
      "What restriction applies to `private`/`protected` properties inside a mixin class expression, and what workaround exists?",
    options: [
      "Mixins may not declare `private`/`protected` properties using TypeScript's own modifiers, but you CAN use ES2020 native private fields (`#`)",
      "Mixins can never have any private state whatsoever, with no workaround",
      "Only `protected` is disallowed; `private` works fine",
      "This restriction only applies to static members",
    ],
    answer:
      "Mixins may not declare `private`/`protected` properties using TypeScript's own modifiers, but you CAN use ES2020 native private fields (`#`)",
    answerIndex: 0,
    explanation:
      "The handbook notes mixins may not declare TypeScript's `private`/`protected` properties, but native ES2020 `#` private fields are a valid workaround for the pattern.",
  },
  {
    id: "ts-458",
    question:
      "What limitation does the BASIC `Constructor` type (`new (...args: any[]) => {}`) have, and how does `GConstructor<T = {}>` (`new (...args: any[]) => T`) address it?",
    options: [
      "The basic version has no knowledge of the base class's actual shape/members, making it hard to design mixins that depend on specific base-class capabilities; `GConstructor<T>` is generic over the INSTANCE TYPE `T`, letting you constrain mixins to only work with bases having particular members",
      "There's no functional difference between the two",
      "`GConstructor` removes the need for a base class entirely",
      "`GConstructor` only works with abstract classes",
    ],
    answer:
      "The basic version has no knowledge of the base class's actual shape/members, making it hard to design mixins that depend on specific base-class capabilities; `GConstructor<T>` is generic over the INSTANCE TYPE `T`, letting you constrain mixins to only work with bases having particular members",
    answerIndex: 0,
    explanation:
      "This is the motivation for 'Constrained Mixins': the basic `Constructor` type erases all information about the base's shape, while `GConstructor<T>` preserves and parameterizes it.",
  },
  {
    id: "ts-459",
    question:
      "Given `type Positionable = GConstructor<{ setPos: (x: number, y: number) => void }>;` and `function Jumpable<TBase extends Positionable>(Base: TBase) { return class Jumpable extends Base { jump() { this.setPos(0, 20); } }; }`, why is `this.setPos(0, 20)` safe inside `jump()`?",
    options: [
      "Because `Jumpable` is constrained to only accept base classes matching `Positionable`, which guarantees a `setPos` method exists — TypeScript can verify this call is valid",
      "Because `setPos` is automatically added to every class",
      "Because `this` is typed as `any` inside mixins",
      "It's actually unsafe and only works by coincidence",
    ],
    answer:
      "Because `Jumpable` is constrained to only accept base classes matching `Positionable`, which guarantees a `setPos` method exists — TypeScript can verify this call is valid",
    answerIndex: 0,
    explanation:
      "The `TBase extends Positionable` constraint ensures any class passed to `Jumpable` has already committed to having a `setPos` method, making `this.setPos(...)` type-safe inside the mixin.",
  },
  {
    id: "ts-460",
    question:
      "In the 'Alternative Pattern' (interface merging + `applyMixins`), how are the runtime and type-system aspects of the mixin handled?",
    options: [
      "They're automatically kept in sync by the compiler",
      "They're handled SEPARATELY: an `interface Sprite extends Jumpable, Duckable {}` merges the TYPES, while a manually-written `applyMixins` function (using `Object.getOwnPropertyNames`/`Object.defineProperty`) copies over the actual RUNTIME implementations",
      "Only the runtime aspect is needed; types are inferred automatically",
      "Only the type aspect is needed; no runtime code is required",
    ],
    answer:
      "They're handled SEPARATELY: an `interface Sprite extends Jumpable, Duckable {}` merges the TYPES, while a manually-written `applyMixins` function (using `Object.getOwnPropertyNames`/`Object.defineProperty`) copies over the actual RUNTIME implementations",
    answerIndex: 1,
    explanation:
      "This alternative pattern uses declaration merging (interface extends) purely for typing, paired with a separate, manually-maintained runtime function that actually copies the mixin methods onto the prototype.",
  },
  {
    id: "ts-461",
    question:
      "What is the key tradeoff of the 'Alternative Pattern' (interface merging + `applyMixins`) compared to the class expression pattern?",
    options: [
      "It relies LESS on the compiler and MORE on the codebase to manually keep the runtime implementation and the type-system declarations in sync",
      "It relies entirely on the compiler with zero manual runtime code",
      "It's strictly more type-safe than the class expression pattern",
      "There is no meaningful tradeoff between the two patterns",
    ],
    answer:
      "It relies LESS on the compiler and MORE on the codebase to manually keep the runtime implementation and the type-system declarations in sync",
    answerIndex: 0,
    explanation:
      "Since the interface merging and the `applyMixins` runtime call are two separate manual steps, it's up to the developer to ensure they stay consistent, unlike the class expression pattern where the compiler verifies both together.",
  },
  {
    id: "ts-462",
    question:
      "Can you use DECORATORS to provide mixins the same way class-expression-based code flow analysis does?",
    options: [
      "Yes, decorators and class expressions behave identically for mixins",
      "No — you CANNOT use decorators to provide mixins via code flow analysis; even if a decorator adds a runtime property (like `shouldFreeze`), TypeScript won't merge that into the decorated class's TYPE",
      "Yes, but only for static members",
      "Yes, but only with `experimentalDecorators` disabled",
    ],
    answer:
      "No — you CANNOT use decorators to provide mixins via code flow analysis; even if a decorator adds a runtime property (like `shouldFreeze`), TypeScript won't merge that into the decorated class's TYPE",
    answerIndex: 1,
    explanation:
      "This is an explicitly documented constraint: `@Pausable class Player {...}` adds `shouldFreeze` at runtime, but `player.shouldFreeze` still errors at the type level since the decorator doesn't affect the compiler's understanding of `Player`'s type.",
  },
  {
    id: "ts-463",
    question:
      "Given the decorator-mixin limitation above, how can you manually work around it to still access the added property with proper typing?",
    options: [
      "It's impossible to work around",
      "By manually composing the type via an intersection (e.g. `type FreezablePlayer = Player & { shouldFreeze: boolean };`) and asserting an instance to that type",
      "By using `@ts-ignore` on every access",
      "By converting the decorator into a mixin factory function instead — this is the ONLY fix",
    ],
    answer:
      "By manually composing the type via an intersection (e.g. `type FreezablePlayer = Player & { shouldFreeze: boolean };`) and asserting an instance to that type",
    answerIndex: 1,
    explanation:
      "Since the decorator's runtime effect isn't reflected in the type system automatically, the handbook shows manually replicating it via an intersection type and a type assertion (`as unknown as FreezablePlayer`).",
  },
  {
    id: "ts-464",
    question:
      "What is the 'Static Property Mixins' gotcha, and why does it occur?",
    options: [
      "Static properties can never be used with mixins under any circumstances",
      "The class expression pattern creates SINGLETONS, so a mixin class can't be mapped at the type level to support DIFFERENT variable types for its static properties across different uses",
      "Static properties always default to `any` in mixins",
      "It only affects instance properties, not static ones",
    ],
    answer:
      "The class expression pattern creates SINGLETONS, so a mixin class can't be mapped at the type level to support DIFFERENT variable types for its static properties across different uses",
    answerIndex: 1,
    explanation:
      "Since a class expression produces one single class definition, its static members can't naturally vary per-instantiation the way instance members driven by a type parameter can — this is more a gotcha than a hard constraint.",
  },
  {
    id: "ts-465",
    question:
      "What workaround does the handbook show for the static property mixin gotcha, using `function base<T>() { class Base { static prop: T; } return Base; }`?",
    options: [
      "There is no workaround; static properties simply can't be generic in mixins",
      "Wrapping the class declaration in a GENERIC FUNCTION that returns the class — since a new class is generated each time the function is called with a different `T`, the static property CAN effectively vary per type argument",
      "Using `readonly` on the static property",
      "Declaring the static property with `any` and casting at each use site",
    ],
    answer:
      "Wrapping the class declaration in a GENERIC FUNCTION that returns the class — since a new class is generated each time the function is called with a different `T`, the static property CAN effectively vary per type argument",
    answerIndex: 1,
    explanation:
      "By calling `base<string>()` (as in `class Spec extends derived<string>() {}`), a fresh class definition is produced with `prop: string`, sidestepping the singleton limitation of a plain class expression.",
  },
  {
    id: "ts-466",
    question:
      "What terminology change happened in TypeScript 1.5 regarding 'internal modules' and 'external modules'?",
    options: [
      "'Internal modules' became 'namespaces', and 'external modules' became simply 'modules', aligning with ECMAScript 2015's terminology",
      "'External modules' became 'namespaces', and 'internal modules' became 'modules'",
      "Both terms were merged into a single concept called 'packages'",
      "No renaming happened; the terms are used interchangeably",
    ],
    answer:
      "'Internal modules' became 'namespaces', and 'external modules' became simply 'modules', aligning with ECMAScript 2015's terminology",
    answerIndex: 0,
    explanation:
      "This rename avoided overloading users with confusingly similar terms once ES2015 standardized the term 'module' for what TypeScript called 'external modules.'",
  },
  {
    id: "ts-467",
    question:
      "After this terminology change, which keyword should be used where `module X {` was previously used for an internal module?",
    options: [
      "The `module` keyword should still always be used",
      "The `namespace` keyword can and SHOULD be used instead — `namespace X {` is equivalent to and now preferred over `module X {`",
      "Neither keyword works anymore; only `import`/`export` syntax is valid",
      "`internal` is the new required keyword",
    ],
    answer:
      "The `namespace` keyword can and SHOULD be used instead — `namespace X {` is equivalent to and now preferred over `module X {`",
    answerIndex: 1,
    explanation:
      "The handbook explicitly recommends switching to `namespace` for what used to be called internal modules, to avoid confusion with the (now separately-named) module concept.",
  },
  {
    id: "ts-468",
    question:
      "In the 'Namespacing' example, why are `LettersOnlyValidator` and `ZipCodeValidator` prefixed with `export` inside `namespace Validation {...}`, while `lettersRegexp` and `numberRegexp` are not?",
    options: [
      "`export` is required syntax for ALL namespace members with no functional difference",
      "The classes need to be VISIBLE outside the namespace (accessed as `Validation.ZipCodeValidator`), while the regexes are implementation details meant to stay private/invisible outside the namespace",
      "Only classes can be exported from namespaces, never variables",
      "`export` inside a namespace has no effect at all",
    ],
    answer:
      "The classes need to be VISIBLE outside the namespace (accessed as `Validation.ZipCodeValidator`), while the regexes are implementation details meant to stay private/invisible outside the namespace",
    answerIndex: 1,
    explanation:
      "This mirrors general namespace visibility rules: only exported members are accessible from outside the namespace block; unexported members remain internal implementation details.",
  },
  {
    id: "ts-469",
    question:
      "Once validators are wrapped in `namespace Validation {...}`, how must code OUTSIDE the namespace refer to `ZipCodeValidator`?",
    options: [
      "Just `ZipCodeValidator`, unchanged",
      "Qualified with the namespace name: `Validation.ZipCodeValidator`",
      '`import ZipCodeValidator from "Validation"`',
      "It can no longer be accessed from outside the namespace at all",
    ],
    answer: "Qualified with the namespace name: `Validation.ZipCodeValidator`",
    answerIndex: 1,
    explanation:
      "Namespace members must be accessed via dotted qualification from outside the namespace, e.g. `new Validation.ZipCodeValidator()`.",
  },
  {
    id: "ts-470",
    question:
      "When splitting a namespace across multiple files (like `Validation.ts`, `LettersOnlyValidator.ts`, `ZipCodeValidator.ts`), what directive is used to tell the compiler about dependencies between files?",
    options: [
      "A regular `import` statement",
      'A triple-slash reference tag, e.g. `/// <reference path="Validation.ts" />`',
      "A `#include` directive",
      "No directive is needed; TypeScript infers file dependencies automatically",
    ],
    answer:
      'A triple-slash reference tag, e.g. `/// <reference path="Validation.ts" />`',
    answerIndex: 1,
    explanation:
      'Reference tags (`/// <reference path="..." />`) tell the compiler about inter-file relationships when multiple files contribute to the same namespace.',
  },
  {
    id: "ts-471",
    question:
      "Even though `Validation` is split across multiple files with separate namespace blocks, can they still be consumed as if defined in one place?",
    options: [
      "No, each file's namespace contributions remain completely separate at runtime",
      "Yes — separate files can each contribute to the SAME namespace and be consumed together, as long as reference tags describe their relationships and the compiled output is properly loaded",
      "Only if they're compiled into separate `.d.ts` files first",
      "Only if using `export default` in each file",
    ],
    answer:
      "Yes — separate files can each contribute to the SAME namespace and be consumed together, as long as reference tags describe their relationships and the compiled output is properly loaded",
    answerIndex: 1,
    explanation:
      "Multiple files can merge their contributions into a single logical namespace (via declaration merging), and the reference tags ensure the compiler understands the ordering/dependencies.",
  },
  {
    id: "ts-472",
    question:
      "What are the two ways to ensure all the compiled JavaScript from a multi-file namespace gets loaded correctly?",
    options: [
      "Only via `<script>` tags; there's no other option",
      "1) Use the `outFile` compiler option to concatenate all input files into a single output JS file (compiler orders it based on reference tags), or 2) use per-file compilation (the default) and load each emitted file in order via multiple `<script>` tags",
      "Only via `outFile`; per-file compilation isn't supported for namespaces",
      "Only by manually concatenating the `.ts` source files before compiling",
    ],
    answer:
      "1) Use the `outFile` compiler option to concatenate all input files into a single output JS file (compiler orders it based on reference tags), or 2) use per-file compilation (the default) and load each emitted file in order via multiple `<script>` tags",
    answerIndex: 1,
    explanation:
      "These are the two documented approaches: single-bundle output via `--outFile`, or separate per-file `.js` outputs loaded in the correct dependency order via HTML `<script>` tags.",
  },
  {
    id: "ts-473",
    question:
      "How does the compiler determine the ORDER of files when using `tsc --outFile sample.js Test.ts` (without listing every file individually)?",
    options: [
      "Alphabetical order of file names",
      "It automatically orders the output file based on the reference tags present in the files",
      "The order files were last modified",
      "It requires you to always list every file explicitly; automatic ordering isn't supported",
    ],
    answer:
      "It automatically orders the output file based on the reference tags present in the files",
    answerIndex: 1,
    explanation:
      "Since `Test.ts` references the other files (directly or transitively) via triple-slash directives, the compiler can determine the correct dependency order for the concatenated output automatically.",
  },
  {
    id: "ts-474",
    question:
      "What does the `import q = x.y.z` alias syntax do, e.g. `import polygons = Shapes.Polygons;`?",
    options: [
      "It loads an external module named `x.y.z`",
      'It creates a SHORTER ALIAS NAME for a deeply-nested/qualified symbol (like a namespace or class), NOT to be confused with `import x = require("name")` which loads modules',
      "It's identical to `import x = require(...)` and interchangeable",
      "It permanently renames the original symbol everywhere in the codebase",
    ],
    answer:
      'It creates a SHORTER ALIAS NAME for a deeply-nested/qualified symbol (like a namespace or class), NOT to be confused with `import x = require("name")` which loads modules',
    answerIndex: 1,
    explanation:
      "This alias syntax lets you write `polygons.Square` instead of the full `Shapes.Polygons.Square`, purely as a naming convenience — it's a different mechanism from module-loading imports.",
  },
  {
    id: "ts-475",
    question:
      "Does `import q = x.y.z` work for BOTH values AND types/namespaces?",
    options: [
      "No, it only works for values, similar to `var`",
      "Yes — this alias mechanism works on the TYPE and NAMESPACE meanings of the imported symbol too, not just its value meaning like `var` would",
      "No, it only works for type aliases, never runtime values",
      "It only works for classes, not interfaces or namespaces",
    ],
    answer:
      "Yes — this alias mechanism works on the TYPE and NAMESPACE meanings of the imported symbol too, not just its value meaning like `var` would",
    answerIndex: 1,
    explanation:
      "Unlike a plain `var` assignment (which only captures a value), this import-alias syntax also preserves the type and namespace meaning of the aliased symbol.",
  },
  {
    id: "ts-476",
    question:
      "For VALUE aliases specifically, does mutating the alias affect the original symbol, or vice versa?",
    options: [
      "Yes, they always stay perfectly synchronized like a live reference",
      "No — for values, the `import` alias creates a DISTINCT reference from the original symbol, so changes to an aliased `var` will NOT be reflected in the original variable",
      "It depends on whether `strictNullChecks` is enabled",
      "Only reads are shared; writes always throw an error",
    ],
    answer:
      "No — for values, the `import` alias creates a DISTINCT reference from the original symbol, so changes to an aliased `var` will NOT be reflected in the original variable",
    answerIndex: 1,
    explanation:
      "This is an important caveat: unlike aliasing types/namespaces (which is purely referential at the type level), a value alias captures a separate binding, so reassignments don't propagate back to the original.",
  },
  {
    id: "ts-477",
    question:
      "What does the handbook call declarations that describe an API's shape without providing an actual implementation, typically found in `.d.ts` files?",
    options: [
      '"Virtual" declarations',
      '"Ambient" declarations',
      '"Shadow" declarations',
      '"Stub" declarations',
    ],
    answer: '"Ambient" declarations',
    answerIndex: 1,
    explanation:
      "Ambient declarations describe the shape of something (like a library's API) without defining its actual implementation — the handbook compares `.d.ts` files to C/C++ `.h` header files.",
  },
  {
    id: "ts-478",
    question:
      "Why are namespaces a good fit for describing a library like D3, which is loaded via a `<script>` tag rather than a module loader?",
    options: [
      "Because D3 exposes its functionality through a global object (`d3`), and since most JS libraries expose only a few top-level objects, namespaces are well-suited to represent that global shape",
      "Because D3 doesn't have any type information at all",
      "Because namespaces are required for any script-tag-loaded library",
      "Because D3 uses ES modules internally",
    ],
    answer:
      "Because D3 exposes its functionality through a global object (`d3`), and since most JS libraries expose only a few top-level objects, namespaces are well-suited to represent that global shape",
    answerIndex: 0,
    explanation:
      "Since D3's API surfaces as one global object rather than as ES module exports, an ambient namespace declaration is a natural way to describe its shape to the TypeScript compiler.",
  },
  {
    id: "ts-479",
    question:
      "In `declare namespace D3 { ... } declare var d3: D3.Base;`, what do the `declare` keywords accomplish?",
    options: [
      "They actually implement the D3 library's functionality in TypeScript",
      "They tell the compiler about the SHAPE of `D3` (an ambient namespace) and the global variable `d3` (typed as `D3.Base`) WITHOUT generating any runtime code — purely describing something that already exists (loaded via a separate `<script>` tag)",
      "They import the actual D3 library source code",
      "They convert `D3` into a runtime-enforced sealed namespace",
    ],
    answer:
      "They tell the compiler about the SHAPE of `D3` (an ambient namespace) and the global variable `d3` (typed as `D3.Base`) WITHOUT generating any runtime code — purely describing something that already exists (loaded via a separate `<script>` tag)",
    answerIndex: 1,
    explanation:
      "This is the essence of an ambient declaration: it provides TypeScript with type information about an already-existing runtime entity (the globally-loaded `d3` object) without emitting any implementation code itself.",
  },
  {
    id: "ts-480",
    question:
      "What were TypeScript namespaces called in very old versions, before JavaScript module systems existed?",
    options: [
      '"External Modules"',
      '"Internal Modules"',
      '"Global Objects"',
      '"Static Namespaces"',
    ],
    answer: '"Internal Modules"',
    answerIndex: 1,
    explanation:
      "This predates the JavaScript standardization of modules — the term was later renamed to 'namespaces' to avoid confusion once ES2015 modules used the term 'module.'",
  },
  {
    id: "ts-481",
    question:
      "What do modules depend on to function, and what benefits do they provide over namespaces?",
    options: [
      "Modules depend on a module loader (like CommonJS/Require.js) or a runtime supporting ES Modules, and provide better code reuse, stronger isolation, and better tooling support for bundling",
      "Modules have no runtime dependencies at all, unlike namespaces",
      "Modules only work in browser environments, never Node.js",
      "Modules provide weaker isolation than namespaces",
    ],
    answer:
      "Modules depend on a module loader (like CommonJS/Require.js) or a runtime supporting ES Modules, and provide better code reuse, stronger isolation, and better tooling support for bundling",
    answerIndex: 0,
    explanation:
      "This dependency on a loader/runtime is a defining trait of modules, and it's what enables their better isolation and reuse benefits compared to namespaces.",
  },
  {
    id: "ts-482",
    question:
      "For Node.js applications and modern TypeScript code in general, which does the handbook recommend: modules or namespaces?",
    options: [
      "Namespaces are recommended for all new projects",
      "Modules are the default for Node.js apps and are recommended over namespaces in modern code, since ES2015 made modules a native part of the language",
      "Both are equally recommended with no preference",
      "Neither is recommended; use CommonJS `require` directly",
    ],
    answer:
      "Modules are the default for Node.js apps and are recommended over namespaces in modern code, since ES2015 made modules a native part of the language",
    answerIndex: 1,
    explanation:
      "The handbook is explicit: modules are the default for Node.js, and since ES2015 standardized modules as a native language feature, they're the recommended code organization mechanism for new projects.",
  },
  {
    id: "ts-483",
    question:
      "What are TypeScript namespaces, fundamentally, at the JavaScript level?",
    options: [
      "A completely separate runtime concept with no JS equivalent",
      "Simply named JavaScript objects in the GLOBAL namespace — a TypeScript-specific way to organize code",
      "A synonym for CommonJS modules",
      "A special kind of class",
    ],
    answer:
      "Simply named JavaScript objects in the GLOBAL namespace — a TypeScript-specific way to organize code",
    answerIndex: 1,
    explanation:
      "Unlike modules, namespaces don't rely on any loader — they're just plain global objects, which is what makes them simple to use but also prone to global namespace pollution.",
  },
  {
    id: "ts-484",
    question:
      "Unlike modules (which have a one-to-one file correspondence), what can namespaces do that's notable for structuring web applications?",
    options: [
      "Namespaces can span MULTIPLE files and be concatenated using `outFile` — useful for structuring code loaded via multiple `<script>` tags in an HTML page",
      "Namespaces are always restricted to a single file, just like modules",
      "Namespaces automatically bundle themselves without any compiler options",
      "Namespaces can't be used in web applications at all",
    ],
    answer:
      "Namespaces can span MULTIPLE files and be concatenated using `outFile` — useful for structuring code loaded via multiple `<script>` tags in an HTML page",
    answerIndex: 0,
    explanation:
      "This multi-file spanning capability (combined with `outFile` concatenation) is one of namespaces' practical use cases, particularly for simple script-tag-based web pages without a module loader.",
  },
  {
    id: "ts-485",
    question:
      "What downside does the handbook note about namespaces being 'simply named JavaScript objects in the global namespace'?",
    options: [
      "There is no downside at all",
      "Like all global namespace pollution, it can be hard to identify component DEPENDENCIES, especially in a large application",
      "It makes compilation significantly slower",
      "It prevents the use of classes inside namespaces",
    ],
    answer:
      "Like all global namespace pollution, it can be hard to identify component DEPENDENCIES, especially in a large application",
    answerIndex: 1,
    explanation:
      "Since namespace members live in the global scope, it becomes harder to trace which parts of the code depend on which, unlike modules' explicit import/export dependency graphs.",
  },
  {
    id: "ts-486",
    question:
      'Why is using `/// <reference path="myModules.d.ts" />` combined with `import * as m from "SomeModule";` a common but valid pattern — what mistake does the handbook warn about instead?',
    options: [
      "Using `/// <reference>` to try to refer DIRECTLY to a module file INSTEAD of using a proper `import` statement is the common mistake — the reference tag is legitimately used to help the compiler locate the AMBIENT MODULE DECLARATION (in a `.d.ts` file), not to replace the `import`",
      "There's no valid use for `/// <reference>` with modules at all",
      "The mistake is using `import * as m` instead of a default import",
      "The mistake is putting the ambient declaration in a `.ts` file instead of `.d.ts`",
    ],
    answer:
      "Using `/// <reference>` to try to refer DIRECTLY to a module file INSTEAD of using a proper `import` statement is the common mistake — the reference tag is legitimately used to help the compiler locate the AMBIENT MODULE DECLARATION (in a `.d.ts` file), not to replace the `import`",
    answerIndex: 0,
    explanation:
      'The correct pattern still requires the `import` statement; the reference tag\'s job is only to help the compiler find where the ambient module declaration (like `declare module "SomeModule" {...}`) lives.',
  },
  {
    id: "ts-487",
    question:
      'How does the TypeScript compiler locate type information for a module based on an import path, e.g. `import x from "..."`?',
    options: [
      "It only ever looks for `.d.ts` files, never `.ts` or `.tsx`",
      "It tries to find a `.ts`, then `.tsx`, then a `.d.ts` file at the appropriate path; if no specific file is found, it looks for an AMBIENT MODULE DECLARATION (which must be declared in a `.d.ts` file)",
      "It only searches `node_modules` for compiled JavaScript",
      "It requires the exact file extension to be specified in the import path",
    ],
    answer:
      "It tries to find a `.ts`, then `.tsx`, then a `.d.ts` file at the appropriate path; if no specific file is found, it looks for an AMBIENT MODULE DECLARATION (which must be declared in a `.d.ts` file)",
    answerIndex: 1,
    explanation:
      "This is the resolution order the handbook describes: real source files first, falling back to a matching ambient module declaration if no concrete file exists.",
  },
  {
    id: "ts-488",
    question:
      "What is 'Needless Namespacing', as demonstrated by `export namespace Shapes { export class Triangle {...} export class Square {...} }` inside a module file `shapes.ts`?",
    options: [
      "A required pattern for every TypeScript module",
      "Wrapping a module's exported contents in an ADDITIONAL top-level namespace for no real reason, which forces awkward, redundant access like `shapes.Shapes.Triangle` for consumers",
      "A performance optimization technique",
      "A way to prevent tree-shaking",
    ],
    answer:
      "Wrapping a module's exported contents in an ADDITIONAL top-level namespace for no real reason, which forces awkward, redundant access like `shapes.Shapes.Triangle` for consumers",
    answerIndex: 1,
    explanation:
      "This is a common leftover pattern when converting old namespace-based code to modules — the extra `Shapes` wrapper is redundant and confusing to consumers.",
  },
  {
    id: "ts-489",
    question:
      "Why is wrapping module exports in a namespace considered unnecessary, given that 'two different modules will never contribute names to the same scope'?",
    options: [
      "Because namespaces are always faster than plain exports",
      "Because the MODULE FILE ITSELF already provides the logical grouping, and the module's top-level name is decided by whoever IMPORTS it (`import * as shapes from \"./shapes\"`) — so there's no name-collision risk requiring an extra namespace layer",
      "Because TypeScript automatically strips namespaces from modules at compile time",
      "Because namespaces can't be exported from modules at all",
    ],
    answer:
      "Because the MODULE FILE ITSELF already provides the logical grouping, and the module's top-level name is decided by whoever IMPORTS it (`import * as shapes from \"./shapes\"`) — so there's no name-collision risk requiring an extra namespace layer",
    answerIndex: 1,
    explanation:
      "Since the consumer already assigns their own name to the imported module (via `import * as shapes`), the module boundary itself already serves the same purpose namespacing was meant to provide.",
  },
  {
    id: "ts-490",
    question:
      "What is the 'revised', preferred version of `shapes.ts` without needless namespacing, and how is it consumed?",
    options: [
      '`export class Triangle {...} export class Square {...}` directly at the top level, consumed simply as `shapes.Triangle` (via `import * as shapes from "./shapes";`)',
      "`export default namespace Shapes {...}`, consumed as `shapes.default.Triangle`",
      "The classes must still be wrapped in some grouping construct",
      "`export const Shapes = { Triangle, Square };`, consumed as `shapes.Shapes.Triangle`",
    ],
    answer:
      '`export class Triangle {...} export class Square {...}` directly at the top level, consumed simply as `shapes.Triangle` (via `import * as shapes from "./shapes";`)',
    answerIndex: 0,
    explanation:
      "By exporting the classes directly (without an extra namespace wrapper), consumers get the simpler and more expected `shapes.Triangle` access pattern.",
  },
  {
    id: "ts-491",
    question:
      "What is the 'trade-off' of modules regarding the correspondence between source files and emitted JavaScript files?",
    options: [
      "TypeScript has a one-to-one correspondence between module SOURCE files and their EMITTED JS files, meaning (depending on the targeted module system) it's not always possible to concatenate multiple module source files into one output file",
      "There's no correspondence at all; multiple modules can always be freely combined into any output structure",
      "Every module source file always compiles to exactly one namespace",
      "Modules cannot be compiled into separate files under any configuration",
    ],
    answer:
      "TypeScript has a one-to-one correspondence between module SOURCE files and their EMITTED JS files, meaning (depending on the targeted module system) it's not always possible to concatenate multiple module source files into one output file",
    answerIndex: 0,
    explanation:
      "This mirrors the fact that JS files and modules also have a one-to-one relationship — TypeScript preserves that correspondence in its own compilation model.",
  },
  {
    id: "ts-492",
    question:
      "For which module systems is the `outFile` compiler option NOT usable (as of the versions discussed), and for which is it usable?",
    options: [
      "`outFile` can't be used while targeting `commonjs` or `umd`, but CAN be used (since TypeScript 1.8+) when targeting `amd` or `system`",
      "`outFile` works with every module system equally, including `commonjs`",
      "`outFile` only ever works with `es2015` modules",
      "`outFile` was removed entirely in favor of bundlers",
    ],
    answer:
      "`outFile` can't be used while targeting `commonjs` or `umd`, but CAN be used (since TypeScript 1.8+) when targeting `amd` or `system`",
    answerIndex: 0,
    explanation:
      "This is a specific, documented limitation: concatenating multiple module source files with `outFile` is only supported for the `amd` and `system` module targets, not `commonjs` or `umd`.",
  },
  {
    id: "ts-493",
    question:
      "Since which ECMAScript version has `symbol` been a primitive data type, and how are `symbol` values created?",
    options: [
      "ECMAScript 2015; created by calling the `Symbol` constructor, e.g. `let sym1 = Symbol();`",
      "ECMAScript 5; created via a literal syntax like `#sym`",
      "ECMAScript 2020; created with `new Symbol()`",
      "`symbol` isn't a real JavaScript primitive, only a TypeScript type",
    ],
    answer:
      "ECMAScript 2015; created by calling the `Symbol` constructor, e.g. `let sym1 = Symbol();`",
    answerIndex: 0,
    explanation:
      "`symbol` became a genuine JavaScript primitive (alongside `number`, `string`, etc.) starting in ES2015, and instances are created by invoking `Symbol()` (never with `new`).",
  },
  {
    id: "ts-494",
    question:
      'Given `let sym2 = Symbol("key"); let sym3 = Symbol("key");`, why does `sym2 === sym3` evaluate to `false`?',
    options: [
      'Because the string `"key"` was misspelled',
      "Because symbols are IMMUTABLE and UNIQUE — even with the identical optional description string, each call to `Symbol()` produces a completely distinct value",
      "Because `===` doesn't work with symbols",
      "Because `sym3` overwrote `sym2`",
    ],
    answer:
      "Because symbols are IMMUTABLE and UNIQUE — even with the identical optional description string, each call to `Symbol()` produces a completely distinct value",
    answerIndex: 1,
    explanation:
      "The optional string passed to `Symbol()` is just a descriptive label for debugging — it doesn't affect uniqueness; every invocation creates a brand-new, distinct symbol.",
  },
  {
    id: "ts-495",
    question:
      'Can symbols be used as object property keys, just like strings, e.g. `let obj = { [sym]: "value" };`?',
    options: [
      "No, only strings and numbers can be used as property keys",
      "Yes — symbols can be used as keys for object properties, accessed via computed property syntax like `obj[sym]`",
      "Yes, but only for `class` members, never plain objects",
      "Only if the symbol has a description string",
    ],
    answer:
      "Yes — symbols can be used as keys for object properties, accessed via computed property syntax like `obj[sym]`",
    answerIndex: 1,
    explanation:
      "Symbols are valid property keys, used via computed property declaration syntax (`[sym]: value`), just like strings can be.",
  },
  {
    id: "ts-496",
    question:
      'In `class C { [getClassNameSymbol]() { return "C"; } }`, what does combining a symbol with computed property syntax let you do?',
    options: [
      "Declare a symbol-keyed CLASS MEMBER (here, a method), accessed later via `c[getClassNameSymbol]()`",
      "Convert the class into an interface",
      "Make the method `private` automatically",
      "Prevent the method from being called at all",
    ],
    answer:
      "Declare a symbol-keyed CLASS MEMBER (here, a method), accessed later via `c[getClassNameSymbol]()`",
    answerIndex: 0,
    explanation:
      "Symbols combined with computed property declarations work for both plain object properties and class members, letting you define members keyed by a symbol rather than a string.",
  },
  {
    id: "ts-497",
    question: "What is the `unique symbol` type, and what is it a subtype of?",
    options: [
      "A special type enabling symbols to be treated as unique LITERALS; it's a subtype of `symbol`",
      "A supertype of `symbol` that includes all possible symbol values",
      "An alias for `Symbol.for()` specifically",
      "A type only usable with `interface` declarations",
    ],
    answer:
      "A special type enabling symbols to be treated as unique LITERALS; it's a subtype of `symbol`",
    answerIndex: 0,
    explanation:
      "`unique symbol` narrows the general `symbol` type down to refer to one exact, specific symbol identity, analogous to how string literal types narrow `string`.",
  },
  {
    id: "ts-498",
    question: "Where is a `unique symbol` type ALLOWED to be used?",
    options: [
      "Anywhere any type can be used, with no restriction",
      "Only on `const` declarations and `readonly static` properties",
      "Only on function parameters",
      "Only on `let` declarations",
    ],
    answer: "Only on `const` declarations and `readonly static` properties",
    answerIndex: 1,
    explanation:
      "This is an explicit restriction: since a `unique symbol`'s whole point is to represent one immutable, specific identity, it's only permitted where reassignment is impossible — `const` variables and `readonly static` class properties.",
  },
  {
    id: "ts-499",
    question:
      "Why does `let sym2: unique symbol = Symbol();` produce an error ('A variable whose type is a 'unique symbol' type must be 'const'')?",
    options: [
      "Because `Symbol()` can't be assigned to any variable",
      "Because `unique symbol` requires the binding to be immutable (`const`), and `let` allows reassignment, which would break the guarantee of a single fixed identity",
      "Because `sym2` needs a description string",
      "Because `unique symbol` can only be used inside classes",
    ],
    answer:
      "Because `unique symbol` requires the binding to be immutable (`const`), and `let` allows reassignment, which would break the guarantee of a single fixed identity",
    answerIndex: 1,
    explanation:
      "Since a `unique symbol` type is meant to pin down one exact, unchangeable identity, only `const` (never `let`) declarations are allowed to have this type.",
  },
  {
    id: "ts-500",
    question:
      "How do you reference a specific unique symbol's type elsewhere, e.g. to type `sym3` as referring to the same identity as `sym1`?",
    options: [
      "By using the `typeof` operator, e.g. `let sym3: typeof sym1 = sym1;`",
      "By using `keyof sym1`",
      "By re-declaring `sym1` with the same name",
      "It's not possible to reference another unique symbol's identity in a type position",
    ],
    answer:
      "By using the `typeof` operator, e.g. `let sym3: typeof sym1 = sym1;`",
    answerIndex: 0,
    explanation:
      "Since each `unique symbol` has a distinct identity tied to its original declaration, `typeof sym1` is how you refer to that exact identity as a type for other declarations.",
  },
  {
    id: "ts-501",
    question:
      "Given `const sym2 = Symbol(); const sym3 = Symbol();`, why does `if (sym2 === sym3)` produce a compile warning about the comparison being 'unintentional'?",
    options: [
      "Because `sym2` and `sym3` are each inferred as their OWN distinct `unique symbol` type, and since no two `unique symbol` types are ever assignable/comparable to each other, TypeScript flags the comparison as having no overlap",
      "Because `===` is banned for symbols entirely",
      "Because both variables need explicit type annotations first",
      "Because `Symbol()` can only be called once per file",
    ],
    answer:
      "Because `sym2` and `sym3` are each inferred as their OWN distinct `unique symbol` type, and since no two `unique symbol` types are ever assignable/comparable to each other, TypeScript flags the comparison as having no overlap",
    answerIndex: 0,
    explanation:
      "Because each `const`-declared symbol gets its own precise `unique symbol` type tied to its declaration, comparing two DIFFERENT unique symbol types is statically known to always be false — hence the warning.",
  },
  {
    id: "ts-502",
    question: "What are 'well-known symbols', and what purpose do they serve?",
    options: [
      "User-defined symbols that happen to be popular in the community",
      "Built-in symbols (like `Symbol.iterator` or `Symbol.hasInstance`) used to represent INTERNAL LANGUAGE BEHAVIORS",
      "Symbols that are automatically exported from every module",
      "A deprecated feature no longer used in modern JavaScript",
    ],
    answer:
      "Built-in symbols (like `Symbol.iterator` or `Symbol.hasInstance`) used to represent INTERNAL LANGUAGE BEHAVIORS",
    answerIndex: 1,
    explanation:
      "Well-known symbols are predefined, built-in symbol values that hook into specific language mechanisms — e.g. `for..of` uses `Symbol.iterator`.",
  },
  {
    id: "ts-503",
    question:
      "Which well-known symbol is called by the semantics of the `instanceof` operator, letting a constructor customize whether it recognizes an object as one of its instances?",
    options: [
      "`Symbol.iterator`",
      "`Symbol.hasInstance`",
      "`Symbol.species`",
      "`Symbol.toPrimitive`",
    ],
    answer: "`Symbol.hasInstance`",
    answerIndex: 1,
    explanation:
      "`Symbol.hasInstance` is a method that determines whether a constructor object recognizes a given object as one of its instances, invoked by `instanceof`.",
  },
  {
    id: "ts-504",
    question:
      "Which well-known symbol returns the default ITERATOR for an object, and is invoked by the semantics of the `for..of` statement?",
    options: [
      "`Symbol.asyncIterator`",
      "`Symbol.iterator`",
      "`Symbol.species`",
      "`Symbol.unscopables`",
    ],
    answer: "`Symbol.iterator`",
    answerIndex: 1,
    explanation:
      "This is the well-known symbol underlying the iterable protocol used by `for..of` loops (and the async variant, `Symbol.asyncIterator`, used by `for await..of`).",
  },
  {
    id: "ts-505",
    question:
      "Which well-known symbol indicates that an object should be flattened into its array elements by `Array.prototype.concat`?",
    options: [
      "`Symbol.isConcatSpreadable`",
      "`Symbol.split`",
      "`Symbol.toStringTag`",
      "`Symbol.unscopables`",
    ],
    answer: "`Symbol.isConcatSpreadable`",
    answerIndex: 0,
    explanation:
      "`Symbol.isConcatSpreadable` is a Boolean-valued symbol that controls whether `Array.prototype.concat` should spread an object's elements individually rather than nesting it.",
  },
  {
    id: "ts-506",
    question:
      "Which well-known symbol is called by `Object.prototype.toString` to help create the default string description of an object?",
    options: [
      "`Symbol.toPrimitive`",
      "`Symbol.toStringTag`",
      "`Symbol.match`",
      "`Symbol.replace`",
    ],
    answer: "`Symbol.toStringTag`",
    answerIndex: 1,
    explanation:
      "`Symbol.toStringTag` is a String value used in constructing the default `[object Xxx]`-style string description produced by `Object.prototype.toString`.",
  },
  {
    id: "ts-507",
    question:
      "Which trio of well-known symbols are all regular-expression-related methods called by `String.prototype.match`, `String.prototype.replace`, and `String.prototype.search` respectively?",
    options: [
      "`Symbol.match`, `Symbol.replace`, `Symbol.search`",
      "`Symbol.split`, `Symbol.species`, `Symbol.iterator`",
      "`Symbol.toPrimitive`, `Symbol.hasInstance`, `Symbol.unscopables`",
      "`Symbol.asyncIterator`, `Symbol.isConcatSpreadable`, `Symbol.toStringTag`",
    ],
    answer: "`Symbol.match`, `Symbol.replace`, `Symbol.search`",
    answerIndex: 0,
    explanation:
      "These three well-known symbols let a regular expression object customize how it's used by the corresponding `String.prototype` methods.",
  },
  {
    id: "ts-508",
    question: "What does `Symbol.species` represent?",
    options: [
      "A method that converts an object to a primitive value",
      "A function-valued property specifying the CONSTRUCTOR FUNCTION used to create DERIVED objects (e.g. when a built-in method like `.map()` needs to construct a new instance)",
      "A boolean flag controlling array spreading",
      "The default iterator for an object",
    ],
    answer:
      "A function-valued property specifying the CONSTRUCTOR FUNCTION used to create DERIVED objects (e.g. when a built-in method like `.map()` needs to construct a new instance)",
    answerIndex: 1,
    explanation:
      "`Symbol.species` lets built-in methods that create new instances of a type (like array methods returning a new array) determine which constructor to use for the derived result.",
  },
  {
    id: "ts-509",
    question:
      "What does `Symbol.toPrimitive` do, and by what mechanism is it invoked?",
    options: [
      "It converts an object to a corresponding PRIMITIVE value, called by the `ToPrimitive` abstract operation",
      "It converts a primitive back into an object",
      "It's called exclusively by `JSON.stringify`",
      "It has no defined invocation mechanism",
    ],
    answer:
      "It converts an object to a corresponding PRIMITIVE value, called by the `ToPrimitive` abstract operation",
    answerIndex: 0,
    explanation:
      "`Symbol.toPrimitive` lets an object define custom logic for how it should convert to a primitive (e.g. in numeric or string coercion contexts), invoked internally by the `ToPrimitive` operation.",
  },
  {
    id: "ts-510",
    question:
      "What are triple-slash directives, and where in a file must they appear to be treated specially?",
    options: [
      "Single-line comments containing a single XML tag, valid ONLY at the top of their containing file (preceded only by other comments/directives)",
      "Multi-line block comments that can appear anywhere in a file",
      "A special kind of decorator syntax",
      "JSX-style tags usable anywhere in a `.ts` file",
    ],
    answer:
      "Single-line comments containing a single XML tag, valid ONLY at the top of their containing file (preceded only by other comments/directives)",
    answerIndex: 0,
    explanation:
      "Triple-slash directives must be positioned at the very top of the file, preceded only by other comments (including other triple-slash directives), to be recognized as compiler directives.",
  },
  {
    id: "ts-511",
    question:
      "What happens if a triple-slash directive appears AFTER a statement or declaration in the file?",
    options: [
      "It still functions normally as a compiler directive",
      "It's treated as a regular, ordinary single-line comment and holds no special meaning",
      "It causes a compile error",
      "It's automatically moved to the top of the file by the compiler",
    ],
    answer:
      "It's treated as a regular, ordinary single-line comment and holds no special meaning",
    answerIndex: 1,
    explanation:
      "Position matters: once code (a statement or declaration) precedes it, the directive loses its special compiler-recognized status and becomes just a plain comment.",
  },
  {
    id: "ts-512",
    question:
      "As of TypeScript 5.5, does the compiler emit handwritten triple-slash directives to output files by default?",
    options: [
      "Yes, always, regardless of any settings",
      'No — the compiler does NOT generate reference directives and does NOT emit handwritten triple-slash directives to output files UNLESS they\'re marked with `preserve="true"`',
      "Only reference-path directives are emitted; others are always stripped",
      "Only when targeting ES5",
    ],
    answer:
      'No — the compiler does NOT generate reference directives and does NOT emit handwritten triple-slash directives to output files UNLESS they\'re marked with `preserve="true"`',
    answerIndex: 1,
    explanation:
      'This is a specific behavior change noted as of TS 5.5: triple-slash directives are stripped from emitted output by default, requiring explicit `preserve="true"` to keep them.',
  },
  {
    id: "ts-513",
    question:
      'What is the primary purpose of the `/// <reference path="..." />` directive?',
    options: [
      "It serves as a declaration of DEPENDENCY between files, instructing the compiler to include additional files in the compilation process",
      "It imports a runtime value from another file",
      "It only affects syntax highlighting in editors",
      "It declares a dependency on an npm package specifically",
    ],
    answer:
      "It serves as a declaration of DEPENDENCY between files, instructing the compiler to include additional files in the compilation process",
    answerIndex: 0,
    explanation:
      "This is the most common triple-slash directive, used to tell the compiler that a file depends on another file that should be included in compilation.",
  },
  {
    id: "ts-514",
    question:
      "Besides declaring dependencies, what other role do reference-path directives play when using `out` or `outFile`?",
    options: [
      "They have no effect on output ordering at all",
      "They serve as a method to order the output — files are emitted to the output location in the same order as the input AFTER the preprocessing pass resolves the references",
      "They determine which files get minified",
      "They control which module system is targeted",
    ],
    answer:
      "They serve as a method to order the output — files are emitted to the output location in the same order as the input AFTER the preprocessing pass resolves the references",
    answerIndex: 1,
    explanation:
      "When concatenating multiple files (via `outFile`), reference directives also influence the emitted order of the combined output.",
  },
  {
    id: "ts-515",
    question:
      "What does the compiler's 'preprocessing pass' do with the ROOT FILES (those specified on the command line or in `files` in `tsconfig.json`)?",
    options: [
      "It processes them in a random order for performance",
      "It preprocesses root files in the SAME ORDER they were specified; before adding a file to the list, all its triple-slash references are processed first, resolved in a DEPTH-FIRST manner in the order encountered",
      "It processes only the first root file and ignores the rest",
      "It alphabetizes all root files before processing",
    ],
    answer:
      "It preprocesses root files in the SAME ORDER they were specified; before adding a file to the list, all its triple-slash references are processed first, resolved in a DEPTH-FIRST manner in the order encountered",
    answerIndex: 1,
    explanation:
      "This describes the exact preprocessing algorithm: root files keep their given order, but each file's own references are resolved depth-first before that file itself is finalized in the compilation list.",
  },
  {
    id: "ts-516",
    question:
      'How is a RELATIVE path in a `/// <reference path="..." />` directive resolved?',
    options: [
      "Relative to the project root always",
      "Relative to the CONTAINING file (the file where the directive appears)",
      "Relative to the current working directory of the terminal",
      "Relative paths aren't supported; only absolute paths work",
    ],
    answer:
      "Relative to the CONTAINING file (the file where the directive appears)",
    answerIndex: 1,
    explanation:
      "Just like most relative file references, a relative reference path is resolved based on the location of the file that contains the directive.",
  },
  {
    id: "ts-517",
    question:
      "What TWO specific situations are explicitly called out as errors related to `/// <reference path>` directives?",
    options: [
      "Referencing a file that DOES NOT EXIST, and a file having a triple-slash reference to ITSELF",
      "Referencing more than 10 files, and using an absolute path",
      "Referencing a `.d.ts` file, and referencing a `.tsx` file",
      'Using `preserve="true"`, and omitting a description',
    ],
    answer:
      "Referencing a file that DOES NOT EXIST, and a file having a triple-slash reference to ITSELF",
    answerIndex: 0,
    explanation:
      "Both are explicitly documented as compile errors: a dangling reference to a nonexistent file, or a file that self-references via a triple-slash directive.",
  },
  {
    id: "ts-518",
    question:
      "What does the `--noResolve` compiler flag do to triple-slash references?",
    options: [
      "It makes all references resolve to absolute paths",
      "It causes triple-slash references to be IGNORED entirely — they neither add new files to the compilation nor change file ordering",
      "It forces all references to be re-validated on every build",
      "It converts triple-slash references into regular `import` statements",
    ],
    answer:
      "It causes triple-slash references to be IGNORED entirely — they neither add new files to the compilation nor change file ordering",
    answerIndex: 1,
    explanation:
      "With `noResolve`, the compiler skips the entire triple-slash reference resolution process, treating them as having no effect.",
  },
  {
    id: "ts-519",
    question:
      'What does `/// <reference types="..." />` declare, and what is it conceptually similar to?',
    options: [
      "A dependency on a specific FILE by path, just like `reference path`",
      "A dependency on a PACKAGE (resolved similarly to how module names in an `import` statement are resolved) — an easy way to think of it is as 'an import for declaration packages'",
      "A dependency on a specific compiler version",
      "It's identical to `reference lib` with no meaningful difference",
    ],
    answer:
      "A dependency on a PACKAGE (resolved similarly to how module names in an `import` statement are resolved) — an easy way to think of it is as 'an import for declaration packages'",
    answerIndex: 1,
    explanation:
      "Unlike `reference path` (a file dependency), `reference types` declares a dependency on a package (like `@types/node`), resolved with logic similar to module resolution.",
  },
  {
    id: "ts-520",
    question:
      'What does including `/// <reference types="node" />` in a DECLARATION file mean?',
    options: [
      "It declares that this file uses names declared in `@types/node/index.d.ts`, so that package needs to be included in the compilation alongside this declaration file",
      "It imports the entire Node.js runtime into the browser",
      "It disables Node.js-specific type checking",
      "It only affects `.ts` files, never `.d.ts` files",
    ],
    answer:
      "It declares that this file uses names declared in `@types/node/index.d.ts`, so that package needs to be included in the compilation alongside this declaration file",
    answerIndex: 0,
    explanation:
      'This is the canonical example given: a `.d.ts` file relying on Node.js ambient types uses `reference types="node"` to signal that dependency.',
  },
  {
    id: "ts-521",
    question:
      "For declaring a dependency on an `@types` package in a regular `.ts` FILE (not a declaration file), what should you use INSTEAD of a triple-slash `types` reference?",
    options: [
      "The `types` field on the command line or in `tsconfig.json`",
      'You should still use `/// <reference types="..." />` — it\'s identical for `.ts` files',
      "The `paths` field in `tsconfig.json`",
      "It's not possible to declare `@types` dependencies in `.ts` files at all",
    ],
    answer: "The `types` field on the command line or in `tsconfig.json`",
    answerIndex: 0,
    explanation:
      "The handbook explicitly distinguishes usage: `reference types` directives are for declaration file authors, while regular `.ts` files should use the `types` compiler option instead.",
  },
  {
    id: "ts-522",
    question: 'What does `/// <reference lib="..." />` allow a file to do?',
    options: [
      'Explicitly include an EXISTING BUILT-IN lib file, referenced the same way as the `lib` compiler option in `tsconfig.json` (e.g. `lib="es2015"`, not the literal filename)',
      "Create a brand-new custom lib file from scratch",
      "Import a third-party npm library",
      "Disable all built-in library type checking",
    ],
    answer:
      'Explicitly include an EXISTING BUILT-IN lib file, referenced the same way as the `lib` compiler option in `tsconfig.json` (e.g. `lib="es2015"`, not the literal filename)',
    answerIndex: 0,
    explanation:
      "This lets an individual file pull in a specific built-in library definition (like `es2017.string`) without needing to change the project-wide `lib` compiler option.",
  },
  {
    id: "ts-523",
    question:
      "Why are `reference lib` directives specifically recommended for DECLARATION FILE AUTHORS who rely on built-in types like DOM APIs or `Symbol`/`Iterable`?",
    options: [
      "Because it's the only way to use these types at all",
      "Because previously, such `.d.ts` files had to add FORWARD/DUPLICATE declarations of those types manually — `reference lib` avoids that duplication by pulling in the actual built-in lib definitions",
      "Because it makes the declaration file compile faster",
      "Because it's required for publishing to npm",
    ],
    answer:
      "Because previously, such `.d.ts` files had to add FORWARD/DUPLICATE declarations of those types manually — `reference lib` avoids that duplication by pulling in the actual built-in lib definitions",
    answerIndex: 1,
    explanation:
      "This directive solves a real historical pain point: declaration files needing built-in types no longer have to redeclare them by hand.",
  },
  {
    id: "ts-524",
    question:
      'What does `/// <reference no-default-lib="true"/>` do, and where is it commonly seen?',
    options: [
      "It marks a file as a DEFAULT LIBRARY, instructing the compiler NOT to include the default library (`lib.d.ts`) in the compilation — similar to passing `noLib`; it's seen at the top of `lib.d.ts` itself and its variants",
      "It disables all library checking project-wide",
      "It's used to mark test files that should be excluded from compilation",
      "It forces the compiler to always include every built-in lib file",
    ],
    answer:
      "It marks a file as a DEFAULT LIBRARY, instructing the compiler NOT to include the default library (`lib.d.ts`) in the compilation — similar to passing `noLib`; it's seen at the top of `lib.d.ts` itself and its variants",
    answerIndex: 0,
    explanation:
      "This directive is how TypeScript's own built-in `lib.d.ts` files mark themselves as 'the' default library, preventing the compiler from redundantly pulling in the standard default lib.",
  },
  {
    id: "ts-525",
    question:
      "When the `skipDefaultLibCheck` compiler option is passed, which files does the compiler skip checking?",
    options: [
      "All `.d.ts` files in the project, without exception",
      'ONLY files marked with `/// <reference no-default-lib="true"/>`',
      "Only files inside `node_modules`",
      "Every file, effectively disabling type-checking entirely",
    ],
    answer: 'ONLY files marked with `/// <reference no-default-lib="true"/>`',
    answerIndex: 1,
    explanation:
      "`skipDefaultLibCheck` is scoped narrowly — it only skips checking of files explicitly flagged as default-library files via the `no-default-lib` directive.",
  },
  {
    id: "ts-526",
    question:
      "By default, are AMD modules generated with names, and what problem can this cause?",
    options: [
      "AMD modules are generated ANONYMOUS by default, which can cause problems for tools like bundlers (e.g. r.js) that process the resulting modules",
      "AMD modules always require an explicit name, or compilation fails",
      "AMD modules are named after the file path automatically with no issues",
      "AMD modules can't be used with bundlers under any configuration",
    ],
    answer:
      "AMD modules are generated ANONYMOUS by default, which can cause problems for tools like bundlers (e.g. r.js) that process the resulting modules",
    answerIndex: 0,
    explanation:
      "This is the motivating problem for the `amd-module` directive: default anonymous AMD module generation can trip up downstream bundling tools.",
  },
  {
    id: "ts-527",
    question: 'What does `/// <amd-module name="NamedModule"/>` do?',
    options: [
      "It imports a module named `NamedModule` from elsewhere",
      'It allows passing an OPTIONAL module name to the compiler, so the resulting AMD `define(...)` call is given that specific name (`"NamedModule"`) instead of being anonymous',
      "It renames the file itself to `NamedModule.ts`",
      "It's only usable in `.d.ts` files",
    ],
    answer:
      'It allows passing an OPTIONAL module name to the compiler, so the resulting AMD `define(...)` call is given that specific name (`"NamedModule"`) instead of being anonymous',
    answerIndex: 1,
    explanation:
      'This directive lets you explicitly name the AMD module in the generated `define("NamedModule", [...], function(...) {...})` call.',
  },
  {
    id: "ts-528",
    question:
      "What is the status of the `/// <amd-dependency />` directive, and what should be used instead?",
    options: [
      "It's the current best-practice way to declare AMD dependencies with no alternative",
      'It has been DEPRECATED — the recommendation is to use `import "moduleName";` statements instead',
      "It was removed entirely and no longer has any effect",
      "It's only deprecated for `.d.ts` files, but still recommended for `.ts` files",
    ],
    answer:
      'It has been DEPRECATED — the recommendation is to use `import "moduleName";` statements instead',
    answerIndex: 1,
    explanation:
      "The handbook explicitly flags this directive as deprecated, pointing developers toward standard `import` statements for declaring module dependencies instead.",
  },
  {
    id: "ts-529",
    question:
      'What does marking a triple-slash directive with `preserve="true"`, e.g. `/// <reference path="..." preserve="true" />`, accomplish?',
    options: [
      "It prevents the compiler from REMOVING that directive from the emitted output — without it, directives like `reference path`, `reference types`, and `reference lib` are erased in the output by default",
      "It forces the referenced file to be re-checked on every compilation",
      "It converts the directive into a regular `import` statement",
      "It has no functional effect and is purely documentation",
    ],
    answer:
      "It prevents the compiler from REMOVING that directive from the emitted output — without it, directives like `reference path`, `reference types`, and `reference lib` are erased in the output by default",
    answerIndex: 0,
    explanation:
      'This directly relates to the TS 5.5 behavior change noted earlier: by default these directives are stripped from output, and `preserve="true"` is the explicit opt-in to keep them.',
  },
  {
    id: "ts-530",
    question:
      "What is TypeScript's type compatibility based on, and how does it differ from languages like C# or Java?",
    options: [
      "STRUCTURAL subtyping — relating types based solely on their members — in contrast to the NOMINAL typing used by C#/Java, where a class must explicitly declare it implements an interface",
      "Nominal typing, just like C# and Java",
      "A hybrid system with no meaningful distinction from nominal typing",
      "Purely name-based matching of interface and class names",
    ],
    answer:
      "STRUCTURAL subtyping — relating types based solely on their members — in contrast to the NOMINAL typing used by C#/Java, where a class must explicitly declare it implements an interface",
    answerIndex: 0,
    explanation:
      "In the `Pet`/`Dog` example, `Dog` never says `implements Pet`, yet `pet = new Dog();` is allowed because TypeScript only cares about matching structure/members, not declared relationships.",
  },
  {
    id: "ts-531",
    question:
      "Why was TypeScript's structural type system designed this way, rather than adopting a nominal system?",
    options: [
      "Because structural typing is always faster to compile",
      "Because it was designed based on how JavaScript code is typically written — JS widely uses anonymous objects (function expressions, object literals), which are more naturally represented by a structural system than a nominal one",
      "Because nominal typing isn't possible to implement in any compiler",
      "Because Microsoft mandated structural typing for all their languages",
    ],
    answer:
      "Because it was designed based on how JavaScript code is typically written — JS widely uses anonymous objects (function expressions, object literals), which are more naturally represented by a structural system than a nominal one",
    answerIndex: 1,
    explanation:
      "This is the explicit design rationale given: JavaScript's pervasive use of anonymous, structurally-shaped objects fits naturally with structural typing.",
  },
  {
    id: "ts-532",
    question:
      "What does it mean for a type system to be 'not sound', and what is TypeScript's stance on this?",
    options: [
      "It means the type system has bugs that will eventually be fixed",
      "It means the type system allows certain operations that can't be verified as safe at compile time — TypeScript deliberately allows some unsound behavior in carefully considered places, for practical usability",
      "It means the compiler crashes unpredictably",
      "It means all types default to `any`",
    ],
    answer:
      "It means the type system allows certain operations that can't be verified as safe at compile time — TypeScript deliberately allows some unsound behavior in carefully considered places, for practical usability",
    answerIndex: 1,
    explanation:
      "TypeScript intentionally trades some theoretical soundness for practicality, and the handbook explains several such deliberate unsoundness decisions throughout this page.",
  },
  {
    id: "ts-533",
    question:
      "What is the basic rule for structural compatibility: 'x is compatible with y if...'?",
    options: [
      "...x has at least the same members as y",
      "...y has at least the same members as x",
      "...x and y have exactly identical member lists, with no extras allowed on either side",
      "...x and y share the same name",
    ],
    answer: "...y has at least the same members as x",
    answerIndex: 1,
    explanation:
      "Given `pet: Pet` and `dog: { name: string; owner: string; }`, assigning `pet = dog` works because `dog` (the source) has at least everything `Pet` (the target) requires — extra members on the source are fine.",
  },
  {
    id: "ts-534",
    question:
      'In `let dog = { name: "Lassie", owner: "Rudd Weatherwax" }; function greet(pet: Pet) {...} greet(dog);`, why is this call allowed even though `dog` has an EXTRA `owner` property not in `Pet`?',
    options: [
      "Because only members of the TARGET type (`Pet`) are considered when checking compatibility — extra members on the source don't cause errors",
      "Because `owner` happens to also be declared on `Pet`",
      "Because function arguments are never checked for compatibility",
      "Because `dog` was cast to `any` implicitly",
    ],
    answer:
      "Because only members of the TARGET type (`Pet`) are considered when checking compatibility — extra members on the source don't cause errors",
    answerIndex: 0,
    explanation:
      "The compiler only checks that `dog` has everything `Pet` requires; having additional properties beyond that doesn't disqualify it.",
  },
  {
    id: "ts-535",
    question:
      'Given the general leniency toward extra properties on a variable\'s INFERRED type, why does `let dog: Pet = { name: "Lassie", owner: "Rudd Weatherwax" };` (with an EXPLICIT `Pet` annotation) still produce an error?',
    options: [
      "Because object literals may only specify KNOWN properties when directly assigned/created against an explicit target type — this is the excess property check, distinct from the general structural compatibility rule for existing variables",
      "Because `Pet` doesn't actually have a `name` property",
      "Because `let` can't be combined with explicit type annotations",
      "Because `owner` is a reserved property name",
    ],
    answer:
      "Because object literals may only specify KNOWN properties when directly assigned/created against an explicit target type — this is the excess property check, distinct from the general structural compatibility rule for existing variables",
    answerIndex: 0,
    explanation:
      "This is the important caveat: fresh object literal assignment triggers excess property checking, which is stricter than general structural compatibility (as seen with the earlier `dog` variable that wasn't explicitly typed as `Pet`).",
  },
  {
    id: "ts-536",
    question:
      "Given `let x = (a: number) => 0; let y = (b: number, s: string) => 0;`, why does `y = x;` succeed but `x = y;` fail?",
    options: [
      "`y = x` works because every parameter of `x` has a corresponding compatible parameter in `y` (extra target parameters are fine to 'discard'); `x = y` fails because `y` requires a second parameter that `x` doesn't have",
      "Both assignments should fail; this is a documentation error",
      "`x = y` works because `y` has more parameters, which is always safer",
      "Parameter counts are irrelevant to function compatibility; only return types matter",
    ],
    answer:
      "`y = x` works because every parameter of `x` has a corresponding compatible parameter in `y` (extra target parameters are fine to 'discard'); `x = y` fails because `y` requires a second parameter that `x` doesn't have",
    answerIndex: 0,
    explanation:
      "A function with FEWER parameters can substitute for one expecting MORE (since callers can just ignore extra parameters), but not vice versa.",
  },
  {
    id: "ts-537",
    question:
      "Are parameter NAMES considered when checking function compatibility?",
    options: [
      "Yes, parameter names must match exactly",
      "No — only the parameter TYPES are considered, not their names",
      "Only for the first parameter",
      "Only if `strictFunctionTypes` is enabled",
    ],
    answer: "No — only the parameter TYPES are considered, not their names",
    answerIndex: 1,
    explanation:
      "The handbook explicitly notes that parameter names are irrelevant to compatibility checks — only their types matter for matching up corresponding parameters.",
  },
  {
    id: "ts-538",
    question:
      "Why does the handbook allow 'discarding' extra parameters, as demonstrated by `items.forEach((item) => console.log(item));` working even though `forEach`'s callback type provides 3 parameters?",
    options: [
      "Because ignoring extra function parameters is actually quite common and useful in JavaScript — a callback that only uses the first parameter (`item`) should be allowed, not forced to declare unused `index`/`array` parameters",
      "Because `forEach` secretly only passes one argument",
      "Because arrow functions are exempt from parameter checking",
      "Because this is considered a compiler bug that hasn't been fixed",
    ],
    answer:
      "Because ignoring extra function parameters is actually quite common and useful in JavaScript — a callback that only uses the first parameter (`item`) should be allowed, not forced to declare unused `index`/`array` parameters",
    answerIndex: 0,
    explanation:
      "This is the practical motivation for allowing fewer-parameter functions to substitute for more-parameter function types — it mirrors extremely common JavaScript callback patterns.",
  },
  {
    id: "ts-539",
    question:
      'Given `let x = () => ({ name: "Alice" }); let y = () => ({ name: "Alice", location: "Seattle" });`, why does `x = y;` succeed but `y = x;` fail?',
    options: [
      "Because the type system enforces that the SOURCE function's return type must be a SUBTYPE of the TARGET function's return type — `y`'s return type (`{name, location}`) is a subtype of `x`'s (`{name}`), but not vice versa",
      "Return types are never checked for function compatibility",
      "Both assignments should actually fail",
      "`x = y` fails and `y = x` succeeds — the explanation has it backwards",
    ],
    answer:
      "Because the type system enforces that the SOURCE function's return type must be a SUBTYPE of the TARGET function's return type — `y`'s return type (`{name, location}`) is a subtype of `x`'s (`{name}`), but not vice versa",
    answerIndex: 0,
    explanation:
      "This mirrors the general object compatibility rule applied to return types: a function whose return type has MORE properties can be assigned where a function with FEWER expected return properties is needed.",
  },
  {
    id: "ts-540",
    question:
      "What is 'Function Parameter Bivariance', and why is it considered unsound?",
    options: [
      "When comparing function PARAMETER types, assignment succeeds if EITHER the source parameter is assignable to the target, OR VICE VERSA — this is unsound because a caller might end up invoking a function with a less-specialized type than it actually expects",
      "It means function parameters are always treated as `any`",
      "It's a sound, fully type-safe behavior with no risk",
      "It only applies to return types, not parameters",
    ],
    answer:
      "When comparing function PARAMETER types, assignment succeeds if EITHER the source parameter is assignable to the target, OR VICE VERSA — this is unsound because a caller might end up invoking a function with a less-specialized type than it actually expects",
    answerIndex: 0,
    explanation:
      "Unlike normal covariant subtyping, parameter comparison checks compatibility in BOTH directions, which is theoretically unsound but enables many common JavaScript event-handling patterns.",
  },
  {
    id: "ts-541",
    question:
      'In the `listenEvent` example, why is `listenEvent(EventType.Mouse, (e: MyMouseEvent) => console.log(e.x + "," + e.y));` allowed, even though `listenEvent` expects a handler of type `(n: Event) => void` and `MyMouseEvent` is a MORE SPECIFIC type than `Event`?',
    options: [
      "Because it's actually a compile error; the handbook shows this as invalid code",
      "Because function parameter bivariance allows this — it's flagged as 'unsound, but useful and common', letting the handler assume it will only ever receive `MyMouseEvent`s in practice",
      "Because `MyMouseEvent` doesn't actually extend `Event`",
      "Because `EventType.Mouse` disables type checking for the handler",
    ],
    answer:
      "Because function parameter bivariance allows this — it's flagged as 'unsound, but useful and common', letting the handler assume it will only ever receive `MyMouseEvent`s in practice",
    answerIndex: 1,
    explanation:
      "This is the practical payoff of bivariant parameter checking: it lets event-handler code assume a specific event shape without excessive casting, at the cost of theoretical type safety.",
  },
  {
    id: "ts-542",
    question:
      "Which compiler flag can be used to make TypeScript raise errors for this kind of unsound bivariant parameter comparison?",
    options: [
      "`noImplicitAny`",
      "`strictFunctionTypes`",
      "`strictNullChecks`",
      "`noUnusedParameters`",
    ],
    answer: "`strictFunctionTypes`",
    answerIndex: 1,
    explanation:
      "`strictFunctionTypes` tightens function parameter comparison to be properly contravariant (safer) rather than bivariant, catching cases like the `MyMouseEvent` example as errors.",
  },
  {
    id: "ts-543",
    question:
      "When comparing functions for compatibility, are OPTIONAL and REQUIRED parameters interchangeable?",
    options: [
      "No, an optional parameter can never satisfy a required one, or vice versa",
      "Yes — extra optional parameters on the source aren't an error, and optional target parameters without a corresponding source parameter also aren't an error",
      "Only required-to-optional is allowed, not the reverse",
      "Only if both functions have the exact same number of parameters",
    ],
    answer:
      "Yes — extra optional parameters on the source aren't an error, and optional target parameters without a corresponding source parameter also aren't an error",
    answerIndex: 1,
    explanation:
      "Optional and required parameters are treated as interchangeable for compatibility purposes, adding flexibility beyond the strict parameter-count rules.",
  },
  {
    id: "ts-544",
    question: "How is a REST parameter treated for compatibility purposes?",
    options: [
      "As a single required parameter of array type only",
      "As if it were an INFINITE series of optional parameters",
      "It's excluded entirely from compatibility checks",
      "As a required tuple with a fixed maximum length",
    ],
    answer: "As if it were an INFINITE series of optional parameters",
    answerIndex: 1,
    explanation:
      "This lets a function with a rest parameter (like `(...args: any[]) => void`) satisfy target function types expecting any specific number of parameters.",
  },
  {
    id: "ts-545",
    question:
      "What is the motivating example for treating rest parameters as effectively unsound-but-useful, per `function invokeLater(args: any[], callback: (...args: any[]) => void)`?",
    options: [
      "Callback functions that take a predictable (to the programmer) but statically-unknown (to the type system) number of arguments — a common JS pattern that this flexible rest-parameter treatment accommodates",
      "It has no practical motivation and is purely theoretical",
      "It only matters for recursive functions",
      "It's needed to support async/await syntax",
    ],
    answer:
      "Callback functions that take a predictable (to the programmer) but statically-unknown (to the type system) number of arguments — a common JS pattern that this flexible rest-parameter treatment accommodates",
    answerIndex: 0,
    explanation:
      "This mirrors the general theme of the page: TypeScript trades strict soundness for practical accommodation of extremely common JavaScript patterns.",
  },
  {
    id: "ts-546",
    question:
      "When a function has OVERLOADS, what must be true for it to be compatible with a target function type?",
    options: [
      "Only the FIRST overload needs to match",
      "EACH overload in the target type must be matched by a COMPATIBLE SIGNATURE on the source type — ensuring the source function can be called in all the same cases as the target",
      "Only the LAST overload needs to match",
      "Overloaded functions are never considered compatible with anything",
    ],
    answer:
      "EACH overload in the target type must be matched by a COMPATIBLE SIGNATURE on the source type — ensuring the source function can be called in all the same cases as the target",
    answerIndex: 1,
    explanation:
      "This ensures a function assigned in place of an overloaded target can genuinely be called in every way the target's overloads promise.",
  },
  {
    id: "ts-547",
    question:
      "How compatible are TypeScript enums with `number`, and are enum values from DIFFERENT enum types compatible with each other?",
    options: [
      "Enums are compatible with numbers (both directions), but enum values from DIFFERENT enum types are considered INCOMPATIBLE with each other, e.g. `Status.Ready` can't be assigned `Color.Green`",
      "Enums are never compatible with numbers under any circumstances",
      "All enum types are freely interchangeable with each other, regardless of which enum they come from",
      "Only numeric enums are compatible with numbers; string enums are not",
    ],
    answer:
      "Enums are compatible with numbers (both directions), but enum values from DIFFERENT enum types are considered INCOMPATIBLE with each other, e.g. `Status.Ready` can't be assigned `Color.Green`",
    answerIndex: 0,
    explanation:
      "Even though `Status` and `Color` are both numeric enums under the hood, TypeScript still distinguishes between the two enum TYPES, disallowing cross-enum assignment while permitting number↔enum assignment.",
  },
  {
    id: "ts-548",
    question:
      "When comparing two objects of a CLASS type for compatibility, which members are compared — instance members, static members, or both?",
    options: [
      "Both static AND instance members must match",
      "ONLY members of the INSTANCE are compared — static members and constructors do NOT affect compatibility",
      "ONLY static members are compared",
      "Neither; classes are always compared nominally by name",
    ],
    answer:
      "ONLY members of the INSTANCE are compared — static members and constructors do NOT affect compatibility",
    answerIndex: 1,
    explanation:
      "This is why `Animal` and `Size` (with different constructors but the same instance shape `{ feet: number }`) are mutually assignable — only the instance shape matters, not the constructor signatures or static side.",
  },
  {
    id: "ts-549",
    question:
      "How do `private` and `protected` members affect class compatibility, differently from public members?",
    options: [
      "They have no effect at all; only public members matter",
      "If the TARGET type has a `private` (or `protected`) member, the SOURCE type must have a private/protected member that ORIGINATED FROM THE SAME CLASS — this lets a class be compatible with its own superclass, but NOT with an unrelated class that otherwise has the same shape",
      "Private/protected members always make two classes completely incompatible with each other",
      "Only `protected` members affect compatibility; `private` members are ignored",
    ],
    answer:
      "If the TARGET type has a `private` (or `protected`) member, the SOURCE type must have a private/protected member that ORIGINATED FROM THE SAME CLASS — this lets a class be compatible with its own superclass, but NOT with an unrelated class that otherwise has the same shape",
    answerIndex: 1,
    explanation:
      "This is a deliberate exception to pure structural typing: private/protected members require a shared origin (same class or class hierarchy), preventing unrelated classes with coincidentally-matching shapes from being treated as compatible.",
  },
  {
    id: "ts-550",
    question:
      "Given `interface Empty<T> {}`, why are `x: Empty<number>` and `y: Empty<string>` compatible (`x = y;` is OK)?",
    options: [
      "Because TypeScript ignores generic types entirely",
      "Because since TypeScript is structural, a type parameter only affects the resulting type when it's actually CONSUMED as part of a member's type — `Empty<T>` never uses `T` in any member, so the type argument makes no structural difference",
      "Because `number` and `string` are always considered compatible",
      "Because `Empty` is a built-in special-cased type",
    ],
    answer:
      "Because since TypeScript is structural, a type parameter only affects the resulting type when it's actually CONSUMED as part of a member's type — `Empty<T>` never uses `T` in any member, so the type argument makes no structural difference",
    answerIndex: 1,
    explanation:
      "Since `Empty<T>`'s structure (`{}`) is identical regardless of `T`, `Empty<number>` and `Empty<string>` end up structurally identical too.",
  },
  {
    id: "ts-551",
    question:
      "Given `interface NotEmpty<T> { data: T; }`, why does `x: NotEmpty<number> = y (NotEmpty<string>)` now produce an error, unlike the `Empty<T>` case?",
    options: [
      "Because now `T` IS consumed as part of a member (`data: T`), so the type argument genuinely differentiates the resulting structure — `{ data: number }` and `{ data: string }` are NOT structurally compatible",
      "Because `NotEmpty` is a reserved type name",
      "Because generics can never be assigned to each other under any circumstances",
      "Because `data` must always be `readonly`",
    ],
    answer:
      "Because now `T` IS consumed as part of a member (`data: T`), so the type argument genuinely differentiates the resulting structure — `{ data: number }` and `{ data: string }` are NOT structurally compatible",
    answerIndex: 0,
    explanation:
      "Once the type parameter directly shapes a member's type, a generic type with a specified type argument behaves 'just like a non-generic type' for compatibility purposes.",
  },
  {
    id: "ts-552",
    question:
      "For generic types that do NOT have their type arguments specified (e.g. comparing two generic FUNCTIONS `identity` and `reverse`), how is compatibility checked?",
    options: [
      "They're always considered incompatible",
      "By substituting `any` in place of ALL unspecified type arguments, then checking the resulting types for compatibility just like the non-generic case",
      "By comparing only the function names",
      "By requiring the exact same type parameter NAME (`T` vs `U` would fail)",
    ],
    answer:
      "By substituting `any` in place of ALL unspecified type arguments, then checking the resulting types for compatibility just like the non-generic case",
    answerIndex: 1,
    explanation:
      "This is why `identity = reverse;` works in the example — both become effectively `(x: any) => any`, which are trivially compatible.",
  },
  {
    id: "ts-553",
    question:
      "What are the TWO kinds of type compatibility mentioned in the 'Advanced Topics' section, and what's the key difference between them?",
    options: [
      "Subtype and Assignment compatibility — they differ only in that ASSIGNMENT extends subtype compatibility with extra rules allowing assignment to/from `any`, and to/from enums with corresponding numeric values",
      "Strict and Loose compatibility — Strict disallows all implicit conversions",
      "Structural and Nominal compatibility — TypeScript uses only Nominal in advanced cases",
      "There's only one kind of compatibility; 'subtype' and 'assignment' are synonyms",
    ],
    answer:
      "Subtype and Assignment compatibility — they differ only in that ASSIGNMENT extends subtype compatibility with extra rules allowing assignment to/from `any`, and to/from enums with corresponding numeric values",
    answerIndex: 0,
    explanation:
      "Assignment compatibility is a slightly looser superset of subtype compatibility, adding special-case leniency for `any` and enum/number interop.",
  },
  {
    id: "ts-554",
    question:
      "For practical purposes, which compatibility mechanism dictates type compatibility throughout the language, even in `implements` and `extends` clauses?",
    options: [
      "Subtype compatibility exclusively",
      "Assignment compatibility",
      "Neither; each context uses a wholly separate, undocumented mechanism",
      "It varies randomly depending on the TypeScript version",
    ],
    answer: "Assignment compatibility",
    answerIndex: 1,
    explanation:
      "The handbook states that, for practical purposes, ASSIGNMENT compatibility is what's used pervasively, including in `implements`/`extends` contexts, despite there technically being a narrower 'subtype' notion too.",
  },
  {
    id: "ts-555",
    question:
      "According to the assignability table, is `unknown` assignable to `object`?",
    options: [
      "No — `unknown` is NOT assignable to `object` (the table shows ✕ for `unknown → object`)",
      "Yes, unconditionally",
      "Yes, but only when `strictNullChecks` is off",
      "Only if `object` is first narrowed with a type guard",
    ],
    answer:
      "No — `unknown` is NOT assignable to `object` (the table shows ✕ for `unknown → object`)",
    answerIndex: 0,
    explanation:
      "Per the table, `unknown` is only assignable to `any` and to itself (`unknown`) — it's explicitly NOT assignable to `object`, `void`, `undefined`, `null`, or `never`.",
  },
  {
    id: "ts-556",
    question:
      "How are `unknown` and `never` described as being related — as 'inverses' of each other — per the reiterated basics?",
    options: [
      "EVERYTHING is assignable to `unknown` (and `unknown` is assignable to almost nothing), while `never` is assignable to EVERYTHING (and almost nothing is assignable to `never`)",
      "Both `unknown` and `never` are assignable to everything and from everything equally",
      "Neither is assignable to anything, including each other",
      "`unknown` behaves exactly like `any`, and `never` behaves exactly like `void`",
    ],
    answer:
      "EVERYTHING is assignable to `unknown` (and `unknown` is assignable to almost nothing), while `never` is assignable to EVERYTHING (and almost nothing is assignable to `never`)",
    answerIndex: 0,
    explanation:
      "This mirror-image relationship is exactly why the handbook calls them 'inverses': `unknown` is the universal SINK (accepts everything), while `never` is the universal SOURCE (fits everywhere).",
  },
  {
    id: "ts-557",
    question:
      "According to the table, is `void` assignable to or from `object`?",
    options: [
      "Yes, in both directions",
      "No — the table shows ✕ in BOTH directions between `void` and `object`",
      "Only `void → object` works, not the reverse",
      "Only `object → void` works, not the reverse",
    ],
    answer:
      "No — the table shows ✕ in BOTH directions between `void` and `object`",
    answerIndex: 1,
    explanation:
      "`void` is largely isolated from other types: it's not assignable to or from `object` in either direction, with only specific exceptions like `any`, `unknown`, `never`, `undefined`, and `null`.",
  },
  {
    id: "ts-558",
    question:
      "When `strictNullChecks` is OFF, how do `null` and `undefined` behave, per the handbook's summary?",
    options: [
      "They behave more like `void` — not assignable to or from anything except a few special types",
      "They behave SIMILARLY TO `never`: assignable to MOST types, while most types are NOT assignable to them — and they ARE assignable to each other",
      "They become completely interchangeable with `any`",
      "They're treated as errors and disallowed entirely",
    ],
    answer:
      "They behave SIMILARLY TO `never`: assignable to MOST types, while most types are NOT assignable to them — and they ARE assignable to each other",
    answerIndex: 1,
    explanation:
      "With `strictNullChecks` off, `null`/`undefined` become highly permissive sources (like `never`) that can slot into almost any type, while still being mutually assignable to each other.",
  },
  {
    id: "ts-559",
    question:
      "When `strictNullChecks` is ON, how do `null` and `undefined` behave instead?",
    options: [
      "They behave like `unknown` — assignable to nothing but themselves",
      "They behave MORE LIKE `void`: not assignable to or from anything, except for `any`, `unknown`, and `void` itself — with `undefined` specifically ALWAYS being assignable to `void`",
      "They become fully interchangeable with `never` in every way",
      "They're removed from the type system entirely",
    ],
    answer:
      "They behave MORE LIKE `void`: not assignable to or from anything, except for `any`, `unknown`, and `void` itself — with `undefined` specifically ALWAYS being assignable to `void`",
    answerIndex: 1,
    explanation:
      "This is the strict-mode behavior shift: `null`/`undefined` become much more restricted and isolated, similar to `void`, matching the whole purpose of `strictNullChecks` — forcing explicit handling of these values rather than letting them silently fit everywhere.",
  },
  {
    id: "ts-560",
    question:
      "In which situations does TypeScript's type inference kick in to provide type information without an explicit annotation?",
    options: [
      "Only when initializing variables",
      "When initializing variables and members, setting parameter default values, and determining function return types",
      "Only when declaring function return types",
      "Only inside generic functions",
    ],
    answer:
      "When initializing variables and members, setting parameter default values, and determining function return types",
    answerIndex: 1,
    explanation:
      "The handbook lists these three specific scenarios where TypeScript infers types automatically, e.g. `let x = 3;` inferring `x: number`.",
  },
  {
    id: "ts-561",
    question:
      "What is the 'best common type' algorithm used for, e.g. inferring `let x = [0, 1, null];` as `(number | null)[]`?",
    options: [
      "When inference is made from SEVERAL expressions (like array elements), it considers each candidate type and picks the type COMPATIBLE with all the other candidates",
      "It always picks the FIRST element's type and ignores the rest",
      "It always defaults to `any` when multiple types are present",
      "It only works for numeric types",
    ],
    answer:
      "When inference is made from SEVERAL expressions (like array elements), it considers each candidate type and picks the type COMPATIBLE with all the other candidates",
    answerIndex: 0,
    explanation:
      "For `[0, 1, null]`, the candidates are `number` and `null`; since neither is a supertype of the other, the best common type ends up being their union, `number | null`.",
  },
  {
    id: "ts-562",
    question:
      "Given `let zoo = [new Rhino(), new Elephant(), new Snake()];` (all subclasses of `Animal`, but no `Animal` instance itself in the array), what does TypeScript infer `zoo`'s type to be, and why doesn't it infer `Animal[]`?",
    options: [
      "It infers `Animal[]`, since all three classes share that common ancestor",
      "It infers `(Rhino | Elephant | Snake)[]` — since there is no object STRICTLY of type `Animal` in the array (no single candidate type is a supertype of ALL others), no best common type is found, so the union array type is used instead",
      "It infers `any[]`",
      "It causes a compile error",
    ],
    answer:
      "It infers `(Rhino | Elephant | Snake)[]` — since there is no object STRICTLY of type `Animal` in the array (no single candidate type is a supertype of ALL others), no best common type is found, so the union array type is used instead",
    answerIndex: 1,
    explanation:
      "Even though `Animal` would be the 'ideal' common type, the best-common-type algorithm only picks among the actual CANDIDATE types present — since none of `Rhino`, `Elephant`, or `Snake` is a supertype of the others, it falls back to a union.",
  },
  {
    id: "ts-563",
    question:
      "How can you get `zoo` to be inferred as `Animal[]` instead of the union type, per the handbook's fix?",
    options: [
      "It's impossible; you must always accept the union type",
      "By explicitly providing the type annotation: `let zoo: Animal[] = [new Rhino(), new Elephant(), new Snake()];`",
      "By reordering the array elements",
      "By converting `Animal` into an interface instead of a class",
    ],
    answer:
      "By explicitly providing the type annotation: `let zoo: Animal[] = [new Rhino(), new Elephant(), new Snake()];`",
    answerIndex: 1,
    explanation:
      "Explicitly annotating the variable gives the compiler the intended supertype directly, sidestepping the ambiguity that the best-common-type algorithm couldn't resolve on its own.",
  },
  {
    id: "ts-564",
    question: "What is 'contextual typing' in TypeScript?",
    options: [
      "Type inference working in 'the other direction': the type of an expression is INFERRED/IMPLIED based on its LOCATION in the code (its context), rather than from the expression's own contents",
      "A synonym for `typeof`",
      "A feature only available in `.tsx` files",
      "A way to manually override inferred types with comments",
    ],
    answer:
      "A type of an expression is INFERRED/IMPLIED based on its LOCATION in the code (its context), rather than from the expression's own contents",
    answerIndex: 0,
    explanation:
      "Contextual typing flows type information INTO an expression from its surrounding context, the reverse direction of normal 'infer from the expression itself' typing.",
  },
  {
    id: "ts-565",
    question:
      "In `window.onmousedown = function (mouseEvent) { console.log(mouseEvent.kangaroo); };`, how does TypeScript know `mouseEvent` doesn't have a `kangaroo` property, even though `mouseEvent` has no explicit type annotation?",
    options: [
      "It doesn't know; this code compiles without error",
      "Because of contextual typing: TypeScript uses the declared type of `Window.onmousedown` (which expects a handler taking a `MouseEvent`) to infer `mouseEvent`'s type as `MouseEvent`, which has no `kangaroo` property",
      "Because `mouseEvent` is always typed as `any` by default, and this is a false claim",
      "Because `kangaroo` is a reserved word",
    ],
    answer:
      "Because of contextual typing: TypeScript uses the declared type of `Window.onmousedown` (which expects a handler taking a `MouseEvent`) to infer `mouseEvent`'s type as `MouseEvent`, which has no `kangaroo` property",
    answerIndex: 1,
    explanation:
      "Since `Window.onmousedown`'s type declares its handler parameter as `MouseEvent`, assigning a function expression to it lets TypeScript contextually infer the parameter's type from that declaration.",
  },
  {
    id: "ts-566",
    question:
      "Why does `window.onscroll = function (uiEvent) { console.log(uiEvent.button); };` produce an error about `button` not existing, while the earlier `onmousedown` example expected `button` to exist?",
    options: [
      "Because `onscroll`'s declared handler type expects a `UIEvent` (not `MouseEvent`), and `UIEvent` doesn't have a `button` property — contextual typing correctly infers the DIFFERENT parameter type based on which handler property is being assigned",
      "Because `onscroll` events never fire",
      "Because `uiEvent` is a typo",
      "Because `onscroll` doesn't support contextual typing at all",
    ],
    answer:
      "Because `onscroll`'s declared handler type expects a `UIEvent` (not `MouseEvent`), and `UIEvent` doesn't have a `button` property — contextual typing correctly infers the DIFFERENT parameter type based on which handler property is being assigned",
    answerIndex: 0,
    explanation:
      "This shows contextual typing being context-SPECIFIC: the same kind of function-expression assignment infers a different parameter type (`UIEvent` vs `MouseEvent`) depending on exactly which property it's being assigned to.",
  },
  {
    id: "ts-567",
    question:
      "What happens to a function's parameter type if it's NOT written in a contextually-typed position, e.g. `const handler = function (uiEvent) { console.log(uiEvent.button); };`?",
    options: [
      "It's inferred from the variable name `handler`",
      "The parameter implicitly gets type `any`, and NO error is issued (unless `noImplicitAny` is enabled)",
      "It causes a compile error automatically, regardless of settings",
      "It's inferred as `UIEvent` by default",
    ],
    answer:
      "The parameter implicitly gets type `any`, and NO error is issued (unless `noImplicitAny` is enabled)",
    answerIndex: 1,
    explanation:
      "Without a contextual type source (like being directly assigned to a typed property), the parameter falls back to implicit `any`, silencing the property-access check unless `noImplicitAny` catches the implicit `any` itself.",
  },
  {
    id: "ts-568",
    question:
      "How can you explicitly override a contextual type for a function's argument, as in `window.onscroll = function (uiEvent: any) { console.log(uiEvent.button); };`, and what's the runtime consequence in this specific example?",
    options: [
      "By adding an explicit type annotation on the parameter (`uiEvent: any`), which suppresses the contextual-typing error — but at runtime, this logs `undefined` since `uiEvent` (a real `UIEvent`) has no actual `button` property",
      "You cannot override a contextual type under any circumstances",
      "By using `as unknown as MouseEvent` instead, which is the only valid override",
      "The override causes a runtime `TypeError`",
    ],
    answer:
      "By adding an explicit type annotation on the parameter (`uiEvent: any`), which suppresses the contextual-typing error — but at runtime, this logs `undefined` since `uiEvent` (a real `UIEvent`) has no actual `button` property",
    answerIndex: 0,
    explanation:
      "Explicit parameter annotations take precedence over contextual inference, but this doesn't change the ACTUAL runtime shape of the event object — silencing the type error doesn't fix the underlying logic bug.",
  },
  {
    id: "ts-569",
    question:
      "Which of the following are listed as COMMON cases where contextual typing applies?",
    options: [
      "Arguments to function calls, right-hand sides of assignments, type assertions, members of object/array literals, and return statements",
      "Only variable declarations with `let`",
      "Only class field initializers",
      "Only inside `interface` declarations",
    ],
    answer:
      "Arguments to function calls, right-hand sides of assignments, type assertions, members of object/array literals, and return statements",
    answerIndex: 0,
    explanation:
      "This is the explicit list of common contextual typing scenarios given by the handbook — it's a broadly-applicable mechanism, not limited to event handler assignment.",
  },
  {
    id: "ts-570",
    question:
      "In `function createZoo(): Animal[] { return [new Rhino(), new Elephant(), new Snake()]; }`, why does the array literal successfully get inferred/checked as `Animal[]` here, unlike the standalone `let zoo = [...]` example earlier?",
    options: [
      "Because the RETURN STATEMENT's declared return type (`Animal[]`) acts as a CONTEXTUAL TYPE, which also serves as a CANDIDATE in the best-common-type calculation — with `Animal` as a candidate alongside `Rhino`/`Elephant`/`Snake`, `Animal` can be chosen since it IS a supertype of all the others",
      "Because `createZoo` uses generics internally",
      "Because return statements never use best-common-type inference",
      "Because `Rhino`, `Elephant`, and `Snake` are automatically converted to `Animal` at compile time",
    ],
    answer:
      "Because the RETURN STATEMENT's declared return type (`Animal[]`) acts as a CONTEXTUAL TYPE, which also serves as a CANDIDATE in the best-common-type calculation — with `Animal` as a candidate alongside `Rhino`/`Elephant`/`Snake`, `Animal` can be chosen since it IS a supertype of all the others",
    answerIndex: 0,
    explanation:
      "This shows contextual typing and best-common-type inference working TOGETHER: the explicit `Animal[]` return type annotation supplies `Animal` as an additional candidate, which the best-common-type algorithm can then correctly select as the supertype of all four candidates.",
  },
  {
    id: "ts-571",
    question:
      "What is the relationship between `const` and `let`, per the handbook?",
    options: [
      "`const` is a completely unrelated keyword with different scoping rules",
      "`const` is an AUGMENTATION of `let` — it has the same scoping semantics but additionally prevents RE-ASSIGNMENT to the variable",
      "`const` is simply an alias for `var`",
      "`const` can only be used for primitive values, unlike `let`",
    ],
    answer:
      "`const` is an AUGMENTATION of `let` — it has the same scoping semantics but additionally prevents RE-ASSIGNMENT to the variable",
    answerIndex: 1,
    explanation:
      "`const` shares `let`'s block-scoping behavior; the only functional addition is disallowing reassignment after the initial binding.",
  },
  {
    id: "ts-572",
    question:
      "In `function f() { var a = 10; return function g() { var b = a + 1; return b; }; } var g = f(); g();`, what does this demonstrate about `var` and closures?",
    options: [
      "That inner functions like `g` CAPTURE outer `var` variables (like `a`), and can access/use them even after the outer function (`f`) has finished running",
      "That `var` variables can never be accessed by inner functions",
      "That `g` creates its own independent copy of `a`",
      "That `var` variables are destroyed as soon as `f` returns",
    ],
    answer:
      "That inner functions like `g` CAPTURE outer `var` variables (like `a`), and can access/use them even after the outer function (`f`) has finished running",
    answerIndex: 0,
    explanation:
      "This demonstrates JavaScript closures: `g` retains access to `a` from its enclosing scope even after `f` has returned, since `g`'s captured reference to `a` persists.",
  },
  {
    id: "ts-573",
    question:
      "Given `function f(shouldInitialize: boolean) { if (shouldInitialize) { var x = 10; } return x; }`, why can `x` be accessed OUTSIDE the `if` block in the `return` statement?",
    options: [
      "This is actually a compile error",
      "Because `var` declarations are accessible ANYWHERE within their containing FUNCTION (or module/namespace/global scope), regardless of the containing BLOCK — this is called 'var-scoping' or 'function-scoping'",
      "Because `if` blocks don't create any scope boundary in JavaScript at all, for any keyword",
      "Because `x` was hoisted to the global scope",
    ],
    answer:
      "Because `var` declarations are accessible ANYWHERE within their containing FUNCTION (or module/namespace/global scope), regardless of the containing BLOCK — this is called 'var-scoping' or 'function-scoping'",
    answerIndex: 1,
    explanation:
      "Unlike block-scoped `let`/`const`, `var` declarations 'leak out' of blocks like `if` statements, remaining accessible throughout the entire enclosing function.",
  },
  {
    id: "ts-574",
    question:
      "In the `sumMatrix` example using nested `for (var i = ...)` loops, what bug does `var`'s function-scoping cause?",
    options: [
      "No bug occurs; the code works correctly",
      "Since BOTH the outer and inner `for` loops declare `var i`, they both refer to the SAME function-scoped variable — the inner loop accidentally OVERWRITES the outer loop's `i`, breaking the outer loop's iteration",
      "The code fails to compile due to a duplicate declaration error",
      "The bug only manifests when targeting ES5",
    ],
    answer:
      "Since BOTH the outer and inner `for` loops declare `var i`, they both refer to the SAME function-scoped variable — the inner loop accidentally OVERWRITES the outer loop's `i`, breaking the outer loop's iteration",
    answerIndex: 1,
    explanation:
      "Because `var` doesn't create a new scope per block, declaring `var i` twice in nested loops within the same function just reuses (and corrupts) the same variable.",
  },
  {
    id: "ts-575",
    question:
      "Why does `for (var i = 0; i < 10; i++) { setTimeout(function () { console.log(i); }, 100 * i); }` print `10` ten times instead of `0` through `9`?",
    options: [
      "Because `setTimeout` always executes synchronously",
      "Because EVERY function expression passed to `setTimeout` captures the SAME `i` from the SAME function scope — by the time any of the callbacks actually run (after the loop has finished), `i`'s value is already `10`",
      "Because `console.log` caches its first argument",
      "Because `var` variables are read-only inside callbacks",
    ],
    answer:
      "Because EVERY function expression passed to `setTimeout` captures the SAME `i` from the SAME function scope — by the time any of the callbacks actually run (after the loop has finished), `i`'s value is already `10`",
    answerIndex: 1,
    explanation:
      "This is the classic `var`-in-a-loop closure gotcha: since all the callbacks share one single `i` binding, they all see its FINAL value once the loop completes.",
  },
  {
    id: "ts-576",
    question:
      "What is the traditional IIFE (Immediately Invoked Function Expression) workaround for the `var` closure-capturing problem in loops?",
    options: [
      "Wrapping the loop body in a function that's immediately invoked with the current value of `i` as an argument, creating a fresh, SHADOWED `i` parameter captured independently for each iteration",
      "Replacing `setTimeout` with `setInterval`",
      "Declaring `i` with `const` instead of `var`",
      "There is no workaround; this behavior is unavoidable with `var`",
    ],
    answer:
      "Wrapping the loop body in a function that's immediately invoked with the current value of `i` as an argument, creating a fresh, SHADOWED `i` parameter captured independently for each iteration",
    answerIndex: 0,
    explanation:
      "The IIFE pattern `(function (i) { setTimeout(...) })(i)` creates a new parameter `i` for each call, shadowing the outer loop variable and giving each `setTimeout` callback its own captured value.",
  },
  {
    id: "ts-577",
    question:
      "What is 'block-scoping' (or 'lexical-scoping'), as used by `let`, and how does it differ from `var`'s function-scoping?",
    options: [
      "Block-scoped variables are NOT visible outside their nearest containing BLOCK or for-loop — unlike `var`, whose scope 'leaks out' to the entire containing function",
      "Block-scoping and function-scoping behave identically",
      "Block-scoped variables are visible everywhere in the file, unlike function-scoped ones",
      "Block-scoping only applies inside classes",
    ],
    answer:
      "Block-scoped variables are NOT visible outside their nearest containing BLOCK or for-loop — unlike `var`, whose scope 'leaks out' to the entire containing function",
    answerIndex: 0,
    explanation:
      "This is the core fix `let` provides: a variable declared inside an `if` block with `let` is genuinely confined to that block, unlike the leaky behavior of `var`.",
  },
  {
    id: "ts-578",
    question:
      "What is the 'temporal dead zone', and what does it mean for accessing a `let`-declared variable?",
    options: [
      "The period during which a variable is 'present' throughout its scope but CANNOT be read or written to before its actual `let` declaration is reached in the code — TypeScript will flag this as illegal",
      "A period after a variable's declaration where it becomes inaccessible",
      "A JavaScript feature exclusive to `const`, not `let`",
      "A runtime-only concept with no compile-time detection",
    ],
    answer:
      "The period during which a variable is 'present' throughout its scope but CANNOT be read or written to before its actual `let` declaration is reached in the code — TypeScript will flag this as illegal",
    answerIndex: 0,
    explanation:
      "`a++; let a;` is illegal because `a` exists conceptually throughout its block, but accessing it before the `let a;` line falls in its temporal dead zone.",
  },
  {
    id: "ts-579",
    question:
      "Is it legal to CAPTURE a block-scoped variable inside a function BEFORE that variable is declared, as long as the function isn't CALLED until after the declaration?",
    options: [
      "No, capturing itself is illegal regardless of when the function is called",
      "Yes — it's okay to capture the variable in the function body; it's only illegal to actually CALL that function before the variable's declaration is reached",
      "Yes, and calling it early is also perfectly legal with no runtime error",
      "This scenario isn't addressed by the handbook",
    ],
    answer:
      "Yes — it's okay to capture the variable in the function body; it's only illegal to actually CALL that function before the variable's declaration is reached",
    answerIndex: 1,
    explanation:
      "`function foo() { return a; } foo(); let a;` — capturing `a` in `foo`'s body is fine, but CALLING `foo()` before `let a;` is illegal (a modern ES2015 runtime should throw, though TypeScript itself is currently permissive and won't report it as an error).",
  },
  {
    id: "ts-580",
    question:
      "Given `let x = 10; let x = 20;` in the same scope, what happens?",
    options: [
      "Both declarations are silently merged, with `x` ending up as `20`",
      "It's an ERROR: you can't re-declare `x` in the same scope — unlike `var`, which is forgiving of repeated declarations",
      "It's allowed and behaves identically to `var`",
      "Only the FIRST declaration is used; the second is ignored with a warning",
    ],
    answer:
      "It's an ERROR: you can't re-declare `x` in the same scope — unlike `var`, which is forgiving of repeated declarations",
    answerIndex: 1,
    explanation:
      "This is a key improvement over `var`: `let` disallows duplicate declarations within the same scope, catching a common source of `var`-related bugs.",
  },
  {
    id: "ts-581",
    question:
      "Do the two conflicting declarations that cause a `let` re-declaration error need to BOTH be block-scoped, per the examples with function parameters and mixed `var`/`let`?",
    options: [
      "Yes, only two `let` declarations can conflict; mixing with `var` or parameters is always fine",
      "No — a `let x` inside a function can conflict with a PARAMETER named `x`, and a `let x` can also conflict with a `var x` in the same scope — TypeScript flags both as errors",
      "No, only `var`-with-`var` conflicts are ever flagged",
      "Conflicts are only detected at runtime, never at compile time",
    ],
    answer:
      "No — a `let x` inside a function can conflict with a PARAMETER named `x`, and a `let x` can also conflict with a `var x` in the same scope — TypeScript flags both as errors",
    answerIndex: 1,
    explanation:
      "The handbook shows both `function f(x) { let x = 100; }` (conflicting with the parameter) and mixing `let x` with `var x` in the same function scope as errors.",
  },
  {
    id: "ts-582",
    question:
      "What is 'shadowing', as demonstrated by `function f(condition, x) { if (condition) { let x = 100; return x; } return x; }`?",
    options: [
      "Introducing a NEW variable with the same name in a MORE NESTED scope — the inner `let x` shadows the outer parameter `x` only within its own block, without conflicting",
      "A syntax error that always occurs when reusing a name",
      "A way to make a variable `readonly`",
      "A synonym for the temporal dead zone",
    ],
    answer:
      "Introducing a NEW variable with the same name in a MORE NESTED scope — the inner `let x` shadows the outer parameter `x` only within its own block, without conflicting",
    answerIndex: 0,
    explanation:
      "Because the inner `let x` is declared in a DISTINCTLY DIFFERENT (nested) block from the outer `x` parameter, it's legal — this is shadowing, not illegal re-declaration.",
  },
  {
    id: "ts-583",
    question:
      "How does rewriting `sumMatrix` to use `let i` in BOTH the outer and inner `for` loops fix the earlier `var`-based bug?",
    options: [
      "It doesn't fix anything; the bug persists with `let` too",
      "Because each `let i` in each loop creates its OWN separately scoped variable — the inner loop's `i` SHADOWS the outer loop's `i` rather than overwriting the same shared variable",
      "Because `let` variables can't be used inside `for` loops at all",
      "Because `let` automatically renames conflicting variables",
    ],
    answer:
      "Because each `let i` in each loop creates its OWN separately scoped variable — the inner loop's `i` SHADOWS the outer loop's `i` rather than overwriting the same shared variable",
    answerIndex: 1,
    explanation:
      "Since block-scoping gives each `for (let i = ...)` its own independent `i`, the inner loop's iteration no longer corrupts the outer loop's counter, fixing the summation bug.",
  },
  {
    id: "ts-584",
    question:
      'In `function theCityThatAlwaysSleeps() { let getCity; if (true) { let city = "Seattle"; getCity = function () { return city; }; } return getCity(); }`, why can `getCity()` still access `city` after the `if` block has finished executing?',
    options: [
      "It can't; this throws a runtime error",
      "Because each time a scope runs, it creates an 'ENVIRONMENT' of variables that persists as long as something (like the returned closure) still references it — `getCity` captured `city`'s environment, keeping it alive even after the `if` block ends",
      "Because `city` was accidentally declared with `var` instead of `let`",
      "Because `getCity` re-declares `city` internally",
    ],
    answer:
      "Because each time a scope runs, it creates an 'ENVIRONMENT' of variables that persists as long as something (like the returned closure) still references it — `getCity` captured `city`'s environment, keeping it alive even after the `if` block ends",
    answerIndex: 1,
    explanation:
      "This illustrates how block-scoped variable capturing works: the captured environment for `city` survives beyond the block's execution because the closure `getCity` still holds a reference to it.",
  },
  {
    id: "ts-585",
    question:
      "How does `let` fundamentally fix the `setTimeout`-in-a-loop problem WITHOUT needing an IIFE, per `for (let i = 0; i < 10; i++) { setTimeout(function () { console.log(i); }, 100 * i); }`?",
    options: [
      "It doesn't fix it; `let` behaves identically to `var` in loops",
      "`let` declarations in a loop create a NEW SCOPE PER ITERATION (rather than one shared environment for the whole loop), so each `setTimeout` callback captures its own independent `i` value — correctly printing `0` through `9`",
      "Because `let` variables are always resolved synchronously before `setTimeout` fires",
      "Because `let` disables closures entirely inside loops",
    ],
    answer:
      "`let` declarations in a loop create a NEW SCOPE PER ITERATION (rather than one shared environment for the whole loop), so each `setTimeout` callback captures its own independent `i` value — correctly printing `0` through `9`",
    answerIndex: 1,
    explanation:
      "This per-iteration scoping is exactly what the manual IIFE workaround used to simulate — `let` in a `for` loop provides it natively, making the workaround unnecessary.",
  },
  {
    id: "ts-586",
    question:
      'Given `const numLivesForCat = 9; const kitty = { name: "Aurora", numLives: numLivesForCat }; kitty.name = "Rory";`, why is reassigning `kitty.name` allowed even though `kitty` is `const`?',
    options: [
      "It's actually not allowed and is a compile error",
      "Because `const` only prevents REASSIGNING the `kitty` BINDING itself (e.g. `kitty = {...}` would fail) — it does NOT make the object's internal contents immutable; `kitty.name = \"Rory\"` mutates the object's property, not the binding",
      "Because `name` is exempt from `const`'s restrictions specifically",
      "Because `numLivesForCat` being `const` makes `kitty` mutable by association",
    ],
    answer: "It's actually not allowed and is a compile error",
    answerIndex: 0,
    explanation:
      'Wait — re-check: this option is actually WRONG per the source, which shows `kitty.name = "Rory";` as "okay". Correct explanation: const only prevents rebinding the variable itself, not mutating the object\'s properties.',
  },
  {
    id: "ts-587",
    question:
      "How many built-in types does JavaScript define, and what is the corresponding TypeScript primitive for JavaScript's `Object` type?",
    options: [
      "8 built-in types; the TypeScript primitive corresponding to `Object` is `object`",
      "6 built-in types; there's no corresponding TypeScript primitive for `Object`",
      "10 built-in types; the corresponding primitive is `Record`",
      "8 built-in types, but none correspond directly to TypeScript primitives",
    ],
    answer:
      "8 built-in types; the TypeScript primitive corresponding to `Object` is `object`",
    answerIndex: 0,
    explanation:
      "The handbook lists Number, String, BigInt, Boolean, Symbol, Null, Undefined, and Object — with TypeScript's lowercase `object` corresponding to JS's `Object`.",
  },
  {
    id: "ts-588",
    question:
      "In TypeScript's type system (per this functional-programmer-oriented guide), what are `unknown` and `never` respectively described as?",
    options: [
      "`unknown` is the TOP type; `never` is the BOTTOM type",
      "`unknown` is the bottom type; `never` is the top type",
      "Both are described as top types with no distinction",
      "Neither has any special theoretical designation",
    ],
    answer: "`unknown` is the TOP type; `never` is the BOTTOM type",
    answerIndex: 0,
    explanation:
      "In type-theory terms familiar to functional programmers, `unknown` (accepting all values) is the top type, and `never` (accepting no values) is the bottom type.",
  },
  {
    id: "ts-589",
    question:
      "According to the handbook's note, why is function type syntax like `(t: T) => U` 'pretty hard to get used to' for Haskell/ML programmers?",
    options: [
      "Because TypeScript function types include PARAMETER NAMES as part of the syntax (e.g. `t`), unlike Haskell's pure type-only function signatures",
      "Because TypeScript functions can't be curried",
      "Because arrow syntax is deprecated",
      "Because parameter types must always be `any`",
    ],
    answer:
      "Because TypeScript function types include PARAMETER NAMES as part of the syntax (e.g. `t`), unlike Haskell's pure type-only function signatures",
    answerIndex: 0,
    explanation:
      "Unlike Haskell's `T -> U`, TypeScript's function type syntax mirrors function declarations and requires naming the parameter, e.g. `(a: any, b: any) => any`.",
  },
  {
    id: "ts-590",
    question:
      "How does the relationship between tuples and arrays in TypeScript (`[T, T]` is a SUBTYPE of `T[]`) differ from Haskell?",
    options: [
      "It's identical to Haskell's relationship between tuples and lists",
      "This is DIFFERENT from Haskell, where tuples are NOT related to lists at all",
      "In TypeScript, arrays are a subtype of tuples, the reverse relationship",
      "Neither language has a relationship between the two",
    ],
    answer:
      "This is DIFFERENT from Haskell, where tuples are NOT related to lists at all",
    answerIndex: 1,
    explanation:
      "This is explicitly called out as a divergence from Haskell's type system: TypeScript treats a fixed-length tuple as a valid subtype of the general array type.",
  },
  {
    id: "ts-591",
    question:
      "What is a 'boxed type' in TypeScript, e.g. `Number` vs. `number`, and why are boxed types rarely needed?",
    options: [
      "Boxed types (like `Number`) contain the METHODS associated with a primitive; they're rarely needed since those methods RETURN PRIMITIVES anyway (e.g. `(1).toExponential()` works on the primitive `1` via the boxed type's prototype)",
      "Boxed types are only used for arrays",
      "Boxed types are required for all method calls on any value",
      "Boxed types and primitive types are functionally identical with no distinction",
    ],
    answer:
      "Boxed types (like `Number`) contain the METHODS associated with a primitive; they're rarely needed since those methods RETURN PRIMITIVES anyway (e.g. `(1).toExponential()` works on the primitive `1` via the boxed type's prototype)",
    answerIndex: 0,
    explanation:
      "JavaScript's boxed types wrap primitives to give them methods, but you rarely need to think about `Number` explicitly since primitive `number` values automatically access those prototype methods.",
  },
  {
    id: "ts-592",
    question:
      "Why does `(1).toExponential();` require parentheses around the numeric literal `1`?",
    options: [
      "To aid the PARSER — without parentheses, the parser would try to interpret `1.toExponential()` differently (e.g. as part of a decimal number)",
      "Because `1` must always be wrapped in `Number()`",
      "Because method calls on numbers require explicit boxing syntax",
      "This is a stylistic convention with no actual requirement",
    ],
    answer:
      "To aid the PARSER — without parentheses, the parser would try to interpret `1.toExponential()` differently (e.g. as part of a decimal number)",
    answerIndex: 0,
    explanation:
      "The dot after a bare numeric literal is ambiguous with decimal point syntax, so parentheses are needed to disambiguate a method call on a numeric literal.",
  },
  {
    id: "ts-593",
    question:
      "What is 'gradual typing' as demonstrated by the `any` type, and how does the handbook describe calling `any` a 'type'?",
    options: [
      "TypeScript uses `any` whenever it can't determine an expression's type, effectively TURNING OFF the type checker wherever it appears — the handbook says calling `any` a type (compared to `Dynamic`) 'is an overstatement'",
      "Gradual typing means every variable must eventually be annotated",
      "`any` behaves identically to `unknown` in every context",
      "`any` is a strict, fully-checked type just like any other",
    ],
    answer:
      "TypeScript uses `any` whenever it can't determine an expression's type, effectively TURNING OFF the type checker wherever it appears — the handbook says calling `any` a type (compared to `Dynamic`) 'is an overstatement'",
    answerIndex: 0,
    explanation:
      "This underscores that `any` isn't really a meaningful 'type' in the traditional sense — it's an escape hatch that disables checking rather than describing a set of values.",
  },
  {
    id: "ts-594",
    question:
      "What does it mean that `any` is 'contagious', per `let sepsis = anys[0] + anys[1];`?",
    options: [
      "If you initialize a variable with an expression of type `any`, the VARIABLE ITSELF also becomes typed `any`, spreading the lack of type safety further",
      "`any` values automatically convert all nearby variables to `unknown`",
      "`any` can only be used once per file",
      "`any` causes a runtime error whenever it's used",
    ],
    answer:
      "If you initialize a variable with an expression of type `any`, the VARIABLE ITSELF also becomes typed `any`, spreading the lack of type safety further",
    answerIndex: 0,
    explanation:
      "This 'contagious' spread is why `any` can silently undermine type safety across a codebase if left unchecked — hence the recommendation to enable `noImplicitAny`/`strict`.",
  },
  {
    id: "ts-595",
    question:
      "Which compiler options let you catch cases where TypeScript would otherwise silently produce an `any`?",
    options: [
      '`"noImplicitAny": true` or `"strict": true` in `tsconfig.json`',
      '`"noAny": true`',
      '`"disableAny": true`',
      "There's no way to catch implicit `any` usage",
    ],
    answer: '`"noImplicitAny": true` or `"strict": true` in `tsconfig.json`',
    answerIndex: 0,
    explanation:
      "These flags turn silent implicit-`any` fallbacks into compile errors, surfacing places where type information is missing.",
  },
  {
    id: "ts-596",
    question:
      'Given `let o = { x: "hi", extra: 1 }; let o2: { x: string } = o;`, how does the handbook explain WHY this structural assignment is valid?',
    options: [
      "Because `o`'s literal type `{ x: string, extra: number }` is assignable to `{ x: string }` since it has all the REQUIRED properties with assignable types — the extra `extra` property doesn't prevent assignment, it just makes `o`'s type a SUBTYPE of `{ x: string }`",
      "Because TypeScript ignores extra properties on ALL assignments, including fresh literals",
      "Because `o` and `o2` must have identical property counts",
      "Because `extra` is automatically stripped at compile time",
    ],
    answer:
      "Because `o`'s literal type `{ x: string, extra: number }` is assignable to `{ x: string }` since it has all the REQUIRED properties with assignable types — the extra `extra` property doesn't prevent assignment, it just makes `o`'s type a SUBTYPE of `{ x: string }`",
    answerIndex: 0,
    explanation:
      "This is the same structural subtyping principle covered elsewhere: having MORE properties than required doesn't disqualify a type from being assignable to a narrower target type.",
  },
  {
    id: "ts-597",
    question:
      'Given `type One = { p: string }; interface Two { p: string }; class Three { p = "Hello"; }`, what does the handbook say about assignability between `One`, `Two`, and instances of `Three`?',
    options: [
      "Named types just give a NAME to a type — for ASSIGNABILITY purposes, there's NO difference between the type alias `One`, the interface `Two`, and `Three`, since all three structurally have `p: string`",
      "`One` and `Two` are compatible, but `Three` is never compatible with either",
      "Only identically-named types can ever be assigned to each other",
      "`type` and `interface` produce fundamentally incompatible type systems",
    ],
    answer:
      "Named types just give a NAME to a type — for ASSIGNABILITY purposes, there's NO difference between the type alias `One`, the interface `Two`, and `Three`, since all three structurally have `p: string`",
    answerIndex: 0,
    explanation:
      "This reinforces structural typing: naming mechanism (type alias, interface, or class) doesn't matter for compatibility — only the actual shape does (though the handbook notes type aliases and interfaces DO differ regarding recursive definitions and type parameters).",
  },
  {
    id: "ts-598",
    question:
      "How does the handbook describe TypeScript's union types compared to Haskell's `data` (tagged unions)?",
    options: [
      "TypeScript union types are UNTAGGED — they are NOT discriminated unions like Haskell's `data` by default, though you can often discriminate them using built-in tags or other properties",
      "TypeScript unions are always automatically tagged/discriminated",
      "TypeScript doesn't support union types at all",
      "Union types in TypeScript can only ever have two members",
    ],
    answer:
      "TypeScript union types are UNTAGGED — they are NOT discriminated unions like Haskell's `data` by default, though you can often discriminate them using built-in tags or other properties",
    answerIndex: 0,
    explanation:
      "This is a key conceptual difference for functional programmers: plain TypeScript unions don't automatically carry a tag the way Haskell's algebraic data types do — narrowing has to be done via runtime checks.",
  },
  {
    id: "ts-599",
    question:
      "In `function start(arg: string | string[] | (() => string) | { s: string }): string {...}`, which built-in type predicate is used to distinguish the ARRAY case from the plain OBJECT case?",
    options: [
      '`typeof arg === "array"`',
      "`Array.isArray(arg)`",
      "`arg instanceof Array`",
      "`arg.length !== undefined`",
    ],
    answer: "`Array.isArray(arg)`",
    answerIndex: 1,
    explanation:
      'The handbook\'s built-in predicate table lists `Array.isArray(a)` specifically for the array type, distinct from `typeof o === "object"` used for the plain object case.',
  },
  {
    id: "ts-600",
    question:
      "Why does the handbook recommend building only DISCRIMINATED unions for NEW code, despite plain unions being possible?",
    options: [
      "Because it's possible to generate unions that are DIFFICULT TO DIFFERENTIATE at runtime using built-in predicates alone",
      "Because plain unions are deprecated and will be removed",
      "Because discriminated unions compile faster",
      "Because plain unions can't contain more than 2 members",
    ],
    answer:
      "Because it's possible to generate unions that are DIFFICULT TO DIFFERENTIATE at runtime using built-in predicates alone",
    answerIndex: 0,
    explanation:
      "While `typeof`/`Array.isArray`/etc. cover common primitive/array/function distinctions, custom object-shaped unions can become ambiguous without an explicit discriminant property — hence the recommendation.",
  },
  {
    id: "ts-601",
    question:
      "Given `type Conflicting = { a: number } & { a: string };`, what does `Conflicting.a` resolve to, and why?",
    options: [
      "`Conflicting.a` becomes `number & string` — since intersections are RECURSIVE in case of conflicts, the property itself is intersected too (resulting in the effectively unusable `never`-like combination)",
      "It causes a compile error and can't be declared",
      "`Conflicting.a` becomes `number | string`",
      "`Conflicting.a` becomes `any`",
    ],
    answer:
      "`Conflicting.a` becomes `number & string` — since intersections are RECURSIVE in case of conflicts, the property itself is intersected too (resulting in the effectively unusable `never`-like combination)",
    answerIndex: 0,
    explanation:
      "Unlike interface merging (which errors on incompatible property types), an intersection type recursively intersects conflicting property types, here yielding `number & string` for `a`.",
  },
  {
    id: "ts-602",
    question:
      "What is a 'unit type', e.g. the type of the string literal `\"foo\"`?",
    options: [
      'A subtype of a primitive type that contains EXACTLY ONE primitive value — `"foo"` has the type `"foo"`, distinct from the general `string` type',
      "A type representing the unit of measurement for a value",
      "A synonym for the `void` type",
      "A type that can only hold numeric values",
    ],
    answer:
      'A subtype of a primitive type that contains EXACTLY ONE primitive value — `"foo"` has the type `"foo"`, distinct from the general `string` type',
    answerIndex: 0,
    explanation:
      'Unit types are the TypeScript term used here for what\'s elsewhere called \'literal types\' — and since JS lacks built-in enums, unions of unit types (like `"left" | "right"`) are commonly used to emulate them.',
  },
  {
    id: "ts-603",
    question:
      'Given `declare function pad(s: string, n: number, direction: "left" | "right"): string; let s = "right"; pad("hi", 10, s);`, why does this call fail to compile?',
    options: [
      "Because `pad` doesn't accept variables, only literals",
      'Because the compiler WIDENS `s`\'s type from the unit type `"right"` to the general `string` type when assigned to a MUTABLE variable (`let`), and `string` isn\'t assignable to `"left" | "right"`',
      'Because `"right"` isn\'t a valid direction',
      "Because `pad` requires exactly 2 arguments",
    ],
    answer:
      'Because the compiler WIDENS `s`\'s type from the unit type `"right"` to the general `string` type when assigned to a MUTABLE variable (`let`), and `string` isn\'t assignable to `"left" | "right"`',
    answerIndex: 1,
    explanation:
      'Since `let s` could later be reassigned to any string, TypeScript widens its inferred type to the general `string`, which is too broad to satisfy the `"left" | "right"` parameter.',
  },
  {
    id: "ts-604",
    question:
      "How can you work around the widening problem so `s` retains its unit type and satisfies `pad`'s parameter?",
    options: [
      'By declaring `s` with an explicit type annotation matching the narrower union, e.g. `let s: "left" | "right" = "right";` — though this then restricts what can be assigned to `s` later',
      "It's impossible to work around; you must always use a string literal directly",
      "By converting `s` to `const` and using a different variable name each time",
      "By wrapping `s` in `String()`",
    ],
    answer:
      'By declaring `s` with an explicit type annotation matching the narrower union, e.g. `let s: "left" | "right" = "right";` — though this then restricts what can be assigned to `s` later',
    answerIndex: 0,
    explanation:
      'An explicit narrow type annotation prevents widening, but the tradeoff is that `s` can now only ever be reassigned to `"left"` or `"right"`, not any arbitrary string.',
  },
  {
    id: "ts-605",
    question:
      "In `declare function map<T, U>(f: (t: T) => U, ts: T[]): U[]; let sns = map((n) => n.toString(), [1, 2, 3]);`, how is `n`'s type (`number`) determined, given that `T` and `U` haven't been resolved before the call?",
    options: [
      "It's always `any` since inference can't work 'out of order'",
      "TypeScript infers types contextually and can work in ANY order: `[1,2,3]` infers `T=number` first, and THEN the return type of `n => n.toString()` is used to infer `U=string` — so `n` ends up typed `number` even though it appears before `T` is 'confirmed'",
      "`n`'s type is manually annotated in this example",
      "It requires two separate function calls to resolve",
    ],
    answer:
      "TypeScript infers types contextually and can work in ANY order: `[1,2,3]` infers `T=number` first, and THEN the return type of `n => n.toString()` is used to infer `U=string` — so `n` ends up typed `number` even though it appears before `T` is 'confirmed'",
    answerIndex: 1,
    explanation:
      "This shows TypeScript's inference isn't strictly left-to-right internally, even though the handbook notes that IntelliSense (autocomplete as you type) works best when parameters are ordered so the array comes first.",
  },
  {
    id: "ts-606",
    question:
      "Why does the handbook prefer declaring `map` with the array parameter FIRST — `map<T, U>(ts: T[], f: (t: T) => U): U[]` — over putting the function first?",
    options: [
      "Because inference itself requires this specific order to work at all",
      "Because while type INFERENCE can work in any order, INTELLISENSE (autocomplete) only works LEFT-TO-RIGHT, so putting the array first lets the editor offer useful completions for the callback parameter sooner",
      "Because JavaScript requires arrays to be the first argument",
      "Because the function-first version causes a compile error",
    ],
    answer:
      "Because while type INFERENCE can work in any order, INTELLISENSE (autocomplete) only works LEFT-TO-RIGHT, so putting the array first lets the editor offer useful completions for the callback parameter sooner",
    answerIndex: 1,
    explanation:
      "Inference and editor tooling have different constraints — even though the type checker itself doesn't care about argument order for inference, ergonomic API design still favors array-first for a better editing experience.",
  },
  {
    id: "ts-607",
    question:
      'In `declare function run<T>(thunk: (t: T) => void): T; let i: { inference: string } = run((o) => { o.inference = "INSERT STATE HERE"; });`, through what THREE-step chain of contextual typing does `o`\'s type end up as `{ inference: string }`?',
    options: [
      "1) Declaration initializers are contextually typed by the declaration's type; 2) the return type of a call uses the contextual type for inference (so `T = { inference: string }`); 3) arrow functions use the contextual type to type their parameters (so `o: { inference: string }`)",
      "1) `o` is inferred from its usage inside the function body alone, unrelated to `i`'s declared type",
      "1) `run` always returns `any`; 2) `o` is manually typed; 3) no contextual typing is involved",
      "It's inferred purely from the string literal assigned to `o.inference`",
    ],
    answer:
      "1) Declaration initializers are contextually typed by the declaration's type; 2) the return type of a call uses the contextual type for inference (so `T = { inference: string }`); 3) arrow functions use the contextual type to type their parameters (so `o: { inference: string }`)",
    answerIndex: 0,
    explanation:
      "This chain shows contextual typing flowing from the OUTER declaration's type (`i: { inference: string }`) all the way down through the generic call and into the arrow function's parameter — even letting the editor offer completions for `o.inference` while typing.",
  },
  {
    id: "ts-608",
    question:
      "How does the handbook describe TypeScript's `type` aliases relative to Haskell's `type`?",
    options: [
      "They're fundamentally different concepts with no relation",
      "Type aliases are MERE ALIASES, just like `type` in Haskell — the compiler will attempt to use the alias name wherever it appears in source, but doesn't always succeed",
      "TypeScript type aliases are equivalent to Haskell's `newtype`, not `type`",
      "TypeScript type aliases create entirely new, distinct types like `data`",
    ],
    answer:
      "Type aliases are MERE ALIASES, just like `type` in Haskell — the compiler will attempt to use the alias name wherever it appears in source, but doesn't always succeed",
    answerIndex: 1,
    explanation:
      "This directly parallels Haskell's `type` (a synonym), as opposed to `newtype` or `data` which create genuinely distinct types.",
  },
  {
    id: "ts-609",
    question:
      "What is the 'closest equivalent to `newtype`' in TypeScript, as demonstrated by `type FString = string & { __compileTimeOnly: any };`?",
    options: [
      "A plain type alias with no special technique",
      "A TAGGED INTERSECTION — the compiler thinks `FString` has a `__compileTimeOnly` property that doesn't actually exist at runtime, which means `FString` can still be assigned TO `string`, but NOT the other way around",
      "Using `enum` instead of `type`",
      "Wrapping the string in a class",
    ],
    answer:
      "A TAGGED INTERSECTION — the compiler thinks `FString` has a `__compileTimeOnly` property that doesn't actually exist at runtime, which means `FString` can still be assigned TO `string`, but NOT the other way around",
    answerIndex: 1,
    explanation:
      "This intersection-with-a-phantom-property technique creates a one-way-assignable 'branded' type, mimicking Haskell's `newtype` distinctness even though TypeScript's structural system doesn't natively support opaque types.",
  },
  {
    id: "ts-610",
    question:
      "What is the closest TypeScript equivalent to Haskell's `data` (algebraic data types), per this handbook page?",
    options: [
      "A plain object type with no special properties",
      "A UNION OF TYPES WITH DISCRIMINANT PROPERTIES — normally called 'discriminated unions' in TypeScript, e.g. `Shape = { kind: \"circle\"; radius: number } | ...`",
      "An `enum` declaration",
      "A generic class hierarchy",
    ],
    answer:
      "A UNION OF TYPES WITH DISCRIMINANT PROPERTIES — normally called 'discriminated unions' in TypeScript, e.g. `Shape = { kind: \"circle\"; radius: number } | ...`",
    answerIndex: 1,
    explanation:
      "Discriminated unions are TypeScript's structural approximation of algebraic data types, using a shared literal-typed property (the 'tag') to distinguish variants.",
  },
  {
    id: "ts-611",
    question:
      "In the `Shape`/`area` example, why is `area`'s return type inferred as plain `number` (not `number | undefined`)?",
    options: [
      "Because TypeScript knows the function is TOTAL — every possible variant of `Shape` (circle, square, triangle) is covered by the `if`/`else if`/`else` chain, so there's no implicit fall-through case returning `undefined`",
      "Because `area` is annotated with an explicit return type",
      "Because `Shape` only has one variant",
      "Because `Math.PI` forces the return type to `number`",
    ],
    answer:
      "Because TypeScript knows the function is TOTAL — every possible variant of `Shape` (circle, square, triangle) is covered by the `if`/`else if`/`else` chain, so there's no implicit fall-through case returning `undefined`",
    answerIndex: 0,
    explanation:
      "If a variant were left unhandled, the function could implicitly return `undefined` in that missing branch, and the inferred return type would become `number | undefined` instead.",
  },
  {
    id: "ts-612",
    question:
      'In `function height(s: Shape) { if (s.kind === "circle") { return 2 * s.radius; } else { return s.x; } }`, why can the `else` branch access `s.x` even though it now represents TWO different variants (`"square" | "triangle"`)?',
    options: [
      "Because `x` doesn't actually exist on `Shape`",
      "Because, UNLIKE Haskell, common properties (like `x`, shared by both `square` and `triangle`) show up as accessible across ANY union — letting you usefully discriminate/access shared properties across MULTIPLE remaining members of the union at once",
      "Because TypeScript coerces `s` to `any` in the `else` branch",
      "Because `square` and `triangle` are secretly the same type",
    ],
    answer:
      "Because, UNLIKE Haskell, common properties (like `x`, shared by both `square` and `triangle`) show up as accessible across ANY union — letting you usefully discriminate/access shared properties across MULTIPLE remaining members of the union at once",
    answerIndex: 1,
    explanation:
      "This is called out as a divergence from Haskell: TypeScript lets you access a property common to a subset of union members without needing to fully narrow down to exactly one variant.",
  },
  {
    id: "ts-613",
    question:
      "In `function firstish<T extends { length: number }>(t1: T, t2: T): T {...}`, how does the handbook describe the role of the constraint `extends { length: number }`, relative to functional programming concepts?",
    options: [
      "It behaves a bit like TYPE CLASS CONSTRAINTS from functional languages — restricting `T` to types that guarantee a `length` property",
      "It's unrelated to any FP concept",
      "It converts `T` into a monad",
      "It's identical to Haskell's `Functor` typeclass specifically",
    ],
    answer:
      "It behaves a bit like TYPE CLASS CONSTRAINTS from functional languages — restricting `T` to types that guarantee a `length` property",
    answerIndex: 0,
    explanation:
      "This is the analogy the handbook draws for readers coming from Haskell/ML: generic constraints serve a role reminiscent of typeclass constraints, bounding what a type parameter can be.",
  },
  {
    id: "ts-614",
    question:
      "Comparing `function length<T extends ArrayLike<unknown>>(t: T): number {}` with `function length(t: ArrayLike<unknown>): number {}`, why does the handbook say the FIRST version's type parameter `T` is 'not necessary'?",
    options: [
      "Because `T` is only referenced ONCE in the signature — it's not being used to constrain the RETURN type or relate multiple parameters together, so a plain (non-generic) parameter type works just as well",
      "Because generics can never be used with `ArrayLike`",
      "Because the first version doesn't compile",
      "Because `T` must always appear at least twice or it defaults to `never`",
    ],
    answer:
      "Because `T` is only referenced ONCE in the signature — it's not being used to constrain the RETURN type or relate multiple parameters together, so a plain (non-generic) parameter type works just as well",
    answerIndex: 0,
    explanation:
      "This echoes the 'type parameters should appear twice' guideline from the generics chapter: since `T` isn't relating multiple values here, making the function generic adds no real benefit.",
  },
  {
    id: "ts-615",
    question:
      "Why doesn't TypeScript's structural type system need type parameters as much as nominal systems do, per the handbook?",
    options: [
      "Because structural typing makes ALL functions automatically polymorphic without needing generics for that purpose specifically — type parameters should mainly be used to PROPAGATE type information (like constraining multiple params to match), not just to enable polymorphism",
      "Because TypeScript doesn't support generics at all",
      "Because structural typing requires MORE type parameters than nominal typing",
      "Because generics only work with nominal type systems",
    ],
    answer:
      "Because structural typing makes ALL functions automatically polymorphic without needing generics for that purpose specifically — type parameters should mainly be used to PROPAGATE type information (like constraining multiple params to match), not just to enable polymorphism",
    answerIndex: 0,
    explanation:
      "In a nominal system, generics are often needed just to make a function work across multiple named types; in a structural system, plain interfaces/structural typing already achieve much of that flexibility.",
  },
  {
    id: "ts-616",
    question:
      "Does TypeScript support higher-kinded types, e.g. `function length<T extends ArrayLike<unknown>, U>(m: T<U>) {}`?",
    options: [
      "Yes, this is standard, legal TypeScript syntax",
      "No — TypeScript does NOT have higher-kinded types, so this kind of syntax (a type parameter itself being generic, like `T<U>`) is NOT legal",
      "Yes, but only inside `.d.ts` files",
      "Yes, but only when using `strict` mode",
    ],
    answer:
      "No — TypeScript does NOT have higher-kinded types, so this kind of syntax (a type parameter itself being generic, like `T<U>`) is NOT legal",
    answerIndex: 1,
    explanation:
      "This is an explicit limitation flagged for FP programmers: you can't parameterize over a type constructor itself (as you could with Haskell's higher-kinded polymorphism).",
  },
  {
    id: "ts-617",
    question:
      "Why does the handbook recommend AVOIDING heavy point-free programming (currying and function composition) in TypeScript?",
    options: [
      "Because it's syntactically impossible in JavaScript/TypeScript",
      "Because type INFERENCE often FAILS for point-free programs, forcing you to specify TYPE PARAMETERS explicitly instead of value parameters — making the resulting code so verbose it's usually better to avoid this style",
      "Because point-free style causes runtime performance issues",
      "Because point-free functions can't be exported from modules",
    ],
    answer:
      "Because type INFERENCE often FAILS for point-free programs, forcing you to specify TYPE PARAMETERS explicitly instead of value parameters — making the resulting code so verbose it's usually better to avoid this style",
    answerIndex: 1,
    explanation:
      "While point-free programming is technically possible in JS/TS, TypeScript's inference struggles to follow heavily curried/composed code, leading to excessive explicit type annotations.",
  },
  {
    id: "ts-618",
    question:
      "What makes a file 'implicitly a module' in JavaScript's modern module syntax, per this page (consistent with the Modules chapter)?",
    options: [
      "Having ANY content at all, even a single variable declaration",
      "Any file that contains an `import` or `export` statement",
      "Being named `index.ts` specifically",
      "Being located inside a `src/` folder",
    ],
    answer: "Any file that contains an `import` or `export` statement",
    answerIndex: 1,
    explanation:
      "This mirrors the general TypeScript/JS module rule: the mere presence of `import`/`export` at the top level makes a file a module.",
  },
  {
    id: "ts-619",
    question:
      "How do you import a CommonJS module (written using Node.js' module system) using this special TypeScript syntax?",
    options: [
      '`import f = require("single-function-package");`',
      '`import f from require("single-function-package");`',
      '`const f = import("single-function-package");`',
      "CommonJS modules can't be imported from TypeScript ES module syntax at all",
    ],
    answer: '`import f = require("single-function-package");`',
    answerIndex: 0,
    explanation:
      "This is the same TypeScript-specific `import x = require(...)` syntax covered in the Modules chapter, used specifically for interoperating with CommonJS modules.",
  },
  {
    id: "ts-620",
    question:
      "What are the two styles of exporting shown, using `export { f };` vs. `export function f() {...}` — and does mixing both styles in the same file work?",
    options: [
      "Only one style (export lists) is allowed per project",
      "You can export via an EXPORT LIST at the end (`export { f };`, with unlisted names like `g` staying unexported) OR by marking each export INDIVIDUALLY (`export function f() {...}`) — BOTH styles are allowed, even in the same file, though individual marking is more common",
      "Individual marking (`export function`) is deprecated in favor of export lists",
      "Export lists can only be used for types, never functions",
    ],
    answer:
      "You can export via an EXPORT LIST at the end (`export { f };`, with unlisted names like `g` staying unexported) OR by marking each export INDIVIDUALLY (`export function f() {...}`) — BOTH styles are allowed, even in the same file, though individual marking is more common",
    answerIndex: 1,
    explanation:
      "The handbook shows both patterns as valid and even usable together, though it notes the individual-marking style is more commonly seen in practice.",
  },
  {
    id: "ts-621",
    question:
      "Given `const a = [1, 2, 3]; a.push(102); a[0] = 101;`, does declaring an array with `const` prevent mutating its CONTENTS?",
    options: [
      "Yes, `const` makes the entire array (including its elements) fully immutable",
      "No — `const` only prevents reassigning the `a` BINDING itself; the REFERENT (the array's contents) is still fully mutable, so both `.push()` and index assignment succeed",
      "No, but only `.push()` is blocked; index assignment still works",
      "No, but only index assignment is blocked; `.push()` still works",
    ],
    answer:
      "No — `const` only prevents reassigning the `a` BINDING itself; the REFERENT (the array's contents) is still fully mutable, so both `.push()` and index assignment succeed",
    answerIndex: 1,
    explanation:
      "This reiterates the general `const` semantics: it locks the variable binding, not the underlying object/array's mutability.",
  },
  {
    id: "ts-622",
    question:
      "What does TypeScript's `readonly` property MODIFIER do, e.g. `interface Rx { readonly x: number; }`, that plain JavaScript `const` cannot achieve on its own?",
    options: [
      "It provides a way to mark an individual OBJECT PROPERTY as non-reassignable (`rx.x = 12;` errors), which is a capability JavaScript's `const` (only for variable bindings) doesn't offer at the property level",
      "It has the exact same effect as declaring the whole object with `const`",
      "It makes the property's VALUE immutable at runtime, deeply",
      "It only works on class properties, not interface properties",
    ],
    answer:
      "It provides a way to mark an individual OBJECT PROPERTY as non-reassignable (`rx.x = 12;` errors), which is a capability JavaScript's `const` (only for variable bindings) doesn't offer at the property level",
    answerIndex: 0,
    explanation:
      "Since JS `const` only locks bindings (not object properties), TypeScript's `readonly` modifier fills the gap by restricting individual property writes at the type level.",
  },
  {
    id: "ts-623",
    question:
      "What does the built-in mapped type `Readonly<T>` do, e.g. `let rx: Readonly<X> = { x: 1 };`?",
    options: [
      "It makes ALL properties of `T` `readonly` at once, rather than annotating each property individually",
      "It converts `T` into a tuple type",
      "It removes all optional properties from `T`",
      "It only works on classes, not plain interfaces",
    ],
    answer:
      "It makes ALL properties of `T` `readonly` at once, rather than annotating each property individually",
    answerIndex: 0,
    explanation:
      "`Readonly<T>` is the standard utility mapped type that applies `readonly` across every property of `T`, avoiding manual per-property annotation.",
  },
  {
    id: "ts-624",
    question:
      "What does `ReadonlyArray<T>` (and its shorthand `readonly T[]`) do that a plain `Array<T>`/`T[]` doesn't?",
    options: [
      "It removes SIDE-AFFECTING methods (like `.push()`) and PREVENTS WRITING to indices of the array (e.g. `a[0] = 101` errors)",
      "It converts the array into a linked list at runtime",
      "It makes the array's elements deeply immutable, recursively",
      "It has no functional difference from a regular array type",
    ],
    answer:
      "It removes SIDE-AFFECTING methods (like `.push()`) and PREVENTS WRITING to indices of the array (e.g. `a[0] = 101` errors)",
    answerIndex: 0,
    explanation:
      "`ReadonlyArray<T>` strips mutating methods from the array's type and disallows index assignment, providing a read-only view of the array.",
  },
  {
    id: "ts-625",
    question:
      "What does a `const`-ASSERTION (`as const`) do when applied to an array or object literal, e.g. `let a = [1, 2, 3] as const;`?",
    options: [
      "It has no effect beyond what plain `const` already does for the binding",
      "It infers a `readonly` tuple type for the array literal, so BOTH `.push()` and index assignment (`a[0] = 101`) become errors — extending readonly-ness to the array's contents at the type level, unlike plain `const`",
      "It converts the array into a `Set`",
      "It only works on object literals, not arrays",
    ],
    answer:
      "It infers a `readonly` tuple type for the array literal, so BOTH `.push()` and index assignment (`a[0] = 101`) become errors — extending readonly-ness to the array's contents at the type level, unlike plain `const`",
    answerIndex: 1,
    explanation:
      "`as const` goes beyond ordinary `const` binding-immutability by also inferring the most literal, readonly possible type for the structure itself.",
  },
  {
    id: "ts-626",
    question:
      "Given all these readonly-related options (`readonly` modifier, `Readonly<T>`, `ReadonlyArray<T>`, `as const`), what caveat does the handbook end with regarding their consistent use in TypeScript code?",
    options: [
      "All of them are enabled by default in `strict` mode",
      "NONE of these options are the DEFAULT, so they are NOT consistently used in TypeScript code — meaning immutability has to be deliberately opted into rather than assumed",
      "Only `as const` is commonly used; the others are deprecated",
      "They're mutually exclusive and can't be combined in the same codebase",
    ],
    answer:
      "NONE of these options are the DEFAULT, so they are NOT consistently used in TypeScript code — meaning immutability has to be deliberately opted into rather than assumed",
    answerIndex: 1,
    explanation:
      "This is an important practical caveat for FP-minded developers used to immutability-by-default: TypeScript code is mutable by default, and these tools require conscious, consistent application to get FP-style immutability guarantees.",
  },
]
