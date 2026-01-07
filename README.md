# Question 1

## What React Actually Does
The count only increases by **1**.

---

## Why This Happens (The Misunderstanding)

### ❌ Incorrect Mental Model
> “Each `setCount` runs immediately and updates `count`.”

---

### ✅ What’s Really Happening (React’s Mental Model)

The example demonstrates a **classic React misunderstanding** about state updates being **asynchronous and batched**.

When `setCount(count + 1)` is called twice:

- Both calls read the **same stale `count` value** (0 on the first click)
- React **batches** both updates within the same render cycle
- Both updates resolve to setting `count` to **1**

**Final result:** the count increases by **1**, not **2**.

---

## Expected vs Actual Behavior

- **Expected**: Clicking **"Increment Twice"** should increase the count by **2**
- **Actual**: The count increases by **1**
- **Misunderstanding**: Failing to recognize that state updates are asynchronous and that `count` is a **render-scoped snapshot captured in a closure**

---

# Question 2 (Comparison)

## State Management: Comparative Analysis

| Approach        | Strength                         | Weakness                     |
|-----------------|----------------------------------|------------------------------|
| Prop Drilling   | Simple and explicit              | Poor scalability             |
| Context         | Eliminates prop drilling         | Can cause unnecessary re-renders |
| useReducer      | Predictable and scalable         | Slightly more boilerplate    |

---

## Cognitive Complexity

- **Prop Drilling**: Low at small scale, but increases rapidly as the component tree grows
- **Context**: Medium — requires understanding providers and consumers
- **useReducer**: Higher upfront cost, but offers a clearer mental model for complex logic

---

## Ease of Change

- **Prop Drilling**: Difficult — changes often require updating props across multiple components
- **Context**: Easier — shared state can be accessed anywhere within the provider tree
- **useReducer**: Easiest — state transitions are centralized and explicit

---

## Risk of Bugs

- **Prop Drilling**: High — easy to mis-wire or forget props
- **Context**: Medium — risk of accidental over-rendering
- **useReducer**: Low — explicit actions reduce unintended state mutations

---

## Scalability Verdict

**Best scaling solution:** **useReducer** for production applications

### Why?
- Single source of truth
- Predictable state transitions
- Centralized business logic
- Easier testing and debugging
- Extensible to **Context + Reducer** or external state management libraries
