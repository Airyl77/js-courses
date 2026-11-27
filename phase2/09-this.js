'use strict';
// Phase 2, topic 2: this & execution context

// ─── 1. Predict (easy) ───
// Write your prediction for each value before running.
{
  const a = { name: 'A', get() { return this?.name; } };
  const b = { name: 'B', get: a.get };
  const g = a.get;
  console.log('1:', a.get(), b.get(), g());
  // Prediction:
}

// ─── 2. Borrow a method ───
// Invoke summary on port three ways: call, apply, and bind (with sep preset).
{
  function summary(sep, unit) {
    return [this.name, this.speed].join(sep) + unit;
  }
  const port = { name: 'xe-1', speed: 10 };
  // Your code:
  
}

// ─── 3. Fix the timer ───
// Make it print "session 42 expired" in three different ways.
{
  const session = {
    id: 42,
    expire() { console.log(`session ${this.id} expired`); },
  };
  setTimeout(session.expire, 100); // broken
  // Your three fixes:
}

// ─── 4. Predict and explain ───
// Predict and explain each value. Then fix regular()
// without using an arrow or bind.
{
  const node = {
    name: 'mme',
    regular() { return [1].map(function () { return this?.name; }); },
    arrow() { return [1].map(() => this?.name); },
    lit: () => this?.name,
  };
  console.log('4:', node.regular(), node.arrow(), node.lit());
  // Prediction and explanation:
}

// ─── 5. Predict (tricky) ───
{
  function Peer(name) { this.name = name; }
  const x = {}, y = {};
  const Bound = Peer.bind(x);
  Bound.call(y, 'first');
  const z = new Bound('second');
  console.log('5:', x.name, y.name, z.name);
  // Prediction and explanation:
}

// ─── 6. myBind ───
// Implement without using .bind. Must support partial arguments
// and return fn's result.
{
  function myBind(fn, ctx, ...preset) {
    // Your code
  }
  // Your tests:
}

// ─── 7. myCall (trickiest) ───
// Implement without call, apply, bind or Reflect. Assume ctx is an object.
// It must leave no visible trace on ctx (even if fn throws)
// and must not overwrite any existing property.
{
  function myCall(fn, ctx, ...args) {
    // Your code
  }
  // Your tests:
}