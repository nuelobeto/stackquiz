import { IQuizQuestion } from "./quizzes"

export const JAVASCRIPT_QUESTIONS: IQuizQuestion[] = [
  {
    id: "js-01",
    question: "Define JavaScript",
    options: [
      "A cross-platform, object-oriented SCRIPTING language used to make webpages interactive",
      "A compiled, statically-typed systems programming language",
      "A markup language for structuring web content",
      "A database query language",
    ],
    answer:
      "A cross-platform, object-oriented SCRIPTING language used to make webpages interactive",
    answerIndex: 0,
    explanation:
      "JavaScript is described as a scripting language for adding interactivity to webpages (animations, buttons, popup menus), with more advanced server-side versions like Node.js also existing.",
  },
  {
    id: "js-02",
    question:
      "What do 'client-side JavaScript' extensions supply, compared to 'server-side JavaScript' extensions?",
    options: [
      "Client-side extensions supply objects to control a BROWSER and its DOM (e.g. responding to mouse clicks, form input); server-side extensions supply objects relevant to running JS on a SERVER (e.g. database communication, file manipulation)",
      "Client-side and server-side extensions are identical with no functional difference",
      "Client-side extensions handle databases; server-side extensions handle the DOM",
      "Only server-side JavaScript can respond to user events",
    ],
    answer:
      "Client-side extensions supply objects to control a BROWSER and its DOM (e.g. responding to mouse clicks, form input); server-side extensions supply objects relevant to running JS on a SERVER (e.g. database communication, file manipulation)",
    answerIndex: 0,
    explanation:
      "Core JavaScript is extended differently depending on its host environment — browsers add DOM/UI-related objects, while server environments (like Node.js) add objects for databases, file systems, and persistent state.",
  },
  {
    id: "js-03",
    question:
      "According to MDN, why was the language renamed from 'LiveScript' to 'JavaScript'?",
    options: [
      "Because it follows most of Java's expression syntax, naming conventions, and basic control-flow constructs",
      "Because it was originally developed by the same team that created Java",
      "Because Java trademarked the name 'LiveScript'",
      "Because it compiles down to Java bytecode",
    ],
    answer:
      "Because it follows most of Java's expression syntax, naming conventions, and basic control-flow constructs",
    answerIndex: 0,
    explanation:
      "Despite the similarities in surface syntax that motivated the renaming, MDN emphasizes JavaScript and Java are fundamentally different languages under the hood.",
  },
  {
    id: "js-04",
    question:
      "How does JavaScript's object model fundamentally differ from Java's, per MDN?",
    options: [
      "JavaScript has a PROTOTYPE-BASED object model (providing dynamic inheritance), while Java has the more common CLASS-BASED object model",
      "Both use identical class-based object models",
      "JavaScript has no object model at all",
      "Java uses prototypes; JavaScript uses classes exclusively",
    ],
    answer:
      "JavaScript has a PROTOTYPE-BASED object model (providing dynamic inheritance), while Java has the more common CLASS-BASED object model",
    answerIndex: 0,
    explanation:
      "In JavaScript's prototype-based model, what's inherited can vary per individual object dynamically, unlike Java's fixed class hierarchy.",
  },
  {
    id: "js-05",
    question:
      "What does MDN mean by JavaScript being a 'very free-form language' compared to Java?",
    options: [
      "You don't have to declare all variables, classes, and methods, worry about public/private/protected visibility, or implement interfaces — variables, parameters, and return types aren't explicitly typed",
      "JavaScript allows arbitrary whitespace formatting only",
      "JavaScript has no syntax rules whatsoever",
      "JavaScript code can be written in any file extension",
    ],
    answer:
      "You don't have to declare all variables, classes, and methods, worry about public/private/protected visibility, or implement interfaces — variables, parameters, and return types aren't explicitly typed",
    answerIndex: 0,
    explanation:
      "This contrasts with Java's stricter, more declarative requirements around typing, visibility modifiers, and interface implementation.",
  },
  {
    id: "js-06",
    question:
      "What does 'type safety' mean in the context of Java, as described by MDN, and does JavaScript have this property?",
    options: [
      "Type safety means you can't, for instance, cast a Java integer into an object reference or corrupt memory via bytecode — this is a property of Java's class-based, strongly-typed system, which JavaScript (dynamically/loosely typed) doesn't share in the same way",
      "Type safety means JavaScript never throws runtime errors",
      "Type safety is a property both languages share equally",
      "Type safety refers to HTTPS encryption of scripts",
    ],
    answer:
      "Type safety means you can't, for instance, cast a Java integer into an object reference or corrupt memory via bytecode — this is a property of Java's class-based, strongly-typed system, which JavaScript (dynamically/loosely typed) doesn't share in the same way",
    answerIndex: 0,
    explanation:
      "Java's strong static typing is designed for this kind of safety; JavaScript, being dynamically and loosely typed, doesn't enforce these same compile-time guarantees.",
  },
  {
    id: "js-07",
    question:
      "According to the JavaScript-vs-Java comparison table, can properties and methods be added dynamically to objects/classes in each language?",
    options: [
      "JavaScript: properties/methods CAN be added dynamically to any object; Java: classes and instances CANNOT have properties or methods added dynamically",
      "Both languages allow fully dynamic property/method addition",
      "Neither language allows dynamic property/method addition",
      "Java allows it; JavaScript does not",
    ],
    answer:
      "JavaScript: properties/methods CAN be added dynamically to any object; Java: classes and instances CANNOT have properties or methods added dynamically",
    answerIndex: 0,
    explanation:
      "This is a direct consequence of JavaScript's prototype-based, dynamically-typed nature versus Java's fixed class hierarchy.",
  },
  {
    id: "js-08",
    question: "What is ECMAScript, and what organization standardizes it?",
    options: [
      "ECMAScript is the standardized, international version of JavaScript, standardized at ECMA INTERNATIONAL and documented in the ECMA-262 specification",
      "ECMAScript is a competing scripting language unrelated to JavaScript",
      "ECMAScript is standardized by the W3C exclusively",
      "ECMAScript is a browser-specific implementation of JavaScript only used in Firefox",
    ],
    answer:
      "ECMAScript is the standardized, international version of JavaScript, standardized at ECMA INTERNATIONAL and documented in the ECMA-262 specification",
    answerIndex: 0,
    explanation:
      "ECMA International (formerly the European Computer Manufacturers Association) maintains the ECMA-262 spec that standardizes JavaScript as ECMAScript, ensuring consistent behavior across compliant implementations.",
  },
  {
    id: "js-09",
    question:
      "Besides Ecma International, what other standards body has also approved the ECMA-262 standard, and under what designation?",
    options: [
      "The ISO (International Organization for Standardization), as ISO-16262",
      "The W3C, as W3C-JS-1",
      "WHATWG, as WHATWG-262",
      "IEEE, as IEEE-JS-262",
    ],
    answer:
      "The ISO (International Organization for Standardization), as ISO-16262",
    answerIndex: 0,
    explanation:
      "ECMA-262 has also been ratified by ISO under the designation ISO-16262, giving it additional international standards recognition.",
  },
  {
    id: "js-10",
    question:
      "Does the ECMAScript specification describe the Document Object Model (DOM)?",
    options: [
      "Yes, the DOM is fully defined within ECMA-262",
      "No — the DOM is standardized SEPARATELY by the World Wide Web Consortium (W3C) and/or WHATWG, not by the ECMAScript specification",
      "Yes, but only the parts of the DOM related to event handling",
      "The DOM doesn't have any standardization body at all",
    ],
    answer:
      "No — the DOM is standardized SEPARATELY by the World Wide Web Consortium (W3C) and/or WHATWG, not by the ECMAScript specification",
    answerIndex: 1,
    explanation:
      "This is an important distinction: the JavaScript LANGUAGE (ECMAScript) and the DOM APIs used to manipulate web pages are governed by entirely separate standards bodies and specifications.",
  },
  {
    id: "js-11",
    question:
      "Who is the ECMAScript specification primarily intended to help, versus who the JavaScript documentation (like MDN's guide) is intended for?",
    options: [
      "The ECMAScript spec is a set of requirements for people IMPLEMENTING standards-compliant JS engines (like SpiderMonkey or V8); it is NOT intended to help script programmers — JavaScript documentation is for that purpose",
      "Both are equally intended for everyday script-writing programmers",
      "The ECMAScript spec is intended for script programmers; the JS documentation is intended for engine implementers",
      "Neither is intended for any particular audience",
    ],
    answer:
      "The ECMAScript spec is a set of requirements for people IMPLEMENTING standards-compliant JS engines (like SpiderMonkey or V8); it is NOT intended to help script programmers — JavaScript documentation is for that purpose",
    answerIndex: 0,
    explanation:
      "MDN explicitly draws this distinction: the spec is dense, implementation-focused terminology aimed at engine builders, while documentation like this guide targets everyday JavaScript programmers.",
  },
  {
    id: "js-12",
    question:
      "Even though the ECMAScript specification's terminology may differ from common JavaScript documentation, does the underlying LANGUAGE differ?",
    options: [
      "Yes, they describe two different, incompatible languages",
      "No — although the DESCRIPTION of the language may differ in ECMAScript, the language ITSELF remains the same; JavaScript supports all functionality outlined in the ECMAScript specification",
      "Yes, ECMAScript is a strict superset with extra features JavaScript lacks",
      "No, but ECMAScript only covers a small fraction of JavaScript's actual features",
    ],
    answer:
      "No — although the DESCRIPTION of the language may differ in ECMAScript, the language ITSELF remains the same; JavaScript supports all functionality outlined in the ECMAScript specification",
    answerIndex: 1,
    explanation:
      "The spec and everyday documentation describe the exact same language, just using different terminology and audiences — JavaScript is a complete implementation of what ECMAScript specifies.",
  },
  {
    id: "js-13",
    question:
      "What is the 'JavaScript Console' (also called the Web Console) described as being useful for?",
    options: [
      "A tool that enables you to enter JavaScript and RUN it directly in the current page, useful for exploring JavaScript",
      "A tool exclusively for viewing HTML source code",
      "A tool for compiling JavaScript into other languages",
      "A tool only available in Node.js, not browsers",
    ],
    answer:
      "A tool that enables you to enter JavaScript and RUN it directly in the current page, useful for exploring JavaScript",
    answerIndex: 0,
    explanation:
      "The console lets you interactively type and execute JavaScript in the context of the currently loaded page, making it a handy exploration and debugging tool.",
  },
  {
    id: "js-14",
    question:
      'How does the console\'s behavior get described as being similar to `eval`, per the example `console.log(eval("3 + 5"))`?',
    options: [
      "The console works the SAME WAY as `eval`: the LAST expression entered is returned/displayed — as if each entry were wrapped in `console.log(eval(...))`",
      "The console never actually executes code, only displays it as text",
      "The console requires you to manually call `eval()` for every line",
      "The console only works with numeric expressions",
    ],
    answer:
      "The console works the SAME WAY as `eval`: the LAST expression entered is returned/displayed — as if each entry were wrapped in `console.log(eval(...))`",
    answerIndex: 0,
    explanation:
      "This is the mental model MDN offers for understanding console behavior: it evaluates what you type and displays the resulting value, analogous to logging the result of an `eval` call.",
  },
  {
    id: "js-15",
    question:
      "What are the TWO ways described to enter multi-line input in the console (besides an incomplete statement automatically continuing)?",
    options: [
      "Holding SHIFT while pressing Enter (to insert a line break rather than execute), and (in Firefox specifically) activating a dedicated MULTI-LINE INPUT MODE with a mini-editor",
      "Only pressing Enter twice in a row",
      "Only using a special `/multiline` command",
      "There is only one method: typing an incomplete statement",
    ],
    answer:
      "Holding SHIFT while pressing Enter (to insert a line break rather than execute), and (in Firefox specifically) activating a dedicated MULTI-LINE INPUT MODE with a mini-editor",
    answerIndex: 0,
    explanation:
      "Besides the automatic continuation when a statement is left incomplete (like an unclosed function body), Shift+Enter and Firefox's multi-line mode are the two explicit techniques mentioned.",
  },
  {
    id: "js-16",
    question:
      'What is the purpose of wrapping example code in `(function () { "use strict"; ... })();`, per what the guide says to always include going forward?',
    options: [
      "It's purely decorative and has no functional purpose",
      "It PREVENTS semantics in JavaScript that trip up beginners (via strict mode), and PREVENTS code snippets executed in the console from interacting with one another (via the IIFE's isolated scope)",
      "It converts the code into TypeScript",
      "It forces the code to run asynchronously",
    ],
    answer:
      "It PREVENTS semantics in JavaScript that trip up beginners (via strict mode), and PREVENTS code snippets executed in the console from interacting with one another (via the IIFE's isolated scope)",
    answerIndex: 1,
    explanation:
      'This combines two techniques: `"use strict"` opts into stricter, less error-prone JavaScript semantics, while the IIFE (Immediately Invoked Function Expression) wrapper isolates each snippet\'s variables from other console executions.',
  },
  {
    id: "js-17",
    question:
      "What is an 'IIFE', as referenced by the guide's recommended code wrapping pattern?",
    options: [
      "An Immediately Invoked Function Expression — a function defined and then called right away, e.g. `(function () { ... })();`",
      "An Internal Interface For Enumerables — a TypeScript-only construct",
      "A special kind of `for` loop",
      "An abbreviation for 'If, Is, For, Else' control flow",
    ],
    answer:
      "An Immediately Invoked Function Expression — a function defined and then called right away, e.g. `(function () { ... })();`",
    answerIndex: 0,
    explanation:
      "The IIFE pattern wraps code in a function that executes immediately, creating an isolated scope — useful for keeping console snippets or module-like code from leaking variables into the surrounding/global scope.",
  },
  {
    id: "js-18",
    question:
      "What are the three main sections of JavaScript documentation on MDN mentioned by this introduction, and what does each provide?",
    options: [
      "'Dynamic scripting with JavaScript' (structured guides for beginners), the 'JavaScript Guide' (this guide — overview of the language and objects), and the 'JavaScript Reference' (detailed reference material)",
      "Only a single unified reference document exists",
      "'Tutorials', 'Examples', and 'API Docs' — three unrelated sections",
      "'Beginner', 'Intermediate', and 'Advanced' — split purely by skill level with no other distinction",
    ],
    answer:
      "'Dynamic scripting with JavaScript' (structured guides for beginners), the 'JavaScript Guide' (this guide — overview of the language and objects), and the 'JavaScript Reference' (detailed reference material)",
    answerIndex: 0,
    explanation:
      "These three resources serve different purposes: beginner-oriented structured learning, a broader conceptual overview (this guide), and detailed technical reference material.",
  },
  {
    id: "js-19",
    question:
      "Which languages does MDN say JavaScript borrows most of its syntax from, and which additional languages influenced it?",
    options: [
      "Borrows most syntax from Java, C, and C++; influenced by Awk, Perl, and Python",
      "Borrows most syntax from Python and Ruby; influenced by Java",
      "Borrows entirely from Scheme with no other influences",
      "Borrows from HTML and CSS exclusively",
    ],
    answer:
      "Borrows most syntax from Java, C, and C++; influenced by Awk, Perl, and Python",
    answerIndex: 0,
    explanation:
      "This is the exact lineage MDN describes for JavaScript's syntactic influences.",
  },
  {
    id: "js-20",
    question:
      "Is JavaScript case-sensitive, and can Unicode letters (like `Früh`) be used in identifiers?",
    options: [
      "Yes, it's case-sensitive, and yes, most Unicode letters can be used in identifiers — `Früh` and `früh` would be different variables",
      "No, it's case-insensitive, so `Früh` and `früh` are the same variable",
      "It's case-sensitive but only ASCII letters are allowed in identifiers",
      "Case sensitivity only applies to string literals, not identifiers",
    ],
    answer:
      "Yes, it's case-sensitive, and yes, most Unicode letters can be used in identifiers — `Früh` and `früh` would be different variables",
    answerIndex: 0,
    explanation:
      "JavaScript uses the Unicode character set and is case-sensitive, so accented/non-ASCII letters are valid in identifiers, and case differences create distinct variable names.",
  },
  {
    id: "js-21",
    question: "Is a semicolon required after every JavaScript statement?",
    options: [
      "Yes, always, with no exceptions",
      "No — a semicolon isn't necessary if a statement is on its own line, though it IS required to separate multiple statements on the same line; ECMAScript also has Automatic Semicolon Insertion (ASI) rules — but best practice is to always write one anyway",
      "No, semicolons are never used in JavaScript",
      "Only required inside function bodies, never at the top level",
    ],
    answer:
      "No — a semicolon isn't necessary if a statement is on its own line, though it IS required to separate multiple statements on the same line; ECMAScript also has Automatic Semicolon Insertion (ASI) rules — but best practice is to always write one anyway",
    answerIndex: 1,
    explanation:
      "MDN recommends always including semicolons as best practice to reduce bugs, even though they're technically optional in many cases thanks to ASI.",
  },
  {
    id: "js-22",
    question:
      "Why can't you nest block comments in JavaScript, e.g. `/* outer /* inner */ still outer */`?",
    options: [
      "Block comments CAN be nested freely with no issue",
      "The first `*/` encountered TERMINATES the comment — so a `*/` sequence accidentally included inside a comment (like from a nested comment attempt) ends it early, causing a syntax error with the remaining text",
      "Nested comments require a special `/**/` syntax not shown here",
      "JavaScript doesn't support block comments at all",
    ],
    answer:
      "The first `*/` encountered TERMINATES the comment — so a `*/` sequence accidentally included inside a comment (like from a nested comment attempt) ends it early, causing a syntax error with the remaining text",
    answerIndex: 1,
    explanation:
      "Since the parser looks for the first `*/` to close a block comment, attempting to nest `/* ... /* ... */ ... */` fails because the inner `*/` closes the whole comment prematurely.",
  },
  {
    id: "js-23",
    question:
      "What is a 'hashbang comment', e.g. `#!/usr/bin/env node` at the start of a file?",
    options: [
      "A regular JavaScript comment with no special meaning",
      "A special comment syntax used to specify the path to a particular JavaScript ENGINE that should execute the script",
      "A syntax error that must always be removed",
      "A TypeScript-only feature",
    ],
    answer:
      "A special comment syntax used to specify the path to a particular JavaScript ENGINE that should execute the script",
    answerIndex: 1,
    explanation:
      "Hashbang comments (common in Unix-style executable scripts) tell the OS/shell which interpreter to use to run the file, and JavaScript treats this specific pattern as a valid comment when it appears at the very start of a file.",
  },
  {
    id: "js-24",
    question:
      "What are the three kinds of variable declarations in JavaScript, per MDN's summary?",
    options: [
      "`var` (declares a variable, optionally initialized), `let` (declares a block-scoped local variable), and `const` (declares a block-scoped, read-only named constant)",
      "`var`, `int`, and `float`",
      "`define`, `let`, and `const`",
      "`var`, `let`, and `static`",
    ],
    answer:
      "`var` (declares a variable, optionally initialized), `let` (declares a block-scoped local variable), and `const` (declares a block-scoped, read-only named constant)",
    answerIndex: 0,
    explanation:
      "These are the three declaration keywords MDN summarizes, each with distinct scoping and reassignment semantics.",
  },
  {
    id: "js-25",
    question: "What characters can a JavaScript identifier legally START with?",
    options: [
      "Only letters",
      "A letter, underscore (`_`), or dollar sign (`$`) — subsequent characters can also include digits",
      "Only digits or underscores",
      "Any Unicode character with no restrictions at all, including digits",
    ],
    answer:
      "A letter, underscore (`_`), or dollar sign (`$`) — subsequent characters can also include digits",
    answerIndex: 0,
    explanation:
      "Valid identifier examples given include `Number_hits`, `temp99`, `$credit`, and `_name` — all starting with a letter, `_`, or `$`.",
  },
  {
    id: "js-26",
    question:
      "What happens if you assign to an UNDECLARED variable in JavaScript?",
    options: [
      "It always throws a `ReferenceError` regardless of mode",
      "Historically this CREATED an undeclared global variable — this is now an ERROR in STRICT MODE and should be avoided altogether",
      "It silently does nothing",
      "It automatically becomes a `const`",
    ],
    answer:
      "Historically this CREATED an undeclared global variable — this is now an ERROR in STRICT MODE and should be avoided altogether",
    answerIndex: 1,
    explanation:
      "MDN explicitly discourages this legacy behavior, noting it's an error under strict mode and should be avoided in all code.",
  },
  {
    id: "js-27",
    question:
      "In `let x = 42;`, what are the `let x` part and the `= 42` part respectively called?",
    options: [
      "`let x` is the DECLARATION; `= 42` is the INITIALIZER",
      "`let x` is the initializer; `= 42` is the declaration",
      "Both are called 'assignments'",
      "`let x` is the type; `= 42` is the value",
    ],
    answer: "`let x` is the DECLARATION; `= 42` is the INITIALIZER",
    answerIndex: 0,
    explanation:
      "The declaration lets the variable be referenced without a `ReferenceError`; the initializer assigns it a value — `let x = 42` is equivalent to `let x; x = 42;`.",
  },
  {
    id: "js-28",
    question:
      "What value does a variable get if declared WITHOUT an initializer, e.g. `let x; console.log(x);`?",
    options: ["`null`", "`undefined`", "`0`", "It causes a `ReferenceError`"],
    answer: "`undefined`",
    answerIndex: 1,
    explanation:
      "Both `var` and `let` declarations without an initializer default to `undefined`; only `const` REQUIRES an initializer.",
  },
  {
    id: "js-29",
    question:
      "Why does `const x;` produce a `SyntaxError: Missing initializer in const declaration`?",
    options: [
      "Because `const` ALWAYS needs an initializer — since `const` forbids ANY assignment after declaration, implicitly initializing it to `undefined` would almost certainly be a programmer mistake",
      "Because `x` is a reserved word",
      "Because `const` can only be used inside functions",
      "Because semicolons aren't allowed after `const`",
    ],
    answer:
      "Because `const` ALWAYS needs an initializer — since `const` forbids ANY assignment after declaration, implicitly initializing it to `undefined` would almost certainly be a programmer mistake",
    answerIndex: 0,
    explanation:
      "Since there's no way to ever assign a real value to a `const` later, requiring an initializer up front prevents an otherwise permanently-undefined, likely-mistaken constant.",
  },
  {
    id: "js-30",
    question:
      "What are the FOUR kinds of scope a variable may belong to, per MDN (including the one exclusive to `let`/`const`)?",
    options: [
      "Global scope, Module scope, Function scope, and (for `let`/`const` only) Block scope",
      "Only Global scope and Function scope exist",
      "Local scope, Remote scope, and Static scope",
      "Public scope, Private scope, and Protected scope",
    ],
    answer:
      "Global scope, Module scope, Function scope, and (for `let`/`const` only) Block scope",
    answerIndex: 0,
    explanation:
      "Block scope (created by a pair of curly braces) is specifically an ADDITIONAL scope available to `let`/`const` declarations, not to `var`.",
  },
  {
    id: "js-31",
    question:
      "Given `if (Math.random() > 0.5) { const y = 5; } console.log(y);`, what happens?",
    options: [
      "It logs `5`",
      "It throws `ReferenceError: y is not defined`, since `const` (like `let`) is block-scoped to the `if` statement's braces",
      "It logs `undefined`",
      "It logs `NaN`",
    ],
    answer:
      "It throws `ReferenceError: y is not defined`, since `const` (like `let`) is block-scoped to the `if` statement's braces",
    answerIndex: 1,
    explanation:
      "`const`/`let` declarations don't leak out of their containing block, unlike `var`.",
  },
  {
    id: "js-32",
    question:
      "Given `if (true) { var x = 5; } console.log(x);`, what happens, and why?",
    options: [
      "It throws a `ReferenceError`, same as the `const`/`let` case",
      "It logs `5`, because `var` is NOT block-scoped — its scope is the enclosing FUNCTION (or global context), not the immediate `if` block",
      "It logs `undefined`",
      "It's a syntax error to use `var` inside an `if` block",
    ],
    answer:
      "It logs `5`, because `var` is NOT block-scoped — its scope is the enclosing FUNCTION (or global context), not the immediate `if` block",
    answerIndex: 1,
    explanation:
      "This directly contrasts with the `const`/`let` example: `var`'s scope leaks out of the `if` block to the surrounding function or global scope.",
  },
  {
    id: "js-33",
    question: "What does it mean that `var`-declared variables are 'hoisted'?",
    options: [
      "You can refer to the variable ANYWHERE in its scope, even before its declaration is reached in the code — as if the DECLARATION were 'lifted' to the top of its function/global scope (but not its value assignment)",
      "The variable's entire declaration AND assigned value are both moved to the top of the scope",
      "Hoisting means the variable can never be reassigned",
      "Hoisting only applies to functions, never to `var` variables",
    ],
    answer:
      "You can refer to the variable ANYWHERE in its scope, even before its declaration is reached in the code — as if the DECLARATION were 'lifted' to the top of its function/global scope (but not its value assignment)",
    answerIndex: 0,
    explanation:
      "Only the declaration (and its default `undefined` initialization) is hoisted — accessing the variable before the actual assignment line still yields `undefined`, not the eventual assigned value.",
  },
  {
    id: "js-34",
    question:
      "Given `console.log(x === undefined); // true; var x = 3;`, why does this log `true` rather than throwing an error?",
    options: [
      "Because `var x` is hoisted to the top of the scope (with an implicit `undefined` initialization), so `x` already exists (as `undefined`) by the time `console.log` runs, even though the `= 3` assignment hasn't executed yet",
      "Because `console.log` always returns `true` for uninitialized values",
      "Because this is actually a compile error being silently swallowed",
      "Because `===` always returns `true` for `var` declarations",
    ],
    answer:
      "Because `var x` is hoisted to the top of the scope (with an implicit `undefined` initialization), so `x` already exists (as `undefined`) by the time `console.log` runs, even though the `= 3` assignment hasn't executed yet",
    answerIndex: 0,
    explanation:
      "This is the practical effect of hoisting: the declaration (and default `undefined`) is available from the top of the scope, but the VALUE assignment only happens when that line of code actually executes.",
  },
  {
    id: "js-35",
    question:
      "Is it always a `ReferenceError` to reference a `let`/`const` variable BEFORE its declaration line within the same block, regardless of whether it's 'hoisted'?",
    options: [
      "No, it just returns `undefined`, same as `var`",
      "Yes — referencing the variable before its declaration ALWAYS results in a `ReferenceError`, because the variable is in a 'TEMPORAL DEAD ZONE' from the start of the block until the declaration is processed",
      "It depends on whether `strict mode` is enabled",
      "It only errors for `const`, not `let`",
    ],
    answer:
      "Yes — referencing the variable before its declaration ALWAYS results in a `ReferenceError`, because the variable is in a 'TEMPORAL DEAD ZONE' from the start of the block until the declaration is processed",
    answerIndex: 1,
    explanation:
      "Regardless of the debated technical terminology around whether `let`/`const` are 'hoisted', the observable behavior is consistent: accessing them before declaration in their block throws a `ReferenceError`.",
  },
  {
    id: "js-36",
    question:
      "How do FUNCTION DECLARATIONS differ from `var` declarations regarding hoisting?",
    options: [
      "They behave identically — only the declaration is hoisted, not the assigned function body",
      "Function declarations are HOISTED ENTIRELY — you can safely CALL the function anywhere in its scope, even before the declaration appears in the code, unlike `var` (which only hoists the declaration, not the value)",
      "Function declarations are never hoisted at all",
      "Only anonymous function expressions are hoisted, not named function declarations",
    ],
    answer:
      "Function declarations are HOISTED ENTIRELY — you can safely CALL the function anywhere in its scope, even before the declaration appears in the code, unlike `var` (which only hoists the declaration, not the value)",
    answerIndex: 1,
    explanation:
      "This is a key distinction: `function foo() {...}` declarations bring their entire implementation along when hoisted, unlike `var x = ...` which only hoists the empty declaration.",
  },
  {
    id: "js-37",
    question:
      "What are global variables 'in fact' properties of, and how can you consistently read/set them across different JavaScript runtimes?",
    options: [
      "They're properties of the GLOBAL OBJECT (e.g. `window` in web pages); the `globalThis` variable can be used across ALL environments for a consistent interface",
      "They're stored in a special hidden database, inaccessible via any object",
      "They're properties of the `document` object exclusively",
      "They can only be accessed via `Object.globals()`",
    ],
    answer:
      "They're properties of the GLOBAL OBJECT (e.g. `window` in web pages); the `globalThis` variable can be used across ALL environments for a consistent interface",
    answerIndex: 0,
    explanation:
      "`window` is browser-specific, but `globalThis` works consistently across browsers, Node.js, and other JS runtimes to access/set global variables.",
  },
  {
    id: "js-38",
    question:
      "Can you declare a `const` with the SAME NAME as a function or variable already declared in the same scope?",
    options: [
      "Yes, this is always allowed and the `const` simply overrides the earlier declaration",
      "No — this causes an error, e.g. `function f() {} const f = 5;` in the same scope is an error",
      "Only if the function is declared AFTER the `const`",
      "Only inside module scope, not function scope",
    ],
    answer:
      "No — this causes an error, e.g. `function f() {} const f = 5;` in the same scope is an error",
    answerIndex: 1,
    explanation:
      "`const` (like `let`) doesn't tolerate a naming collision with an existing declaration in the same scope, including function declarations and even `var` in that scope.",
  },
  {
    id: "js-39",
    question:
      'Given `const MY_OBJECT = { key: "value" }; MY_OBJECT.key = "otherValue";`, does this throw an error?',
    options: [
      "Yes, since `MY_OBJECT` is `const`",
      "No — `const` only prevents RE-ASSIGNMENT of the variable BINDING itself, not MUTATION of the object's properties; this statement executes without problems",
      "Yes, but only in strict mode",
      "No, but it silently does nothing",
    ],
    answer:
      "No — `const` only prevents RE-ASSIGNMENT of the variable BINDING itself, not MUTATION of the object's properties; this statement executes without problems",
    answerIndex: 1,
    explanation:
      "Just like TypeScript's version of this concept, `const` in JavaScript locks the binding, not the referenced object's internal mutability — the same applies to arrays (e.g. `MY_ARRAY.push(...)` also works fine).",
  },
  {
    id: "js-40",
    question:
      "How many total data types does the latest ECMAScript standard define, and how many of them are primitives?",
    options: [
      "8 total data types: 7 primitives (Boolean, null, undefined, Number, BigInt, String, Symbol) plus Object",
      "6 total data types, all primitives",
      "10 total data types: 9 primitives plus Object",
      "8 total data types, all of them primitives",
    ],
    answer:
      "8 total data types: 7 primitives (Boolean, null, undefined, Number, BigInt, String, Symbol) plus Object",
    answerIndex: 0,
    explanation:
      "This is the exact breakdown given: seven primitive types plus the non-primitive `Object` type, for eight data types total.",
  },
  {
    id: "js-41",
    question:
      "Are functions considered a fundamentally separate data type from Object in JavaScript?",
    options: [
      "Yes, functions are a completely separate ninth data type",
      "No — functions are TECHNICALLY a kind of object, but conceptually you can think of objects as named containers for values and functions as procedures your script can perform",
      "Functions are considered primitives",
      "Functions don't exist as values in JavaScript at all",
    ],
    answer:
      "No — functions are TECHNICALLY a kind of object, but conceptually you can think of objects as named containers for values and functions as procedures your script can perform",
    answerIndex: 1,
    explanation:
      "Functions fall under the `Object` data type technically, but MDN offers a conceptual distinction for practical understanding: objects hold values, functions perform actions.",
  },
  {
    id: "js-42",
    question:
      "What does it mean that JavaScript is a 'dynamically typed language', per the `let answer = 42; answer = \"Thanks for all the fish!\";` example?",
    options: [
      "You don't have to specify a variable's data type when declaring it, AND data types are automatically converted as needed — reassigning a variable to a value of a DIFFERENT type causes no error",
      "It means all variables must be explicitly typed with annotations",
      "It means JavaScript performs type-checking at compile time",
      "It means every variable is secretly a string internally",
    ],
    answer:
      "You don't have to specify a variable's data type when declaring it, AND data types are automatically converted as needed — reassigning a variable to a value of a DIFFERENT type causes no error",
    answerIndex: 0,
    explanation:
      "This is a defining trait of JavaScript's type system: `answer` can hold a `number` and later be reassigned to a `string` with zero errors.",
  },
  {
    id: "js-43",
    question:
      'In expressions using the `+` operator with a mix of numeric and string values, e.g. `"The answer is " + 42`, what does JavaScript do?',
    options: [
      "It throws a `TypeError`",
      'It CONVERTS the numeric value to a STRING and concatenates, producing `"The answer is 42"`',
      "It converts the string to a number, producing `NaN`",
      "It ignores the string entirely",
    ],
    answer:
      'It CONVERTS the numeric value to a STRING and concatenates, producing `"The answer is 42"`',
    answerIndex: 1,
    explanation:
      'The `+` operator specifically has this string-coercion behavior when either operand is a string — `"37" + 7` similarly produces `"377"`.',
  },
  {
    id: "js-44",
    question:
      'Do OTHER operators (besides `+`), like `-` and `*`, also convert numeric-looking strings to numbers, e.g. `"37" - 7`?',
    options: [
      "No, all operators behave the same as `+` and produce string concatenation",
      'Yes — with operators OTHER than `+`, JavaScript does NOT convert numbers to strings; instead these operators coerce STRINGS to NUMBERS, e.g. `"37" - 7` evaluates to `30`',
      "Other operators always throw an error when mixing strings and numbers",
      "Only `*` performs numeric coercion; `-` does not",
    ],
    answer:
      'Yes — with operators OTHER than `+`, JavaScript does NOT convert numbers to strings; instead these operators coerce STRINGS to NUMBERS, e.g. `"37" - 7` evaluates to `30`',
    answerIndex: 1,
    explanation:
      "This is a notable asymmetry in JavaScript's operator coercion rules: `+` favors string concatenation when a string is involved, while arithmetic operators like `-` and `*` coerce toward numbers instead.",
  },
  {
    id: "js-45",
    question:
      "What are the three methods mentioned for converting a numeric STRING to an actual number?",
    options: [
      "`parseInt()`, `parseFloat()`, and `Number()`",
      "`toString()`, `valueOf()`, and `JSON.parse()`",
      "`String()`, `Boolean()`, and `Array()`",
      "Only `Number()` exists; the others are deprecated",
    ],
    answer: "`parseInt()`, `parseFloat()`, and `Number()`",
    answerIndex: 0,
    explanation:
      "These are the three explicit conversion functions mentioned for turning a string representation of a number into an actual numeric value.",
  },
  {
    id: "js-46",
    question:
      "What best practice does MDN recommend for `parseInt()`, and what does the radix parameter control?",
    options: [
      'Always include the RADIX parameter, which specifies which NUMERICAL SYSTEM (base) is used — e.g. `parseInt("101", 2)` evaluates the string as BINARY, returning `5`',
      "Never pass a second argument to `parseInt`",
      "Always wrap the string in `Number()` before calling `parseInt`",
      "The radix parameter controls how many decimal places are returned",
    ],
    answer:
      'Always include the RADIX parameter, which specifies which NUMERICAL SYSTEM (base) is used — e.g. `parseInt("101", 2)` evaluates the string as BINARY, returning `5`',
    answerIndex: 0,
    explanation:
      "Omitting the radix can lead to ambiguous or unexpected base interpretation depending on the string's format, so MDN recommends always specifying it explicitly.",
  },
  {
    id: "js-47",
    question:
      'How does the UNARY PLUS operator (`+`) differ from the binary `+` when applied to a single string, e.g. `+"1.1"` vs. `"1.1" + "1.1"`?',
    options: [
      'Unary `+` performs implicit NUMBER CONVERSION (same as `Number()`) — `(+"1.1") + (+"1.1")` evaluates to `2.2`; whereas the binary `+` between two strings performs CONCATENATION, producing `"1.11.1"`',
      "They behave identically in all cases",
      "Unary `+` always throws an error on strings",
      "Unary `+` only works on numeric literals, not strings",
    ],
    answer:
      'Unary `+` performs implicit NUMBER CONVERSION (same as `Number()`) — `(+"1.1") + (+"1.1")` evaluates to `2.2`; whereas the binary `+` between two strings performs CONCATENATION, producing `"1.11.1"`',
    answerIndex: 0,
    explanation:
      "This illustrates the contrast between using `+` as a unary numeric-coercion operator versus its binary string-concatenation behavior when both operands are strings.",
  },
  {
    id: "js-48",
    question:
      'In `const fish = ["Lion", , "Angel"];`, what does the double comma create, and how does it differ from an actual `undefined` value at that index?',
    options: [
      "It creates an EMPTY SLOT for the unspecified element — array-traversing methods like `Array.prototype.map` SKIP empty slots, but index-accessing `fish[1]` still returns `undefined`",
      "It creates a slot explicitly containing `null`",
      "It causes a `SyntaxError`",
      "It has no effect; the array just has two elements",
    ],
    answer:
      "It creates an EMPTY SLOT for the unspecified element — array-traversing methods like `Array.prototype.map` SKIP empty slots, but index-accessing `fish[1]` still returns `undefined`",
    answerIndex: 0,
    explanation:
      "This is a subtle but important distinction: an 'empty' array slot is treated differently by iteration methods than an actual stored `undefined` value, even though direct indexing returns `undefined` for both.",
  },
  {
    id: "js-49",
    question:
      'In `const myList = ["home", , "school", ,];`, what is the array\'s length, and how many trailing commas are \'ignored\'?',
    options: [
      "Length is 3; ONLY the very LAST trailing comma is ignored — the earlier comma still creates an empty slot",
      "Length is 4; both commas are ignored",
      "Length is 2; both extra commas cause elements to be dropped entirely",
      "This is a syntax error",
    ],
    answer:
      "Length is 3; ONLY the very LAST trailing comma is ignored — the earlier comma still creates an empty slot",
    answerIndex: 0,
    explanation:
      "Only ONE truly TRAILING comma (the very last one in the literal) is ignored/has no effect on length; any other comma pairs create empty slots that count toward the array's length.",
  },
  {
    id: "js-50",
    question:
      "Why does MDN recommend trailing commas in multi-line array literals, beyond just being valid syntax?",
    options: [
      "They help keep GIT DIFFS clean — appending an item to the end only adds one line, without needing to modify the previous line to add a comma",
      "They improve runtime performance",
      "They're required by the ECMAScript specification",
      "They prevent array holes from being created",
    ],
    answer:
      "They help keep GIT DIFFS clean — appending an item to the end only adds one line, without needing to modify the previous line to add a comma",
    answerIndex: 0,
    explanation:
      "This is a practical version-control-workflow benefit: with a trailing comma already present, adding a new final element doesn't require modifying (and thus diffing) the previously-last line.",
  },
  {
    id: "js-51",
    question:
      "In integer literal syntax, what does a LEADING `0` (zero) or `0o`/`0O` prefix indicate, and what digits are valid?",
    options: [
      "It indicates a HEXADECIMAL literal, using digits 0-9 and letters a-f",
      "It indicates an OCTAL literal — octal integer literals can include ONLY the digits 0 through 7",
      "It indicates a BINARY literal, using only 0 and 1",
      "It indicates a BigInt literal",
    ],
    answer:
      "It indicates an OCTAL literal — octal integer literals can include ONLY the digits 0 through 7",
    answerIndex: 1,
    explanation:
      "A leading `0` or `0o`/`0O` prefix marks base-8 (octal) integers, restricted to the digits 0-7.",
  },
  {
    id: "js-52",
    question:
      "What does a trailing `n` suffix on an integer literal indicate, e.g. `123456789123456789n`, and what restriction applies to combining it with LEADING-ZERO octal syntax?",
    options: [
      "It indicates a BigInt literal; leading-zero octal syntax like `0123n` is NOT allowed, but the explicit `0o123n` form IS fine",
      "It indicates a negative number",
      "It indicates a floating-point literal",
      "BigInt literals can never use octal notation at all, even with `0o`",
    ],
    answer:
      "It indicates a BigInt literal; leading-zero octal syntax like `0123n` is NOT allowed, but the explicit `0o123n` form IS fine",
    answerIndex: 0,
    explanation:
      "The `n` suffix marks arbitrary-precision BigInt literals, usable across all the integer bases — but the legacy implicit-octal `0123` syntax specifically can't be combined with the `n` suffix (only the explicit `0o` prefix can).",
  },
  {
    id: "js-53",
    question:
      "What are the four components a floating-point literal can have, per the syntax `[digits].[digits][(E|e)[(+|-)]digits]`?",
    options: [
      "An unsigned decimal integer, a decimal point, a fraction, and an exponent (an `e`/`E` followed by an optionally-signed integer)",
      "A sign, a mantissa, a radix marker, and a suffix",
      "Only digits before and after a decimal point, with no exponent support",
      "A hexadecimal prefix, digits, a decimal point, and a BigInt suffix",
    ],
    answer:
      "An unsigned decimal integer, a decimal point, a fraction, and an exponent (an `e`/`E` followed by an optionally-signed integer)",
    answerIndex: 0,
    explanation:
      "The literal must have at least one digit, and either a decimal point or an `e`/`E` exponent marker, per the syntax breakdown given (e.g. `.1e-23` is valid without leading integer digits).",
  },
  {
    id: "js-54",
    question:
      "Why does MDN warn against using an object literal at the BEGINNING of a statement?",
    options: [
      "Because the opening `{` will be interpreted as the start of a BLOCK, not an object literal, leading to an error or unexpected behavior",
      "Because object literals can only be assigned to `const`, never appear standalone",
      "Because it causes an infinite loop",
      "Because object literals must always be preceded by `return`",
    ],
    answer:
      "Because the opening `{` will be interpreted as the start of a BLOCK, not an object literal, leading to an error or unexpected behavior",
    answerIndex: 0,
    explanation:
      "JavaScript's parser is ambiguous here — a `{` at statement-start position defaults to being parsed as a block statement, not an object literal, so object literals need to be wrapped in parentheses or otherwise not be the very first token of a statement.",
  },
  {
    id: "js-55",
    question:
      'Given `const unusualPropertyNames = { "": "An empty string", "!": "Bang!" };`, why can\'t you access these properties with DOT notation (e.g. `unusualPropertyNames.""`)?',
    options: [
      'Because these property names are NOT VALID JavaScript identifiers (empty string, or containing `!`) — properties with invalid-identifier names must be accessed using BRACKET notation instead, e.g. `unusualPropertyNames[""]`',
      "Because dot notation is deprecated in modern JavaScript",
      "Because these are actually invalid object literals and cause a compile error",
      "Because only numeric property names require bracket notation",
    ],
    answer:
      'Because these property names are NOT VALID JavaScript identifiers (empty string, or containing `!`) — properties with invalid-identifier names must be accessed using BRACKET notation instead, e.g. `unusualPropertyNames[""]`',
    answerIndex: 0,
    explanation:
      "Dot notation requires the property name to be a syntactically valid identifier; anything else (special characters, empty string, names starting with digits, etc.) requires bracket notation with a string key.",
  },
  {
    id: "js-56",
    question:
      "What is the shorthand syntax that lets you write `{ handler }` instead of `{ handler: handler }` in an object literal, per 'Enhanced Object literals'?",
    options: [
      "Computed property name syntax",
      "Shorthand property assignment, where a property name matching an in-scope variable name can be written without repeating `propertyName: propertyName`",
      "The spread operator",
      "Tagged template syntax",
    ],
    answer:
      "Shorthand property assignment, where a property name matching an in-scope variable name can be written without repeating `propertyName: propertyName`",
    answerIndex: 1,
    explanation:
      "Enhanced object literals include this shorthand among several other conveniences: `__proto__` setting, shorthand method definitions, `super` calls, and computed property names.",
  },
  {
    id: "js-57",
    question:
      "What delimiter is used for a RegExp literal, e.g. `const re = /ab+c/;`?",
    options: [
      "Square brackets `[]`",
      "Slashes `/`",
      "Curly braces `{}`",
      "Backticks",
    ],
    answer: "Slashes `/`",
    answerIndex: 1,
    explanation:
      "Regular expression literals are enclosed between forward slashes, distinguishing them from other literal syntaxes.",
  },
  {
    id: "js-58",
    question:
      "What requirement applies to the quotation marks delimiting a string literal, e.g. `'foo'` or `\"bar\"`?",
    options: [
      "A string must be delimited by quotation marks of the SAME TYPE — either both single or both double quotes, not mixed",
      "Single and double quotes can be freely mixed within the same string",
      "Only double quotes are valid in JavaScript",
      "Quotation marks are optional for string literals",
    ],
    answer:
      "A string must be delimited by quotation marks of the SAME TYPE — either both single or both double quotes, not mixed",
    answerIndex: 0,
    explanation:
      "You can use either `'...'` or `\"...\"`, but the opening and closing quote characters must match.",
  },
  {
    id: "js-59",
    question:
      'How does JavaScript let you call String methods (like `.length`) on a STRING LITERAL, e.g. `"Joyo\'s cat".length`, given that string literals are primitives, not objects?',
    options: [
      "JavaScript AUTOMATICALLY CONVERTS the string literal to a TEMPORARY String OBJECT, calls the method, then DISCARDS the temporary object",
      "String literals are secretly full String objects at all times",
      "This is actually not possible; you must explicitly wrap the literal in `new String(...)` first",
      "The method call silently fails and returns `undefined`",
    ],
    answer:
      "JavaScript AUTOMATICALLY CONVERTS the string literal to a TEMPORARY String OBJECT, calls the method, then DISCARDS the temporary object",
    answerIndex: 0,
    explanation:
      "This automatic 'boxing' behavior lets primitive string values transparently access methods defined on `String.prototype` without you needing to manually create a `String` object.",
  },
  {
    id: "js-60",
    question:
      "What character delimits a TEMPLATE LITERAL, distinguishing it from regular single/double-quoted strings?",
    options: [
      "The back-tick (`` ` ``) / grave accent character",
      "A pair of asterisks (`**`)",
      'Triple quotes (`"""`)',
      "A pipe character (`|`)",
    ],
    answer: "The back-tick (`` ` ``) / grave accent character",
    answerIndex: 0,
    explanation:
      "Template literals use back-ticks, distinguishing them from ordinary string literals and enabling features like multi-line strings and interpolation.",
  },
  {
    id: "js-61",
    question:
      "What does string interpolation via template literals look like, e.g. for a variable `name`?",
    options: [
      "`${name}` embedded directly within back-tick-delimited text, e.g. `` `Hello ${name}, how are you?` ``",
      "`%s` formatting placeholders, like C's `printf`",
      "`{{ name }}` double-curly-brace syntax",
      "`#{name}` hash-curly syntax",
    ],
    answer:
      "`${name}` embedded directly within back-tick-delimited text, e.g. `` `Hello ${name}, how are you?` ``",
    answerIndex: 0,
    explanation:
      "Template literals support `${expression}` placeholders for embedding values directly into the string, similar to string interpolation in Perl or Python.",
  },
  {
    id: "js-62",
    question:
      "What is a 'tagged template', as demonstrated by `` print`I need to do:\n${todos}...` ``?",
    options: [
      "A compact syntax for specifying a template literal along with a call to a 'TAG' FUNCTION that PARSES/processes it — the tag function name precedes the template literal",
      "A template literal that includes an HTML `<template>` tag",
      "A deprecated feature no longer usable in modern JavaScript",
      "A synonym for a regular expression literal",
    ],
    answer:
      "A compact syntax for specifying a template literal along with a call to a 'TAG' FUNCTION that PARSES/processes it — the tag function name precedes the template literal",
    answerIndex: 0,
    explanation:
      "The tag function (like `print` in the example) receives the string segments and interpolated values separately, letting it apply custom processing (like formatting arrays or objects) before producing the final output.",
  },
  {
    id: "js-63",
    question:
      "For a tagged template like `` tag`a${x}b${y}c` ``, what is the relationship between the number of string SEGMENTS and the number of interpolated ARGUMENTS?",
    options: [
      'There are always N arguments and (N+1) string segments — e.g. with 2 interpolated values (`x`, `y`), there are 3 string segments (`"a"`, `"b"`, `"c"`)',
      "There are always an equal number of segments and arguments",
      "There is always exactly one segment regardless of argument count",
      "The number of segments is unrelated to the number of arguments",
    ],
    answer:
      'There are always N arguments and (N+1) string segments — e.g. with 2 interpolated values (`x`, `y`), there are 3 string segments (`"a"`, `"b"`, `"c"`)',
    answerIndex: 0,
    explanation:
      "This is explicitly noted in the `print` tag function example: 'For any well-formed template literal, there will always be N args and (N+1) string segments.'",
  },
  {
    id: "js-64",
    question:
      "How do you insert a literal BACKSLASH character inside a string, e.g. to represent the Windows path `c:\\temp`?",
    options: [
      'By escaping the backslash itself with another backslash: `"c:\\\\temp"`',
      "By using a single backslash — no escaping is needed for backslashes",
      "By using a forward slash instead",
      "It's not possible to include a literal backslash in a JavaScript string",
    ],
    answer:
      'By escaping the backslash itself with another backslash: `"c:\\\\temp"`',
    answerIndex: 0,
    explanation:
      "Since a single backslash starts an escape sequence, representing an actual backslash character requires doubling it (`\\\\`).",
  },
  {
    id: "js-65",
    question:
      "What happens when you escape a LINE BREAK inside a string with a preceding backslash, e.g. spanning a string literal across multiple source lines?",
    options: [
      "It inserts an actual newline character into the resulting string value",
      "BOTH the backslash AND the line break are REMOVED from the resulting string's value — the string effectively continues on the same logical line with no newline inserted",
      "It causes a `SyntaxError`",
      "It inserts a `\\n` escape sequence literally into the string",
    ],
    answer:
      "BOTH the backslash AND the line break are REMOVED from the resulting string's value — the string effectively continues on the same logical line with no newline inserted",
    answerIndex: 1,
    explanation:
      "This lets you break a long single-quoted/double-quoted string literal across multiple lines in source code purely for readability, without actually inserting a newline character into the runtime string value.",
  },
  {
    id: "js-66",
    question: "What is a 'block statement', and how is it delimited?",
    options: [
      "A statement used to GROUP multiple statements together, delimited by a pair of curly braces `{ }`",
      "A statement that always represents a loop",
      "A synonym for a function declaration",
      "A statement delimited by parentheses `()`",
    ],
    answer:
      "A statement used to GROUP multiple statements together, delimited by a pair of curly braces `{ }`",
    answerIndex: 0,
    explanation:
      "Block statements are commonly used with control flow constructs like `if`, `for`, and `while` to group the statements that should execute together.",
  },
  {
    id: "js-67",
    question:
      "Given `var x = 1; { var x = 2; } console.log(x);`, what does this log, and why (contrasted with C or Java)?",
    options: [
      "It logs `1`, same as C or Java would",
      "It logs `2`, because `var`-declared variables are NOT block-scoped — they're scoped to the containing FUNCTION or SCRIPT, so `var x` inside the block is the SAME variable as `var x` before it",
      "It throws a `ReferenceError`",
      "It logs `undefined`",
    ],
    answer:
      "It logs `2`, because `var`-declared variables are NOT block-scoped — they're scoped to the containing FUNCTION or SCRIPT, so `var x` inside the block is the SAME variable as `var x` before it",
    answerIndex: 1,
    explanation:
      "MDN explicitly contrasts this with C/Java, where the equivalent block-scoped variable would leave the outer `x` unaffected — JavaScript's `var` doesn't have that block-scoping, though `let`/`const` do.",
  },
  {
    id: "js-68",
    question:
      "Which two conditional statements does JavaScript support, per this page?",
    options: [
      "`if...else` and `switch`",
      "`if...else` and `unless`",
      "`switch` and `case`",
      "`cond` and `match`",
    ],
    answer: "`if...else` and `switch`",
    answerIndex: 0,
    explanation:
      "These are the two conditional statement forms covered — `if...else` for boolean-condition branching, and `switch` for matching an expression's value against multiple case labels.",
  },
  {
    id: "js-69",
    question:
      "In an `if...else if...else` chain with MULTIPLE conditions, how many branches actually execute?",
    options: [
      "All branches whose condition is `true` execute",
      "ONLY the FIRST logical condition that evaluates to `true` will be executed — subsequent conditions are not even checked once a match is found",
      "Only the LAST branch always executes, regardless of conditions",
      "Every branch executes regardless of condition",
    ],
    answer:
      "ONLY the FIRST logical condition that evaluates to `true` will be executed — subsequent conditions are not even checked once a match is found",
    answerIndex: 1,
    explanation:
      "This is standard short-circuit branching behavior: as soon as one condition in the chain is true, its statement runs and the rest of the chain is skipped.",
  },
  {
    id: "js-70",
    question:
      "What best-practice warning does MDN give about writing something like `if (x = y) { ... }`?",
    options: [
      "It's generally good practice to NOT have an `if...else` with an ASSIGNMENT (`x = y`) as the condition, since this is often a mistake for the comparison operator (`==`/`===`)",
      "Assignments inside conditions are a syntax error and always fail to compile",
      "This is always the recommended, idiomatic pattern in JavaScript",
      "Assignments inside conditions only work with `let`, not `var`",
    ],
    answer:
      "It's generally good practice to NOT have an `if...else` with an ASSIGNMENT (`x = y`) as the condition, since this is often a mistake for the comparison operator (`==`/`===`)",
    answerIndex: 0,
    explanation:
      "`x = y` as a condition is legal JavaScript (evaluating to the assigned value), but it's commonly a typo for `x == y`, so MDN discourages this pattern.",
  },
  {
    id: "js-71",
    question:
      "Which of the following is the COMPLETE list of 'falsy' values in JavaScript, per this page?",
    options: [
      '`false`, `undefined`, `null`, `0`, `NaN`, and the empty string `""`',
      '`false`, `undefined`, `null`, `0`, `NaN`, `""`, and empty arrays `[]`',
      "`false` and `null` only",
      '`false`, `0`, and `"0"`',
    ],
    answer:
      '`false`, `undefined`, `null`, `0`, `NaN`, and the empty string `""`',
    answerIndex: 0,
    explanation:
      "These six values are explicitly listed as falsy — ALL OTHER values, including all objects (and even empty arrays/objects), evaluate to `true` in a conditional context.",
  },
  {
    id: "js-72",
    question:
      "Given `const b = new Boolean(false); if (b) { ... }`, does the `if` condition evaluate to `true` or `false`, and why?",
    options: [
      "It evaluates to `true` — because `b` is a Boolean OBJECT (not the primitive `false`), and objects are always truthy, regardless of the wrapped primitive value",
      "It evaluates to `false`, matching the wrapped value",
      "It throws a `TypeError`",
      "It evaluates to `undefined`",
    ],
    answer:
      "It evaluates to `true` — because `b` is a Boolean OBJECT (not the primitive `false`), and objects are always truthy, regardless of the wrapped primitive value",
    answerIndex: 0,
    explanation:
      "This is the exact gotcha MDN warns about: don't confuse the primitive boolean `false` with a `Boolean` object wrapping `false` — the object itself is always truthy.",
  },
  {
    id: "js-73",
    question:
      "What does a `switch` statement do when it evaluates an expression?",
    options: [
      "It attempts to match the expression's value to a `case` LABEL, and if a match is found, executes the associated statement(s)",
      "It always executes every `case` block in order",
      "It converts the expression into a string and logs it",
      "It only works with numeric expressions",
    ],
    answer:
      "It attempts to match the expression's value to a `case` LABEL, and if a match is found, executes the associated statement(s)",
    answerIndex: 0,
    explanation:
      "This is the core mechanism of `switch`: comparing a single expression's value against each `case` label to find a match.",
  },
  {
    id: "js-74",
    question:
      "What happens if NO `case` label matches the `switch` expression, and there IS a `default` clause?",
    options: [
      "The program throws an error",
      "The program transfers control to the `default` clause and executes its statements",
      "The `switch` statement is simply skipped entirely with no output",
      "It executes ALL case clauses instead",
    ],
    answer:
      "The program transfers control to the `default` clause and executes its statements",
    answerIndex: 1,
    explanation:
      "The `default` clause acts as a catch-all for when no `case` label matches — and if there's no `default` clause either, execution just resumes after the `switch`.",
  },
  {
    id: "js-75",
    question:
      "Does the `default` clause of a `switch` statement need to be written LAST, syntactically?",
    options: [
      "Yes, it's a syntax error to place it anywhere else",
      "No — by CONVENTION `default` is written last, but it does NOT need to be so",
      "It must always be written FIRST",
      "`default` can only be used if there are no other `case` clauses",
    ],
    answer:
      "No — by CONVENTION `default` is written last, but it does NOT need to be so",
    answerIndex: 1,
    explanation:
      "While placing `default` last is the common style, JavaScript doesn't require it — it can technically appear anywhere among the `case` clauses.",
  },
  {
    id: "js-76",
    question:
      "What does the `break` statement do inside a `switch`, and what happens if it's OMITTED?",
    options: [
      "`break` makes the program exit the `switch` once the matched statement executes; if OMITTED, execution CONTINUES into the statements under the NEXT `case` (falls through), and so on",
      "`break` is required syntax with no functional effect",
      "Omitting `break` causes a compile error",
      "`break` restarts the `switch` from the beginning",
    ],
    answer:
      "`break` makes the program exit the `switch` once the matched statement executes; if OMITTED, execution CONTINUES into the statements under the NEXT `case` (falls through), and so on",
    answerIndex: 0,
    explanation:
      'This \'fall-through\' behavior is a classic JavaScript `switch` gotcha — as the fruit example shows, omitting `break` after `"Bananas"` would also run the `"Cherries"` case\'s statement.',
  },
  {
    id: "js-77",
    question:
      "What types of values can be thrown with a `throw` statement in JavaScript?",
    options: [
      "Only instances of `Error` or its subclasses",
      "JUST ABOUT ANY object/value — strings, numbers, booleans, or custom objects can all be thrown, though dedicated exception types are often more effective",
      "Only strings and numbers",
      "Only values that implement a `toString()` method",
    ],
    answer:
      "JUST ABOUT ANY object/value — strings, numbers, booleans, or custom objects can all be thrown, though dedicated exception types are often more effective",
    answerIndex: 1,
    explanation:
      'JavaScript is permissive about what can be thrown (`throw "Error2"`, `throw 42`, `throw true`, or a custom object are all valid), but using proper exception types (like `Error`) is generally recommended.',
  },
  {
    id: "js-78",
    question:
      "What happens to the `try` block's execution when an exception is THROWN inside it (or inside a function called from within it)?",
    options: [
      "Control immediately SHIFTS to the associated `catch` block, skipping the rest of the `try` block's statements",
      "The `try` block continues executing normally, ignoring the exception",
      "The whole program terminates immediately with no way to recover",
      "The exception is silently swallowed and nothing happens",
    ],
    answer:
      "Control immediately SHIFTS to the associated `catch` block, skipping the rest of the `try` block's statements",
    answerIndex: 0,
    explanation:
      "This is the core `try...catch` mechanism: as soon as an exception is thrown anywhere in the `try` block's execution path, control transfers to `catch`.",
  },
  {
    id: "js-79",
    question:
      "If NO exception is thrown within the `try` block, does the `catch` block execute?",
    options: [
      "Yes, `catch` always executes regardless",
      "No — the `catch` block is SKIPPED entirely if no exception is thrown",
      "It executes but with `undefined` as the caught value",
      "It depends on whether a `finally` block is present",
    ],
    answer:
      "No — the `catch` block is SKIPPED entirely if no exception is thrown",
    answerIndex: 1,
    explanation:
      "The `catch` block only runs in response to an actual thrown exception during the `try` block's execution.",
  },
  {
    id: "js-80",
    question:
      "How long does the `catch` block's exception identifier (e.g. `e` in `catch (e) {...}`) exist?",
    options: [
      "It persists for the entire remaining life of the program",
      "It's CREATED when the `catch` block is ENTERED, and lasts ONLY for the duration of the `catch` block — once `catch` finishes executing, the identifier no longer exists",
      "It exists globally from the start of the script",
      "It's shared across all `catch` blocks in the file",
    ],
    answer:
      "It's CREATED when the `catch` block is ENTERED, and lasts ONLY for the duration of the `catch` block — once `catch` finishes executing, the identifier no longer exists",
    answerIndex: 1,
    explanation:
      "The caught exception's identifier is scoped specifically to the `catch` block, similar to how block-scoped variables work.",
  },
  {
    id: "js-81",
    question:
      "What is recommended for LOGGING an error inside a `catch` block, compared to `console.log()`?",
    options: [
      "Using `console.error()` instead — it formats the message as an error and adds it to the page's list of error messages, aiding debugging",
      "Using `alert()` exclusively",
      "Using `console.log()` is always preferred over `console.error()`",
      "Never logging errors at all, to avoid cluttering the console",
    ],
    answer:
      "Using `console.error()` instead — it formats the message as an error and adds it to the page's list of error messages, aiding debugging",
    answerIndex: 0,
    explanation:
      "MDN specifically recommends `console.error()` for error logging inside `catch` blocks for better debugging visibility (distinct error formatting/categorization in the console).",
  },
  {
    id: "js-82",
    question:
      "Does the `finally` block execute WHETHER OR NOT an exception is thrown in the `try` block?",
    options: [
      "No, it only runs if an exception WAS thrown",
      "Yes — the `finally` block executes REGARDLESS of whether an exception is thrown; if an exception IS thrown, `finally`'s statements execute even if NO `catch` block handles that exception",
      "No, it only runs if NO exception was thrown",
      "It only runs if the `catch` block is omitted entirely",
    ],
    answer:
      "Yes — the `finally` block executes REGARDLESS of whether an exception is thrown; if an exception IS thrown, `finally`'s statements execute even if NO `catch` block handles that exception",
    answerIndex: 1,
    explanation:
      "This unconditional execution guarantee is exactly what makes `finally` suitable for cleanup logic (like closing a file) that must run no matter what happens in `try`/`catch`.",
  },
  {
    id: "js-83",
    question:
      "In `function f() { try { ... return true; } finally { return false; } }`, what does `f()` actually return, and why?",
    options: [
      "It returns `true`, since `return` in `try` takes priority",
      "It returns `false` — if the `finally` block itself RETURNS a value, that value BECOMES the return value of the ENTIRE `try...catch...finally` production, OVERWRITING any pending `return` from `try`/`catch`",
      "It throws an error due to conflicting return statements",
      "It returns `undefined`",
    ],
    answer:
      "It returns `false` — if the `finally` block itself RETURNS a value, that value BECOMES the return value of the ENTIRE `try...catch...finally` production, OVERWRITING any pending `return` from `try`/`catch`",
    answerIndex: 1,
    explanation:
      "The `try`/`catch` block's `return true;` is 'suspended' until `finally` completes, and since `finally` itself returns `false`, that overwrites the earlier pending return — the console output is `0, 1, 3, false`.",
  },
  {
    id: "js-84",
    question:
      "Does a `return` statement inside `finally` also overwrite a pending THROW (not just a pending return) from the `catch` block?",
    options: [
      "No, thrown exceptions always propagate regardless of `finally`'s return statement",
      "Yes — a `throw` inside `catch` is similarly SUSPENDED until `finally` completes, and if `finally` RETURNS a value, that return OVERWRITES the pending throw, so the exception never actually propagates out of the function",
      "It depends on whether the exception is an `Error` instance",
      "This only applies to synchronous code, never in any other context",
    ],
    answer:
      "Yes — a `throw` inside `catch` is similarly SUSPENDED until `finally` completes, and if `finally` RETURNS a value, that return OVERWRITES the pending throw, so the exception never actually propagates out of the function",
    answerIndex: 1,
    explanation:
      "This is shown in the second example: the `throw e;` inside `catch` gets suspended, and since `finally` returns `false`, the exception is silently overwritten — the outer `catch` block calling `f()` never sees the re-thrown exception at all.",
  },
  {
    id: "js-85",
    question:
      "What TWO requirements apply to an INNER `try` block (in a nested `try...catch`) that does NOT have its own corresponding `catch` block?",
    options: [
      "It must contain a `finally` block, AND the ENCLOSING `try...catch` statement's `catch` block is checked for a match",
      "It must have at least two `catch` blocks instead of none",
      "It must be declared with `async`",
      "There are no special requirements; an inner `try` can always omit both `catch` and `finally`",
    ],
    answer:
      "It must contain a `finally` block, AND the ENCLOSING `try...catch` statement's `catch` block is checked for a match",
    answerIndex: 0,
    explanation:
      "When nesting `try...catch` statements, an inner `try` without its own `catch` needs a `finally` block, and any uncaught exception bubbles up to be checked against the OUTER `try...catch`'s `catch` block.",
  },
  {
    id: "js-86",
    question:
      "What do the `name` and `message` properties of an Error object typically provide?",
    options: [
      "`name` provides the GENERAL CLASS of Error (like `DOMException` or `Error`); `message` generally provides a more SUCCINCT description than converting the whole error object to a string",
      "`name` provides the file name where the error occurred; `message` provides the line number",
      "Both properties are always identical",
      "`name` is only available on `DOMException`, not `Error`",
    ],
    answer:
      "`name` provides the GENERAL CLASS of Error (like `DOMException` or `Error`); `message` generally provides a more SUCCINCT description than converting the whole error object to a string",
    answerIndex: 0,
    explanation:
      "These two properties give structured, readable access to what kind of error occurred (`name`) and a human-friendly description of it (`message`).",
  },
  {
    id: "js-87",
    question:
      'Why does MDN recommend using the `Error` constructor (e.g. `throw new Error("The message")`) when throwing your OWN custom exceptions, rather than throwing a plain string?',
    options: [
      "So you can take advantage of the `name` and `message` properties consistently — especially useful if your `catch` block doesn't distinguish between your own exceptions and SYSTEM-generated ones",
      "Because throwing plain strings causes a `SyntaxError`",
      "Because `Error` objects execute faster than plain strings",
      "Because plain strings can't be caught by `try...catch` at all",
    ],
    answer:
      "So you can take advantage of the `name` and `message` properties consistently — especially useful if your `catch` block doesn't distinguish between your own exceptions and SYSTEM-generated ones",
    answerIndex: 0,
    explanation:
      "Using `Error` (or its subclasses) for custom exceptions gives a uniform interface (`.name`, `.message`) whether the error originated from your own code or from a built-in JavaScript operation.",
  },
  {
    id: "js-88",
    question:
      "In `for (initialization; condition; afterthought) statement`, what is the exact ORDER of operations when the loop executes?",
    options: [
      "1) `initialization` runs once, 2) `condition` is evaluated (loop exits if false), 3) `statement` executes, 4) `afterthought` runs, 5) control returns to step 2",
      "1) `afterthought`, 2) `condition`, 3) `statement`, 4) `initialization`",
      "`initialization`, `afterthought`, and `condition` all run once before `statement` executes in a loop",
      "`statement` always runs before `condition` is checked, regardless of the loop type",
    ],
    answer:
      "1) `initialization` runs once, 2) `condition` is evaluated (loop exits if false), 3) `statement` executes, 4) `afterthought` runs, 5) control returns to step 2",
    answerIndex: 0,
    explanation:
      "This is the precise execution order MDN describes for `for` loops: initialize once, then repeatedly check the condition, run the body, and run the afterthought before re-checking.",
  },
  {
    id: "js-89",
    question:
      "What happens if the `condition` expression in a `for` loop is OMITTED entirely, e.g. `for (let i = 0; ; i++)`?",
    options: [
      "It causes a `SyntaxError`",
      "The condition is ASSUMED to be `true`, meaning the loop runs indefinitely unless stopped some other way (like `break`)",
      "The loop never executes at all",
      "It defaults to checking `i < Infinity`",
    ],
    answer:
      "The condition is ASSUMED to be `true`, meaning the loop runs indefinitely unless stopped some other way (like `break`)",
    answerIndex: 1,
    explanation:
      "An omitted condition expression is treated as always-true, effectively creating an infinite loop unless something else (like `break`) terminates it.",
  },
  {
    id: "js-90",
    question:
      "In a `do...while` loop, is the loop body GUARANTEED to execute at least once, even if the condition is false from the start?",
    options: [
      "No, the condition is always checked first",
      "Yes — `statement` is ALWAYS executed ONCE BEFORE the condition is checked; only after that first execution does the condition determine whether to repeat",
      "It depends on whether the condition uses `<` or `<=`",
      "Only if the condition is a literal `true`",
    ],
    answer:
      "Yes — `statement` is ALWAYS executed ONCE BEFORE the condition is checked; only after that first execution does the condition determine whether to repeat",
    answerIndex: 1,
    explanation:
      "This is the defining characteristic of `do...while` versus `while`: the body runs at least once regardless of the initial condition value, since the check happens AFTER the first execution.",
  },
  {
    id: "js-91",
    question:
      "How does a `while` loop's condition-checking timing differ from `do...while`'s?",
    options: [
      "In a `while` loop, the condition is tested BEFORE `statement` executes each time — if the condition is false from the very start, `statement` never runs at all, unlike `do...while`",
      "They're identical in every respect",
      "`while` checks the condition after each iteration, just like `do...while`",
      "`while` loops always run at least twice",
    ],
    answer:
      "In a `while` loop, the condition is tested BEFORE `statement` executes each time — if the condition is false from the very start, `statement` never runs at all, unlike `do...while`",
    answerIndex: 0,
    explanation:
      "This is the key contrast: `while` may execute its body zero times if the condition starts false, while `do...while` always executes at least once.",
  },
  {
    id: "js-92",
    question:
      'What must you ensure to AVOID an infinite loop with a `while` statement, per the warning example `while (true) { console.log("Hello, world!"); }`?',
    options: [
      "The condition must EVENTUALLY become `false` at some point during the loop's execution — otherwise the loop never terminates",
      "The loop body must always contain a `console.log` call",
      "The condition must always start as `false`",
      "Infinite loops are impossible to write in JavaScript",
    ],
    answer:
      "The condition must EVENTUALLY become `false` at some point during the loop's execution — otherwise the loop never terminates",
    answerIndex: 0,
    explanation:
      "MDN explicitly warns against infinite loops, noting that the loop's condition must have some mechanism for eventually becoming false (unless intentionally combined with an internal `break`).",
  },
  {
    id: "js-93",
    question:
      "What is a 'labeled statement', e.g. `label: statement`, and what can `label` be?",
    options: [
      "A statement given an IDENTIFIER that lets you refer to it elsewhere in the program (e.g. with `break`/`continue`) — `label` may be any JavaScript identifier that is NOT a reserved word",
      "A special comment syntax with no runtime effect",
      "A way to name a variable for debugging purposes only",
      "A syntax only usable with `switch` statements",
    ],
    answer:
      "A statement given an IDENTIFIER that lets you refer to it elsewhere in the program (e.g. with `break`/`continue`) — `label` may be any JavaScript identifier that is NOT a reserved word",
    answerIndex: 0,
    explanation:
      "Labels are primarily used to give `break`/`continue` a specific target when working with nested loops.",
  },
  {
    id: "js-94",
    question:
      "What is the difference between `break;` (without a label) and `break label;` (with a label)?",
    options: [
      "`break;` terminates the INNERMOST enclosing loop or `switch`; `break label;` terminates the SPECIFIC labeled statement, which could be an OUTER loop",
      "Both behave identically regardless of a label",
      "`break;` always terminates the entire program",
      "`break label;` can only be used inside `switch` statements",
    ],
    answer:
      "`break;` terminates the INNERMOST enclosing loop or `switch`; `break label;` terminates the SPECIFIC labeled statement, which could be an OUTER loop",
    answerIndex: 0,
    explanation:
      "Labeled `break` is specifically useful for exiting an OUTER loop from within a NESTED inner loop, which a plain unlabeled `break` couldn't do (it would only exit the innermost loop).",
  },
  {
    id: "js-95",
    question:
      "In the nested-loop example with `labelCancelLoops: while (true) { ... while (true) { ... if (z === 10 && x === 10) { break labelCancelLoops; } else if (z === 10) { break; } } }`, what's the difference between the two `break` statements used?",
    options: [
      "`break labelCancelLoops;` exits BOTH the inner and outer loop entirely (jumping past the labeled statement); the plain `break;` only exits the INNER loop, letting the outer loop continue",
      "Both `break` statements do exactly the same thing",
      "`break;` exits both loops; `break labelCancelLoops;` only exits the inner loop",
      "Labeled breaks can only be used with `for` loops, not `while`",
    ],
    answer:
      "`break labelCancelLoops;` exits BOTH the inner and outer loop entirely (jumping past the labeled statement); the plain `break;` only exits the INNER loop, letting the outer loop continue",
    answerIndex: 0,
    explanation:
      "This demonstrates the practical use case for labeled `break`: escaping multiple levels of nested loops at once, versus a plain `break` only escaping the immediately-enclosing loop.",
  },
  {
    id: "js-96",
    question:
      "What does the `continue` statement do (WITHOUT a label) inside a loop, and how does it differ from `break`?",
    options: [
      "It terminates the CURRENT ITERATION of the innermost enclosing loop and continues with the NEXT iteration — unlike `break`, it does NOT terminate the loop's execution entirely",
      "It behaves identically to `break`",
      "It terminates the entire loop, same as `break`",
      "It restarts the loop from its very first iteration",
    ],
    answer:
      "It terminates the CURRENT ITERATION of the innermost enclosing loop and continues with the NEXT iteration — unlike `break`, it does NOT terminate the loop's execution entirely",
    answerIndex: 0,
    explanation:
      "`continue` skips the REST of the current iteration's body but lets the loop keep going, whereas `break` exits the loop completely.",
  },
  {
    id: "js-97",
    question:
      "When `continue` is used inside a `while` loop, where does execution jump to? And inside a `for` loop?",
    options: [
      "In a `while` loop, it jumps BACK to the CONDITION check; in a `for` loop, it jumps to the INCREMENT/UPDATE (afterthought) EXPRESSION",
      "In both loop types, it jumps directly back to the very top of the entire loop, skipping the condition entirely",
      "It always restarts the whole program",
      "It jumps to the `initialization` expression in both cases",
    ],
    answer:
      "In a `while` loop, it jumps BACK to the CONDITION check; in a `for` loop, it jumps to the INCREMENT/UPDATE (afterthought) EXPRESSION",
    answerIndex: 0,
    explanation:
      "This distinction matters practically: in a `for` loop, `continue` still lets the increment expression (like `i++`) run before re-checking the condition, avoiding an accidental infinite loop.",
  },
  {
    id: "js-98",
    question:
      "In `let i = 0; let n = 0; while (i < 5) { i++; if (i === 3) { continue; } n += i; console.log(n); }`, what values does `n` end up logging?",
    options: [
      "`1, 3, 6, 10, 15`",
      "`1, 3, 7, 12` — because when `i === 3`, `continue` skips the `n += i;` and `console.log(n);` lines for that iteration",
      "`1, 2, 3, 4, 5`",
      "It causes an infinite loop",
    ],
    answer:
      "`1, 3, 7, 12` — because when `i === 3`, `continue` skips the `n += i;` and `console.log(n);` lines for that iteration",
    answerIndex: 1,
    explanation:
      "Since `i=3` triggers `continue` (skipping the addition and log for that pass), `n` accumulates `1, (skip 3), 1+3=... ` — matching MDN's stated output of `1 3 7 12`, versus `1,3,6,10,15` if the `continue` were removed.",
  },
  {
    id: "js-99",
    question:
      "What does `for (variable in object) statement` — the `for...in` statement — iterate over?",
    options: [
      "All the ENUMERABLE PROPERTIES of an object, executing the statement for each distinct property NAME",
      "The numeric indices of an array only",
      "The values of an iterable, like `for...of`",
      "Only the object's own methods, excluding data properties",
    ],
    answer:
      "All the ENUMERABLE PROPERTIES of an object, executing the statement for each distinct property NAME",
    answerIndex: 0,
    explanation:
      "`for...in` iterates over property KEYS (names), not values — this is a key distinction from `for...of`.",
  },
  {
    id: "js-100",
    question:
      "Why does MDN advise AGAINST using `for...in` to iterate over ARRAY elements?",
    options: [
      "Because `for...in` will also return the names of any USER-DEFINED PROPERTIES added to the array (not just its numeric indices), if the array object has been modified with custom properties/methods",
      "Because `for...in` doesn't work on arrays at all",
      "Because `for...in` is significantly slower for numeric iteration",
      "Because `for...in` only works on arrays with fewer than 100 elements",
    ],
    answer:
      "Because `for...in` will also return the names of any USER-DEFINED PROPERTIES added to the array (not just its numeric indices), if the array object has been modified with custom properties/methods",
    answerIndex: 0,
    explanation:
      'Since arrays are objects, adding a custom property like `arr.foo = "hello"` means `for...in` would also yield `"foo"` alongside the numeric index keys — a traditional indexed `for` loop is recommended instead.',
  },
  {
    id: "js-101",
    question:
      "What does `for (variable of iterable) statement` — the `for...of` statement — iterate over, and what kinds of objects does it work with?",
    options: [
      "It iterates over the VALUES of ITERABLE objects (like `Array`, `Map`, `Set`, the `arguments` object, etc.), invoking a custom iteration hook",
      "It only works with plain objects, not arrays",
      "It iterates over property NAMES, same as `for...in`",
      "It only works with `Map` and `Set`, not `Array`",
    ],
    answer:
      "It iterates over the VALUES of ITERABLE objects (like `Array`, `Map`, `Set`, the `arguments` object, etc.), invoking a custom iteration hook",
    answerIndex: 0,
    explanation:
      "`for...of` relies on the iterable protocol (`Symbol.iterator`) and yields VALUES, in contrast to `for...in`'s enumeration of property KEYS.",
  },
  {
    id: "js-102",
    question:
      'Given `const arr = [3, 5, 7]; arr.foo = "hello";`, what does `for (const i in arr)` log, versus `for (const i of arr)`?',
    options: [
      '`for...in` logs `"0" "1" "2" "foo"` (property NAMES, including the custom `foo` property); `for...of` logs `3 5 7` (the actual array VALUES, ignoring `foo`)',
      "Both loops log the same values: `3 5 7`",
      '`for...in` logs `3 5 7`; `for...of` logs `"0" "1" "2" "foo"`',
      "Both loops throw an error because of the custom `foo` property",
    ],
    answer:
      '`for...in` logs `"0" "1" "2" "foo"` (property NAMES, including the custom `foo` property); `for...of` logs `3 5 7` (the actual array VALUES, ignoring `foo`)',
    answerIndex: 0,
    explanation:
      "This directly illustrates the key/value distinction: `for...in` picks up ALL enumerable property names (including the custom `foo`), while `for...of` only iterates the array's actual iterable elements.",
  },
  {
    id: "js-103",
    question:
      "Can `for...of` (and `for...in`) be combined with DESTRUCTURING, e.g. `for (const [key, val] of Object.entries(obj))`?",
    options: [
      "No, destructuring isn't supported in loop variable positions",
      "Yes — you can, for example, simultaneously loop over an object's keys and values by destructuring the `[key, value]` pairs returned by `Object.entries()`",
      "Yes, but only with `for...in`, never `for...of`",
      "Yes, but only for arrays, never plain objects",
    ],
    answer:
      "Yes — you can, for example, simultaneously loop over an object's keys and values by destructuring the `[key, value]` pairs returned by `Object.entries()`",
    answerIndex: 1,
    explanation:
      "`Object.entries(obj)` produces an array of `[key, value]` pairs, which `for...of` can then destructure directly into separate `key` and `val` variables per iteration.",
  },
  {
    id: "js-104",
    question:
      "For a procedure to qualify as a 'function' in JavaScript (per MDN's definition), what must be true?",
    options: [
      "It should take some INPUT and return an OUTPUT, where there is some OBVIOUS RELATIONSHIP between the input and output",
      "It must always be declared at the top level of a file",
      "It must never modify any external state",
      "It must always return a numeric value",
    ],
    answer:
      "It should take some INPUT and return an OUTPUT, where there is some OBVIOUS RELATIONSHIP between the input and output",
    answerIndex: 0,
    explanation:
      "MDN distinguishes a 'function' from a general 'procedure' by this input-output relationship requirement.",
  },
  {
    id: "js-105",
    question:
      'In `function myFunc(theObject) { theObject.make = "Toyota"; }`, why does `myCar.make` change to `"Toyota"` after calling `myFunc(myCar)`, even though parameters are \'passed by value\'?',
    options: [
      "Because when an OBJECT is passed, the parameter holds a reference/value that still points to the SAME underlying object — mutating the object's PROPERTIES through that reference is visible outside the function, even though reassigning the parameter itself wouldn't be",
      "Because objects are always passed by reference in JavaScript, contradicting the 'pass by value' rule entirely",
      "Because `myFunc` secretly returns a new object",
      'This is actually incorrect; `myCar.make` would remain `"Honda"`',
    ],
    answer:
      "Because when an OBJECT is passed, the parameter holds a reference/value that still points to the SAME underlying object — mutating the object's PROPERTIES through that reference is visible outside the function, even though reassigning the parameter itself wouldn't be",
    answerIndex: 0,
    explanation:
      "This is the classic 'pass by value, but the value can be a reference' behavior: reassigning the parameter to a NEW object wouldn't affect the caller, but mutating the SAME object's properties does.",
  },
  {
    id: "js-106",
    question:
      "Similarly, why does `myFunc(arr)` with `function myFunc(theArr) { theArr[0] = 30; }` change `arr[0]` outside the function?",
    options: [
      "Because arrays behave the same way as objects here — mutating an ARRAY ELEMENT through the passed reference is visible to the caller, just like mutating an object property",
      "Because arrays are a special primitive type unlike objects",
      "Because `theArr[0] = 30` creates a brand-new array",
      "This is incorrect; `arr[0]` stays `45`",
    ],
    answer:
      "Because arrays behave the same way as objects here — mutating an ARRAY ELEMENT through the passed reference is visible to the caller, just like mutating an object property",
    answerIndex: 0,
    explanation:
      "Arrays are objects in JavaScript, so the same reference-mutation behavior applies to modifying array elements as it does to modifying object properties.",
  },
  {
    id: "js-107",
    question:
      "What advantage does giving a NAME to a function EXPRESSION (like `const factorial = function fac(n) {...};`) provide, beyond an anonymous function expression?",
    options: [
      "It allows the function to refer to ITSELF (e.g. for recursion, using `fac`), and makes it easier to identify the function in a debugger's STACK TRACES",
      "It has no practical benefit and is purely stylistic",
      "It automatically makes the function hoisted like a declaration",
      "It changes the function's `this` binding",
    ],
    answer:
      "It allows the function to refer to ITSELF (e.g. for recursion, using `fac`), and makes it easier to identify the function in a debugger's STACK TRACES",
    answerIndex: 0,
    explanation:
      "Even though the function is assigned to `factorial`, the internal name `fac` remains usable within the function body for self-reference, and shows up more clearly in stack traces/debuggers.",
  },
  {
    id: "js-108",
    question:
      "Besides `function` declarations/expressions, what other mechanism does MDN mention for creating functions dynamically from a STRING at runtime, similar to `eval()`?",
    options: [
      "The `Function` CONSTRUCTOR",
      "`JSON.parse()`",
      "`Object.create()`",
      "There is no such mechanism in JavaScript",
    ],
    answer: "The `Function` CONSTRUCTOR",
    answerIndex: 0,
    explanation:
      "The `Function` constructor lets you build a function from string source code at runtime, described as being similar in spirit to `eval()`.",
  },
  {
    id: "js-109",
    question:
      "What is a 'method', as distinguished from a plain function, per this page?",
    options: [
      "A method is a FUNCTION that is a PROPERTY of an OBJECT",
      "A method is any function that returns a value",
      "A method is a function that must be declared with `function`, not as an expression",
      "A method is a synonym for a class constructor",
    ],
    answer: "A method is a FUNCTION that is a PROPERTY of an OBJECT",
    answerIndex: 0,
    explanation:
      "This is the terminology distinction MDN draws: a 'method' is specifically a function attached to an object as one of its properties.",
  },
  {
    id: "js-110",
    question:
      "Does DEFINING a function (e.g. `function square(number) {...}`) also EXECUTE it?",
    options: [
      "Yes, defining a function automatically runs it once",
      "No — defining a function only NAMES it and specifies what to do WHEN it's called; the function must be CALLED separately to actually execute its statements",
      "Yes, but only for function expressions, not declarations",
      "It depends on whether the function has parameters",
    ],
    answer:
      "No — defining a function only NAMES it and specifies what to do WHEN it's called; the function must be CALLED separately to actually execute its statements",
    answerIndex: 1,
    explanation:
      "Definition and execution are separate steps: `function square(number) {...}` just declares the function; `square(5)` is what actually runs it.",
  },
  {
    id: "js-111",
    question:
      "Where must a function's DECLARATION be located for it to be 'in scope' when called, and does this conflict with function hoisting?",
    options: [
      "Functions must be in scope when called, but a function DECLARATION can be hoisted — meaning it can appear BELOW the call in the source code and still work, since the whole declaration is hoisted to the top of its scope",
      "The declaration must always appear physically ABOVE every call site in the source code",
      "Function scope has nothing to do with hoisting",
      "Functions can be called from any scope regardless of where they're declared, even unrelated files",
    ],
    answer:
      "Functions must be in scope when called, but a function DECLARATION can be hoisted — meaning it can appear BELOW the call in the source code and still work, since the whole declaration is hoisted to the top of its scope",
    answerIndex: 0,
    explanation:
      "The scoping requirement and hoisting behavior work together: as long as the declaration is somewhere within the same scope (function or top-level program), hoisting makes the physical ordering irrelevant.",
  },
  {
    id: "js-112",
    question:
      "What are `call()` and `apply()`, per MDN, and why are they useful?",
    options: [
      "METHODS available on function objects (since functions ARE objects) that let you invoke a function DYNAMICALLY and control what `this` context the function call uses",
      "Built-in operators for arithmetic",
      "Special keywords reserved only for class methods",
      "Methods only usable with arrow functions",
    ],
    answer:
      "METHODS available on function objects (since functions ARE objects) that let you invoke a function DYNAMICALLY and control what `this` context the function call uses",
    answerIndex: 0,
    explanation:
      "Since functions are themselves objects with their own methods, `call()`/`apply()` provide a way to invoke a function with an explicitly specified `this` value and arguments.",
  },
  {
    id: "js-113",
    question:
      "Why does `console.log(square(5)); function square(n) { return n * n; }` run WITHOUT error, calling `square` BEFORE its declaration appears?",
    options: [
      "Because the JavaScript interpreter HOISTS the ENTIRE function declaration (not just its name) to the TOP of the current scope — effectively as if the function were declared first",
      "Because `console.log` delays execution until the whole script finishes parsing",
      "Because this is actually a bug that will eventually be fixed",
      "Because `square` was implicitly declared with `var` somewhere",
    ],
    answer:
      "Because the JavaScript interpreter HOISTS the ENTIRE function declaration (not just its name) to the TOP of the current scope — effectively as if the function were declared first",
    answerIndex: 0,
    explanation:
      "Unlike `var` (which only hoists the name with an initial `undefined`), function declarations hoist their COMPLETE definition, letting them be safely called anywhere in their scope.",
  },
  {
    id: "js-114",
    question:
      "Does function hoisting work for FUNCTION EXPRESSIONS the same way it does for function DECLARATIONS, e.g. `console.log(square(5)); const square = function (n) { return n * n; };`?",
    options: [
      "Yes, both behave identically",
      "No — function hoisting ONLY works with function DECLARATIONS, NOT function expressions; the example with `const square = function...` throws `ReferenceError: Cannot access 'square' before initialization`",
      "Function expressions are hoisted, but declarations are not",
      "Neither declarations nor expressions are ever hoisted",
    ],
    answer:
      "No — function hoisting ONLY works with function DECLARATIONS, NOT function expressions; the example with `const square = function...` throws `ReferenceError: Cannot access 'square' before initialization`",
    answerIndex: 1,
    explanation:
      "Since `const square = function(n) {...}` is a `const` declaration with a function expression as its initializer, it follows `const`'s temporal-dead-zone rules, not full function-declaration hoisting.",
  },
  {
    id: "js-115",
    question:
      "In `const foo = function bar() { ... };`, by what names can the function refer to and call ITSELF from within its own body?",
    options: [
      "ONLY as `foo`",
      "Either as `bar` (its own expression name) OR as `foo` (the outer variable it's assigned to) — both work for self-reference/recursion",
      "ONLY as `bar`",
      "Neither name works; you must use `arguments.callee`",
    ],
    answer:
      "Either as `bar` (its own expression name) OR as `foo` (the outer variable it's assigned to) — both work for self-reference/recursion",
    answerIndex: 1,
    explanation:
      "The named function expression's internal name (`bar`) is scoped WITHIN the function itself for self-reference, while `foo` (the outer binding) is also available since it's in the enclosing scope.",
  },
  {
    id: "js-116",
    question:
      "What TWO things does a recursive function share in common with a loop, per the analogy MDN draws?",
    options: [
      "Both execute the SAME CODE MULTIPLE TIMES, and both require a CONDITION (to avoid an infinite loop or infinite recursion)",
      "Both always run exactly once",
      "Both require declaring variables with `var`",
      "Both are always faster than the other approach",
    ],
    answer:
      "Both execute the SAME CODE MULTIPLE TIMES, and both require a CONDITION (to avoid an infinite loop or infinite recursion)",
    answerIndex: 0,
    explanation:
      "This is the core analogy: recursion and iteration both repeat execution and both need a termination condition to avoid running forever.",
  },
  {
    id: "js-117",
    question:
      "Why does MDN say recursion is EASIER than a simple loop for some algorithms, using the example of `walkTree(node)` traversing a tree structure like the DOM?",
    options: [
      "Because some algorithms 'CANNOT be simple ITERATIVE loops' — each recursive call in tree traversal can itself trigger MULTIPLE further recursive calls (one per child node), which a single simple loop can't express as naturally",
      "Because recursion is always faster than loops in JavaScript",
      "Because tree structures can't be represented as arrays",
      "Because loops can't call functions at all",
    ],
    answer:
      "Because some algorithms 'CANNOT be simple ITERATIVE loops' — each recursive call in tree traversal can itself trigger MULTIPLE further recursive calls (one per child node), which a single simple loop can't express as naturally",
    answerIndex: 0,
    explanation:
      "Branching structures like trees fit naturally with recursion, where each node's traversal spawns further recursive calls for each child — a pattern that doesn't map cleanly onto a single linear loop.",
  },
  {
    id: "js-118",
    question:
      "In `function foo(i) { if (i < 0) return; console.log(\\`begin: ${i}\\`); foo(i - 1); console.log(\\`end: ${i}\\`); } foo(3);`, what underlying mechanism does the interleaved 'begin'/'end' logging order (3,2,1,0 then 0,1,2,3) demonstrate?",
    options: [
      "That recursion itself uses a STACK (the function/call stack) — each recursive call's remaining code (the 'end' log) waits, stacked up, until the deeper recursive calls finish, then unwinds in reverse order",
      "That recursion always executes out of order randomly",
      "That `console.log` batches its output at the end of the program",
      "That JavaScript doesn't actually support recursion natively",
    ],
    answer:
      "That recursion itself uses a STACK (the function/call stack) — each recursive call's remaining code (the 'end' log) waits, stacked up, until the deeper recursive calls finish, then unwinds in reverse order",
    answerIndex: 0,
    explanation:
      "This demonstrates the LIFO (last-in-first-out) nature of the call stack: the 'begin' logs happen going deeper into recursion, and the 'end' logs happen unwinding back out, in reverse call order.",
  },
  {
    id: "js-119",
    question:
      "What are the TWO unique benefits of the IIFE (Immediately Invoked Function Expression) pattern, per MDN, beyond just running the function body once?",
    options: [
      "1) It creates an EXTRA SCOPE of variables, confining them to where they're useful; 2) it's now an EXPRESSION (not a sequence of statements), allowing complex computation logic when initializing variables",
      "1) It runs asynchronously; 2) it automatically catches errors",
      "1) It's faster than normal function calls; 2) it prevents all mutations",
      "1) It hoists all its internal variables; 2) it disables strict mode",
    ],
    answer:
      "1) It creates an EXTRA SCOPE of variables, confining them to where they're useful; 2) it's now an EXPRESSION (not a sequence of statements), allowing complex computation logic when initializing variables",
    answerIndex: 0,
    explanation:
      "These are the two specific advantages MDN lists over 'just writing the function body' directly — variable containment, and the fact that the whole IIFE evaluates to a usable value.",
  },
  {
    id: "js-120",
    question:
      "Can a function defined INSIDE another function access variables from its PARENT function's scope? Can the PARENT access variables defined INSIDE the inner function?",
    options: [
      "Yes to the first (inner can access outer/parent variables); NO to the second — the parent (and any outer scope) does NOT have access to variables/functions defined INSIDE the inner function, providing a kind of encapsulation",
      "Both directions work freely, with no restriction",
      "Neither direction works; functions are fully isolated from each other",
      "Only the parent can access the inner function's variables, not vice versa",
    ],
    answer:
      "Yes to the first (inner can access outer/parent variables); NO to the second — the parent (and any outer scope) does NOT have access to variables/functions defined INSIDE the inner function, providing a kind of encapsulation",
    answerIndex: 0,
    explanation:
      "This one-directional visibility (inner-to-outer, but not outer-to-inner) is the basis for using nested functions/closures as a form of encapsulation.",
  },
  {
    id: "js-121",
    question: "What is a 'closure', per MDN's definition?",
    options: [
      "Any piece of source code (most commonly a function) that refers to some variables, and 'REMEMBERS' those variables even when the scope in which they were declared has EXITED",
      "A synonym for a block statement",
      "A special kind of loop that never terminates",
      "A function that has no parameters",
    ],
    answer:
      "Any piece of source code (most commonly a function) that refers to some variables, and 'REMEMBERS' those variables even when the scope in which they were declared has EXITED",
    answerIndex: 0,
    explanation:
      "This captures the essence of closures: a function retains access to variables from its defining scope, even after that scope has technically finished executing.",
  },
  {
    id: "js-122",
    question:
      "According to MDN, is it TRUE that ALL functions in JavaScript technically form closures?",
    options: [
      "No, only nested functions form closures",
      "Yes — 'technically speaking, ALL functions in JavaScript form closures — some just don't capture anything', and closures don't even have to be functions at all",
      "No, only functions explicitly marked as closures form them",
      "Only arrow functions form closures, not regular functions",
    ],
    answer:
      "Yes — 'technically speaking, ALL functions in JavaScript form closures — some just don't capture anything', and closures don't even have to be functions at all",
    answerIndex: 1,
    explanation:
      "MDN clarifies that closures are pervasive in JavaScript's execution model, not a special opt-in feature — every function forms one, even if it doesn't reference any outer variables.",
  },
  {
    id: "js-123",
    question:
      "What are the THREE 'key ingredients' MDN lists for a USEFUL closure?",
    options: [
      "1) A parent scope defining variables/functions with a clear (finite) LIFETIME; 2) an INNER scope defined within it that references the parent's variables/functions; 3) the inner scope SURVIVING beyond the parent scope's lifetime (e.g. saved to an outer variable or returned)",
      "1) A `var` declaration; 2) a `for` loop; 3) a `return` statement",
      "1) An object; 2) a class; 3) a constructor",
      "1) Strict mode; 2) an IIFE; 3) a `try...catch` block",
    ],
    answer:
      "1) A parent scope defining variables/functions with a clear (finite) LIFETIME; 2) an INNER scope defined within it that references the parent's variables/functions; 3) the inner scope SURVIVING beyond the parent scope's lifetime (e.g. saved to an outer variable or returned)",
    answerIndex: 0,
    explanation:
      "These three conditions together are what make a closure practically meaningful — the parent scope must finish, an inner piece must reference its variables, and that inner piece must persist beyond the parent's execution.",
  },
  {
    id: "js-124",
    question:
      'In `const pet = function (name) { const getName = function () { return name; }; return getName; }; const myPet = pet("Vivie"); console.log(myPet());`, why does `myPet()` still return `"Vivie"` even though `pet("Vivie")` has already finished running?',
    options: [
      "Because `getName` (returned from `pet` and stored in `myPet`) is a CLOSURE that captured the `name` variable from `pet`'s scope — it retains access to `name` even after `pet`'s execution has completed",
      "Because `name` becomes a global variable automatically",
      "Because `getName` re-declares its own copy of `name` internally",
      "This code actually throws an error since `pet` has already returned",
    ],
    answer:
      "Because `getName` (returned from `pet` and stored in `myPet`) is a CLOSURE that captured the `name` variable from `pet`'s scope — it retains access to `name` even after `pet`'s execution has completed",
    answerIndex: 0,
    explanation:
      "This is the canonical closure example: the returned inner function keeps 'remembering' the outer function's variable, satisfying the three key ingredients (finite parent lifetime, inner reference, surviving via return).",
  },
  {
    id: "js-125",
    question:
      "In the `createPet` example (returning an object with `setName`, `getName`, `getSex`, `setSex` methods that share access to `name`/`sex`), what does this demonstrate as a use of closures?",
    options: [
      "That closures can act as PRIVATE/ENCAPSULATED data stores — `name` and `sex` are only accessible/modifiable through the returned methods, with NO OTHER WAY to access the inner variables directly from outside",
      "That closures can only ever return a single value, never multiple methods",
      "That objects can't use closures, only standalone functions can",
      "That `createPet` must always be called with `new`",
    ],
    answer:
      "That closures can act as PRIVATE/ENCAPSULATED data stores — `name` and `sex` are only accessible/modifiable through the returned methods, with NO OTHER WAY to access the inner variables directly from outside",
    answerIndex: 0,
    explanation:
      "This demonstrates a common practical closure pattern for emulating private state in JavaScript before native private class fields existed — the returned object's methods act as the only interface to the enclosed variables.",
  },
  {
    id: "js-126",
    question:
      'In the `getCode` IIFE example (`const getCode = (function () { const apiCode = "..."; return function () { return apiCode; }; })();`), how is `apiCode` protected from being read/modified from outside?',
    options: [
      "It's marked `private` explicitly",
      "Since `apiCode` only exists within the IIFE's scope, and only the RETURNED inner function (assigned to `getCode`) has access to it via closure — there's NO other way to read `apiCode`'s value except by calling `getCode()`",
      "It's frozen with `Object.freeze()`",
      "It's stored using a native private class field",
    ],
    answer:
      "Since `apiCode` only exists within the IIFE's scope, and only the RETURNED inner function (assigned to `getCode`) has access to it via closure — there's NO other way to read `apiCode`'s value except by calling `getCode()`",
    answerIndex: 1,
    explanation:
      "This combines the IIFE pattern with closures: the IIFE creates a private, isolated scope for `apiCode`, and only the closure captured in the returned function can access it.",
  },
  {
    id: "js-127",
    question:
      "In the triple-nested example `function A(x) { function B(y) { function C(z) { console.log(x + y + z); } C(3); } B(2); } A(1);` — logging `6` — what does this demonstrate about 'scope chaining'?",
    options: [
      "That C can access BOTH its own parent B's variables AND (through B's own closure over A) A's variables too — closures RECURSIVELY contain the scope of the functions containing them",
      "That C can only access its immediate parent B, never A",
      "That A can access C's variables directly",
      "That this pattern only works with exactly two levels of nesting, never three",
    ],
    answer:
      "That C can access BOTH its own parent B's variables AND (through B's own closure over A) A's variables too — closures RECURSIVELY contain the scope of the functions containing them",
    answerIndex: 0,
    explanation:
      "Since C's closure includes B, and B's closure includes A, C transitively 'chains' access to A's scope as well — this recursive containment is called scope chaining.",
  },
  {
    id: "js-128",
    question:
      "In the same triple-nested example, can function `A` access anything defined inside `B` or `C`?",
    options: [
      "Yes, `A` can freely access all of `B`'s and `C`'s local variables",
      "No — the REVERSE is NOT true: `A` cannot access `C` (or `B`), because `A` cannot access any argument/variable of `B`, of which `C` is itself effectively a variable — `C` remains private to only `B`",
      "Only `A` can access `C`, but not `B`",
      "`A`, `B`, and `C` all share exactly the same single scope",
    ],
    answer:
      "No — the REVERSE is NOT true: `A` cannot access `C` (or `B`), because `A` cannot access any argument/variable of `B`, of which `C` is itself effectively a variable — `C` remains private to only `B`",
    answerIndex: 1,
    explanation:
      "Scope access is strictly INWARD-to-OUTWARD (inner functions see outer variables), never the reverse — this asymmetry is fundamental to how closures provide encapsulation.",
  },
  {
    id: "js-129",
    question:
      "Given `function outside() { const x = 5; function inside(x) { return x * 2; } return inside; } console.log(outside()(10));`, why does this log `20` rather than `10`?",
    options: [
      "Because there's a NAME CONFLICT between `inside`'s parameter `x` and `outside`'s variable `x` — MORE NESTED scopes take PRECEDENCE, so `inside`'s own parameter `x` (which is `10`) wins over `outside`'s `x` (which is `5`)",
      "Because `outside`'s `x` always wins in a name conflict",
      "Because this code actually causes a `SyntaxError` due to the duplicate name",
      "Because `return x * 2` refers to the global scope's `x`",
    ],
    answer:
      "Because there's a NAME CONFLICT between `inside`'s parameter `x` and `outside`'s variable `x` — MORE NESTED scopes take PRECEDENCE, so `inside`'s own parameter `x` (which is `10`) wins over `outside`'s `x` (which is `5`)",
    answerIndex: 0,
    explanation:
      "The scope chain resolves name conflicts by preferring the INNERMOST matching declaration — here `inside`'s own parameter `x` shadows `outside`'s `const x = 5;`.",
  },
  {
    id: "js-130",
    question:
      "What is the `arguments` object within a function, and how do you access an individual argument by position?",
    options: [
      "An ARRAY-LIKE object maintaining all arguments passed to the function; individual arguments are accessed via `arguments[i]`, where `i` is the ordinal index STARTING AT 0",
      "A true `Array` instance with full array method support",
      "A global object shared across all function calls",
      "Only available inside arrow functions",
    ],
    answer:
      "An ARRAY-LIKE object maintaining all arguments passed to the function; individual arguments are accessed via `arguments[i]`, where `i` is the ordinal index STARTING AT 0",
    answerIndex: 0,
    explanation:
      "`arguments[0]` is the first passed argument, `arguments[1]` the second, and so on, with `arguments.length` giving the total count.",
  },
  {
    id: "js-131",
    question:
      "What is the practical benefit of using `arguments` in a function like `myConcat`, which only formally declares ONE parameter (`separator`)?",
    options: [
      "It lets you call the function with MORE arguments than formally declared, useful when you don't know in ADVANCE how many arguments will be passed — `arguments.length` and indexed access let you process them all",
      "It restricts the function to accepting exactly the declared number of parameters",
      "It automatically converts all extra arguments to strings",
      "It only works if the function has zero declared parameters",
    ],
    answer:
      "It lets you call the function with MORE arguments than formally declared, useful when you don't know in ADVANCE how many arguments will be passed — `arguments.length` and indexed access let you process them all",
    answerIndex: 0,
    explanation:
      "`myConcat(separator)` can still be called with any number of additional string arguments, all accessible through the `arguments` object beyond the formally named `separator` parameter.",
  },
  {
    id: "js-132",
    question:
      "In what specific ways is the `arguments` object 'array-like' but NOT an actual `Array`?",
    options: [
      "It has a NUMBERED INDEX and a `length` PROPERTY (like an array), but it does NOT possess ALL of the array-manipulation methods (like `.map()`, `.filter()`, etc.)",
      "It has array methods but no `length` property",
      "It's completely identical to a real `Array` with no differences",
      "It has no indexing capability at all, only a `length` property",
    ],
    answer:
      "It has a NUMBERED INDEX and a `length` PROPERTY (like an array), but it does NOT possess ALL of the array-manipulation methods (like `.map()`, `.filter()`, etc.)",
    answerIndex: 0,
    explanation:
      "This is the key caveat MDN gives: `arguments` mimics some array characteristics (indexing, `.length`) but lacks the full `Array.prototype` method set, unless explicitly converted to a real array.",
  },
  {
    id: "js-133",
    question:
      "What do parameters default to if NO value is provided for them and NO default is specified, e.g. calling `multiply(5)` for `function multiply(a, b) {...}`?",
    options: [
      "`0`",
      "`undefined`",
      "`null`",
      "It throws a `TypeError` for missing arguments",
    ],
    answer: "`undefined`",
    answerIndex: 1,
    explanation:
      "JavaScript doesn't enforce argument counts — unpassed parameters simply default to `undefined` unless a default parameter value is specified.",
  },
  {
    id: "js-134",
    question:
      'How does the DEFAULT PARAMETER syntax `function multiply(a, b = 1) { return a * b; }` improve on the older manual pattern `b = typeof b !== "undefined" ? b : 1;`?',
    options: [
      "It eliminates the need for a MANUAL CHECK in the function BODY — the default value is specified directly in the function's PARAMETER LIST (the 'head')",
      "It changes the function's return type",
      "It makes the parameter required instead of optional",
      "It only works with numeric default values",
    ],
    answer:
      "It eliminates the need for a MANUAL CHECK in the function BODY — the default value is specified directly in the function's PARAMETER LIST (the 'head')",
    answerIndex: 0,
    explanation:
      "Default parameters replace verbose manual `undefined`-checking logic with concise, declarative syntax right in the parameter list.",
  },
  {
    id: "js-135",
    question:
      "What does the REST PARAMETER syntax do, e.g. `function multiply(multiplier, ...theArgs) {...}`?",
    options: [
      "It represents an INDEFINITE NUMBER of arguments as a real ARRAY (`theArgs`), collecting all arguments FROM that position ONWARD",
      "It limits the function to accepting exactly one argument",
      "It converts all arguments into a single concatenated string",
      "It only works as the FIRST parameter, never after other named parameters",
    ],
    answer:
      "It represents an INDEFINITE NUMBER of arguments as a real ARRAY (`theArgs`), collecting all arguments FROM that position ONWARD",
    answerIndex: 0,
    explanation:
      "Unlike the `arguments` object, rest parameters produce a genuine `Array` with full array method support, collecting any remaining arguments after the named parameters.",
  },
  {
    id: "js-136",
    question:
      "What FOUR things does an arrow function NOT have its own binding for, compared to regular `function` expressions?",
    options: [
      "`this`, `arguments`, `super`, and `new.target`",
      "`return`, `typeof`, `instanceof`, and `void`",
      "`var`, `let`, `const`, and `function`",
      "Parameters, a body, a name, and a return type",
    ],
    answer: "`this`, `arguments`, `super`, and `new.target`",
    answerIndex: 0,
    explanation:
      "Arrow functions are explicitly described as NOT having their own `this`, `arguments`, `super`, or `new.target` — they inherit these from the enclosing lexical context.",
  },
  {
    id: "js-137",
    question:
      "Are arrow functions ever NAMED, e.g. as `function foo() {}` can be?",
    options: [
      "Yes, arrow functions can be given explicit names just like function declarations",
      "No — arrow functions are ALWAYS ANONYMOUS (though they can still be assigned to a named variable, which gives them an inferred name for debugging)",
      "Only arrow functions with a block body can be named",
      "Arrow functions are named automatically based on their first parameter",
    ],
    answer:
      "No — arrow functions are ALWAYS ANONYMOUS (though they can still be assigned to a named variable, which gives them an inferred name for debugging)",
    answerIndex: 1,
    explanation:
      "MDN explicitly states 'Arrow functions are always anonymous' — there's no arrow-function equivalent of `function bar() {}`'s named-declaration syntax.",
  },
  {
    id: "js-138",
    question:
      "What are the TWO factors MDN says influenced the introduction of arrow functions?",
    options: [
      "SHORTER functions (more concise syntax), and NON-BINDING of `this` (inheriting `this` from the enclosing context instead of defining a new one)",
      "Faster execution speed and smaller bundle size",
      "Better error messages and improved debugging",
      "Support for async/await and generators",
    ],
    answer:
      "SHORTER functions (more concise syntax), and NON-BINDING of `this` (inheriting `this` from the enclosing context instead of defining a new one)",
    answerIndex: 0,
    explanation:
      "These are the two explicitly named motivations: conciseness (`a.map((s) => s.length)` vs. a full `function` expression) and predictable lexical `this` behavior.",
  },
  {
    id: "js-139",
    question:
      "In the `Person` constructor example using a REGULAR function inside `setInterval(function growUp() { this.age++; }, 1000);`, why does this NOT correctly increment the person's age (in non-strict mode)?",
    options: [
      "Because the `growUp` callback function DEFINES ITS OWN `this`, which — when called this way (as a plain callback, not as a method on the `Person` instance) — refers to the GLOBAL OBJECT, not the `Person` instance created by `new Person()`",
      "Because `setInterval` doesn't support callbacks with `this`",
      "Because `this.age` is undefined inside any function",
      "Because `growUp` needs to be an arrow function to have `this` defined at all",
    ],
    answer:
      "Because the `growUp` callback function DEFINES ITS OWN `this`, which — when called this way (as a plain callback, not as a method on the `Person` instance) — refers to the GLOBAL OBJECT, not the `Person` instance created by `new Person()`",
    answerIndex: 0,
    explanation:
      "This is the classic 'lost `this`' problem with regular functions used as callbacks: each new function call determines its own `this` based on HOW it's invoked, which for a bare callback passed to `setInterval` ends up being the global object (in non-strict mode).",
  },
  {
    id: "js-140",
    question:
      "What was the ES3/ES5-era workaround for the `this`-binding problem, using a variable like `self` or `that`?",
    options: [
      "Assigning `this` (from the OUTER, correctly-bound scope) to a variable like `const self = this;`, and then having the inner callback function reference `self` instead of `this` — since `self` is just a normal captured variable via closure, it retains the correct value",
      "Using `Object.freeze(this)` before the callback",
      "Declaring the callback with `const` instead of `function`",
      "There was no workaround before arrow functions existed",
    ],
    answer:
      "Assigning `this` (from the OUTER, correctly-bound scope) to a variable like `const self = this;`, and then having the inner callback function reference `self` instead of `this` — since `self` is just a normal captured variable via closure, it retains the correct value",
    answerIndex: 0,
    explanation:
      "By capturing the outer, correct `this` in a regular closure-captured variable, the inner function could reliably reference the intended object without depending on how the inner function itself was invoked.",
  },
  {
    id: "js-141",
    question:
      "How do ARROW FUNCTIONS solve the `this`-binding problem WITHOUT needing a `self`/`that` workaround, per the fixed `Person` example using `setInterval(() => { this.age++; }, 1000);`?",
    options: [
      "Because an arrow function does NOT have its own `this` — the `this` VALUE of the ENCLOSING execution context is used instead, so `this` inside the arrow function automatically refers to the same `this` as the surrounding `Person()` constructor call",
      "Because arrow functions automatically bind to the global object, which happens to work here",
      "Because arrow functions can't be used as callbacks at all, avoiding the problem entirely",
      "Because arrow functions always have `this` set to `undefined`, which is coerced correctly",
    ],
    answer:
      "Because an arrow function does NOT have its own `this` — the `this` VALUE of the ENCLOSING execution context is used instead, so `this` inside the arrow function automatically refers to the same `this` as the surrounding `Person()` constructor call",
    answerIndex: 0,
    explanation:
      "This is the core benefit of arrow functions for this use case: since they don't redefine `this`, the value naturally and correctly reflects the LEXICAL (surrounding) scope's `this`, matching the `Person` instance as intended.",
  },
  {
    id: "js-142",
    question:
      "What are the two types of expressions MDN describes, based on `x = 7` versus `3 + 4`?",
    options: [
      "Expressions with SIDE EFFECTS (like assignment, `x = 7`) and expressions that PURELY EVALUATE (like `3 + 4`, producing a value with no side effect)",
      "Synchronous expressions and asynchronous expressions",
      "Numeric expressions and string expressions",
      "Declared expressions and undeclared expressions",
    ],
    answer:
      "Expressions with SIDE EFFECTS (like assignment, `x = 7`) and expressions that PURELY EVALUATE (like `3 + 4`, producing a value with no side effect)",
    answerIndex: 0,
    explanation:
      "Both kinds resolve to a value, but only the first kind (like assignment) also produces an observable side effect beyond just the resulting value.",
  },
  {
    id: "js-143",
    question:
      "Why does MDN say that writing a bare expression like `3 + 4;` (not part of a bigger construct like `const z = 3 + 4;`) is 'usually a programmer mistake'?",
    options: [
      "Because it causes a `SyntaxError`",
      "Because its RESULT will be IMMEDIATELY DISCARDED — since the evaluation produces no side effects and nothing captures the value, the statement accomplishes nothing useful",
      "Because addition can never be used as a standalone statement in JavaScript",
      "Because it always evaluates to `NaN` when unused",
    ],
    answer:
      "Because its RESULT will be IMMEDIATELY DISCARDED — since the evaluation produces no side effects and nothing captures the value, the statement accomplishes nothing useful",
    answerIndex: 1,
    explanation:
      "A pure evaluation expression with no side effects and no captured result is functionally a no-op, hence the likely-mistake framing.",
  },
  {
    id: "js-144",
    question:
      "Given `const x = 1 + 2 * 3;` and `const y = 2 * 3 + 1;`, why do BOTH result in `7`, despite the different operand orderings?",
    options: [
      "Because `*` has PRECEDENCE over `+`, so the `*`-joined sub-expression is ALWAYS evaluated first, regardless of its position in the overall expression",
      "Because JavaScript always evaluates expressions strictly left-to-right ignoring operator type",
      "Because `+` and `*` have identical precedence and are evaluated in declaration order",
      "This is a coincidence specific to these particular numbers",
    ],
    answer:
      "Because `*` has PRECEDENCE over `+`, so the `*`-joined sub-expression is ALWAYS evaluated first, regardless of its position in the overall expression",
    answerIndex: 0,
    explanation:
      "Operator precedence determines evaluation order independent of the operators' left-to-right textual position — multiplication binds tighter than addition in both expressions.",
  },
  {
    id: "js-145",
    question:
      "How can you OVERRIDE the default operator precedence in an expression?",
    options: [
      "By using PARENTHESES, which create a 'grouped expression' — a basic expression that gets evaluated as a unit before being combined with the rest",
      "By adding extra whitespace around the operators",
      "By reordering the operands alphabetically",
      "Precedence can never be overridden in JavaScript",
    ],
    answer:
      "By using PARENTHESES, which create a 'grouped expression' — a basic expression that gets evaluated as a unit before being combined with the rest",
    answerIndex: 0,
    explanation:
      "Parentheses force a sub-expression to be evaluated first, regardless of what its precedence would otherwise dictate.",
  },
  {
    id: "js-146",
    question:
      "What distinguishes a BINARY operator from a UNARY operator, and are all of JavaScript's binary operators 'infix'?",
    options: [
      "A binary operator requires TWO operands (one before, one after); a unary operator requires ONE operand (before or after) — and YES, ALL binary operators in JavaScript are infix (placed BETWEEN the two operands)",
      "A binary operator requires one operand; a unary operator requires two",
      "Binary operators are always prefix, and unary operators are always infix",
      "There's no meaningful distinction between binary and unary operators in JavaScript",
    ],
    answer:
      "A binary operator requires TWO operands (one before, one after); a unary operator requires ONE operand (before or after) — and YES, ALL binary operators in JavaScript are infix (placed BETWEEN the two operands)",
    answerIndex: 0,
    explanation:
      "This is explicitly stated: 'All binary operators in JavaScript are infix,' meaning e.g. `3 + 4` places `+` between its two operands.",
  },
  {
    id: "js-147",
    question:
      "What are the ONLY postfix unary operators in JavaScript, per this page?",
    options: [
      "`++` and `--` (as in `x++` or `x--`) — all OTHER unary operators (like `!`, `typeof`) are PREFIX",
      "`!` and `typeof`",
      "`void` and `delete`",
      "There are no postfix operators in JavaScript",
    ],
    answer:
      "`++` and `--` (as in `x++` or `x--`) — all OTHER unary operators (like `!`, `typeof`) are PREFIX",
    answerIndex: 0,
    explanation:
      "Increment/decrement are unique in supporting both prefix (`++x`) and postfix (`x++`) forms, while every other unary operator in JS is prefix-only.",
  },
  {
    id: "js-148",
    question:
      "Given `const obj = {}; obj.x = 3;`, why does this successfully assign a property, but `const val = 0; val.x = 3;` does NOT (silently)?",
    options: [
      "If an expression evaluates to an OBJECT, assignments to its properties WORK; if it does NOT evaluate to an object (like the primitive `0`), assignments to its properties simply DO NOT ASSIGN (and would THROW in strict mode)",
      "Because `const` variables can never have properties assigned to them",
      "Because `val` was never initialized",
      "Because numbers can only have numeric property names",
    ],
    answer:
      "If an expression evaluates to an OBJECT, assignments to its properties WORK; if it does NOT evaluate to an object (like the primitive `0`), assignments to its properties simply DO NOT ASSIGN (and would THROW in strict mode)",
    answerIndex: 0,
    explanation:
      "Primitives can't hold their own properties, so `val.x = 3;` silently fails in non-strict mode (and `val.x` remains `undefined`), while in strict mode this actually throws.",
  },
  {
    id: "js-149",
    question:
      'What does the DESTRUCTURING syntax let you do, e.g. `const [one, two, three] = foo;` for `foo = ["one", "two", "three"]`?',
    options: [
      "Extract MULTIPLE values from an array or object into DISTINCT variables using a SINGLE statement, using syntax that mirrors array/object literal construction",
      "Merge two arrays into one",
      "Convert an array into an object",
      "Delete elements from an array",
    ],
    answer:
      "Extract MULTIPLE values from an array or object into DISTINCT variables using a SINGLE statement, using syntax that mirrors array/object literal construction",
    answerIndex: 0,
    explanation:
      "This replaces the need for multiple individual `foo[0]`, `foo[1]`, `foo[2]` extraction statements with one destructuring assignment.",
  },
  {
    id: "js-150",
    question:
      "Do assignment expressions like `x = f()` themselves EVALUATE to a result value, even though that value is often unused?",
    options: [
      "No, assignment expressions never produce a usable value",
      "Yes — like other expressions, assignment expressions DO evaluate into a result value (typically the assigned value), which CAN then be used by another expression, even though it's usually discarded",
      "Only compound assignment operators (like `+=`) produce a result value",
      "Only when the assignment happens inside a `console.log()` call",
    ],
    answer:
      "Yes — like other expressions, assignment expressions DO evaluate into a result value (typically the assigned value), which CAN then be used by another expression, even though it's usually discarded",
    answerIndex: 1,
    explanation:
      "This is why patterns like `const y = (x = f());` work — the inner assignment `x = f()` evaluates to a value that the outer `const y = ...` can capture.",
  },
  {
    id: "js-151",
    question:
      "For assignment chaining like `x = f()`, what does the expression EVALUATE TO — matching the 'Meaning' column of the compound-assignment table?",
    options: [
      "It evaluates to whatever `f()`'s result is (i.e., the value that was just assigned)",
      "It always evaluates to `undefined`",
      "It evaluates to the PREVIOUS value of `x`, before the assignment",
      "It evaluates to a boolean indicating success",
    ],
    answer:
      "It evaluates to whatever `f()`'s result is (i.e., the value that was just assigned)",
    answerIndex: 0,
    explanation:
      "For `x = f()`, the resulting value of the whole expression matches the assigned value; similarly, `x += f()` evaluates to `x + f()`, `x **= f()` evaluates to `x ** f()`, and so on.",
  },
  {
    id: "js-152",
    question:
      "For LOGICAL assignment operators (`x &&= f()`, `x ||= f()`, `x ??= f()`), what does the expression evaluate to?",
    options: [
      "The return value is that of the LOGICAL OPERATION WITHOUT the assignment — i.e., `x && f()`, `x || f()`, and `x ?? f()`, respectively",
      "Always `true` or `false`",
      "Always the value of `x` before the operation",
      "Always `undefined`, since these are special-cased differently from other compound operators",
    ],
    answer:
      "The return value is that of the LOGICAL OPERATION WITHOUT the assignment — i.e., `x && f()`, `x || f()`, and `x ?? f()`, respectively",
    answerIndex: 0,
    explanation:
      "This distinguishes logical assignment operators from ordinary compound assignments: their result mirrors the underlying logical operation's short-circuit result, not necessarily the new value of `x`.",
  },
  {
    id: "js-153",
    question:
      "When chaining assignment expressions WITHOUT parentheses (e.g. `y = x = f()`), are they GROUPED right-to-left or left-to-right, and are they EVALUATED right-to-left or left-to-right?",
    options: [
      "They are GROUPED right-to-left (right-associative), but they are EVALUATED left to right",
      "They are both grouped and evaluated right-to-left",
      "They are both grouped and evaluated left-to-right",
      "They are grouped left-to-right, but evaluated right-to-left",
    ],
    answer:
      "They are GROUPED right-to-left (right-associative), but they are EVALUATED left to right",
    answerIndex: 0,
    explanation:
      "This distinction between grouping (associativity) and actual evaluation order is important — `y = x = f()` groups as `y = (x = f())`, but the LEFT-hand references (`y`, then `x`) are resolved before the function call executes.",
  },
  {
    id: "js-154",
    question:
      "For all assignment operators OTHER than plain `=` (e.g. `+=`, `**=`), are the resulting values based on the operands' values BEFORE or AFTER the operation?",
    options: [
      "BEFORE the operation — the resulting values are always based on the OPERANDS' VALUES BEFORE the operation is applied",
      "AFTER the operation",
      "It varies randomly depending on the specific operator",
      "This doesn't apply to compound assignment operators at all",
    ],
    answer:
      "BEFORE the operation — the resulting values are always based on the OPERANDS' VALUES BEFORE the operation is applied",
    answerIndex: 0,
    explanation:
      "This is an explicit rule MDN states, important for understanding exactly how compound assignments compute their result relative to the pre-operation state.",
  },
  {
    id: "js-155",
    question:
      "In `y = x = f();` (assuming `f()` logs 'F!' and returns `2`), what is the exact final state, per MDN's step-by-step evaluation?",
    options: [
      "`x` and `y` are BOTH assigned `2`, and the console has printed 'F!' (only ONCE, since `f()` is only called once)",
      "`x` is `2` but `y` remains `undefined`",
      "`f()` is called twice, once for each variable",
      "This causes an infinite loop",
    ],
    answer:
      "`x` and `y` are BOTH assigned `2`, and the console has printed 'F!' (only ONCE, since `f()` is only called once)",
    answerIndex: 0,
    explanation:
      "Since `y = x = f()` is right-associative (`y = (x = f())`), `f()` is called exactly once, its result (`2`) is assigned to `x`, and that same result then propagates to `y`.",
  },
  {
    id: "js-156",
    question:
      "In `y = [f(), x = g()];` (where `f()` logs 'F!' returns `2`, and `g()` logs 'G!' returns `3`), what is `y`'s final value, and in what order do the console logs appear?",
    options: [
      "`y` becomes `[2, 3]`, and the console logs 'F!' THEN 'G!' — matching the strict left-to-right evaluation order of the array literal's elements",
      "`y` becomes `[3, 2]`, with 'G!' logged first",
      "`y` becomes `2`, discarding the second element entirely",
      "This throws an error since assignments can't appear inside array literals",
    ],
    answer:
      "`y` becomes `[2, 3]`, and the console logs 'F!' THEN 'G!' — matching the strict left-to-right evaluation order of the array literal's elements",
    answerIndex: 0,
    explanation:
      "Array literal elements are evaluated strictly left to right, so `f()` (and its log) happens before `x = g()` (and its log), producing `[2, 3]` and 'F!' then 'G!' in that order.",
  },
  {
    id: "js-157",
    question:
      "Why does `const z = y = x = f();` only actually DECLARE the variable `z`, leaving `y` and `x` as either errors (strict mode) or accidental globals (sloppy mode)?",
    options: [
      "Because ONLY the OUTERMOST/LEFTMOST variable in a `const`/`let`/`var` STATEMENT actually gets DECLARED by that statement — `y` and `x` inside the assignment chain are just plain assignment expressions, not new declarations",
      "Because `const` doesn't support any form of chaining whatsoever, causing a `SyntaxError`",
      "Because `y` and `x` are reserved keywords",
      "Because this pattern is fully valid and declares all three variables identically",
    ],
    answer:
      "Because ONLY the OUTERMOST/LEFTMOST variable in a `const`/`let`/`var` STATEMENT actually gets DECLARED by that statement — `y` and `x` inside the assignment chain are just plain assignment expressions, not new declarations",
    answerIndex: 0,
    explanation:
      "This is exactly why MDN discourages assignment chaining: it's easy to mistakenly believe `x`, `y`, and `z` are all being freshly declared, when only `z` actually is.",
  },
  {
    id: "js-158",
    question:
      "What is the KEY difference between `==` (loose equality) and `===` (strict equality)?",
    options: [
      "`==` attempts to CONVERT operands to a compatible type before comparing (type coercion); `===` does NOT attempt any type conversion — it requires both operands to be of the SAME TYPE to be considered equal",
      "`==` only works with numbers; `===` works with any type",
      "They are functionally identical, just different syntax preferences",
      "`===` performs type coercion, while `==` does not",
    ],
    answer:
      "`==` attempts to CONVERT operands to a compatible type before comparing (type coercion); `===` does NOT attempt any type conversion — it requires both operands to be of the SAME TYPE to be considered equal",
    answerIndex: 0,
    explanation:
      'This is the fundamental distinction: `"3" == 3` is `true` (coercion), but `"3" === 3` is `false` (different types, no coercion).',
  },
  {
    id: "js-159",
    question:
      "How are STRINGS compared with relational operators like `<` or `>` in JavaScript?",
    options: [
      "Based on standard LEXICOGRAPHICAL ORDERING, using UNICODE values",
      "Based on string length only",
      "Strings can never be compared with `<`/`>`; only `==`/`===` work on strings",
      "Alphabetically, ignoring case entirely",
    ],
    answer: "Based on standard LEXICOGRAPHICAL ORDERING, using UNICODE values",
    answerIndex: 0,
    explanation:
      "String comparisons follow dictionary-style (lexicographical) ordering derived from each character's Unicode code point value.",
  },
  {
    id: "js-160",
    question:
      "For the standard arithmetic operators (`+`, `-`, `*`, `/`), what does division by zero produce, e.g. `1 / 0`?",
    options: [
      "It throws a `RangeError`",
      "`Infinity` — the operators work as in most languages with floating point numbers, and division by zero specifically produces `Infinity`",
      "`NaN`",
      "`0`",
    ],
    answer:
      "`Infinity` — the operators work as in most languages with floating point numbers, and division by zero specifically produces `Infinity`",
    answerIndex: 1,
    explanation:
      "Unlike languages that throw a runtime error for division by zero, JavaScript's floating-point arithmetic yields `Infinity` (or `-Infinity`, or `NaN` for `0/0`).",
  },
  {
    id: "js-161",
    question:
      "For increment (`++`), what is the difference in RETURN VALUE between the prefix form (`++x`) and the postfix form (`x++`), given `x` is `3`?",
    options: [
      "`++x` sets `x` to `4` and RETURNS `4` (the value AFTER incrementing); `x++` RETURNS `3` (the value BEFORE incrementing) and only THEN sets `x` to `4`",
      "Both forms return the same value, `4`",
      "Both forms return the same value, `3`",
      "`++x` returns `3`, and `x++` returns `4`",
    ],
    answer:
      "`++x` sets `x` to `4` and RETURNS `4` (the value AFTER incrementing); `x++` RETURNS `3` (the value BEFORE incrementing) and only THEN sets `x` to `4`",
    answerIndex: 0,
    explanation:
      "This is the classic prefix-vs-postfix distinction: prefix returns the NEW value, postfix returns the OLD value (while still performing the increment as a side effect).",
  },
  {
    id: "js-162",
    question:
      "What does bitwise operators treat their operands AS, rather than as decimal/hexadecimal/octal numbers?",
    options: [
      "A set of 32 BITS (zeros and ones)",
      "A set of 64 bits",
      "An array of characters",
      "A floating-point representation directly",
    ],
    answer: "A set of 32 BITS (zeros and ones)",
    answerIndex: 0,
    explanation:
      "Bitwise operators convert their operands to 32-bit integer binary representations, perform the operation bit-by-bit, and return a standard JavaScript numerical value.",
  },
  {
    id: "js-163",
    question:
      "What happens to numbers with MORE than 32 bits when used with bitwise operators?",
    options: [
      "They cause a `RangeError`",
      "Their MOST SIGNIFICANT (leading) BITS are DISCARDED, effectively truncating the number down to 32 bits before the operation is performed",
      "They're automatically converted to BigInt",
      "The operation is skipped entirely and returns the original value unchanged",
    ],
    answer:
      "Their MOST SIGNIFICANT (leading) BITS are DISCARDED, effectively truncating the number down to 32 bits before the operation is performed",
    answerIndex: 1,
    explanation:
      "This is shown explicitly in the example converting a >32-bit binary representation down to exactly 32 bits by dropping the excess leading bits.",
  },
  {
    id: "js-164",
    question:
      "What does the Bitwise NOT operator (`~`) do, and what is the relationship between `~x` and `-x - 1`?",
    options: [
      "It INVERTS all the bits of its operand; `~x` evaluates to the SAME VALUE as `-x - 1` (due to two's-complement representation)",
      "It converts the number to its absolute value",
      "It has no defined behavior on numbers, only on booleans",
      "`~x` is always equal to `x - 1`",
    ],
    answer:
      "It INVERTS all the bits of its operand; `~x` evaluates to the SAME VALUE as `-x - 1` (due to two's-complement representation)",
    answerIndex: 0,
    explanation:
      "This is explicitly stated as a mathematical identity resulting from how two's-complement negative number representation works — e.g. `~15` is `-16`.",
  },
  {
    id: "js-165",
    question:
      "What is the difference between the SIGN-PROPAGATING right shift (`>>`) and the ZERO-FILL right shift (`>>>`)?",
    options: [
      "`>>` shifts in COPIES OF THE LEFTMOST (sign) BIT from the left, preserving the sign of negative numbers; `>>>` always shifts in ZERO bits from the left, regardless of sign — so for NEGATIVE numbers, the two produce DIFFERENT results",
      "They are functionally identical in every case",
      "`>>>` preserves sign, while `>>` does not",
      "`>>` only works on positive numbers; `>>>` only works on negative numbers",
    ],
    answer:
      "`>>` shifts in COPIES OF THE LEFTMOST (sign) BIT from the left, preserving the sign of negative numbers; `>>>` always shifts in ZERO bits from the left, regardless of sign — so for NEGATIVE numbers, the two produce DIFFERENT results",
    answerIndex: 0,
    explanation:
      "The example given shows `-9 >> 2` yields `-3` (sign preserved), while `>>>` would treat the same bit pattern as unsigned, producing a large positive number instead — for NON-negative numbers, both operators yield the same result.",
  },
  {
    id: "js-166",
    question:
      "What determines whether the bitwise shift operators return a `Number` or a `BigInt`?",
    options: [
      "It depends on the type of the RIGHT operand only",
      "SPECIFICALLY, if the type of the LEFT operand is `BigInt`, they return `BigInt`; OTHERWISE, they return `Number`",
      "They always return `Number`, regardless of operand types",
      "They always return `BigInt`, regardless of operand types",
    ],
    answer:
      "SPECIFICALLY, if the type of the LEFT operand is `BigInt`, they return `BigInt`; OTHERWISE, they return `Number`",
    answerIndex: 1,
    explanation:
      "This is explicitly called out: the LEFT operand's type (`BigInt` vs. regular number) determines the shift operator's result type.",
  },
  {
    id: "js-167",
    question:
      "Why does MDN say `&&`, `||`, and `??` are more accurately called 'value selection operators' rather than strictly 'logical' operators?",
    options: [
      "Because they actually RETURN THE VALUE of ONE OF THE SPECIFIED OPERANDS (not necessarily converted to a boolean), so when used with non-Boolean values, they may return a NON-BOOLEAN value",
      "Because they can only be used with numbers, not booleans",
      "Because they always return `true` or `false` regardless of operand types",
      "Because they're deprecated in favor of `Boolean()` conversion",
    ],
    answer:
      "Because they actually RETURN THE VALUE of ONE OF THE SPECIFIED OPERANDS (not necessarily converted to a boolean), so when used with non-Boolean values, they may return a NON-BOOLEAN value",
    answerIndex: 0,
    explanation:
      'E.g. `"Cat" && "Dog"` returns the STRING `"Dog"`, not a boolean — these operators select and return one of their actual operand values, not a coerced boolean.',
  },
  {
    id: "js-168",
    question:
      "What does the Logical AND (`&&`) operator return, per `expr1 && expr2`?",
    options: [
      "Returns `expr1` IF it can be converted to `false`; OTHERWISE returns `expr2`",
      "Always returns a strict boolean `true` or `false`",
      "Always returns `expr2` regardless of `expr1`'s value",
      "Returns `expr1` if it's truthy, `expr2` if it's falsy — the OPPOSITE of the actual rule",
    ],
    answer:
      "Returns `expr1` IF it can be converted to `false`; OTHERWISE returns `expr2`",
    answerIndex: 0,
    explanation:
      "This is the precise mechanic behind `&&`'s value-selection behavior — if `expr1` is falsy, IT is returned (short-circuiting); otherwise `expr2` is evaluated and returned.",
  },
  {
    id: "js-169",
    question:
      "What does the Nullish Coalescing operator (`??`) return, per `expr1 ?? expr2`, and how does its condition differ from `||`?",
    options: [
      'Returns `expr1` if it is NEITHER `null` NOR `undefined`; otherwise returns `expr2` — this differs from `||`, which triggers on ANY falsy value (like `0` or `""`), not just `null`/`undefined`',
      "It behaves identically to `||` in every case",
      "It only checks for `undefined`, never `null`",
      "It always returns `expr2`, ignoring `expr1` entirely",
    ],
    answer:
      'Returns `expr1` if it is NEITHER `null` NOR `undefined`; otherwise returns `expr2` — this differs from `||`, which triggers on ANY falsy value (like `0` or `""`), not just `null`/`undefined`',
    answerIndex: 0,
    explanation:
      'This is why `??` is recommended over `||` for setting defaults when legitimate falsy values (like `0` or `""`) should NOT trigger the fallback — e.g. `0 ?? 4` gives `0`, but `0 || 4` would give `4`.',
  },
  {
    id: "js-170",
    question:
      "What are the THREE short-circuit evaluation rules for logical expressions, per MDN?",
    options: [
      "`falsy && anything` short-circuits to the falsy value; `truthy || anything` short-circuits to the truthy value; `nonNullish ?? anything` short-circuits to the non-nullish value",
      "All logical operators always evaluate both operands regardless of value",
      "`truthy && anything` short-circuits to the truthy value; `falsy || anything` short-circuits to the falsy value",
      "Short-circuit evaluation only applies to `&&`, not `||` or `??`",
    ],
    answer:
      "`falsy && anything` short-circuits to the falsy value; `truthy || anything` short-circuits to the truthy value; `nonNullish ?? anything` short-circuits to the non-nullish value",
    answerIndex: 0,
    explanation:
      "These rules guarantee the correctness of skipping the second operand's evaluation — and importantly, the SKIPPED operand's side effects (if any) do NOT take effect.",
  },
  {
    id: "js-171",
    question:
      "Which unsigned bitwise operation is NOT defined for BigInt values, and why?",
    options: [
      "Unsigned right shift (`>>>`) — because a `BigInt` does NOT have a fixed width, so technically it has no 'highest bit' to define an unsigned interpretation",
      "Addition (`+`) is not defined for BigInt",
      "All bitwise operations are undefined for BigInt",
      "Multiplication (`*`) is not defined for BigInt",
    ],
    answer:
      "Unsigned right shift (`>>>`) — because a `BigInt` does NOT have a fixed width, so technically it has no 'highest bit' to define an unsigned interpretation",
    answerIndex: 0,
    explanation:
      "Since BigInt is arbitrary-precision (no fixed bit width), there's no well-defined notion of the 'sign bit' that unsigned right shift needs to ignore, so `>>>` throws a `TypeError` for BigInt operands.",
  },
  {
    id: "js-172",
    question:
      "Can you mix `BigInt` and regular `Number` values directly in arithmetic, e.g. `1n + 2`?",
    options: [
      "Yes, they're freely interchangeable",
      "No — this throws `TypeError: Cannot mix BigInt and other types`, because BigInt is NEITHER a subset NOR a superset of numbers, and implicit conversion on either side could lose precision",
      "Yes, but only for addition, not other operators",
      "Yes, but the BigInt is always silently converted to `0`",
    ],
    answer:
      "No — this throws `TypeError: Cannot mix BigInt and other types`, because BigInt is NEITHER a subset NOR a superset of numbers, and implicit conversion on either side could lose precision",
    answerIndex: 1,
    explanation:
      "You must EXPLICITLY convert one side (e.g. `Number(1n) + 2` or `1n + BigInt(2)`) to combine them, since JavaScript won't implicitly choose a conversion direction that might lose precision.",
  },
  {
    id: "js-173",
    question:
      "Can you COMPARE (not arithmetically combine) a BigInt with a regular Number, e.g. `1n > 2`?",
    options: [
      "No, comparisons between BigInt and Number always throw",
      "Yes — you CAN compare BigInts with numbers using relational/equality operators, e.g. `1n > 2` evaluates to `false`, and `3 > 2n` evaluates to `true`",
      "Only strict equality (`===`) works between BigInt and Number, not `>`/`<`",
      "Comparisons silently coerce the BigInt to `0`",
    ],
    answer:
      "Yes — you CAN compare BigInts with numbers using relational/equality operators, e.g. `1n > 2` evaluates to `false`, and `3 > 2n` evaluates to `true`",
    answerIndex: 1,
    explanation:
      "While arithmetic MIXING of BigInt and Number is disallowed, COMPARISON between the two types is explicitly supported.",
  },
  {
    id: "js-174",
    question:
      'What does the string concatenation operator `+` do, e.g. `"my " + "string"`, and can `+=` also be used for string concatenation?',
    options: [
      'It CONCATENATES two string values together, returning a new combined string; YES, `+=` can also be used as a shorthand for string concatenation, e.g. `myString += "bet";`',
      "It only works for numeric values; strings must use a separate `.concat()` method",
      "It converts both strings to numbers first",
      "`+=` cannot be used for string concatenation, only `+`",
    ],
    answer:
      'It CONCATENATES two string values together, returning a new combined string; YES, `+=` can also be used as a shorthand for string concatenation, e.g. `myString += "bet";`',
    answerIndex: 0,
    explanation:
      "String concatenation with `+` (and its shorthand `+=`) is one of the most common uses of the `+` operator alongside its numeric addition role.",
  },
  {
    id: "js-175",
    question:
      "What is unique about the CONDITIONAL (ternary) operator (`condition ? val1 : val2`) among JavaScript's operators?",
    options: [
      "It is the ONLY JavaScript operator that takes THREE operands",
      "It's the only operator that can't be nested",
      "It's the only operator that always returns a boolean",
      "It's the only operator that requires parentheses around each operand",
    ],
    answer: "It is the ONLY JavaScript operator that takes THREE operands",
    answerIndex: 0,
    explanation:
      "This is why it's called the 'ternary' operator — it's the sole operator in JavaScript with three operands (condition, true-value, false-value).",
  },
  {
    id: "js-176",
    question:
      "What does the COMMA operator (`,`) do, e.g. inside a `for` loop's `afterthought` clause (`i++, j--`), and where is it primarily recommended for use?",
    options: [
      "It EVALUATES BOTH of its operands and returns the value of the LAST one; it's PRIMARILY used inside a `for` loop to update multiple variables each iteration — using it elsewhere is 'regarded bad style'",
      "It's used to separate function arguments and has no standalone operator form",
      "It converts its operands into an array",
      "It's a synonym for the logical AND operator",
    ],
    answer:
      "It EVALUATES BOTH of its operands and returns the value of the LAST one; it's PRIMARILY used inside a `for` loop to update multiple variables each iteration — using it elsewhere is 'regarded bad style'",
    answerIndex: 0,
    explanation:
      "The comma operator lets `for (let i = 0, j = 9; i <= j; i++, j--)` update both `i` and `j` in the afterthought clause of a single `for` loop.",
  },
  {
    id: "js-177",
    question:
      "What does the `delete` operator return if it SUCCEEDS at removing a property, versus if the operation is NOT possible, e.g. `delete Math.PI;`?",
    options: [
      "It returns `true` if the operation is POSSIBLE (succeeds); it returns `false` if the operation is NOT possible — e.g. `delete Math.PI` returns `false` because non-configurable built-in properties can't be deleted",
      "It always returns `undefined` regardless of success",
      "It throws an error if the property can't be deleted",
      "It always returns `true`, even on failure",
    ],
    answer:
      "It returns `true` if the operation is POSSIBLE (succeeds); it returns `false` if the operation is NOT possible — e.g. `delete Math.PI` returns `false` because non-configurable built-in properties can't be deleted",
    answerIndex: 0,
    explanation:
      "This is why `delete myObj.h;` (a user-defined property) returns `true`, but `delete Math.PI;` (a non-configurable built-in) returns `false` without throwing.",
  },
  {
    id: "js-178",
    question:
      "What does the handbook say about DELETING ARRAY ELEMENTS with `delete`, e.g. `delete arr[1];`, in terms of the array's `length` and re-indexing?",
    options: [
      "Deleting an array element with `delete` is 'regarded as a bad practice' — the array's LENGTH is NOT affected, and OTHER elements are NOT re-indexed (it just leaves an empty slot); using array methods like `splice` is recommended instead for actual manipulation",
      "Deleting an array element automatically shortens the array's `length` by one",
      "Deleting an array element causes a `TypeError`",
      "Deleting an array element always re-indexes all subsequent elements",
    ],
    answer:
      "Deleting an array element with `delete` is 'regarded as a bad practice' — the array's LENGTH is NOT affected, and OTHER elements are NOT re-indexed (it just leaves an empty slot); using array methods like `splice` is recommended instead for actual manipulation",
    answerIndex: 0,
    explanation:
      "Since arrays are just objects, `delete` technically works on them, but leaves an inconsistent hole rather than properly shrinking/reindexing the array — proper array methods should be used instead.",
  },
  {
    id: "js-179",
    question:
      "What does `typeof null` return, and is this the 'expected' result semantically?",
    options: [
      'It returns `"object"` — this is a well-known historical quirk/inconsistency in JavaScript, since `null` is conceptually not an object',
      'It returns `"null"`, matching its type name',
      'It returns `"undefined"`',
      "It throws a `TypeError`",
    ],
    answer:
      'It returns `"object"` — this is a well-known historical quirk/inconsistency in JavaScript, since `null` is conceptually not an object',
    answerIndex: 0,
    explanation:
      'This is explicitly listed in the examples: `typeof null` returns `"object"`, one of JavaScript\'s most famous longstanding quirks (also referenced in the TypeScript narrowing chapter).',
  },
  {
    id: "js-180",
    question:
      "What does `typeof` return for a function, e.g. `typeof myFun` where `myFun` is an arrow function, or `typeof Date` (a built-in constructor)?",
    options: [
      '`"function"` for both — functions (including built-in constructors and arrow functions) are reported as `"function"` by `typeof`',
      '`"object"` for both',
      '`"function"` for arrow functions only; `"object"` for `Date`',
      '`"constructor"` for `Date`, and `"function"` for `myFun`',
    ],
    answer:
      '`"function"` for both — functions (including built-in constructors and arrow functions) are reported as `"function"` by `typeof`',
    answerIndex: 0,
    explanation:
      'Per the examples: `typeof myFun` returns `"function"`, and `typeof Date` also returns `"function"` (since `Date` itself is a constructor function).',
  },
  {
    id: "js-181",
    question: "What does the `void` operator do, e.g. `void expression`?",
    options: [
      "It specifies an expression to be EVALUATED WITHOUT RETURNING A VALUE — the expression still runs (for any side effects), but the overall `void` expression itself always evaluates to `undefined`",
      "It deletes the expression's result from memory",
      "It converts the expression's result to a boolean",
      "It prevents the expression from ever executing",
    ],
    answer:
      "It specifies an expression to be EVALUATED WITHOUT RETURNING A VALUE — the expression still runs (for any side effects), but the overall `void` expression itself always evaluates to `undefined`",
    answerIndex: 0,
    explanation:
      '`void` is commonly used to explicitly discard a value while still evaluating an expression for its side effects, e.g. in `void 0` or certain `href="javascript:void(0)"` legacy patterns.',
  },
  {
    id: "js-182",
    question:
      'What does the `in` relational operator do, e.g. `"make" in myCar`?',
    options: [
      "It returns `true` if the SPECIFIED PROPERTY is present IN the specified object",
      "It checks whether a value is an element of an array by value, not by property name",
      "It converts the left operand to a string and checks substring containment",
      "It's only usable with `Map` objects, not plain objects",
    ],
    answer:
      "It returns `true` if the SPECIFIED PROPERTY is present IN the specified object",
    answerIndex: 0,
    explanation:
      'For arrays, `in` checks by INDEX (e.g. `0 in trees` checks if index 0 exists), not by value — checking `"bay" in trees` (a value, not an index) returns `false`.',
  },
  {
    id: "js-183",
    question:
      'Given `const trees = ["redwood", "bay", "cedar", "oak", "maple"];`, why does `"bay" in trees` return `false`, even though `"bay"` IS a value in the array?',
    options: [
      "Because `in` checks for PROPERTY NAMES/INDICES, not VALUES — you must specify the INDEX NUMBER (like `1 in trees`), not the value stored at that index",
      "Because `trees` isn't a valid array",
      'Because `"bay"` is misspelled',
      "Because `in` only works with plain objects, not arrays at all",
    ],
    answer:
      "Because `in` checks for PROPERTY NAMES/INDICES, not VALUES — you must specify the INDEX NUMBER (like `1 in trees`), not the value stored at that index",
    answerIndex: 0,
    explanation:
      "This directly illustrates the `in`-operator caveat explicitly noted in the examples: array indices are the 'property names' being checked, not the stored values.",
  },
  {
    id: "js-184",
    question:
      "What does the `instanceof` operator return, e.g. `obj instanceof Map`, and what is a common use case for it?",
    options: [
      "Returns `true` if the specified OBJECT is of the specified OBJECT TYPE; commonly used to CONFIRM the type of an object at runtime, e.g. branching to different exception-handling code based on the TYPE of a caught exception",
      "Returns the constructor function's name as a string",
      "Only usable with primitive values, never objects",
      "Returns `true` only if the object was created with the `new` keyword and that keyword specifically",
    ],
    answer:
      "Returns `true` if the specified OBJECT is of the specified OBJECT TYPE; commonly used to CONFIRM the type of an object at runtime, e.g. branching to different exception-handling code based on the TYPE of a caught exception",
    answerIndex: 0,
    explanation:
      "`instanceof` checks whether an object's prototype chain includes the specified constructor's prototype, useful for runtime type verification (like distinguishing exception types in a `catch` block).",
  },
  {
    id: "js-185",
    question:
      "What does `this` refer to when a function is attached to an object AS A METHOD and called that way, per the `getFullName`/`person1`/`person2` example?",
    options: [
      "It refers to the OBJECT that the method is CALLED ON — the SAME function attached to `person1` and `person2` produces DIFFERENT results because `this` refers to whichever object it was invoked through",
      "It always refers to the global object regardless of how the function is called",
      "It refers to the function itself, not any object",
      "It always refers to the object where the function was originally DEFINED, not where it's called from",
    ],
    answer:
      "It refers to the OBJECT that the method is CALLED ON — the SAME function attached to `person1` and `person2` produces DIFFERENT results because `this` refers to whichever object it was invoked through",
    answerIndex: 0,
    explanation:
      "This is demonstrated by attaching the SAME `getFullName` function to two different objects — `this.firstName`/`this.lastName` resolve differently depending on which object called the method (`person1.getFullName()` vs. `person2.getFullName()`).",
  },
  {
    id: "js-186",
    question:
      "What does the OPTIONAL CHAINING syntax (`?.`) do, e.g. `maybeObject?.property`?",
    options: [
      "It performs the chained operation ONLY if the object is DEFINED and NON-NULL; OTHERWISE it SHORT-CIRCUITS and returns `undefined` — this avoids a `TypeError` when operating on a value that might be `null`/`undefined`",
      "It always throws a `TypeError` if the object is `null`/`undefined`, just with a clearer message",
      "It converts `null`/`undefined` values to an empty object automatically",
      "It only works with function calls, not property access",
    ],
    answer:
      "It performs the chained operation ONLY if the object is DEFINED and NON-NULL; OTHERWISE it SHORT-CIRCUITS and returns `undefined` — this avoids a `TypeError` when operating on a value that might be `null`/`undefined`",
    answerIndex: 0,
    explanation:
      "Optional chaining works for property access (`?.property`), computed property access (`?.[property]`), and function calls (`?.()`), all short-circuiting safely on `null`/`undefined`.",
  },
  {
    id: "js-187",
    question:
      "What is the `super` keyword used for, per the brief mention in 'Basic expressions'?",
    options: [
      "To call FUNCTIONS on an object's PARENT — useful with classes, e.g. to call the parent constructor (`super(args)`) or a parent method (`super.functionOnParent(args)`)",
      "To create a superclass dynamically at runtime",
      "To access static members of the current class",
      "A synonym for the `new` operator",
    ],
    answer:
      "To call FUNCTIONS on an object's PARENT — useful with classes, e.g. to call the parent constructor (`super(args)`) or a parent method (`super.functionOnParent(args)`)",
    answerIndex: 0,
    explanation:
      "`super` provides access to a parent class's constructor and methods from within a derived class, most commonly for calling the parent constructor or overridden methods.",
  },
  {
    id: "js-188",
    question:
      "What underlying format are JavaScript numbers implemented in, and up to what integer value can be represented EXACTLY?",
    options: [
      "Double-precision 64-bit binary format IEEE 754; integer values up to ±2^53 − 1 can be represented exactly",
      "Single-precision 32-bit floating point; integers up to ±2^24 − 1",
      "Arbitrary-precision decimal; all integers are exact",
      "Double-precision, but integers can only go up to ±2^32 − 1",
    ],
    answer:
      "Double-precision 64-bit binary format IEEE 754; integer values up to ±2^53 − 1 can be represented exactly",
    answerIndex: 0,
    explanation:
      "This is the standard floating-point format JavaScript uses for all numbers (not just floats), with exact integer representation limited by the 53-bit mantissa precision.",
  },
  {
    id: "js-189",
    question:
      "Besides representing floating-point numbers, what THREE symbolic values does the number type have?",
    options: [
      "`Infinity`, `-Infinity`, and `NaN` (not-a-number)",
      "`Zero`, `One`, and `Undefined`",
      "`Positive`, `Negative`, and `Zero`",
      "`True`, `False`, and `Null`",
    ],
    answer: "`Infinity`, `-Infinity`, and `NaN` (not-a-number)",
    answerIndex: 0,
    explanation:
      "These three special symbolic values extend the number type beyond ordinary finite numeric values, representing overflow and invalid arithmetic results.",
  },
  {
    id: "js-190",
    question:
      "Given `0888` and `0777` as legacy leading-zero literals, why does `0888` parse as DECIMAL `888` while `0777` parses as OCTAL (`511` in decimal)?",
    options: [
      "If ALL digits after the leading `0` are SMALLER than `8`, the number is interpreted as OCTAL; `0888` contains an `8`, which is invalid in octal, so it falls back to being parsed as DECIMAL instead",
      "`0888` and `0777` are actually parsed identically",
      "The number of digits after the leading zero determines the base",
      "This distinction only applies in non-strict mode with no other rule",
    ],
    answer:
      "If ALL digits after the leading `0` are SMALLER than `8`, the number is interpreted as OCTAL; `0888` contains an `8`, which is invalid in octal, so it falls back to being parsed as DECIMAL instead",
    answerIndex: 0,
    explanation:
      "This is the legacy octal-detection heuristic: a leading `0` followed by all-valid-octal-digits (0-7) is treated as octal; any invalid octal digit (like `8` or `9`) makes it fall back to decimal.",
  },
  {
    id: "js-191",
    question:
      "Do leading-`0`-prefixed number literals (interpreted as either octal or decimal via the legacy rule) cause a `SyntaxError` in STRICT mode?",
    options: [
      "No, strict mode has no effect on numeric literal syntax",
      "Yes — number literals prefixed with a bare `0` (whether interpreted as octal or decimal via the legacy rule) CAUSE A SYNTAX ERROR in strict mode; you should use the `0o` prefix instead",
      "Only octal-interpreted literals throw in strict mode; decimal-interpreted ones are fine",
      "Only decimal-interpreted literals throw in strict mode; octal-interpreted ones are fine",
    ],
    answer:
      "Yes — number literals prefixed with a bare `0` (whether interpreted as octal or decimal via the legacy rule) CAUSE A SYNTAX ERROR in strict mode; you should use the `0o` prefix instead",
    answerIndex: 1,
    explanation:
      "This legacy ambiguous syntax is disallowed under strict mode entirely, pushing developers toward the unambiguous `0o` prefix for octal literals.",
  },
  {
    id: "js-192",
    question:
      "What error is thrown if the digits after a binary literal's `0b`/`0B` prefix are NOT `0` or `1`?",
    options: [
      "`SyntaxError: Missing binary digits after 0b`",
      "`TypeError: Invalid binary literal`",
      "`RangeError: Binary digit out of range`",
      "No error is thrown; invalid digits are silently ignored",
    ],
    answer: "`SyntaxError: Missing binary digits after 0b`",
    answerIndex: 0,
    explanation:
      "Binary literals strictly require only `0` or `1` digits after the `0b`/`0B` prefix; anything else triggers this specific syntax error.",
  },
  {
    id: "js-193",
    question:
      "What is the STANDARD (non-legacy) syntax for an octal number literal, and what happens with the LEGACY syntax if the digits after the leading `0` fall OUTSIDE the range 0-7?",
    options: [
      "Standard syntax uses a `0o`/`0O` prefix; with the LEGACY syntax (`0`-prefix), if digits are outside 0-7, the number is instead interpreted as DECIMAL",
      "Standard syntax uses `0x`; legacy syntax always throws for out-of-range digits",
      "Standard syntax uses `0b`; there is no legacy octal syntax at all",
      "Both standard and legacy syntax always throw for out-of-range digits",
    ],
    answer:
      "Standard syntax uses a `0o`/`0O` prefix; with the LEGACY syntax (`0`-prefix), if digits are outside 0-7, the number is instead interpreted as DECIMAL",
    answerIndex: 0,
    explanation:
      "This matches the general rule described earlier for legacy leading-zero literals: invalid octal digits cause a fallback interpretation as decimal, rather than an error (outside strict mode).",
  },
  {
    id: "js-194",
    question:
      "What error is thrown for a hexadecimal literal like `0xG5` where digits after `0x` fall outside the valid range `0123456789ABCDEF`?",
    options: [
      "`SyntaxError: Identifier starts immediately after numeric literal`",
      "`TypeError: Invalid hexadecimal digit`",
      "`RangeError: Hex out of bounds`",
      "It's silently truncated at the invalid digit",
    ],
    answer:
      "`SyntaxError: Identifier starts immediately after numeric literal`",
    answerIndex: 0,
    explanation:
      "This specific error message reflects that the invalid character is being parsed as the start of a separate identifier immediately following the numeric literal, rather than as part of the number.",
  },
  {
    id: "js-195",
    question:
      "What does `5e1` evaluate to, using JavaScript's exponentiation number notation?",
    options: ["`50` (5 × 10^1)", "`5.1`", "`51`", "`0.5`"],
    answer: "`50` (5 × 10^1)",
    answerIndex: 0,
    explanation:
      "The `e`/`E` exponent notation multiplies the base number by 10 raised to the given (optionally signed) exponent — `5e1` = `5 × 10¹` = `50`.",
  },
  {
    id: "js-196",
    question:
      "What are NUMERIC SEPARATORS, e.g. `1_000_000_000_000`, and what character is used?",
    options: [
      "An UNDERSCORE (`_`) that can be inserted BETWEEN DIGITS in ANY of the number literal syntaxes (decimal, binary, octal, hex, BigInt) purely to improve READABILITY",
      "A comma that must be used for numbers over 1000",
      "A special syntax only valid in binary literals",
      "A feature that changes the number's actual numeric value",
    ],
    answer:
      "An UNDERSCORE (`_`) that can be inserted BETWEEN DIGITS in ANY of the number literal syntaxes (decimal, binary, octal, hex, BigInt) purely to improve READABILITY",
    answerIndex: 0,
    explanation:
      "Numeric separators are purely a source-code readability aid and have zero effect on the actual numeric value — the underscores are simply ignored by the parser.",
  },
  {
    id: "js-197",
    question:
      "How should you correctly access the Number object's constant properties, like `Number.MAX_VALUE`?",
    options: [
      "As a property of the PREDEFINED `Number` object itself — NOT as a property of a `Number` object you create yourself",
      "Only via `new Number().MAX_VALUE`",
      "Only inside a `try...catch` block",
      "Only after calling `Number.initialize()`",
    ],
    answer:
      "As a property of the PREDEFINED `Number` object itself — NOT as a property of a `Number` object you create yourself",
    answerIndex: 0,
    explanation:
      "MDN explicitly stresses that these constants (`MAX_VALUE`, `MIN_VALUE`, etc.) are static properties of the global `Number` object, unrelated to any instance you might construct.",
  },
  {
    id: "js-198",
    question: "What does `Number.EPSILON` represent?",
    options: [
      "The DIFFERENCE between `1` and the SMALLEST value GREATER than `1` that can be represented as a `Number` (approximately `2.22 × 10⁻¹⁶`)",
      "The smallest positive representable number overall",
      "The maximum safe integer",
      "A synonym for `Number.MIN_VALUE`",
    ],
    answer:
      "The DIFFERENCE between `1` and the SMALLEST value GREATER than `1` that can be represented as a `Number` (approximately `2.22 × 10⁻¹⁶`)",
    answerIndex: 0,
    explanation:
      "`Number.EPSILON` quantifies the smallest meaningful gap between representable floating-point values near `1`, useful for floating-point comparison tolerances.",
  },
  {
    id: "js-199",
    question:
      "What is `Number.MAX_SAFE_INTEGER`, and what value does it correspond to?",
    options: [
      "The MAXIMUM SAFE INTEGER in JavaScript — `+2^53 − 1`, or `+9007199254740991`",
      "The largest representable positive number overall (`Number.MAX_VALUE`)",
      "`2^64 − 1`",
      "`Infinity`",
    ],
    answer:
      "The MAXIMUM SAFE INTEGER in JavaScript — `+2^53 − 1`, or `+9007199254740991`",
    answerIndex: 0,
    explanation:
      "This is the largest integer that can be represented EXACTLY (without precision loss) given the number type's 53-bit mantissa — distinct from `Number.MAX_VALUE`, which is much larger but loses integer precision.",
  },
  {
    id: "js-200",
    question:
      "What does `Number.isNaN()` provide over the original GLOBAL `isNaN()` function?",
    options: [
      "It's described as a 'more ROBUST version' of the original global `isNaN()`",
      "It's functionally identical, just namespaced differently",
      "It's slower but more accurate",
      "It only works with string arguments, unlike the global version",
    ],
    answer:
      "It's described as a 'more ROBUST version' of the original global `isNaN()`",
    answerIndex: 0,
    explanation:
      "The global `isNaN()` coerces its argument to a number before checking (which can produce surprising `true` results for non-numeric values), while `Number.isNaN()` only returns `true` for the actual `NaN` value without that coercion.",
  },
  {
    id: "js-201",
    question:
      "What is the difference between `toFixed()` and `toPrecision()` on `Number.prototype`?",
    options: [
      "`toFixed()` returns a string representing the number in FIXED-POINT notation with a specified number of digits AFTER the decimal point; `toPrecision()` returns a string with a specified TOTAL number of significant digits in fixed-point notation",
      "They are exact synonyms with no functional difference",
      "`toFixed()` only works with integers; `toPrecision()` only works with decimals",
      "`toPrecision()` always returns exponential notation, unlike `toFixed()`",
    ],
    answer:
      "`toFixed()` returns a string representing the number in FIXED-POINT notation with a specified number of digits AFTER the decimal point; `toPrecision()` returns a string with a specified TOTAL number of significant digits in fixed-point notation",
    answerIndex: 0,
    explanation:
      "`toFixed(n)` controls decimal places specifically, while `toPrecision(n)` controls the total count of significant digits across the whole number.",
  },
  {
    id: "js-202",
    question:
      "Should you ever create your OWN instance of the `Math` object (e.g. `new Math()`)?",
    options: [
      "Yes, this is required before using any `Math` methods",
      "No — 'unlike many other objects, you never create a Math object of your own. You always use the BUILT-IN Math object.'",
      "Only if you need custom mathematical constants",
      "Only in strict mode",
    ],
    answer:
      "No — 'unlike many other objects, you never create a Math object of your own. You always use the BUILT-IN Math object.'",
    answerIndex: 1,
    explanation:
      "`Math` is a static, non-constructible built-in object — all its properties and methods are accessed directly as `Math.PI`, `Math.sin()`, etc., with no instantiation involved.",
  },
  {
    id: "js-203",
    question:
      "What unit does `Math.sin()` (and the other trigonometric methods) expect its argument to be in?",
    options: [
      "RADIANS — 'all trigonometric methods of Math take arguments in radians'",
      "Degrees",
      "Gradians",
      "Turns (full rotations)",
    ],
    answer:
      "RADIANS — 'all trigonometric methods of Math take arguments in radians'",
    answerIndex: 0,
    explanation:
      "This is an important gotcha for developers used to degree-based trigonometry elsewhere — JavaScript's `Math` trig functions require radian input.",
  },
  {
    id: "js-204",
    question:
      "What is the ONE shortcoming of regular number values that motivates the existence of `BigInt`?",
    options: [
      "They only have 64 bits, and due to IEEE 754 encoding, cannot represent any integer LARGER than `Number.MAX_SAFE_INTEGER` ACCURATELY",
      "They can't represent negative numbers",
      "They're slower to compute than strings",
      "They can't be used in arithmetic at all",
    ],
    answer:
      "They only have 64 bits, and due to IEEE 754 encoding, cannot represent any integer LARGER than `Number.MAX_SAFE_INTEGER` ACCURATELY",
    answerIndex: 0,
    explanation:
      "`BigInt` was introduced specifically to represent arbitrarily large integers exactly, beyond what the standard `number` type can accurately hold.",
  },
  {
    id: "js-205",
    question:
      "Why does constructing a BigInt from a STRING (e.g. `BigInt(\"-1234567890987654321\")`) 'prevent loss of precision', compared to using a long NUMBER literal directly?",
    options: [
      "Because a long number LITERAL first gets parsed/represented as a regular `number` (with its limited 53-bit integer precision) BEFORE being converted, potentially already losing precision — whereas a STRING is parsed directly into the exact BigInt value without that intermediate lossy step",
      "Because strings are always more accurate than numbers for any purpose",
      "Because `BigInt()` ignores number arguments entirely",
      "Because string parsing is faster than number parsing",
    ],
    answer:
      "Because a long number LITERAL first gets parsed/represented as a regular `number` (with its limited 53-bit integer precision) BEFORE being converted, potentially already losing precision — whereas a STRING is parsed directly into the exact BigInt value without that intermediate lossy step",
    answerIndex: 0,
    explanation:
      "This is why the handbook notes 'long number literals don't represent what they seem like' — passing a very large NUMBER literal to `BigInt()` may already have lost precision before conversion even happens, so a string source is safer for very large values.",
  },
  {
    id: "js-206",
    question:
      "Given `const bigintDiv = 5n / 2n;`, what does this evaluate to, and why?",
    options: [
      "`2n` — because BigInt CANNOT represent FLOATING-POINT numbers, so division ROUNDS TOWARD ZERO (there's no `2.5` in BigInt)",
      "`2.5n`",
      "It throws a `TypeError`",
      "`3n`, rounding up instead of down",
    ],
    answer:
      "`2n` — because BigInt CANNOT represent FLOATING-POINT numbers, so division ROUNDS TOWARD ZERO (there's no `2.5` in BigInt)",
    answerIndex: 0,
    explanation:
      "Since BigInt only represents integers, any division that would otherwise produce a fractional result gets truncated toward zero.",
  },
  {
    id: "js-207",
    question:
      "Can `Math` object functions (like `Math.sqrt()`) be used directly on `BigInt` values?",
    options: [
      "Yes, `Math` functions work seamlessly with both `number` and `BigInt`",
      "No — 'Math functions cannot be used on BigInt values; they only work with numbers'",
      "Only `Math.abs()` works with BigInt; other functions don't",
      "Only if the BigInt is first converted using `String()`",
    ],
    answer:
      "No — 'Math functions cannot be used on BigInt values; they only work with numbers'",
    answerIndex: 1,
    explanation:
      "This is an explicit limitation: the entire `Math` object's methods are designed for regular `number` values only, not `BigInt`.",
  },
  {
    id: "js-208",
    question:
      "What guidance does MDN give for choosing between `BigInt` and regular `number`?",
    options: [
      "The precision of `number` should accommodate most day-to-day tasks already; `BigInt` is 'most suitable for handling BINARY DATA' and interoperating with wide-integer types from other languages",
      "Always use `BigInt` for any numeric value, regardless of size",
      "Always use `number`; `BigInt` should never be used in production code",
      "The choice depends entirely on whether the value is positive or negative",
    ],
    answer:
      "The precision of `number` should accommodate most day-to-day tasks already; `BigInt` is 'most suitable for handling BINARY DATA' and interoperating with wide-integer types from other languages",
    answerIndex: 0,
    explanation:
      "This reflects the practical guidance: `BigInt` is a specialized tool for cases genuinely needing arbitrary-precision integers, not a general-purpose replacement for `number`.",
  },
  {
    id: "js-209",
    question:
      "What is the underlying representation of JavaScript's `String` type, and what does the LENGTH of a string measure?",
    options: [
      "A set of 'elements' of 16-BIT UNSIGNED INTEGER VALUES (UTF-16 code UNITS); the LENGTH is the number of these elements (not necessarily the number of visible characters, for characters outside the Basic Multilingual Plane)",
      "A sequence of raw bytes (8-bit values)",
      "An array of Unicode code POINTS, one per array index",
      "A linked list of individual grapheme clusters",
    ],
    answer:
      "A set of 'elements' of 16-BIT UNSIGNED INTEGER VALUES (UTF-16 code UNITS); the LENGTH is the number of these elements (not necessarily the number of visible characters, for characters outside the Basic Multilingual Plane)",
    answerIndex: 0,
    explanation:
      "JavaScript strings are UTF-16 encoded, with each 'element'/index representing one 16-bit code unit — some characters (like emoji) require TWO code units (a surrogate pair), which can make `.length` differ from the visual character count.",
  },
  {
    id: "js-210",
    question:
      "Within a string literal, what characters CANNOT be entered LITERALLY without special handling?",
    options: [
      "The BACKSLASH (`\\`, starts an escape sequence), the QUOTE CHARACTER used to enclose the string (terminates it), and an unescaped NEWLINE character (a syntax error if not preceded by a backslash)",
      "Only digits and letters cannot be entered literally",
      "Nothing; all characters can always be entered literally in a string literal",
      "Only whitespace characters require escaping",
    ],
    answer:
      "The BACKSLASH (`\\`, starts an escape sequence), the QUOTE CHARACTER used to enclose the string (terminates it), and an unescaped NEWLINE character (a syntax error if not preceded by a backslash)",
    answerIndex: 0,
    explanation:
      "These three cases are the specific exceptions listed where literal characters need escaping or special handling within ordinary (non-template) string literals.",
  },
  {
    id: "js-211",
    question:
      "What does the HEXADECIMAL escape sequence `\\xA9` represent, and how many hex digits does it always use?",
    options: [
      "It represents the character `©` (copyright symbol); it always uses EXACTLY TWO hexadecimal digits following `\\x`",
      "It always uses four hexadecimal digits",
      "It represents a binary value, not a character",
      "It's a deprecated syntax with no defined meaning",
    ],
    answer:
      "It represents the character `©` (copyright symbol); it always uses EXACTLY TWO hexadecimal digits following `\\x`",
    answerIndex: 0,
    explanation:
      "The `\\xXX` hexadecimal escape sequence is fixed at two hex digits, limiting it to representing the Latin-1 character range (0x00-0xFF).",
  },
  {
    id: "js-212",
    question:
      "How many hexadecimal digits does a standard UNICODE escape sequence (`\\u00A9`) require, minimum?",
    options: [
      "At least FOUR hexadecimal digits following `\\u`",
      "Exactly two digits, same as `\\x`",
      "Exactly six digits",
      "A variable number, from one to eight digits",
    ],
    answer: "At least FOUR hexadecimal digits following `\\u`",
    answerIndex: 0,
    explanation:
      "Standard Unicode escapes (`\\uXXXX`) require a fixed four-digit hex code, covering the Basic Multilingual Plane (BMP).",
  },
  {
    id: "js-213",
    question:
      "What advantage does the UNICODE CODE POINT escape syntax (`\\u{2F804}`) offer over standard four-digit Unicode escapes (`\\uD87E\\uDC04`)?",
    options: [
      "It lets you escape ANY character using hexadecimal numbers up to `0x10FFFF` directly, WITHOUT needing to manually write out the SURROGATE HALVES separately (as the four-digit escapes require for characters outside the BMP)",
      "It's faster to parse at runtime",
      "It only works for ASCII characters, unlike `\\u`",
      "It requires fewer total characters than `\\x` escapes always",
    ],
    answer:
      "It lets you escape ANY character using hexadecimal numbers up to `0x10FFFF` directly, WITHOUT needing to manually write out the SURROGATE HALVES separately (as the four-digit escapes require for characters outside the BMP)",
    answerIndex: 0,
    explanation:
      "This is a more convenient, single-escape way to represent characters outside the Basic Multilingual Plane (which otherwise require a manually-computed surrogate pair with the older `\\uXXXX` syntax).",
  },
  {
    id: "js-214",
    question:
      "Into which FIVE categories does MDN group `String.prototype` methods?",
    options: [
      "Query, Search, Composition, Decomposition, and Transformation",
      "Read, Write, Delete, Update, and Create",
      "Static, Instance, Prototype, Global, and Local",
      "Numeric, Boolean, Object, Array, and Function",
    ],
    answer: "Query, Search, Composition, Decomposition, and Transformation",
    answerIndex: 0,
    explanation:
      "These five functional categories organize the many `String.prototype` methods: getting characters (Query), finding substrings (Search), joining strings (Composition), splitting strings (Decomposition), and producing modified copies (Transformation).",
  },
  {
    id: "js-215",
    question:
      "Which category do `padStart()`, `padEnd()`, `concat()`, and `repeat()` fall under, per MDN's grouping?",
    options: [
      "Composition — methods that COMBINE strings into a LONGER string",
      "Decomposition — methods that break a string into smaller parts",
      "Query — methods that get a character or character code at an index",
      "Search — methods that find substrings matching a pattern",
    ],
    answer: "Composition — methods that COMBINE strings into a LONGER string",
    answerIndex: 0,
    explanation:
      "These methods all extend or join strings together (padding, concatenating, repeating), fitting the 'Composition' category.",
  },
  {
    id: "js-216",
    question:
      "What delimiter distinguishes a TEMPLATE LITERAL from a regular string literal, and what syntax marks an embedded PLACEHOLDER within it?",
    options: [
      "Template literals use BACKTICK (grave accent, `` ` ``) characters; placeholders are marked with a DOLLAR SIGN and CURLY BRACES: `${expression}`",
      "Template literals use triple quotes; placeholders use `%s`",
      "Template literals use double backticks; placeholders use `{{expression}}`",
      "Template literals use single quotes exclusively; placeholders use `#{expression}`",
    ],
    answer:
      "Template literals use BACKTICK (grave accent, `` ` ``) characters; placeholders are marked with a DOLLAR SIGN and CURLY BRACES: `${expression}`",
    answerIndex: 0,
    explanation:
      "This is the standard template literal syntax that enables both multi-line strings and expression interpolation.",
  },
  {
    id: "js-217",
    question:
      "How do template literals simplify writing MULTI-LINE strings, compared to using a regular string literal with a backslash-escaped newline?",
    options: [
      "With template literals, any NEW LINE CHARACTER inserted directly in the source is simply PART of the string — no backslash-escaping trick is needed, unlike regular string literals which require `\\` before an actual line break",
      "Template literals don't support multi-line strings at all; only regular strings do",
      "Template literals require an explicit `\\n` for every line break, same as regular strings",
      "There's no difference; both syntaxes handle multi-line strings identically",
    ],
    answer:
      "With template literals, any NEW LINE CHARACTER inserted directly in the source is simply PART of the string — no backslash-escaping trick is needed, unlike regular string literals which require `\\` before an actual line break",
    answerIndex: 0,
    explanation:
      "This is a major ergonomic improvement: template literals natively support literal line breaks in the source becoming actual newlines in the string, without the older backslash-continuation workaround.",
  },
  {
    id: "js-218",
    question:
      "Does JavaScript have a dedicated 'date' data TYPE (like a primitive `string` or `number`)?",
    options: [
      "No — 'JavaScript does not have a date data type'; you use the `Date` OBJECT and its methods instead",
      "Yes, `date` is one of JavaScript's primitive types",
      "Yes, but it's only available in Node.js, not browsers",
      "Yes, dates are represented as a special subtype of `number`",
    ],
    answer:
      "No — 'JavaScript does not have a date data type'; you use the `Date` OBJECT and its methods instead",
    answerIndex: 0,
    explanation:
      "There's no built-in `date` primitive — the `Date` object provides date/time functionality through methods, not through a distinct language-level type.",
  },
  {
    id: "js-219",
    question: "Does the `Date` object have any PROPERTIES, or only methods?",
    options: [
      "It has a large number of methods for setting, getting, and manipulating dates, but it does NOT have any properties",
      "It has both extensive properties and methods",
      "It only has properties, no methods",
      "It has neither properties nor methods; it's purely a constructor",
    ],
    answer:
      "It has a large number of methods for setting, getting, and manipulating dates, but it does NOT have any properties",
    answerIndex: 0,
    explanation:
      "This is explicitly noted: `Date` is entirely method-driven, with no directly accessible properties for date/time components.",
  },
  {
    id: "js-220",
    question:
      "How does JavaScript store dates internally, and what is 'the epoch'?",
    options: [
      "As the number of MILLISECONDS since midnight at the beginning of January 1, 1970, UTC — that reference instant itself is called 'the epoch', similar to how Java stores dates",
      "As the number of days since January 1, 2000",
      "As a formatted string internally",
      "As the number of SECONDS since January 1, 1970 (matching Unix timestamps exactly)",
    ],
    answer:
      "As the number of MILLISECONDS since midnight at the beginning of January 1, 1970, UTC — that reference instant itself is called 'the epoch', similar to how Java stores dates",
    answerIndex: 0,
    explanation:
      "JavaScript's internal representation uses MILLISECONDS since the epoch, distinguishing it from a Unix Timestamp (which counts SECONDS since the same reference instant).",
  },
  {
    id: "js-221",
    question:
      "What is the valid RANGE of the `Date` object relative to the epoch?",
    options: [
      "-100,000,000 days to 100,000,000 days relative to the epoch",
      "-1,000 years to 1,000 years relative to the epoch",
      "Only dates within the 20th and 21st centuries",
      "There is no defined range limit at all",
    ],
    answer: "-100,000,000 days to 100,000,000 days relative to the epoch",
    answerIndex: 0,
    explanation:
      "This is the explicitly documented bound on how far the `Date` object can represent dates before or after the January 1, 1970 epoch.",
  },
  {
    id: "js-222",
    question: "What happens if you call `Date()` WITHOUT the `new` keyword?",
    options: [
      "It returns a STRING representing the CURRENT date and time (not a `Date` object)",
      "It throws a `TypeError`",
      "It behaves identically to `new Date()`, returning a `Date` object",
      "It returns `undefined`",
    ],
    answer:
      "It returns a STRING representing the CURRENT date and time (not a `Date` object)",
    answerIndex: 0,
    explanation:
      "Calling `Date` as a plain function (without `new`) has fundamentally different behavior than constructing it — it just gives you a string, not an actual `Date` instance.",
  },
  {
    id: "js-223",
    question:
      'What is the ISO-style date string form that is ALWAYS supported when constructing a `Date` from a string, e.g. `new Date("1995-12-25")`?',
    options: [
      "`YYYY-MM-DDTHH:mm:ss.sssZ` — and if hours/minutes/seconds are OMITTED, they are SET TO ZERO",
      "`MM/DD/YYYY HH:mm:ss`",
      "`DD-MM-YYYY`",
      "There is no universally supported string format; it varies unpredictably by engine",
    ],
    answer:
      "`YYYY-MM-DDTHH:mm:ss.sssZ` — and if hours/minutes/seconds are OMITTED, they are SET TO ZERO",
    answerIndex: 0,
    explanation:
      "While OTHER date string forms may vary in support across JS engines, this specific ISO 8601-style form is guaranteed to be universally supported.",
  },
  {
    id: "js-224",
    question:
      "What are the FOUR broad categories of `Date` object methods, per MDN?",
    options: [
      "'set' methods (setting values), 'get' methods (getting values), 'to' methods (returning string values), and `parse`/`UTC` methods (for parsing date strings)",
      "Constructor methods, destructor methods, comparison methods, and formatting methods",
      "Static methods and instance methods only — two categories, not four",
      "Read methods, write methods, delete methods, and validate methods",
    ],
    answer:
      "'set' methods (setting values), 'get' methods (getting values), 'to' methods (returning string values), and `parse`/`UTC` methods (for parsing date strings)",
    answerIndex: 0,
    explanation:
      "These four categories organize `Date`'s extensive method set by their general purpose.",
  },
  {
    id: "js-225",
    question:
      "Why is there a `getDay()` method (returning day of the week) but NO corresponding `setDay()` method?",
    options: [
      "Because the DAY OF THE WEEK is SET AUTOMATICALLY — it's derived from the date's other components, so it can't be independently set",
      "Because `getDay()` is deprecated and shouldn't be used",
      "Because `setDay()` exists but under a different name",
      "Because days of the week are immutable primitive values",
    ],
    answer:
      "Because the DAY OF THE WEEK is SET AUTOMATICALLY — it's derived from the date's other components, so it can't be independently set",
    answerIndex: 0,
    explanation:
      "Since the day-of-week is a computed consequence of the actual calendar date, there's no independent value to 'set' — it always reflects whatever date the `Date` object represents.",
  },
  {
    id: "js-226",
    question:
      "What INTEGER RANGE does the `Date` object use to represent MONTHS, and what does this mean for `getMonth()` on a December date?",
    options: [
      '0 (January) to 11 (December) — so for `xmas95 = new Date("1995-12-25");`, `xmas95.getMonth()` returns `11`, NOT `12`',
      "1 (January) to 12 (December) — `getMonth()` would return `12` for December",
      "0 (January) to 12 (December), a 13-value range",
      "Months are represented as strings, not integers",
    ],
    answer:
      '0 (January) to 11 (December) — so for `xmas95 = new Date("1995-12-25");`, `xmas95.getMonth()` returns `11`, NOT `12`',
    answerIndex: 0,
    explanation:
      "This zero-indexed month numbering is a classic JavaScript `Date` gotcha — December is month `11`, not `12`.",
  },
  {
    id: "js-227",
    question:
      "What INTEGER RANGE does the `Date` object use for the DAY OF THE WEEK (via `getDay()`)?",
    options: [
      "0 (Sunday) to 6 (Saturday)",
      "1 (Sunday) to 7 (Saturday)",
      "0 (Monday) to 6 (Sunday)",
      "1 (Monday) to 7 (Sunday)",
    ],
    answer: "0 (Sunday) to 6 (Saturday)",
    answerIndex: 0,
    explanation:
      "This is distinct from 'Date' (day of the MONTH, 1-31) — `getDay()` specifically returns the day of the WEEK, zero-indexed starting from Sunday.",
  },
  {
    id: "js-228",
    question:
      "What does `getTime()` return, and why is it 'useful for comparing dates'?",
    options: [
      "The NUMBER OF MILLISECONDS since the epoch for a given `Date` object — since it returns a plain NUMBER, two dates' `getTime()` results can be directly subtracted/compared numerically",
      "A formatted string representation of the date",
      "The number of days since the epoch",
      "A boolean indicating whether the date is in the past or future",
    ],
    answer:
      "The NUMBER OF MILLISECONDS since the epoch for a given `Date` object — since it returns a plain NUMBER, two dates' `getTime()` results can be directly subtracted/compared numerically",
    answerIndex: 0,
    explanation:
      "Converting `Date` objects to a raw millisecond count makes date arithmetic (like calculating the number of days between two dates) straightforward numeric subtraction.",
  },
  {
    id: "js-229",
    question:
      "In the 'days left in the year' example, why does the code divide `(endYear.getTime() - today.getTime())` by `msPerDay` (`24 * 60 * 60 * 1000`)?",
    options: [
      "Because `getTime()` returns a difference in MILLISECONDS, and dividing by the number of milliseconds in a day CONVERTS that millisecond difference into a number of DAYS",
      "Because `msPerDay` is required to initialize the `Date` object correctly",
      "Because `getTime()` actually returns a difference in days already, and this division corrects a units mismatch elsewhere",
      "This division has no real purpose and is purely stylistic",
    ],
    answer:
      "Because `getTime()` returns a difference in MILLISECONDS, and dividing by the number of milliseconds in a day CONVERTS that millisecond difference into a number of DAYS",
    answerIndex: 0,
    explanation:
      "This is a standard unit-conversion technique: since the raw difference is in milliseconds, dividing by milliseconds-per-day yields the equivalent difference measured in days.",
  },
  {
    id: "js-230",
    question:
      'What does `Date.parse("Aug 9, 1995")` do, and how is it typically used together with `setTime()`, as in `ipoDate.setTime(Date.parse("Aug 9, 1995"));`?',
    options: [
      "`Date.parse()` PARSES a date STRING and returns the corresponding NUMBER OF MILLISECONDS since the epoch, which can then be passed directly to `setTime()` to assign that parsed date value to an EXISTING `Date` object",
      "`Date.parse()` returns a new `Date` object directly, requiring no `setTime()` call",
      '`Date.parse()` only works with the strict ISO 8601 format, never with forms like `"Aug 9, 1995"`',
      "`setTime()` is unrelated to `Date.parse()` and can't accept its return value",
    ],
    answer:
      "`Date.parse()` PARSES a date STRING and returns the corresponding NUMBER OF MILLISECONDS since the epoch, which can then be passed directly to `setTime()` to assign that parsed date value to an EXISTING `Date` object",
    answerIndex: 0,
    explanation:
      "This combination is exactly how the `ipoDate` example works: `Date.parse()` converts a string to a millisecond timestamp, and `setTime()` applies that timestamp to update an already-existing `Date` instance.",
  },
  {
    id: "js-231",
    question:
      'In the `JSClock()` example, why does the code check `if (temp === "0") { temp = "12"; }` after computing `hour % 12`?',
    options: [
      "Because in a 12-HOUR clock display, an `hour % 12` result of `0` (which happens at both midnight and noon, hours `0` and `12`) should be DISPLAYED as `12`, not `0`, to match conventional 12-hour clock formatting",
      "Because `hour % 12` can never legitimately be `0` and this check catches a bug",
      "Because this converts the time to 24-hour format instead",
      "Because midnight should always be hidden from the display entirely",
    ],
    answer:
      "Because in a 12-HOUR clock display, an `hour % 12` result of `0` (which happens at both midnight and noon, hours `0` and `12`) should be DISPLAYED as `12`, not `0`, to match conventional 12-hour clock formatting",
    answerIndex: 0,
    explanation:
      "Since `0 % 12` and `12 % 12` both equal `0`, this check ensures the displayed hour reads `12` (matching how people conventionally read a 12-hour clock) rather than the mathematically-correct-but-unconventional `0`.",
  },
  {
    id: "js-232",
    question:
      "How does `JSClock()` determine whether to append 'A.M.' or 'P.M.' to the formatted time string?",
    options: [
      'By checking if `hour >= 12` — if TRUE, it appends `" P.M."`; OTHERWISE it appends `" A.M."`',
      "By checking if `hour === 0` specifically",
      "By checking the `minute` value instead of `hour`",
      "It always appends 'A.M.' regardless of the actual hour",
    ],
    answer:
      'By checking if `hour >= 12` — if TRUE, it appends `" P.M."`; OTHERWISE it appends `" A.M."`',
    answerIndex: 0,
    explanation:
      "This conditional expression at the end of `JSClock()` determines the AM/PM suffix based on whether the (0-23 range) hour value has reached the afternoon threshold of 12.",
  },
  {
    id: "js-233",
    question:
      "What are the TWO ways to construct a regular expression in JavaScript?",
    options: [
      'A REGULAR EXPRESSION LITERAL (pattern enclosed between slashes, e.g. `/ab+c/`), OR calling the `RegExp` CONSTRUCTOR function (e.g. `new RegExp("ab+c")`)',
      "Only via the `RegExp` constructor; literals don't exist",
      "Only via literals; there's no constructor function",
      "Via `String.toRegExp()` or a literal",
    ],
    answer:
      'A REGULAR EXPRESSION LITERAL (pattern enclosed between slashes, e.g. `/ab+c/`), OR calling the `RegExp` CONSTRUCTOR function (e.g. `new RegExp("ab+c")`)',
    answerIndex: 0,
    explanation:
      "Both approaches produce a `RegExp` object, but differ in WHEN the pattern gets compiled and how well they suit dynamic patterns.",
  },
  {
    id: "js-234",
    question:
      "What is the key difference in WHEN compilation happens between a regex LITERAL and the `RegExp` CONSTRUCTOR, and when should you prefer the constructor?",
    options: [
      "Literals provide COMPILATION when the script LOADS (better performance if the pattern is CONSTANT); the constructor provides RUNTIME compilation, better when the pattern will be CHANGING or comes from another source (like user input)",
      "Both compile at the exact same time; there's no meaningful difference",
      "Literals always compile at runtime; the constructor always compiles at load time",
      "The constructor is always faster regardless of pattern stability",
    ],
    answer:
      "Literals provide COMPILATION when the script LOADS (better performance if the pattern is CONSTANT); the constructor provides RUNTIME compilation, better when the pattern will be CHANGING or comes from another source (like user input)",
    answerIndex: 0,
    explanation:
      "This is the practical guidance: use a literal for a fixed, unchanging pattern known ahead of time; use the constructor when the pattern is dynamic or built from external data.",
  },
  {
    id: "js-235",
    question:
      'Given the pattern `/ab*c/`, what does the `*` after `b` mean, and what substring does it match in `"cbbabbbbcdebc"`?',
    options: [
      "`*` means '0 or more occurrences of the preceding item' — it matches the substring `\"abbbbc\"`",
      "`*` means 'exactly one occurrence'; it matches `\"abc\"` only",
      "`*` is a wildcard matching any single character",
      "`*` means the pattern must repeat exactly `*` (a fixed literal count) times",
    ],
    answer:
      "`*` means '0 or more occurrences of the preceding item' — it matches the substring `\"abbbbc\"`",
    answerIndex: 0,
    explanation:
      'The `*` quantifier allows zero or more repetitions of the immediately preceding character/group, letting `/ab*c/` match `"ac"`, `"abc"`, `"abbc"`, etc.',
  },
  {
    id: "js-236",
    question:
      "What are the FOUR guide categories MDN groups special regex characters/constructs into?",
    options: [
      "Assertions, Character classes, Groups and backreferences, and Quantifiers",
      "Literals, Operators, Flags, and Methods",
      "Simple, Compound, Complex, and Nested",
      "Static, Dynamic, Lazy, and Greedy",
    ],
    answer:
      "Assertions, Character classes, Groups and backreferences, and Quantifiers",
    answerIndex: 0,
    explanation:
      "These four categories organize the various special regex syntax elements: boundary/lookaround assertions, character type matchers, grouping/capturing constructs, and repetition counts.",
  },
  {
    id: "js-237",
    question:
      "How do you match a special character LITERALLY (e.g. an actual `*` character), rather than as its special regex meaning?",
    options: [
      'By ESCAPING it with a preceding BACKSLASH, e.g. `/a\\*b/` to match "a*b" literally — or alternatively, wrapping it in a character class like `/a[*]b/`',
      "By doubling the character, e.g. `/a**b/`",
      "By putting it in quotes within the pattern",
      "Special characters can never be matched literally in JavaScript regex",
    ],
    answer:
      'By ESCAPING it with a preceding BACKSLASH, e.g. `/a\\*b/` to match "a*b" literally — or alternatively, wrapping it in a character class like `/a[*]b/`',
    answerIndex: 0,
    explanation:
      "Backslash-escaping is the primary technique, but MDN also notes that wrapping a special character in a character class (`[...]`) is often a valid alternative.",
  },
  {
    id: "js-238",
    question:
      "Why must a literal SLASH (`/`) inside a regex LITERAL (not the constructor) be escaped, e.g. `/\\/example\\/[a-z]+/i`?",
    options: [
      "Because an UNESCAPED slash would otherwise TERMINATE the regex literal pattern (since `/` is the literal's delimiter character)",
      "Because slashes are always invalid inside any regex, even with the constructor",
      "Because the `i` flag requires all slashes to be escaped",
      "Slashes never need escaping in a regex literal",
    ],
    answer:
      "Because an UNESCAPED slash would otherwise TERMINATE the regex literal pattern (since `/` is the literal's delimiter character)",
    answerIndex: 0,
    explanation:
      "Since `/` delimits the start/end of a regex literal, any literal slash you want to actually MATCH within the pattern must be escaped to avoid prematurely ending the literal.",
  },
  {
    id: "js-239",
    question:
      "In `/[A-Z]:\\\\/` (matching a literal backslash, as in Windows paths like `C:\\`), why are TWO backslashes needed?",
    options: [
      "Because to match a LITERAL backslash character, you must ESCAPE the backslash ITSELF — the first backslash escapes the second, so the pattern searches for a single literal backslash",
      "Because Windows paths always require doubled backslashes at the OS level, unrelated to regex",
      "Because `\\\\` represents two separate literal backslashes to match, not one",
      "This is a typo; only one backslash is actually needed",
    ],
    answer:
      "Because to match a LITERAL backslash character, you must ESCAPE the backslash ITSELF — the first backslash escapes the second, so the pattern searches for a single literal backslash",
    answerIndex: 0,
    explanation:
      "Since `\\` is the regex escape character, matching an actual backslash requires escaping it, resulting in `\\\\` in the pattern to represent one literal backslash.",
  },
  {
    id: "js-240",
    question:
      'Why do `/a\\*b/` and `new RegExp("a\\\\*b")` create the SAME regular expression, requiring an EXTRA level of backslash-escaping in the string-based constructor form?',
    options: [
      "Because when using the `RegExp` CONSTRUCTOR with a STRING, the backslash is ALSO an escape character AT THE STRING LITERAL LEVEL — so you must escape it once for the STRING (`\\\\`) and that escaped result then represents the SINGLE backslash needed for the REGEX escape",
      "Because the constructor form requires exactly double the escaping for every character, not just backslashes",
      "Because `new RegExp()` doesn't support escape sequences at all",
      "This statement is false; both forms actually require identical escaping",
    ],
    answer:
      "Because when using the `RegExp` CONSTRUCTOR with a STRING, the backslash is ALSO an escape character AT THE STRING LITERAL LEVEL — so you must escape it once for the STRING (`\\\\`) and that escaped result then represents the SINGLE backslash needed for the REGEX escape",
    answerIndex: 0,
    explanation:
      "This is a classic 'double escaping' gotcha: string literals and regex patterns both use `\\` as an escape character, so string-constructed regexes need doubled backslashes to represent a single regex-level escape.",
  },
  {
    id: "js-241",
    question:
      'What does `RegExp.escape()` do, e.g. `new RegExp(RegExp.escape("a*b"))`?',
    options: [
      'It returns a new string where ALL special characters in regex syntax are ESCAPED, letting you safely build a regex that matches a string LITERALLY (e.g. matching the exact text "a*b", not treating `*` as a quantifier)',
      "It removes all special characters from a string entirely",
      "It converts a regex pattern into a plain string for display",
      "It validates whether a string is a syntactically correct regex",
    ],
    answer:
      'It returns a new string where ALL special characters in regex syntax are ESCAPED, letting you safely build a regex that matches a string LITERALLY (e.g. matching the exact text "a*b", not treating `*` as a quantifier)',
    answerIndex: 0,
    explanation:
      "This utility function safely escapes arbitrary (possibly user-provided) strings for safe inclusion in a dynamically-constructed regex pattern, avoiding accidental special-character interpretation.",
  },
  {
    id: "js-242",
    question:
      "What does wrapping part of a regex pattern in PARENTHESES do, e.g. `/Chapter (\\d+)\\.\\d*/`?",
    options: [
      "It causes that part of the MATCHED SUBSTRING to be REMEMBERED (captured), so it can be RECALLED for later use",
      "It makes that part of the pattern OPTIONAL",
      "It has no functional effect and is purely for visual grouping",
      "It negates the enclosed pattern",
    ],
    answer:
      "It causes that part of the MATCHED SUBSTRING to be REMEMBERED (captured), so it can be RECALLED for later use",
    answerIndex: 0,
    explanation:
      "Parentheses create a CAPTURING GROUP, storing the matched substring for that portion of the pattern, accessible later via backreferences or the match result array.",
  },
  {
    id: "js-243",
    question:
      "Which RegExp methods return `true`/`false`, and which return `null` on a mismatch?",
    options: [
      "`test()` returns a BOOLEAN (`true`/`false`); `exec()` returns an ARRAY of match info OR `null` on a mismatch",
      "Both `test()` and `exec()` return booleans",
      "Both `test()` and `exec()` return `null` on mismatch",
      "`test()` returns `null` on mismatch; `exec()` returns a boolean",
    ],
    answer:
      "`test()` returns a BOOLEAN (`true`/`false`); `exec()` returns an ARRAY of match info OR `null` on a mismatch",
    answerIndex: 0,
    explanation:
      "These are the two `RegExp.prototype` methods MDN highlights, with clearly different return types for different use cases (simple existence check vs. detailed match info).",
  },
  {
    id: "js-244",
    question:
      "When you just want to know WHETHER a pattern is found in a string (without needing detailed match info), which methods does MDN recommend using for speed, and which methods offer more info but slower execution?",
    options: [
      "Use `test()` or `search()` for a quick yes/no answer; use `exec()` or `match()` for MORE INFORMATION but slower execution",
      "Always use `exec()` regardless of the use case, since it's fastest",
      "Use `replace()` for simple existence checks",
      "There's no performance distinction between any of these methods",
    ],
    answer:
      "Use `test()` or `search()` for a quick yes/no answer; use `exec()` or `match()` for MORE INFORMATION but slower execution",
    answerIndex: 0,
    explanation:
      "This is the explicit performance-vs-detail tradeoff MDN highlights when choosing between these method pairs.",
  },
  {
    id: "js-245",
    question:
      "Comparing `'cdbbdbsbz'.match(/d(b+)d/g)` (returns `[\"dbbd\"]`) with `/d(b+)d/g.exec('cdbbdbsbz')` (returns `['dbbd', 'bb', index: 1, input: 'cdbbdbsbz']`), what key difference does this illustrate?",
    options: [
      "With the global (`g`) flag, `match()` returns just the ARRAY of matched STRINGS, while `exec()` (called once) returns a RICHER result including the CAPTURING GROUP (`'bb'`), the match's `index`, and the original `input`",
      "They always return identical results in every case",
      "`match()` always returns more detail than `exec()`",
      "`exec()` never returns capturing group information",
    ],
    answer:
      "With the global (`g`) flag, `match()` returns just the ARRAY of matched STRINGS, while `exec()` (called once) returns a RICHER result including the CAPTURING GROUP (`'bb'`), the match's `index`, and the original `input`",
    answerIndex: 0,
    explanation:
      "This exact comparison is drawn from the page: with a global flag, `match()` collects all whole-match strings, while a single `exec()` call gives one detailed match result including capture groups and position metadata.",
  },
  {
    id: "js-246",
    question:
      "What does the `lastIndex` property of a regex object (like `myRe.lastIndex`) track, and under what condition is it actually SET?",
    options: [
      "It tracks the INDEX at which to start the NEXT match; it is set ONLY IF the regular expression uses the GLOBAL (`g`) flag",
      "It always tracks the index of the FIRST match, regardless of flags",
      "It's set for every regex regardless of flags",
      "It tracks the total number of matches found so far",
    ],
    answer:
      "It tracks the INDEX at which to start the NEXT match; it is set ONLY IF the regular expression uses the GLOBAL (`g`) flag",
    answerIndex: 0,
    explanation:
      "`lastIndex` is specifically tied to stateful, repeated matching enabled by the `g` flag — without it, this property isn't meaningfully updated.",
  },
  {
    id: "js-247",
    question:
      "Why does using a regex created inline (via an object initializer, e.g. `/d(b+)d/g.exec(...)`) WITHOUT assigning it to a variable prevent you from later checking its `lastIndex`?",
    options: [
      "Because EVERY occurrence of an inline regex literal is a NEW, SEPARATE regex object — so referencing `/d(b+)d/g.lastIndex` again creates a DIFFERENT object with its own fresh `lastIndex` (starting at `0`), not the SAME object that was just executed",
      "Because inline regex literals never support the `lastIndex` property at all",
      "Because `lastIndex` is deprecated and shouldn't be used regardless",
      "Because global flags disable the `lastIndex` property entirely",
    ],
    answer:
      "Because EVERY occurrence of an inline regex literal is a NEW, SEPARATE regex object — so referencing `/d(b+)d/g.lastIndex` again creates a DIFFERENT object with its own fresh `lastIndex` (starting at `0`), not the SAME object that was just executed",
    answerIndex: 0,
    explanation:
      "This is exactly the pitfall demonstrated: assigning the regex to a variable first (`const myRe = /d(b+)d/g;`) ensures you're referencing the SAME object across calls; inline literals create fresh instances each time they're written.",
  },
  {
    id: "js-248",
    question: "What does the `g` flag do, and what does the `i` flag do?",
    options: [
      "`g` enables a GLOBAL search (find all matches, not just the first); `i` enables CASE-INSENSITIVE search",
      "`g` enables case-insensitive search; `i` enables global search",
      "`g` matches only the FIRST occurrence; `i` matches ALL occurrences",
      "Both flags do the same thing: enable multiline matching",
    ],
    answer:
      "`g` enables a GLOBAL search (find all matches, not just the first); `i` enables CASE-INSENSITIVE search",
    answerIndex: 0,
    explanation:
      "These are two of the most commonly used regex flags, each corresponding to a readable property (`global` and `ignoreCase` respectively) on the resulting `RegExp` object.",
  },
  {
    id: "js-249",
    question:
      "What does the `m` (multiline) flag change about how `^` and `$` behave?",
    options: [
      "Without `m`, `^`/`$` match the start/end of the ENTIRE string; WITH `m`, they match the start/end of EACH LINE within a multiline input string instead",
      "The `m` flag has no effect on `^`/`$`, only on `.`",
      "The `m` flag disables `^`/`$` entirely",
      "The `m` flag makes `^`/`$` match only the very middle of the string",
    ],
    answer:
      "Without `m`, `^`/`$` match the start/end of the ENTIRE string; WITH `m`, they match the start/end of EACH LINE within a multiline input string instead",
    answerIndex: 0,
    explanation:
      "This flag is essential for line-by-line anchoring in multiline text, rather than only matching at the very beginning/end of the whole input.",
  },
  {
    id: "js-250",
    question:
      "Once a regex has been CREATED (e.g. `const re = /pattern/flags;`), can its flags be ADDED or REMOVED later?",
    options: [
      "No — 'the flags are an INTEGRAL PART of a regular expression. They CANNOT be added or removed later.'",
      "Yes, flags can be freely modified at any time via a `.setFlags()` method",
      "Yes, but only the `g` flag can be changed after creation",
      "Flags can be changed, but only by re-assigning the whole variable to a NEW literal with the SAME pattern (this is technically true but not what MDN states — MDN says flags are fixed)",
    ],
    answer:
      "No — 'the flags are an INTEGRAL PART of a regular expression. They CANNOT be added or removed later.'",
    answerIndex: 0,
    explanation:
      "Flags are baked into the regex at creation time and are immutable afterward — to change flags, you must create an entirely new `RegExp` instance.",
  },
  {
    id: "js-251",
    question:
      "When you call `exec()` REPEATEDLY on the SAME global-flagged regex object against the SAME string (e.g. `re.exec(str)` called multiple times), what happens, and what does it return once all matches are exhausted?",
    options: [
      "Each call returns the NEXT match iteratively (advancing via `lastIndex`), and once there are no more matches, it returns `null`",
      "Each call returns ALL matches every time, identically",
      "Only the first call ever returns a match; subsequent calls always throw",
      "It returns an array containing every match on the FIRST call already",
    ],
    answer:
      "Each call returns the NEXT match iteratively (advancing via `lastIndex`), and once there are no more matches, it returns `null`",
    answerIndex: 0,
    explanation:
      "This is the stateful, iterative behavior of `exec()` with the `g` flag — contrasted with `match()`, which instead returns ALL matches at once in a single call (without per-match position info).",
  },
  {
    id: "js-252",
    question:
      'What does the `u` ("unicode") flag enable, and what specific feature does MDN highlight as important within unicode mode?',
    options: [
      "It creates regular expressions supporting matching against UNICODE text, treating the pattern as a sequence of UNICODE CODE POINTS; an important enabled feature is UNICODE PROPERTY ESCAPES (e.g. `\\p{L}` to match any Unicode 'letter')",
      "It converts all matches to uppercase automatically",
      "It disables case sensitivity permanently",
      "It only affects how the regex is displayed in error messages",
    ],
    answer:
      "It creates regular expressions supporting matching against UNICODE text, treating the pattern as a sequence of UNICODE CODE POINTS; an important enabled feature is UNICODE PROPERTY ESCAPES (e.g. `\\p{L}` to match any Unicode 'letter')",
    answerIndex: 0,
    explanation:
      "The `u` flag changes how the regex engine interprets and processes the pattern with respect to Unicode code points, unlocking features like `\\p{...}` Unicode property escapes.",
  },
]
