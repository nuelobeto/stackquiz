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
]
