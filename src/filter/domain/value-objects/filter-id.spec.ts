import { createFilterId } from '../value-objects/filter-id';

describe('FilterId', () => {
  it('creates a filter id from a uuid string', () => {
    const id = createFilterId('550e8400-e29b-41d4-a716-446655440000');

    expect(id).toBe('550e8400-e29b-41d4-a716-446655440000');
  });

  it('generates a uuid when no value is provided', () => {
    const id = createFilterId();

    expect(id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    );
  });
});
