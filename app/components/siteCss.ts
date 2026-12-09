export const css = `
*{box-sizing:border-box}
body{margin:0}
a{color:inherit;text-decoration:none}
.site{font-family:'Hind Siliguri',sans-serif;background:#FBF7FA;color:#2A1E27;min-height:100vh}
.wrap{max-width:1160px;margin:0 auto;padding:0 24px}
.xtop{background:#4A0029;color:#fff;font-size:14px}
.xtopin{display:flex;align-items:center;justify-content:space-between;min-height:40px;gap:12px}
.xann{display:flex;align-items:center;gap:8px;font-weight:500}
.xsoc{display:inline-flex;gap:8px}
.xsb{width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.14);display:inline-flex;align-items:center;justify-content:center;color:#fff}
.xsb:hover{background:#B0006D}
.xtopin .xsoc{display:none}
@media (min-width:700px){.xtopin .xsoc{display:inline-flex}}
.xhdr{position:sticky;top:0;z-index:50;background:#fff;box-shadow:0 2px 14px rgba(61,10,42,.09)}
.xbar{display:flex;align-items:center;justify-content:space-between;height:72px;gap:16px}
.xlogo img{height:42px;width:auto;display:block}
.xnav{display:flex;align-items:center;gap:4px;font-weight:500;font-size:16px}
.xnav a{padding:9px 14px;border-radius:999px}
.xnav a:hover{background:#FBE4F1}
.xnav a.on{background:#B0006D;color:#fff;font-weight:600}
.xsrch{width:44px;height:44px;border-radius:50%;background:#FBE4F1;color:#8A0053;display:inline-flex;align-items:center;justify-content:center}
.xburger{display:none;width:44px;height:44px;border:1px solid #EBDDE6;border-radius:12px;background:#fff;align-items:center;justify-content:center;cursor:pointer}
.xmnav{display:none;position:absolute;left:0;right:0;top:72px;background:#fff;border-top:1px solid #F1E6ED;padding:8px 24px 16px;box-shadow:0 14px 24px rgba(61,10,42,.12)}
.xmnav a{padding:13px 0;border-bottom:1px solid #F1E6ED;font-size:18px;font-weight:500}
.xmnav a:last-child{border-bottom:0}
.xmnav a.on{color:#B0006D;font-weight:700}
@media (max-width:1000px){.xnav{display:none}.xburger{display:flex}.xmnav.open{display:flex;flex-direction:column}}
@media (max-width:520px){.xlogo img{height:34px}.xann{font-size:13px}}
.xhero{position:relative;overflow:hidden;color:#fff;padding:56px 0 130px;background:linear-gradient(115deg,#45002A 0%,#7E0050 55%,#B0006D 100%)}
.xhero .c1{position:absolute;right:-140px;top:-180px;width:520px;height:520px;border-radius:50%;background:rgba(255,255,255,.06)}
.xhero .c2{position:absolute;left:-120px;bottom:-220px;width:420px;height:420px;border-radius:50%;background:rgba(255,255,255,.05)}
.xhgrid{position:relative;display:grid;grid-template-columns:1.35fr 1fr;gap:24px;align-items:center}
.xpill{display:inline-block;padding:7px 18px;border:1px solid rgba(255,255,255,.4);border-radius:999px;background:rgba(255,255,255,.1);font-size:15px;margin-bottom:18px}
.xhero h1{margin:0 0 12px;font-size:46px;line-height:1.3;font-weight:700}
.gold{color:#FFC21A}
.xsub{font-size:19px;margin:0 0 24px;color:#FBE4F1}
.xhs{display:flex;gap:8px;background:#fff;border-radius:14px;padding:8px;max-width:580px;box-shadow:0 12px 30px rgba(0,0,0,.25)}
.xhs input{flex:1;min-width:0;border:0;outline:0;font:inherit;font-size:17px;padding:0 12px;color:#2A1E27;min-height:48px}
.xhs button{border:0;border-radius:10px;background:#B0006D;color:#fff;font:inherit;font-size:17px;font-weight:700;padding:0 28px;cursor:pointer;min-height:48px}
.xart{position:relative;display:flex;flex-direction:column;align-items:center;gap:18px}
.xart .ring{width:250px;height:250px;border-radius:50%;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center}
.xart img{width:150px;height:auto}
.xart p{margin:0;font-size:26px;line-height:1.4;text-align:center;color:#FFC21A;font-weight:600}
@media (max-width:860px){.xhgrid{grid-template-columns:1fr}.xart{display:none}.xhero h1{font-size:31px}.xhero{padding:40px 0 120px}}
.xfeat{position:relative;margin-top:-80px;display:grid;grid-template-columns:repeat(6,1fr);gap:12px}
.xf{background:#fff;border-radius:18px;padding:18px 12px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;box-shadow:0 10px 30px rgba(61,10,42,.13);transition:transform .2s}
@media (hover:hover){.xf:hover{transform:translateY(-4px)}}
.xf .ic{width:56px;height:56px;border-radius:50%;background:#FBE4F1;color:#B0006D;display:flex;align-items:center;justify-content:center}
.xf .t{font-size:18px;font-weight:700}
.xf .d{font-size:12.5px;color:#6B5863;min-height:32px}
.xf .go{width:30px;height:30px;border-radius:50%;background:#F9D7EA;color:#B0006D;display:flex;align-items:center;justify-content:center}
@media (max-width:980px){.xfeat{grid-template-columns:repeat(3,1fr)}}
@media (max-width:560px){.xfeat{grid-template-columns:repeat(2,1fr)}}
.xg2{display:grid;grid-template-columns:1.7fr 1fr;gap:20px;align-items:start}
@media (max-width:900px){.xg2{grid-template-columns:1fr}}
.xph{background:linear-gradient(90deg,#8E0058,#B0006D);color:#fff;padding:14px 20px;border-radius:16px 16px 0 0;display:flex;justify-content:space-between;align-items:center;gap:10px;font-weight:700;font-size:20px}
.xph a{font-size:14px;font-weight:500}
.xpb{background:#fff;border:1px solid #EBDDE6;border-top:0;border-radius:0 0 16px 16px;padding:14px 16px 18px}
.xdl{background:#FBE4F1;color:#8A0053;border-radius:12px;padding:6px 12px;text-align:center;font-size:13px;line-height:1.4}
.xmore{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 26px;border-radius:999px;background:#B0006D;color:#fff;font-weight:700}
.xcard{background:#fff;border:1px solid #EBDDE6;border-radius:16px;padding:18px 20px}
.xcard h3{margin:0 0 10px;font-size:20px;display:flex;align-items:center;gap:8px;color:#8A0053}
.xli{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px solid #F5ECF1;line-height:1.5}
.xli:last-child{border-bottom:0}
.xli i{flex:0 0 8px;height:8px;border-radius:50%;background:#B0006D;margin-top:9px}
.xcv{border-radius:16px;padding:22px;color:#fff;background:linear-gradient(120deg,#6A0043,#B0006D);display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.xcv .big{font-size:21px;font-weight:700;line-height:1.35}
.xgold{display:inline-flex;align-items:center;min-height:42px;padding:0 20px;border-radius:999px;background:#FFC21A;color:#4A0029;font-weight:700;margin-top:6px}
.xstats{display:grid;grid-template-columns:repeat(4,1fr);background:#fff;border:1px solid #EBDDE6;border-radius:18px;padding:20px 8px}
.xstats div{text-align:center;padding:4px 8px;border-right:1px solid #F1E6ED}
.xstats div:last-child{border-right:0}
.xstats b{display:block;font-size:30px;color:#B0006D;line-height:1.2}
.xstats span{font-size:15px;color:#4B3A45}
@media (max-width:560px){.xstats{grid-template-columns:repeat(2,1fr);row-gap:14px}.xstats div:nth-child(2){border-right:0}}
.xchk{display:flex;gap:10px;align-items:flex-start;padding:8px 0}
.xchk .ck{flex:0 0 24px;height:24px;border-radius:50%;background:#B0006D;color:#fff;display:flex;align-items:center;justify-content:center}
.xfoot{background:linear-gradient(180deg,#7A0049,#5A0036);color:#fff;padding:52px 0 0;margin-top:72px}
.xfgrid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.2fr;gap:32px}
@media (max-width:900px){.xfgrid{grid-template-columns:1fr 1fr}}
@media (max-width:520px){.xfgrid{grid-template-columns:1fr}}
.xfbot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:40px;padding-top:18px;padding-bottom:22px;border-top:1px solid rgba(255,255,255,.15);color:#E9BDD6;font-size:14px}
.xfl{display:flex;flex-wrap:wrap;gap:16px}
.fl{display:flex;flex-direction:column;gap:12px;color:#F3D9E8}
.fh{font-weight:700;color:#fff;font-size:18px;margin-bottom:6px}
.ad{min-height:90px;border:1.5px dashed #D9B8CB;border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;color:#6B5863;font-size:14px;text-align:center;padding:8px}
.job{display:flex;align-items:center;gap:16px;background:#fff;border:1px solid #EBDDE6;border-radius:16px;padding:16px 18px;margin-bottom:12px}
.job:hover{border-color:#B0006D}
.lg{flex:0 0 52px;height:52px;border-radius:14px;background:#B0006D;color:#fff;font-weight:700;font-size:22px;display:flex;align-items:center;justify-content:center}
.jm{flex:1;display:flex;flex-direction:column;gap:2px;min-width:0}
.jt{font-size:19px;font-weight:700}
.jo{font-size:15px;color:#6B5863}
.jr{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
@media (max-width:700px){.jr{display:none!important}}
.tg{font-size:13px;font-weight:600;padding:3px 12px;border-radius:999px;background:#FBE4F1;color:#8A0053}
.dl{font-size:13px;color:#8A4B00}
.panel{background:#fff;border:1px solid #EBDDE6;border-radius:18px;padding:24px}
.rw{display:flex;justify-content:space-between;gap:12px;padding:14px 0;border-bottom:1px solid #F1E6ED}
.rw:last-child{border-bottom:0}
.mu{color:#6B5863;font-size:14px;white-space:nowrap}
.sh{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:16px}
.sh h2{margin:0;font-size:26px}
.sh a{color:#B0006D;font-weight:600}
.pagehead{background:linear-gradient(115deg,#45002A,#8E0058);color:#fff;padding:36px 0 64px}
.crumb{font-size:14px;color:#E9BDD6;margin-bottom:10px}
.filters{display:flex;flex-wrap:wrap;gap:10px;background:#fff;border:1px solid #EBDDE6;border-radius:16px;padding:12px;margin-top:-36px;position:relative;box-shadow:0 10px 30px rgba(61,10,42,.12)}
.fi{flex:1 1 180px;min-height:48px;border:1px solid #E0CCD8;border-radius:10px;padding:0 14px;font:inherit;font-size:16px;background:#fff;color:#2A1E27;min-width:0}
.fi:focus{outline:2px solid #B0006D;outline-offset:1px}
.pill{min-height:44px;padding:0 18px;border-radius:999px;border:1px solid #E0CCD8;background:#fff;font:inherit;font-size:15px;cursor:pointer;color:#2A1E27}
.pill.on{background:#B0006D;border-color:#B0006D;color:#fff}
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
