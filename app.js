const ids = ['bitcoin','ethereum','monero','litecoin','ravencoin'];
const labels = {bitcoin:'BTC',ethereum:'ETH',monero:'XMR',litecoin:'LTC',ravencoin:'RVN'};
const fmt = n => new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(n || 0);
const $ = id => document.getElementById(id);
async function loadPrices(){
  const label=$('connectionLabel'), refresh=$('refreshBtn');
  refresh.disabled=true; refresh.textContent='…';
  try{
    const url='https://api.coingecko.com/api/v3/simple/price?ids='+ids.join(',')+'&vs_currencies=idr';
    const res=await fetch(url,{headers:{accept:'application/json'}}); if(!res.ok) throw new Error('HTTP '+res.status);
    const data=await res.json();
    document.querySelectorAll('.coin-card').forEach((card,i)=>{
      const item=data[ids[i]], price=card.querySelector('.coin-price');
      price.textContent=item && Number.isFinite(item.idr)?fmt(item.idr):'Data tidak tersedia';
    });
    label.textContent='Data pasar live'; $('updatedAt').textContent='Diperbarui '+new Date().toLocaleTimeString('id-ID');
  }catch(e){
    label.textContent='API tidak tersedia'; $('updatedAt').textContent='Gagal mengambil data · coba lagi nanti';
    document.querySelectorAll('.coin-price').forEach(el=>{if(el.textContent==='Memuat…')el.textContent='Tidak tersedia';});
  }finally{refresh.disabled=false;refresh.textContent='↻';}
}
function calculate(){
 const watts=Math.max(0,Number($('watts').value)||0), rate=Math.max(0,Number($('electricity').value)||0), revenue=Math.max(0,Number($('revenue').value)||0), fees=Math.max(0,Number($('fees').value)||0);
 const cost=watts/1000*24*rate, net=revenue-cost-fees;
 $('powerCost').textContent=fmt(cost); $('netResult').textContent=fmt(net);
 const complete=watts>0&&rate>0&&revenue>0;
 const verdict=$('verdict');
 if(!complete){verdict.textContent='Data belum lengkap';verdict.className='pill neutral';}
 else if(net>0){verdict.textContent='Surplus estimasi';verdict.className='pill positive';}
 else {verdict.textContent='Tidak layak pada input ini';verdict.className='pill negative';}
}
['watts','electricity','revenue','fees','hardware'].forEach(id=>$(id).addEventListener('input',calculate));
$('refreshBtn').addEventListener('click',loadPrices);
loadPrices(); calculate();
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
