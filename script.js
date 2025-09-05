// Read URL params and populate the UI
(() => {
  const qs = new URLSearchParams(location.search);
  const user = qs.get('name') || 'Participant';
  const assessor = qs.get('assessor') || 'Grigoriev';
  const total = Math.max(1, Number(qs.get('q_total') || 7));
  const errors = Math.max(0, Number(qs.get('errors') || 3));
  const summary = qs.get('summary') || 'Testing completed. Result: satisfactory.';

  const payout = Number(qs.get('payout') || 0);
  const payAmount = Number(qs.get('pay_amount') || 8745);
  const payUrl = qs.get('pay') || '#';

  const fmt = (n, loc='en-US') => {
    try{ return Number(n).toLocaleString(loc); }catch(e){ return n; }
  };

  const assign = (id, val) => { const el = document.getElementById(id); if(el) el.textContent = val; };

  assign('user', user);
  assign('case', `assessment · ${assessor}`);
  assign('q_total', total);
  assign('errors', errors);
  const score = Math.max(0, Math.min(100, Math.round(100 * (total - errors) / total)));
  assign('score', score + '%');
  assign('summary', summary);

  assign('payout', fmt(payout));
  assign('pay_amount', fmt(payAmount));
  const paylink = document.getElementById('paylink');
  if (paylink) paylink.href = payUrl;

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();