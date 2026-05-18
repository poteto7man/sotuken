"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Home() {
    const [selected, setSelected] = useState('jitensya');

    return (
        <main className="flex items-center justify-center min-h-screen bg-[#34ac96] p-4 text-white overflow-hidden relative">
            
            {/* 追加：戻るボタン（sentaku/page.tsxのデザインを継承） */}
            <div className="absolute top-8 left-8">
                <Link 
                    href="/sentaku"
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2.5 rounded-2xl transition-all text-white backdrop-blur-md"
                >
                    <Icons.Back />
                    <span className="font-bold">戻る</span>
                </Link>
            </div>

            <div className="flex flex-col items-center w-full max-w-4xl">
                <div className="text-center mb-24 animate-in fade-in zoom-in duration-700">
                    <div className="flex justify-center mb-10">
                        <div className="w-32 h-32 bg-white/10 border-2 border-white/20 rounded-[40px] flex items-center justify-center shadow-2xl backdrop-blur-md">
                            {selected === 'jidousya' && <Icons.CarLarge />}
                            {selected === 'jitensya' && <Icons.BikeLarge />}
                            {selected === 'hokousya' && <Icons.WalkLarge />}
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter drop-shadow-lg text-white">交通ルールクイズ</h1>
                    <p className="text-xl md:text-2xl font-bold opacity-95 mb-2 text-white">みんなで作る、安全な街</p>
                    <p className="text-sm md:text-lg opacity-80 font-medium text-white">自動車・自転車・歩行者の交通ルールを学びましょう</p>
                    <div className="mt-14">
                        <Link href={`/${selected}`}>
                            <button className="px-14 py-5 text-xl font-black bg-white text-[#34ac96] rounded-2xl hover:scale-105 transition-all shadow-xl flex items-center gap-3 mx-auto active:scale-95">
                                スタート →
                            </button>
                        </Link>
                    </div>
                </div>
                <div className="flex gap-16 md:gap-24 items-end animate-in slide-in-from-bottom-10 duration-1000">
                    <MenuTab label="自動車" icon={<Icons.CarSmall />} active={selected === 'jidousya'} onClick={() => setSelected('jidousya')} />
                    <MenuTab label="自転車" icon={<Icons.BikeSmall />} active={selected === 'jitensya'} onClick={() => setSelected('jitensya')} />
                    <MenuTab label="歩行者" icon={<Icons.WalkSmall />} active={selected === 'hokousya'} onClick={() => setSelected('hokousya')} />
                </div>
            </div>
        </main>
    );
}

function MenuTab({ label, icon, active, onClick }: any) {
    return ( 
        <button onClick={onClick} className={`flex flex-col items-center gap-3 transition-all duration-300 ${active ? 'scale-125 opacity-100' : 'opacity-40 hover:opacity-70'}`}> 
            <div className={active ? 'text-white' : 'text-white/80'}>{icon}</div> 
            <span className="text-xs md:text-sm font-black tracking-widest text-white">{label}</span> 
            {active && <div className="w-1.5 h-1.5 bg-white rounded-full mt-1"></div>} 
        </button> 
    );
}

const Icons = {
    // 追加：戻るアイコン
    Back: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>,
    
    CarLarge: () => <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3H5l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="15" cy="17" r="2"/></svg>,
    BikeLarge: () => <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>,
    WalkLarge: () => <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="5" r="3"/><path d="m9 20 3-6 3 6M12 8v6"/></svg>,
    CarSmall: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9H5l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="15" cy="17" r="2"/></svg>,
    BikeSmall: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>,
    WalkSmall: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="5" r="3"/><path d="M9 22V12h6v10"/></svg>
};