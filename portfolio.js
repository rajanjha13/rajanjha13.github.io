// Counts by date_added from Netflixcontentinsights/netflix_titles.csv, 2015–2020.
const movies = [56,253,839,1237,1424,1284];
const shows = [26,176,349,412,592,595];
const series = [movies.map((v,i)=>v+shows[i]), movies, shows];
const filters = document.querySelectorAll('.filters button');
function render(index){
  filters.forEach((b,i)=>b.setAttribute('aria-pressed', String(i===index)));
  document.getElementById('plot').innerHTML = series[index].map((value,i)=>
    '<div class="bar"><strong>'+value.toLocaleString('en-US')+'</strong><span style="height:'+value/26+'%"></span>'+(2015+i)+'</div>'
  ).join('');
}
filters.forEach((b,i)=>b.onclick=()=>render(i));
render(0);
const ref = document.getElementById('ref');
function reconcile(){
  document.getElementById('result').textContent = ref.value==='A'
    ? '₹1,000 paid. Invoice A is ₹500 overpaid and invoice B is ₹500 short.'
    : '₹1,000 paid. Both invoices match, with ₹0 outstanding.';
}
ref.onchange=reconcile;
reconcile();
