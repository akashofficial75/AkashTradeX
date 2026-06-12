fetch('https://query1.finance.yahoo.com/v8/finance/chart/XAU=X?interval=1d&range=5d').then(r=>r.json()).then(r=>console.log(JSON.stringify(r))).catch(console.error);
