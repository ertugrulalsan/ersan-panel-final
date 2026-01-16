"use client";

import React, { useState, useEffect, useRef, memo } from 'react';
import { Zap, DollarSign, Activity, ExternalLink, Newspaper, TrendingUp, BookOpen, Calculator, Calendar, AlertTriangle, Scale, ThumbsUp, ThumbsDown } from 'lucide-react';

// --- BİLEŞEN 1: BAKIR RAKAMI (DARK MODE) ---
const CopperPriceWidget = memo(() => {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (containerRef.current && containerRef.current.innerHTML === "") {
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "symbol": "OANDA:XCUUSD*2204.62+123",
        "width": "100%",
        "colorTheme": "dark",
        "isTransparent": true,
        "locale": "tr"
      });
      containerRef.current.appendChild(script);
    }
  }, []);
  return <div ref={containerRef} className="tradingview-widget-container" />;
});
CopperPriceWidget.displayName = "CopperPriceWidget";

// --- BİLEŞEN 2: DOLAR RAKAMI (DARK MODE) ---
const UsdPriceWidget = memo(() => {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (containerRef.current && containerRef.current.innerHTML === "") {
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "symbol": "FX_IDC:USDTRY",
        "width": "100%",
        "colorTheme": "dark",
        "isTransparent": true,
        "locale": "tr"
      });
      containerRef.current.appendChild(script);
    }
  }, []);
  return <div ref={containerRef} className="tradingview-widget-container" />;
});
UsdPriceWidget.displayName = "UsdPriceWidget";

// --- BİLEŞEN 3: GRAFİK (DARK MODE) ---
const HistoryChartWidget = memo(() => {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (containerRef.current && containerRef.current.innerHTML === "") {
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        "symbol": "OANDA:XCUUSD*2204.62",
        "width": "100%",
        "height": "100%",
        "locale": "tr",
        "dateRange": "3M",
        "colorTheme": "dark",
        "isTransparent": false,
        "autosize": true,
        "largeChartUrl": ""
      });
      containerRef.current.appendChild(script);
    }
  }, []);
  return <div ref={containerRef} className="h-full w-full" />;
});
HistoryChartWidget.displayName = "HistoryChartWidget";

// --- BİLEŞEN 4: SATIN ALMA SİMÜLATÖRÜ ---
const SatinAlmaSimulatoru = () => {
  const [listeFiyati, setListeFiyati] = useState<number>(100);
  const [pesinIskonto, setPesinIskonto] = useState<number>(42.5);
  const [vadeliIskonto, setVadeliIskonto] = useState<number>(38.5);
  const [vadeGun, setVadeGun] = useState<number>(90);
  const [mevduatFaizi, setMevduatFaizi] = useState<number>(4.5);

  const pesinMaliyet = listeFiyati * (1 - pesinIskonto / 100);
  const vadeliMaliyet = listeFiyati * (1 - vadeliIskonto / 100);
  const aySayisi = vadeGun / 30;
  const paraminGelecekDegeri = pesinMaliyet * Math.pow((1 + mevduatFaizi / 100), aySayisi);
  const karZarar = paraminGelecekDegeri - vadeliMaliyet;
  const onerilenIslem = karZarar > 0 ? "VADELİ AL" : "PEŞİN AL";

  return (
    <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl border border-slate-800 relative overflow-hidden group hover:border-blue-500/30 transition-all">
       <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
       <div className="flex items-center space-x-3 mb-6 border-b border-slate-800 pb-4 relative z-10">
          <Scale className="text-blue-400" size={28} />
          <div>
            <h2 className="text-xl font-bold text-white">Satın Alma Karar Destek</h2>
            <p className="text-slate-400 text-xs">Üretici İskontosu vs. Banka Faizi Analizi</p>
          </div>
       </div>
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
          <div className="space-y-4">
             <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-slate-400 text-[10px] font-bold uppercase mb-1">Liste Fiyatı</label><input type="number" value={listeFiyati} onChange={(e) => setListeFiyati(Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white font-bold" /></div>
                <div><label className="block text-slate-400 text-[10px] font-bold uppercase mb-1">Vade (Gün)</label><input type="number" value={vadeGun} onChange={(e) => setVadeGun(Number(e.target.value))} className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-white font-bold" /></div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-emerald-400 text-[10px] font-bold uppercase mb-1">Peşin İskonto (%)</label><input type="number" value={pesinIskonto} onChange={(e) => setPesinIskonto(Number(e.target.value))} className="w-full bg-slate-800 border border-emerald-900/50 rounded p-2 text-emerald-400 font-bold" /></div>
                <div><label className="block text-orange-400 text-[10px] font-bold uppercase mb-1">Vadeli İskonto (%)</label><input type="number" value={vadeliIskonto} onChange={(e) => setVadeliIskonto(Number(e.target.value))} className="w-full bg-slate-800 border border-orange-900/50 rounded p-2 text-orange-400 font-bold" /></div>
             </div>
             <div><label className="block text-blue-400 text-[10px] font-bold uppercase mb-1">Aylık Fırsat Getiriniz (%)</label><input type="number" step="0.1" value={mevduatFaizi} onChange={(e) => setMevduatFaizi(Number(e.target.value))} className="w-full bg-slate-800 border border-blue-900/50 rounded p-2 text-blue-400 font-bold" /><p className="text-[9px] text-slate-500 mt-1">*Paranızı işletirseniz kazanacağınız oran.</p></div>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 flex flex-col justify-between">
             <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-slate-400">Peşin Öderseniz:</span><span className="font-bold text-white">₺{pesinMaliyet.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">Vadeli Öderseniz:</span><span className="font-bold text-white">₺{vadeliMaliyet.toFixed(2)}</span></div>
                <div className="border-t border-slate-700 pt-2 flex justify-between"><span className="text-blue-400">Parayı İşletirseniz:</span><span className="font-bold text-blue-400">₺{paraminGelecekDegeri.toFixed(2)}</span></div>
             </div>
             <div className={`mt-4 p-4 rounded-lg flex items-center justify-between border ${onerilenIslem === "VADELİ AL" ? "bg-emerald-500/10 border-emerald-500/50" : "bg-red-500/10 border-red-500/50"}`}>
                <div><p className="text-[10px] font-bold uppercase opacity-70 mb-1">Öneri</p><h3 className={`text-2xl font-black ${onerilenIslem === "VADELİ AL" ? "text-emerald-400" : "text-red-400"}`}>{onerilenIslem}</h3></div>
                <div className="text-right"><p className="text-[10px] font-bold uppercase opacity-70 mb-1">Kazanç</p><p className={`text-xl font-bold ${onerilenIslem === "VADELİ AL" ? "text-emerald-400" : "text-red-400"}`}>{karZarar > 0 ? "+" : ""}{karZarar.toFixed(2)} TL</p></div>
             </div>
          </div>
       </div>
    </div>
  )
}

// --- BİLEŞEN 5: SATIŞ HESAPLAYICI ---
const SatisHesaplayici = () => {
  const [pesinFiyat, setPesinFiyat] = useState<number>(10000); 
  const [aylikFaiz, setAylikFaiz] = useState<number>(4.5); 

  const hesapla = (gun: number) => {
    const aySayisi = gun / 30;
    const basitTutar = pesinFiyat * (1 + (aylikFaiz * aySayisi) / 100);
    const bilesikTutar = pesinFiyat * Math.pow((1 + aylikFaiz / 100), aySayisi);
    const bilesikOran = ((bilesikTutar - pesinFiyat) / pesinFiyat) * 100;
    const fark = bilesikTutar - basitTutar;
    return { basitTutar, bilesikTutar, bilesikOran: bilesikOran.toFixed(2), fark };
  };

  return (
    <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl border border-slate-800 relative overflow-hidden group hover:border-emerald-500/30 transition-all">
       <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
       <div className="flex items-center space-x-3 mb-6 border-b border-slate-800 pb-4 relative z-10">
          <Calculator className="text-emerald-400" size={28} />
          <div>
            <h2 className="text-xl font-bold text-white">Satış Fiyatı Hesaplayıcı</h2>
            <p className="text-slate-400 text-xs">Müşteriye Verilecek Vadeli Fiyat (Bileşik Faiz)</p>
          </div>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 relative z-10">
          <div className="space-y-6">
              <div>
                 <label className="block text-emerald-400 text-[10px] font-bold uppercase mb-2">Peşin Satış Tutarı (TL)</label>
                 <div className="relative">
                    <span className="absolute left-4 top-3 text-emerald-500 font-bold">₺</span>
                    <input type="number" value={pesinFiyat} onChange={(e) => setPesinFiyat(Number(e.target.value))} className="w-full bg-slate-800 text-white font-bold text-lg py-3 pl-10 pr-4 rounded-xl border border-slate-700 focus:border-emerald-500 focus:outline-none transition-colors" />
                 </div>
              </div>
              <div>
                 <label className="block text-emerald-400 text-[10px] font-bold uppercase mb-2">Aylık Faiz (%)</label>
                 <div className="relative mb-3">
                    <span className="absolute left-4 top-3 text-emerald-500 font-bold">%</span>
                    <input type="number" step="0.01" value={aylikFaiz} onChange={(e) => setAylikFaiz(Number(e.target.value))} className="w-full bg-slate-800 text-white font-bold text-lg py-3 pl-10 pr-4 rounded-xl border border-slate-700 focus:border-emerald-500 focus:outline-none transition-colors" />
                 </div>
                 <div className="grid grid-cols-3 gap-2">
                    <button onClick={() => setAylikFaiz(4.50)} className="bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-400 text-[10px] py-2 px-1 rounded-lg border border-slate-700 group"><span className="font-bold mb-0.5 text-emerald-400 group-hover:text-white">%4.50</span><span>Ticari</span></button>
                    <button onClick={() => setAylikFaiz(5.00)} className="bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-400 text-[10px] py-2 px-1 rounded-lg border border-slate-700 group"><span className="font-bold mb-0.5 text-emerald-400 group-hover:text-white">%5.00</span><span>KMH</span></button>
                    <button onClick={() => setAylikFaiz(5.45)} className="bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-400 text-[10px] py-2 px-1 rounded-lg border border-slate-700 group"><span className="font-bold mb-0.5 text-emerald-400 group-hover:text-white">%5.45</span><span>K.Kartı</span></button>
                 </div>
              </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
             {[30, 60, 90, 120].map((gun) => {
                 const veri = hesapla(gun);
                 return (
                   <div key={gun} className="bg-slate-800 p-3 rounded-xl border border-slate-700 relative hover:border-emerald-500/50 transition-all flex flex-col justify-center group">
                      <div className="flex justify-between items-center mb-1"><span className="flex items-center text-xs text-slate-400 font-bold group-hover:text-white transition-colors"><Calendar size={12} className="mr-1"/> {gun} GÜN</span><span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded font-bold border border-emerald-500/20">%{veri.bilesikOran}</span></div>
                      <div className="text-xl font-bold text-white mb-1">₺{veri.bilesikTutar.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}</div>
                      <div className="flex items-center text-[10px] text-red-400/80 mt-1"><AlertTriangle size={10} className="mr-1 shrink-0"/><span>Risk: -₺{veri.fark.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}</span></div>
                   </div>
                 )
             })}
          </div>
       </div>
    </div>
  );
};

// --- ANA DASHBOARD (DARK EDITION) ---
export default function ErsanDashboard() {
  return (
    <div className="min-h-screen bg-slate-950 p-4 md:p-8 font-sans text-slate-200 selection:bg-emerald-500/30">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between border-b border-slate-800 pb-6">
        <div>
           <h1 className="text-3xl font-bold text-white flex items-center tracking-tight"><TrendingUp className="mr-3 text-emerald-500" />Ersan Elektrik</h1>
           <p className="text-sm text-slate-500 mt-1 ml-1 font-medium">Yönetici Kokpiti <span className="text-slate-700 mx-2">|</span> v3.5 Ultimate</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-2 bg-slate-900 px-4 py-2 rounded-full border border-slate-800 shadow-lg">
           <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
           <span className="text-xs font-bold text-emerald-400">Sistem Online</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-800 flex flex-col items-center hover:border-orange-500/30 transition-all relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <div className="flex items-center space-x-2 mb-4 relative z-10"><div className="bg-orange-500/10 p-2 rounded-lg border border-orange-500/20"><Zap size={24} className="text-orange-500 fill-orange-500" /></div><h3 className="text-slate-300 font-bold uppercase tracking-wider text-sm">LME Bakır (Ton)</h3></div>
            <div className="w-full transform scale-110 mb-2 relative z-10 opacity-90 hover:opacity-100 transition-opacity"><CopperPriceWidget /></div>
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-800 flex flex-col items-center hover:border-emerald-500/30 transition-all relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <div className="flex items-center space-x-2 mb-4 relative z-10"><div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20"><DollarSign size={24} className="text-emerald-500" /></div><h3 className="text-slate-300 font-bold uppercase tracking-wider text-sm">ABD Doları (TL)</h3></div>
            <div className="w-full transform scale-110 mb-2 relative z-10 opacity-90 hover:opacity-100 transition-opacity"><UsdPriceWidget /></div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:h-[500px] mb-8">
         <div className="lg:col-span-2 bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-800 flex flex-col relative overflow-hidden">
            <div className="flex items-center space-x-2 mb-4 border-b border-slate-800 pb-4"><Activity size={20} className="text-blue-500" /><div><h3 className="text-white font-bold uppercase text-sm">Fiyat Trendi (3 Ay)</h3></div></div>
            <div className="flex-1 w-full min-h-[300px] grayscale-[0.2] hover:grayscale-0 transition-all"><HistoryChartWidget /></div>
         </div>
         <div className="bg-slate-900 p-6 rounded-2xl shadow-xl border border-slate-800 flex flex-col h-full relative overflow-hidden">
            <div className="flex items-center space-x-2 mb-4 border-b border-slate-800 pb-4"><BookOpen size={20} className="text-indigo-400" /><div><h3 className="text-white font-bold uppercase text-sm">Hızlı Erişim</h3><p className="text-xs text-slate-500">Piyasa Kaynakları</p></div></div>
            <div className="flex-1 flex flex-col space-y-3 overflow-y-auto pr-1 custom-scrollbar">
               <a href="https://www.bloomberght.com/emtia" target="_blank" className="flex items-center p-4 bg-slate-800 hover:bg-slate-800/80 border border-slate-700 hover:border-blue-500/50 rounded-xl transition-all group cursor-pointer">
                  <div className="bg-blue-500/10 p-2 rounded-lg mr-3"><Newspaper size={18} className="text-blue-500" /></div><div className="flex-1"><span className="block font-bold text-slate-300 group-hover:text-blue-400 transition-colors">Bloomberg HT</span><span className="text-xs text-slate-500">Emtia</span></div><ExternalLink size={16} className="text-slate-600 group-hover:text-blue-500"/>
               </a>
               <a href="https://tr.investing.com/commodities/copper-news" target="_blank" className="flex items-center p-4 bg-slate-800 hover:bg-slate-800/80 border border-slate-700 hover:border-orange-500/50 rounded-xl transition-all group cursor-pointer">
                  <div className="bg-orange-500/10 p-2 rounded-lg mr-3"><Activity size={18} className="text-orange-500" /></div><div className="flex-1"><span className="block font-bold text-slate-300 group-hover:text-orange-400 transition-colors">Investing TR</span><span className="text-xs text-slate-500">Bakır Analiz</span></div><ExternalLink size={16} className="text-slate-600 group-hover:text-orange-500"/>
               </a>
               <a href="https://haber.doviz.com/emtia-haberleri" target="_blank" className="flex items-center p-4 bg-slate-800 hover:bg-slate-800/80 border border-slate-700 hover:border-emerald-500/50 rounded-xl transition-all group cursor-pointer">
                  <div className="bg-emerald-500/10 p-2 rounded-lg mr-3"><DollarSign size={18} className="text-emerald-500" /></div><div className="flex-1"><span className="block font-bold text-slate-300 group-hover:text-emerald-400 transition-colors">Döviz.com</span><span className="text-xs text-slate-500">Haberler</span></div><ExternalLink size={16} className="text-slate-600 group-hover:text-emerald-500"/>
               </a>
               <a href="https://www.tcmb.gov.tr/" target="_blank" className="flex items-center p-4 bg-slate-800 hover:bg-slate-800/80 border border-slate-700 hover:border-red-500/50 rounded-xl transition-all group cursor-pointer mt-auto">
                  <div className="bg-red-500/10 p-2 rounded-lg mr-3"><TrendingUp size={18} className="text-red-500" /></div><div className="flex-1"><span className="block font-bold text-slate-300 group-hover:text-red-400 transition-colors">TCMB</span><span className="text-xs text-slate-500">Kur/Faiz</span></div><ExternalLink size={16} className="text-slate-600 group-hover:text-red-500"/>
               </a>
            </div>
         </div>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
         <SatinAlmaSimulatoru />
         <SatisHesaplayici />
      </div>
    </div>
  );
}