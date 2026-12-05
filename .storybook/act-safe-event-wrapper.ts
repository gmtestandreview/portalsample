import { configure, getConfig } from 'storybook/test';

/**
 * Keeps Testing Library's `eventWrapper` (Storybook wraps it in React's `act`)
 * from running while React is removing DOM nodes during a commit.
 *
 * user-event listens for `blur` on the whole document and, when an input's value
 * changed since it took focus, dispatches the `change` event browsers would fire.
 * Removing a focused, edited input makes the browser blur it synchronously inside
 * React's commit, so that dispatch reaches `eventWrapper` -> `act()` with React in
 * its commit phase. Leaving the `act` scope flushes React's sync work, which throws
 * "Should not already be working" and leaves React's `isFlushingWork` latched on:
 * every later render on the page (the next stories included) never commits.
 *
 * While a node is being removed the wrapper calls the callback directly, which is
 * what a real browser does: React handles an event raised inside its own commit
 * through its normal event system, and the work it schedules runs afterwards.
 */
// Testing Library types `eventWrapper` as returning void, but it returns the
// callback's result and user-event reads it, so the wrapper passes it through.
type EventWrapper = (callback: () => unknown) => unknown;

let removalDepth = 0;
let isRemoveChildTracked = false;
let installedWrapper: EventWrapper | undefined;

const trackNodeRemoval = () => {
  if (isRemoveChildTracked) {
    return;
  }
  const removeChild: unknown = Reflect.get(Node.prototype, 'removeChild');
  if (typeof removeChild !== 'function') {
    return;
  }
  isRemoveChildTracked = true;
  Object.defineProperty(Node.prototype, 'removeChild', {
    configurable: true,
    writable: true,
    value: function trackedRemoveChild(this: Node, child: Node): unknown {
      removalDepth += 1;
      try {
        const removed: unknown = Reflect.apply(removeChild, this, [child]);
        return removed;
      } finally {
        removalDepth -= 1;
      }
    },
  });
};

/**
 * Safe to call before every story: it wraps whatever `eventWrapper` is current
 * (the renderer installs its `act` wrapper in its own `beforeAll`, whose order
 * relative to the project's is not something to depend on) and does nothing
 * while that wrapper is already ours.
 */
export const installActSafeEventWrapper = () => {
  const config = getConfig();
  const current: EventWrapper = config.eventWrapper.bind(config);
  if (config.eventWrapper === installedWrapper) {
    return;
  }
  trackNodeRemoval();
  const wrapper: EventWrapper = (callback) =>
    removalDepth > 0 ? callback() : current(callback);
  installedWrapper = wrapper;
  configure({ eventWrapper: wrapper });
};
