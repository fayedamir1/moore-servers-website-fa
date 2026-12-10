// رسم أعمدة أفقية، مع خيار المقياس اللوغاريتمي
function bars(id,data,log,unit=''){
  const v=x=>log?Math.log10(x):x;
  const min=log?Math.min(...data.map(d=>v(d[1])))-1:0;
  const max=unit==='%'?100:Math.max(...data.map(d=>v(d[1])));
  document.getElementById(id).innerHTML=data.map(([name,n])=>{
    const w=(v(n)-min)/(max-min)*100;
    const label=n&&(n<0.01||n>=1e6)?n.toExponential(1):n.toLocaleString('en');
    return `<div class="row"><span>${name}</span><span><i style="width:${w}%"></i></span><b>${label}${unit}</b></div>`;
  }).join('');
}
