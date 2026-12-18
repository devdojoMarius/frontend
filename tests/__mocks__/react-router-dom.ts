import { vi } from 'vitest';

export const mockUseNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const mod =
    await vi.importActual<typeof import('react-router-dom')>(
      'react-router-dom',
    );
  return {
    ...mod,
    useNavigate: (): typeof mockUseNavigate => mockUseNavigate,
  };
});
