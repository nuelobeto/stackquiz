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
]
