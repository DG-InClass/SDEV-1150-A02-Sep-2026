# Lesson 24 - Unit Testing Fundamentals

**Test-Driven Development** (TDD) is the idea that we write the *specifications* (requirements) of our software as executable code. We write the tests/specs *before* we write the code that makes the tests pass.

To set up our test project, we will run the following in the `~/inclass/24/demo/` folder:

```ps
pnpm init
pnpm add -D -E vitest @vitest/coverage-v8
```

## Red-Green-Refactor

When writing software, we start with a **failing test**; this is the "Red" part of the "Red-Green-Refactor" cycle. From there, we write the code to get the test to pass; this the "Green" part of the cycle.