# Keeping codebases clean

Do a comprehensive audit of this project and look for things we could simplify, improve or make more efficient.

- What are we unnecessarily hand-rolling that could be handled by native browser APIs, modern CSS or dependencies we already use?
- What are we solving with JavaScript that could be solved entirely with CSS?
- Where do we have unnecessary state, effects, refs or memoization?
- Where can we avoid expensive computations, unnecessary re-renders or layout thrashing?
- Which components, abstractions and utilities are more complex than they need to be?
- Where are we fighting the framework instead of using its built-in features?
- Where could we improve perceived performance through immediate feedback, optimistic updates or preventing layout shifts?
- What code could we delete entirely without changing the user experience?

Prioritize simplicity, readability, maintainability and performance. Avoid premature optimization and unnecessary abstractions. Prefer explicit, readable code over clever solutions.

Provide concrete examples from the codebase and prioritize findings by impact.

Before suggesting how to improve something, question whether we even need it in the first place.
