export const css = `
*{box-sizing:border-box}
body{margin:0}
a{color:inherit;text-decoration:none}
.site{font-family:'Hind Siliguri',sans-serif;background:#FBF7FA;color:#2A1E27;min-height:100vh}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.hdr{background:#fff;border-bottom:1px solid #EBDDE6;position:relative}
.hbar{display:flex;align-items:center;justify-content:space-between;height:84px}
.logo{display:flex;align-items:center;gap:12px}
.logo span{font-size:26px;font-weight:700;letter-spacing:-0.5px;color:#B0006D}
.nav{display:flex;align-items:center;gap:26px;font-weight:500;font-size:17px}
.nav a:hover{color:#B0006D}
.navcta{background:#B0006D;color:#fff;padding:9px 18px;border-radius:10px;font-weight:600}
.navcta:hover{color:#fff!important;background:#8A0053}
.burger{display:none;width:52px;height:52px;border:1px solid #EBDDE6;border-radius:12px;background:#fff;align-items:center;justify-content:center;cursor:pointer}
.mnav{display:none;position:absolute;left:0;right:0;top:84px;background:#fff;border-bottom:1px solid #EBDDE6;padding:8px 24px 16px;z-index:20;box-shadow:0 12px 24px rgba(61,10,42,.1)}
.mnav a{padding:14px 0;border-bottom:1px solid #F1E6ED;font-size:18px;font-weight:500}
.mnav a:last-child{border-bottom:0}.mnav a.cta{color:#B0006D;font-weight:700}
@media (max-width:800px){.nav{display:none}.burger{display:flex}.mnav.open{display:flex;flex-direction:column}.h1{font-size:32px!important}.srch{flex-direction:column}.two{grid-template-columns:1fr!important}.jr{display:none!important}}
.ad{min-height:90px;border:1.5px dashed #D9B8CB;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;color:#6B5863;font-size:14px;text-align:center;padding:8px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px}
.tile{display:flex;flex-direction:column;gap:6px;background:#fff;border-radius:18px;padding:22px;box-shadow:0 10px 30px rgba(61,10,42,.12);transition:transform .2s}
@media (hover:hover){.tile:hover{transform:translateY(-4px)}}
.ico{width:52px;height:52px;border-radius:14px;background:#FBE4F1;color:#B0006D;display:flex;align-items:center;justify-content:center;margin-bottom:6px}
.tt{font-size:19px;font-weight:700}
.td{font-size:14px;color:#6B5863}
.job{display:flex;align-items:center;gap:16px;background:#fff;border:1px solid #EBDDE6;border-radius:16px;padding:18px 20px;margin-bottom:12px}
.job:hover{border-color:#B0006D}
.lg{flex:0 0 52px;height:52px;border-radius:14px;background:#B0006D;color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center}
.jm{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}
.jt{font-size:19px;font-weight:700}
.jo{font-size:15px;color:#6B5863}
.jr{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.tg{font-size:13px;font-weight:600;padding:3px 12px;border-radius:999px;background:#FBE4F1;color:#8A0053}
.dl{font-size:13px;color:#8A4B00}
.panel{background:#fff;border:1px solid #EBDDE6;border-radius:18px;padding:24px}
.rw{display:flex;justify-content:space-between;gap:12px;padding:14px 0;border-bottom:1px solid #F1E6ED}
.rw:last-child{border-bottom:0}
.mu{color:#6B5863;font-size:14px;white-space:nowrap}
.sh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:16px}
.sh h2{margin:0;font-size:26px}
.sh a{color:#B0006D;font-weight:600}
.pagehead{background:#4A0029;color:#fff;padding:36px 0 64px}
.crumb{font-size:14px;color:#E9BDD6;margin-bottom:10px}
.filters{display:flex;flex-wrap:wrap;gap:10px;background:#fff;border:1px solid #EBDDE6;border-radius:16px;padding:12px;margin-top:-36px;position:relative;box-shadow:0 10px 30px rgba(61,10,42,.12)}
.fi{flex:1 1 180px;min-height:48px;border:1px solid #E0CCD8;border-radius:10px;padding:0 14px;font:inherit;font-size:16px;background:#fff;color:#2A1E27;min-width:0}
.fi:focus{outline:2px solid #B0006D;outline-offset:1px}
.pill{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #E0CCD8;background:#fff;font:inherit;font-size:15px;cursor:pointer;color:#2A1E27}
.pill.on{background:#B0006D;border-color:#B0006D;color:#fff}
.fl{display:flex;flex-direction:column;gap:12px;color:#F3D9E8}
.fh{font-weight:700;color:#fff;font-size:18px;margin-bottom:6px}
.cgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}
.scard{background:#fff;border:1px solid #EBDDE6;border-radius:18px;padding:26px;display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.scard h3{margin:0;font-size:21px;color:#B0006D}
.scard p{margin:0;color:#5B4A55;line-height:1.65}
.price{font-weight:700;font-size:18px}
.btnp{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 28px;background:#B0006D;color:#fff;border-radius:12px;font-weight:700;font-size:17px}
.btnp:hover{background:#8A0053}
.btno{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 28px;border:1.5px solid #B0006D;color:#B0006D;border-radius:12px;font-weight:700;font-size:17px;background:#fff}
.prose h2{font-size:22px;margin:28px 0 8px}
.prose p,.prose li{line-height:1.85;color:#3D2E38;font-size:17px;margin:0 0 10px}
.step{display:flex;gap:14px;align-items:flex-start;margin-bottom:16px}
.num{flex:0 0 40px;height:40px;border-radius:50%;background:#B0006D;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700}
.soon{display:inline-block;font-size:13px;padding:3px 10px;border-radius:999px;background:#F3EDF1;color:#6B5863}
`;
