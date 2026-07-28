import { StackTitle } from "./stacks"

export interface IQuizQuestion {
  id: string
  question: string
  options: string[]
  answer: string
  answerIndex: number
  explanation: string
}

export interface IQuiz {
  stack: StackTitle
  questions: IQuizQuestion[]
}

export const QUIZZES: IQuiz[] = [
  {
    stack: "JavaScript",
    questions: [
      {
        id: "js-001",
        question: "What will `typeof null` return in JavaScript?",
        options: ["'null'", "'undefined'", "'object'", "'boolean'"],
        answer: "'object'",
        answerIndex: 2,
        explanation:
          "This is a long-standing bug in JavaScript, kept for backward compatibility. `null` is a primitive, but `typeof null` incorrectly returns `'object'` due to how types were encoded in the earliest versions of JS.",
      },
      {
        id: "js-002",
        question: "What does 'ECMA' refer to in 'ECMAScript'?",
        options: [
          "An acronym for 'Extensible Client Markup Architecture'",
          "Ecma International, the organization that standardizes the language",
          "The original name Netscape gave to JavaScript",
          "A reference to the ECMA-6 browser engine",
        ],
        answer:
          "Ecma International, the organization that standardizes the language",
        answerIndex: 1,
        explanation:
          "Ecma International (originally the 'European Computer Manufacturers Association') is the standards body that publishes the ECMA-262 spec. **ECMAScript** is the name of that standard/spec; **JavaScript** is the most common implementation of it.",
      },
      {
        id: "js-003",
        question:
          "Why did JavaScript need standardization as 'ECMAScript' in the first place?",
        options: [
          "To stop Netscape's JavaScript and Microsoft's JScript from fragmenting the language across browsers",
          "Because 'JavaScript' was too long a name for the spec",
          "To add static typing to the language",
          "Because Java (the language) required it for licensing reasons",
        ],
        answer:
          "To stop Netscape's JavaScript and Microsoft's JScript from fragmenting the language across browsers",
        answerIndex: 0,
        explanation:
          "Netscape submitted JavaScript to Ecma International in 1996 to create a shared standard, since Microsoft's competing 'JScript' risked splitting the language across browsers. The neutral name 'ECMAScript' was also needed since 'JavaScript' was a trademark held by Sun Microsystems.",
      },
      {
        id: "js-004",
        question:
          "What does a transpiler like **Babel** actually transform — syntax or types?",
        options: [
          "Types only",
          "Syntax only",
          "Both syntax and types",
          "Neither — it only minifies code",
        ],
        answer: "Syntax only",
        answerIndex: 1,
        explanation:
          "Babel converts modern JS syntax (ES2015+/ES6+ — arrow functions, classes, destructuring, etc.) down to ES5 syntax so it runs in older browsers. It has no concept of types — that's not its job.",
      },
      {
        id: "js-005",
        question:
          "What's the key difference between a **transpiler** and a **compiler**?",
        options: [
          "A transpiler converts to a lower-level language; a compiler converts between versions of the same language",
          "A transpiler converts between versions of the same language; a compiler typically converts to a lower-level language",
          "There is no difference — the terms are interchangeable",
          "A transpiler only works on browsers; a compiler only works on servers",
        ],
        answer:
          "A transpiler converts between versions of the same language; a compiler typically converts to a lower-level language",
        answerIndex: 1,
        explanation:
          "A transpiler (e.g. Babel) converts source code from one version/dialect of a language into another version of the **same** language. A compiler typically converts to a **lower-level** language (e.g. C++ → machine code).",
      },
    ],
  },
  {
    stack: "TypeScript",
    questions: [
      {
        id: "ts-001",
        question:
          "TypeScript is described as a 'typed superset' of JavaScript. Which statement correctly describes the 'superset' part?",
        options: [
          "Every valid TypeScript file is also valid JavaScript",
          "Every valid JavaScript file is also valid TypeScript",
          "TypeScript and JavaScript have no syntactic overlap",
          "TypeScript replaces JavaScript at runtime",
        ],
        answer: "Every valid JavaScript file is also valid TypeScript",
        answerIndex: 1,
        explanation:
          "Superset means JS ⊂ TS, not the other way around. Any `.js` file is already valid TS. The reverse isn't true — TS-only syntax like type annotations isn't valid plain JavaScript until it's compiled away.",
      },
      {
        id: "ts-002",
        question:
          "Do TypeScript's type annotations exist at runtime, after compilation?",
        options: [
          "Yes, they're compiled into runtime checks",
          "No — they're stripped out entirely, a process called erasure",
          "Only if `strict: true` is set",
          "Only interfaces are erased; type aliases remain",
        ],
        answer: "No — they're stripped out entirely, a process called erasure",
        answerIndex: 1,
        explanation:
          "Type annotations are removed completely during compilation — this is called **erasure**. They have zero runtime cost and zero runtime presence, which is why you can't do something like `if (typeof x === SomeInterface)`.",
      },
      {
        id: "ts-003",
        question:
          "What does it mean that TypeScript uses **structural typing**?",
        options: [
          "Types are compared by their declared name, like in C#/Java",
          "A class must explicitly `implement` an interface to be compatible with it",
          "Types are compared by their shape (properties/methods), regardless of name or declared relationship",
          "Only classes can be assigned to interfaces",
        ],
        answer:
          "Types are compared by their shape (properties/methods), regardless of name or declared relationship",
        answerIndex: 2,
        explanation:
          "TS checks compatibility based on shape — if two types have the same properties/methods, they're interchangeable, even without any `implements`/`extends` relationship. This is the opposite of nominal typing (C#/Java), where explicit declaration is required.",
      },
      {
        id: "ts-004",
        question:
          "If `tsc` reports a type error on your file, does it still emit the compiled `.js` file by default?",
        options: [
          "No — tsc never emits JS output when there's an error",
          "Yes — tsc emits the JS anyway by default, unless `--noEmitOnError` is set",
          "Only for warnings, not errors",
          "Only if `strict: true` is disabled",
        ],
        answer:
          "Yes — tsc emits the JS anyway by default, unless `--noEmitOnError` is set",
        answerIndex: 1,
        explanation:
          "TypeScript's default behavior reflects the philosophy that 'you often know better than TypeScript' — e.g. when migrating working JS to TS. `--noEmitOnError` opts into stricter behavior where the `.js` file won't be emitted/updated if there are type errors.",
      },
      {
        id: "ts-005",
        question:
          "What is the **default** compile target (`--target`) for `tsc`, and what does that mean for a feature like template strings?",
        options: [
          "ES2015 — template strings are left untouched",
          "ESNext — all modern syntax is preserved as-is",
          "ES5 — template strings get downleveled into string concatenation",
          "ES3 — all syntax is converted to `var` and functions only",
        ],
        answer:
          "ES5 — template strings get downleveled into string concatenation",
        answerIndex: 2,
        explanation:
          "The default target is ES5, a very old ECMAScript version. Since ES5 predates template strings (ES2015/ES6), `tsc` rewrites them as string concatenation via `.concat()` unless you raise the target, e.g. `--target es2015`.",
      },
      {
        id: "ts-006",
        question: "What does the `noImplicitAny` strictness flag do?",
        options: [
          "Disallows the `any` type from being used anywhere, even explicitly",
          "Errors when a variable's type is implicitly inferred as `any` (i.e. TS couldn't infer anything more specific)",
          "Forces every variable to have an explicit type annotation",
          "Converts all `any` types to `unknown` automatically",
        ],
        answer:
          "Errors when a variable's type is implicitly inferred as `any` (i.e. TS couldn't infer anything more specific)",
        answerIndex: 1,
        explanation:
          "`noImplicitAny` only targets *implicit* `any` — cases where TS falls back to `any` because it can't infer anything better. You can still write `: any` explicitly; the flag just stops it from happening silently.",
      },
      {
        id: "ts-007",
        question:
          "By default (without `strictNullChecks`), what can `null` and `undefined` be assigned to?",
        options: [
          "Only to variables explicitly typed as `null` or `undefined`",
          "Nothing — TypeScript always blocks null/undefined by default",
          "Any other type — they're assignable everywhere unless `strictNullChecks` is enabled",
          "Only to variables typed as `any`",
        ],
        answer:
          "Any other type — they're assignable everywhere unless `strictNullChecks` is enabled",
        answerIndex: 2,
        explanation:
          "Without `strictNullChecks`, `null`/`undefined` are assignable to any type by default — sometimes called 'the billion dollar mistake.' Turning the flag on forces explicit handling of both.",
      },
      {
        id: "ts-008",
        question:
          "Which of these is an example of a 'non-exception failure' that TypeScript flags but plain JavaScript would NOT throw an error for?",
        options: [
          'Calling a string as a function, e.g. `"hello"()`',
          "Accessing a property that doesn't exist on an object, e.g. `user.location`",
          "Dividing a number by zero",
          "Declaring a variable twice with `let`",
        ],
        answer:
          "Accessing a property that doesn't exist on an object, e.g. `user.location`",
        answerIndex: 1,
        explanation:
          "Plain JS just returns `undefined` for a missing property — no runtime error. TypeScript still flags it as an error ('Property does not exist on type...') because it's still a legitimate bug, even though it wouldn't crash at runtime.",
      },
      {
        id: "ts-009",
        question:
          "What's the core difference between dynamic typing (plain JS) and static typing (TypeScript)?",
        options: [
          "Static typing checks types before the code runs; dynamic typing only reveals type issues while running the code",
          "Dynamic typing is faster at runtime; static typing is slower",
          "Static typing only applies to primitives; dynamic typing applies to objects",
          "They are the same thing with different names",
        ],
        answer:
          "Static typing checks types before the code runs; dynamic typing only reveals type issues while running the code",
        answerIndex: 0,
        explanation:
          "JS only provides dynamic typing — you find out what a value can do by actually running the code. TypeScript's static type system predicts/checks this ahead of time, at compile time, before anything runs.",
      },
      {
        id: "ts-010",
        question:
          "Why do some people call `tsc` a 'compiler' rather than just a 'transpiler'?",
        options: [
          "Because it converts TS directly to machine code",
          "Because, beyond syntax-level conversion (like Babel does), it also performs deeper type-checking and erasure — not just a syntax-to-syntax transform",
          "Because 'transpiler' is not a real technical term",
          "Because it only works with strict mode enabled",
        ],
        answer:
          "Because, beyond syntax-level conversion (like Babel does), it also performs deeper type-checking and erasure — not just a syntax-to-syntax transform",
        answerIndex: 1,
        explanation:
          "`tsc` does two jobs: it transpiles JS-syntax features down to a target (like Babel does), and it type-checks/erases types — a deeper analysis than a pure syntax rewrite. That combination is why the 'compiler vs transpiler' label is debated.",
      },
    ],
  },
] as const
