// Frame, ID, dataset, measured [attribute bpp, YUV-PSNR, Y-PSNR] by codec,
// then [BD-rate (%), shared PSNR interval (dB), overlap fraction] by metric and reference.
(() => {
  'use strict';
  const frames = [["Longdress","1300","8iVFB",[[[0.026612,24.9503,23.4232],[0.070781,26.7713,25.2393],[0.207952,29.627,28.1988],[0.516571,32.8948,31.6038],[1.183348,36.9316,35.8734],[2.284846,41.1855,40.4279]],[[0.10598,27.6678,26.5082],[0.161628,29.1036,28.096],[0.247012,30.7181,29.892],[0.347379,32.0016,31.3095],[0.511143,33.6732,32.828],[0.656594,34.5484,33.7906],[1.128427,38.2172,37.4814],[1.484814,39.9784,39.4744],[1.900737,41.5286,41.3195]],[[0.10075,28.2876,27.4358],[0.157321,29.9053,29.0972],[0.234368,31.4461,30.7291],[0.34131,33.0003,32.3827],[0.494211,34.6696,34.1602],[0.702676,36.4285,36.0608],[0.99037,38.4112,38.2133],[1.352958,40.4587,40.4428],[1.813573,42.6452,42.877]]],[[[-33.8478,28.2876,41.1855,0.7289],[-19.9329,28.2876,41.5286,0.8841]],[[-42.5379,27.4358,40.4279,0.6678],[-23.9309,27.4358,41.3195,0.8482]]]],["Loot","1200","8iVFB",[[[0.005752,32.2675,29.2542],[0.012676,33.8748,30.7194],[0.036946,36.1257,32.9335],[0.102185,38.7606,35.7961],[0.250575,41.8522,39.2927],[0.532085,44.9424,42.8741]],[[0.020534,35.0038,31.3385],[0.027449,35.7993,32.2488],[0.04234,37.0009,33.681],[0.067703,38.2901,35.2149],[0.115109,40.0198,37.1399],[0.177299,41.6453,39.0791],[0.252412,43.1267,40.8312],[0.340461,44.2788,42.1326],[0.448487,45.6511,43.6802]],[[0.026365,35.8094,32.359],[0.039449,36.9534,33.6284],[0.060857,38.1659,35.0964],[0.096174,39.6568,36.8702],[0.143094,41.1422,38.6385],[0.206217,42.6914,40.4468],[0.292487,44.2487,42.294],[0.398477,45.7357,44.042],[0.539595,47.2527,45.7985]]],[[[-30.0149,35.8094,44.9424,0.6095],[-8.5945,35.8094,45.6511,0.8035]],[[-30.3155,32.359,42.8741,0.6356],[-10.8522,32.359,43.6802,0.7829]]]],["Redandblack","1550","8iVFB",[[[0.016133,29.6407,28.7181],[0.038908,31.612,30.7483],[0.097908,33.9482,33.0352],[0.230089,36.6132,35.6963],[0.534181,39.7756,38.9774],[1.14643,43.242,42.6246]],[[0.050405,32.0763,31.5896],[0.069263,33.0168,32.6603],[0.101434,34.1562,33.9388],[0.155282,35.3052,35.2633],[0.258648,37.0902,36.986],[0.344763,38.144,38.2125],[0.497648,40.241,39.8914],[0.670658,41.6127,41.4555],[0.876536,42.7597,42.8246]],[[0.040396,32.8503,32.6989],[0.058567,33.8995,33.8597],[0.086979,35.0741,35.0221],[0.132444,36.4372,36.3982],[0.200619,37.9269,37.9097],[0.290936,39.388,39.4643],[0.425946,40.964,41.2079],[0.611499,42.5639,42.9976],[0.870908,44.2788,44.9048]]],[[[-39.4056,32.8503,43.242,0.7099],[-34.5434,32.8503,42.7597,0.8121]],[[-52.4086,32.6989,42.6246,0.6132],[-37.5313,32.6989,42.8246,0.7605]]]],["Soldier","0690","8iVFB",[[[0.009263,29.9362,25.9074],[0.025026,31.699,27.7993],[0.072809,34.1837,30.5324],[0.184962,37.0631,33.803],[0.421945,40.3829,37.5894],[0.864648,43.8013,41.5577]],[[0.034172,32.7154,28.4403],[0.051331,33.9274,29.921],[0.084401,35.5441,31.8748],[0.125375,36.9437,33.578],[0.19042,38.6782,35.4771],[0.290474,40.5279,37.6758],[0.397065,42.0689,39.4573],[0.555289,43.3692,41.2455],[0.72611,44.8989,42.9046]],[[0.051383,34.1155,30.1019],[0.077144,35.3997,31.7103],[0.115091,36.7489,33.4215],[0.168185,38.2412,35.2571],[0.237005,39.7364,37.0539],[0.326842,41.2945,38.868],[0.450762,42.9187,40.7575],[0.61008,44.5815,42.7047],[0.818665,46.3618,44.7164]]],[[[-34.1375,34.1155,43.8013,0.5897],[-5.2637,34.1155,44.8989,0.7902]],[[-34.4026,30.1019,41.5577,0.6091],[-8.0732,30.1019,42.9046,0.7866]]]],["Basketball","0200","Owlii",[[[0.010138,31.2897,27.9469],[0.021602,33.3152,30.2208],[0.052679,35.9127,33.2118],[0.120007,38.6237,36.3448],[0.2665,41.4581,39.6357],[0.573693,44.2113,42.798]],[[0.027138,34.5875,31.3825],[0.03583,35.7847,32.8776],[0.050107,37.0044,34.4375],[0.070403,38.142,35.8921],[0.103228,39.6787,37.6757],[0.145307,40.9001,39.1672],[0.272348,42.649,41.1927],[0.3849,44.0678,42.8011],[0.528519,45.2337,44.1282]],[[0.032564,35.7754,32.8271],[0.043325,36.8772,34.2841],[0.060416,38.0513,35.7718],[0.0845,39.3448,37.4304],[0.117858,40.6109,38.9798],[0.164458,41.8319,40.435],[0.23479,43.0818,41.9254],[0.334361,44.288,43.3431],[0.48842,45.5733,44.8351]]],[[[-42.2065,35.7754,44.2113,0.5906],[-14.8861,35.7754,45.2337,0.861]],[[-44.8602,32.8271,42.798,0.5904],[-17.4376,32.8271,44.1282,0.8401]]]],["Dancer","0001","Owlii",[[[0.013743,30.5153,27.0758],[0.028739,32.6097,29.4328],[0.065478,35.2732,32.3626],[0.146864,38.0363,35.4691],[0.323458,41.0164,38.8982],[0.667987,43.8851,42.2026]],[[0.034095,33.8261,30.6651],[0.044397,34.9087,31.9994],[0.061877,36.1357,33.5149],[0.086856,37.3871,35.0],[0.128426,38.9841,36.7496],[0.185187,40.3257,38.3442],[0.341919,42.4378,40.6775],[0.470391,43.9123,42.33],[0.639362,45.1326,43.7111]],[[0.038881,35.0138,32.1052],[0.052089,36.0674,33.443],[0.071939,37.3032,34.8685],[0.102479,38.6157,36.4197],[0.146614,40.0155,38.0545],[0.206462,41.3718,39.6683],[0.293648,42.7688,41.3115],[0.412673,44.0705,42.8356],[0.585336,45.3864,44.3723]]],[[[-40.3034,35.0138,43.8851,0.5965],[-15.6475,35.0138,45.1326,0.8753]],[[-44.0782,32.1052,42.2026,0.5838],[-17.9598,32.1052,43.7111,0.8467]]]],["Exercise","0001","Owlii",[[[0.007812,32.4776,29.6042],[0.015265,34.1883,31.4486],[0.03647,36.4775,33.9064],[0.085229,38.57,36.2413],[0.214888,40.7937,38.7845],[0.571229,43.36,41.7817]],[[0.020163,35.3111,32.4199],[0.024987,36.0639,33.3391],[0.03461,37.023,34.5064],[0.049565,37.976,35.6233],[0.07537,39.1057,36.9044],[0.113365,40.0696,38.0489],[0.267628,41.6053,39.8838],[0.399011,42.8413,41.2658],[0.568551,43.888,42.4633]],[[0.024007,36.2483,33.5728],[0.031224,37.081,34.5881],[0.043489,37.9995,35.6941],[0.063801,38.9639,36.8233],[0.09443,39.8467,37.896],[0.145495,40.7909,39.0343],[0.2321,41.8941,40.3526],[0.366509,43.0532,41.7462],[0.593029,44.5151,43.5155]]],[[[-32.6222,36.2483,43.36,0.5908],[-13.803,36.2483,43.888,0.83]],[[-36.6389,33.5728,41.7817,0.5901],[-16.9438,33.5728,42.4633,0.8013]]]],["Model","0001","Owlii",[[[0.016906,28.7457,25.3609],[0.038142,30.6762,27.6054],[0.095537,33.3603,30.6532],[0.226431,36.3325,34.0517],[0.512957,39.7853,37.9607],[1.035316,43.292,41.9136]],[[0.048115,31.855,28.6377],[0.064365,32.999,30.066],[0.094455,34.3976,31.7947],[0.140892,35.8545,33.6017],[0.205475,37.4851,35.3959],[0.27704,38.6848,36.8023],[0.516886,41.2898,39.7175],[0.693888,43.029,41.6613],[0.911391,44.4988,43.3551]],[[0.057433,32.9806,30.0598],[0.080906,34.2146,31.6515],[0.114658,35.4833,33.2668],[0.161228,36.9255,34.9555],[0.225921,38.4405,36.724],[0.314756,39.9688,38.5156],[0.439934,41.5961,40.3968],[0.604603,43.2129,42.2529],[0.822751,44.8608,44.1633]]],[[[-38.8471,32.9806,43.292,0.6399],[-14.0414,32.9806,44.4988,0.8856]],[[-41.3818,30.0598,41.9136,0.6304],[-17.3408,30.0598,43.3551,0.8563]]]]];
  const byId = id => document.getElementById(id);
  const panel = byId('rd-explorer');
  if (!panel) return;
  const zh = document.documentElement.lang.startsWith('zh');
  const local = (en, cn) => zh ? cn : en;
  const select = byId('rd-frame'), chart = byId('rd-curve'), list = byId('rd-comparisons');
  const codecs = ['G-PCC v23', 'Unicorn', local('My model','我的模型')];
  const colors = ['#355f9b', '#a5481a', '#00695b'];
  const ns = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, parent = chart, text = '') {
    const node = document.createElementNS(ns, tag);
    for (const [k,v] of Object.entries(attrs)) node.setAttribute(k, v);
    node.textContent = text;
    parent.append(node);
    return node;
  }
  const signed = n => n.toFixed(1).replace('-', '−');
  const quality = () => byId('show-luma').checked ? 1 : 0;
  const title = () => quality() ? 'Y-PSNR' : 'YUV-PSNR';
  const points = (p,m) => p[0].toFixed(4) + ' bpp · ' + p[m+1].toFixed(2) + ' dB';
  const frameName = f => f[2] + ' · ' + f[0] + ' ' + f[1];
  frames.forEach((f,i) => select.add(new Option(frameName(f), String(i))));
  const rows = frames.map((f,i) => {
    if (i%4 === 0) {
      const header = document.createElement('div');
      header.className = 'bd-row bd-header';
      header.innerHTML = '<strong>'+f[2]+'</strong><span></span><b>G-PCC</b><b>Unicorn</b>';
      list.append(header);
    }
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'bd-row';
    row.innerHTML = '<span>'+f[0]+'</span><span class="bd-track"><i></i><i></i></span><b></b><b></b>';
    row.addEventListener('click', () => { select.value = String(i); update(); });
    list.append(row);
    return row;
  });
  function draw() {
    const frame = frames[select.selectedIndex], m = quality(), curves = frame[3];
    const w = Math.max(220, Math.floor(chart.clientWidth)), h = 268;
    const left=34, right=w-17, top=31, bottom=h-46;
    chart.replaceChildren();
    chart.setAttribute('viewBox', '0 0 '+w+' '+h);
    chart.setAttribute('aria-label', frameName(frame) + ' · ' + title() + local(' vs. attribute bitrate',' 与属性码率'));
    const all = curves.flat(), rates = all.map(p=>Math.log10(p[0])), scores = all.map(p=>p[m+1]);
    const xmin = Math.min(...rates)-.045, xmax = Math.max(...rates)+.045;
    const ymin = Math.floor(Math.min(...scores)-.65), ymax = Math.ceil(Math.max(...scores)+.65);
    const x = t => left+(right-left)*(Math.log10(t)-xmin)/(xmax-xmin);
    const y = t => bottom-(bottom-top)*(t-ymin)/(ymax-ymin);
    const text = (xx,yy,label,align='middle') => svg('text',{x:xx,y:yy,'text-anchor':align,fill:'#42585c'},chart,label);
    const line = (x1,y1,x2,y2,stroke='#d9e3df') => svg('line',{x1,y1,x2,y2,stroke});
    text(3,16,title()+' (dB)','start');
    const step = Math.ceil((ymax-ymin)/5);
    for(let i = Math.ceil(ymin/step)*step; i<=ymax; i+=step) {
      line(left,y(i),right,y(i));
      text(left-7,y(i)+4,String(i),'end');
    }
    let prev=-100;
    for(let n = Math.floor(xmin); n<=Math.ceil(xmax); n++) {
      for (const k of [1,2,5]) {
        const t=Number((k*10**n).toPrecision(2)), xx=x(t);
        if(xx<left || xx>right || xx-prev<Math.max(33,String(t).length*7.6+5)) continue;
        line(xx,top,xx,bottom);
        text(xx,bottom+17,String(t));
        prev=xx;
      }
    }
    line(left,bottom,right,bottom,'#859f98');
    line(left,top,left,bottom,'#859f98');
    text((left+right)/2,h-5,local('Attribute bpp · log scale','属性码率（bpp，对数刻度）'));
    curves.forEach((curve,k) => {
      const color=colors[k];
      svg('polyline',{points:curve.map(p=>[x(p[0]),y(p[m+1])].join(',')).join(' '),
        stroke:color,'stroke-width':k===2?2.45:1.75,'stroke-dasharray':['6 4','4 3 1 3','none'][k],fill:'none'});
      curve.forEach(p=>{
        const xx=x(p[0]), yy=y(p[m+1]);
        const shape = k===1 ? svg('circle',{cx:xx,cy:yy,r:3.4}) :
          svg('path',{d:'M'+xx+' '+yy+(k?' m0 -4 l4 4 -4 4 -4 -4 Z':' m0 -4.5 l4.3 7.5 h-8.6 Z')});
        shape.setAttribute('class','rd-mark');
        shape.setAttribute('stroke',color);
        shape.setAttribute('stroke-width',1.45);
        shape.setAttribute('fill', k===2 ? color : '#fdfcf8');
        svg('title',{},shape,codecs[k]+' · '+points(p,m));
      });
    });
  }
  function update() {
    const idx=select.selectedIndex, m=quality(), f=frames[idx];
    rows.forEach((row,i)=>{
      row.setAttribute('aria-pressed',String(idx===i));
      row.setAttribute('aria-label',frameName(frames[i])+' · BD-rate · '+frames[i][4][m].map(([n],j)=>codecs[j]+' '+signed(n)+'%').join(', '));
      frames[i][4][m].forEach(([n],j)=>{
        row.querySelectorAll('b')[j].textContent=signed(n);
        row.querySelectorAll('i')[j].style.left=(100+n*100/60)+'%';
      });
    });
    byId('rd-summary').textContent=f[0]+' · '+title()+' · '+local('BD-rate and shared quality range','BD-rate 与共同质量区间');
    byId('rd-values').replaceChildren(...f[4][m].map(([n,lo,hi],k)=>{
      const el=document.createElement('span');
      el.textContent=local('vs. ','相对 ')+codecs[k]+'   '+signed(n)+'%  ·  '+lo.toFixed(2)+'–'+hi.toFixed(2)+' dB';
      return el;
    }));
    const data = byId('rd-numbers');
    data.replaceChildren(...f[3].map((curve,k)=>{
      const col=document.createElement('div'), label=document.createElement('b');
      label.textContent=codecs[k]; col.append(label);
      curve.forEach(p=>{const el=document.createElement('div'); el.textContent=points(p,m); col.append(el)});
      return col;
    }));
    draw();
  }
  byId('rd-toggle').addEventListener('click',e=>{
    const box=byId('rd-numbers');
    box.hidden=!box.hidden;
    e.target.setAttribute('aria-expanded',String(!box.hidden));
    e.target.textContent=box.hidden ? local('Show all 24 measurements','查看 24 个实测点') : local('Hide measurements','收起实测点');
  });
  select.addEventListener('change',update);
  for(const id of ['show-color','show-luma']) byId(id).addEventListener('change',update);
  panel.hidden = false;
  update();
  if (window.ResizeObserver) new ResizeObserver(draw).observe(chart);
  else window.addEventListener('resize',draw);
})();
