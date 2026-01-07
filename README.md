**Question 1**

## What React does :

The count only increases by **1**.

---

## Why this happens (the misunderstanding)

### ❌ Incorrect mental model

> “Each `setCount` runs immediately and updates `count`.”

---

## The Mental Model Issue

The example for Question 1 demonstrates a **classic React misunderstanding** about state updates being asynchronous and batched.  
When you call `setCount(count + 1)` twice:

- Both calls use the **same stale `count` value** (0 on first click)
- React batches these updates in the same render cycle
- Result: both set `count` to **1**, do not incrementing sequentially to **2**

---

## Expected vs Actual

- **Expected**: Clicking **"Increment Twice"** would add 2 to the count
- **Actual**: It only adds 1
- **Misunderstanding**: Not understanding that state updates are asynchronous and that `count` is a **stale value captured in the closure**

**Question 2** _(comparison)_

# State Management: Comparative Analysis

Here's the markdown table:

| Approach      | Strength               | Weakness                  |
| ------------- | ---------------------- | ------------------------- |
| Prop Drilling | Simple, explicit       | Poor scalability          |
| Context       | Removes drilling       | Can cause over-rendering  |
| useReducer    | Predictable & scalable | Slightly more boilerplate |

## Cognitive Complexity

-**Prop Drilling**: Low at small scale but increases rapidly as components grow.
-**context**: Medium — requires understanding providers and consumers
-**useReducer**: Higher upfront but clearer mental model for complex logic

## Ease of Change

- **Prop Drilling**: Hard — changes require updating many component props
- **context**: Easier — shared state accessible anywhere in the tree
-**useReducer** : Easiest — state transitions are centralized

  ## Risk of Bugs

  -**Prop Drilling** : High — easy to mis-wire props
  -**context**: Medium — accidental re-renders possible
  =**useReducer** : Low — explicit actions reduce unintended state changes

## Scalability Verdict

Best scaling solution: **useReducer** for production application

**Why:**
-Single source of truth,Predictable state transitions
-Centralized business logic
-Easier testing
-Extensible to Context + Reducer or external state libraries
