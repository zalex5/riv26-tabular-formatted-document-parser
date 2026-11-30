import { getFileType } from './getFileType';

test.each([
  ['report.pdf', 'pdf'],
  ['Q1.report.pdf', 'pdf'],
  ['my.financial.data.pdf', 'pdf'],
  ['report.PDF', 'pdf'],
  ['scan.JPeg', 'jpeg'],
  ['noextension', ''],
])('getFileType(%s) = %s', (name, expected) => {
  expect(getFileType(name)).toBe(expected);
});
