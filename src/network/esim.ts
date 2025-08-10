import api from '../api';

export function esimRedemption(payload: {
  email: string;
  phone: string;
  pnr: string;
}) {
  return api.post('/esim/redemption', payload);
}

export function checkQuota(payload: {
  iccid: string;
}) {
  return api.get('/esim/quota', { params: payload });
}
