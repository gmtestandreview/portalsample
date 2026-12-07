import preview from '../../../../../.storybook/preview';
import { expect, fn } from 'storybook/test';
import RhfForm from '.';

const meta = preview.meta({
  component: RhfForm,
  args: {
    initialValues: { name: 'Ada' },
    onSubmit: fn(),
  },
});

export const RenderFunctionCanBlockAndResumeSubmission = meta.story({
  render: (args) => (
    <RhfForm {...args}>
      {(api) => (
        <>
          <button
            type='button'
            onClick={() => {
              api.setSubmitBlocked(true);
            }}
          >
            Block submit
          </button>
          <button
            type='button'
            onClick={() => {
              api.setSubmitBlocked(false);
            }}
          >
            Resume submit
          </button>
          <button type='button' onClick={() => void api.submit('next')}>
            Submit form
          </button>
        </>
      )}
    </RhfForm>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Block submit' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Submit form' }));
    await expect(args.onSubmit).not.toHaveBeenCalled();
    await userEvent.click(
      canvas.getByRole('button', { name: 'Resume submit' }),
    );
    await userEvent.click(canvas.getByRole('button', { name: 'Submit form' }));
    await expect(args.onSubmit).toHaveBeenCalledTimes(1);
  },
});
