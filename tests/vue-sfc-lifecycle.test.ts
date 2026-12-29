import { afterEach, assert, test } from 'poku';
import { cleanup, render, screen, waitFor } from '../src/index.ts';
import GreetingCard from './__fixtures__/GreetingCard.vue';
import UnmountWatcher from './__fixtures__/UnmountWatcher.vue';

afterEach(cleanup);

await test('waitFor retries a failed assertion and returns the updated greeting', async () => {
  const view = render(GreetingCard, { props: { name: 'Ada' } });
  let attempts = 0;

  const greeting = await waitFor(async ({ bind }) => {
    assert.strictEqual(typeof bind, 'function');
    const text = screen.getByRole('heading').textContent;
    if (++attempts === 1)
      await view.rerender(GreetingCard, { props: { name: 'Grace' } });
    assert.strictEqual(text, 'Hello Grace');
    return text;
  });

  assert.strictEqual(attempts, 2);
  assert.strictEqual(greeting, 'Hello Grace');
});

test('rerender updates props and unmount lifecycle callbacks fire', async () => {
  const view = render(GreetingCard, {
    props: { name: 'Ada' },
  });

  assert.strictEqual(
    screen.getByRole('heading', { level: 3 }).textContent,
    'Hello Ada'
  );

  await view.rerender(GreetingCard, {
    props: { name: 'Grace' },
  });

  assert.strictEqual(
    screen.getByRole('heading', { level: 3 }).textContent,
    'Hello Grace'
  );

  let cleaned = false;

  const lifecycleView = render(UnmountWatcher, {
    props: {
      onCleanup: () => {
        cleaned = true;
      },
    },
  });

  assert.strictEqual(cleaned, false);
  lifecycleView.unmount();
  assert.strictEqual(cleaned, true);
});
