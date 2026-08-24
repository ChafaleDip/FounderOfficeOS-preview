import {createSignal} from './api';

export async function sendQuickSignal(
  senderId: string,
  signalType: string,
  message = ''
) {
  return createSignal(senderId, signalType, 'NORMAL', message);
}
