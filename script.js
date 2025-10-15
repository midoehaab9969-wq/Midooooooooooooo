
// Simple interactivity: when clicking red mark, open the payment (demo) page.
// No real payment, no external calls.
document.getElementById('redMark').addEventListener('click', function(e){
  window.location.href = 'payment.html';
});
document.getElementById('rechargeBtn').addEventListener('click', function(){
  alert('هذا ديمو تجريبي - لا توجد عملية دفع حقيقية.');
});
// allow selecting cards visually
document.querySelectorAll('.grid .card').forEach(c => {
  c.addEventListener('click', ()=>{
    document.querySelectorAll('.grid .card').forEach(x=>x.classList.remove('selected'));
    c.classList.add('selected');
  });
});
