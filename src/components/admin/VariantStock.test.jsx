import { render, screen } from '@testing-library/react';
import VariantStock from './VariantStock';

test('muestra las combinaciones vinculadas, incluso agotadas o sin dato', () => {
  render(<VariantStock expanded variants={[
    { size: 'M', color: 'Negro', stock: 3 },
    { size: 'M', color: 'Azul', stock: 0 },
    { size: 'L', color: 'Azul' },
  ]} />);
  expect(screen.getByRole('table').closest('details')).toHaveAttribute('open');
  expect(screen.getByRole('row', { name: 'M Negro 3' })).toBeVisible();
  expect(screen.getByRole('row', { name: 'M Azul 0 · Agotado' })).toBeVisible();
  expect(screen.getByRole('row', { name: 'L Azul Sin dato' })).toBeVisible();
});

test('omite el desglose sin variantes', () => {
  const { container } = render(<VariantStock variants={[]} />);
  expect(container).toBeEmptyDOMElement();
});
