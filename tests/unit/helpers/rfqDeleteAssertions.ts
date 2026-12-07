import { waitFor } from '@testing-library/react';
import { expect, type Mock } from 'vitest';

interface MissingRfqIdDeleteMocks {
  navigate: Mock;
  deleteApplication: Mock;
  setShowRFQDeleteModal: Mock;
}

export const expectMissingRfqIdDeleteEffects = async ({
  navigate,
  deleteApplication,
  setShowRFQDeleteModal,
}: MissingRfqIdDeleteMocks) => {
  await waitFor(() => {
    expect(navigate).toHaveBeenCalledWith('/');
  });

  expect(deleteApplication).not.toHaveBeenCalled();
  expect(setShowRFQDeleteModal).toHaveBeenCalledWith(false, '');
};
