import {Filter} from 'bad-words';
const filter = new Filter();

export function moderateMessage(message) {
  return filter.isProfane(message);
}
