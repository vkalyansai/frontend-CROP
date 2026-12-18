import { CROPS, cropById } from './crops';

describe('supported crops', () => {
  it('contains exactly the crop keys accepted by the API', () => {
    expect(CROPS.map(c => c.id)).toEqual(['tomato', 'potato', 'rice', 'chilli', 'wheat']);
  });

  it('looks up a selected crop', () => {
    expect(cropById('tomato')?.name).toBe('Tomato');
  });
});
