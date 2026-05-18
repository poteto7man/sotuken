"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function MaruchiPage() {
    const router = useRouter();
    const [playerCount, setPlayerCount] = useState(1);
    const canStart = playerCount >= 2;

    return (
        <div className="h-screen w-screen bg-[#34ac96] flex items-center justify-center p-2 overflow-hidden antialiased text-white">
            <div className="w-full max-w-xl bg-[#247a6b] rounded-[50px] border-[6px] border-white/10 shadow-2xl flex flex-col h-[94vh] max-h-[900px] py-6 px-10 relative">
                <div className="flex items-center justify-between mb-2 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="bg-[#00d050] p-2 rounded-xl shadow-lg"><Icons.Users /></div>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">マルチプレイ募集</h1>
                            <p className="text-xs opacity-80 font-bold">{playerCount} / 4 人参加中</p>
                        </div>
                    </div>
                    <div className="bg-white/10 px-3 py-1.5 rounded-full text-[10px] font-bold border border-white/10">フレンドのみ</div>
                </div>
                <div className="bg-black/15 rounded-xl p-2.5 mb-3 flex items-center gap-3 shadow-inner text-white">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
                    <span className="text-xs font-bold">プレイヤーを募集中...</span>
                </div>
                <div className="flex-1 flex flex-col gap-8 overflow-hidden">
                    <p className="text-[9px] font-black text-white/30 uppercase tracking-widest mb-0.5">Player List</p>
                    <PlayerSlot number={1} name="あなた" isHost={true} isActive={true} />
                    <PlayerSlot number={2} name={playerCount >= 2 ? "ゲスト 2" : "待機中..."} isHost={false} isActive={playerCount >= 2} />
                    <PlayerSlot number={3} name={playerCount >= 3 ? "ゲスト 3" : "待機中..."} isHost={false} isActive={playerCount >= 3} />
                    <PlayerSlot number={4} name={playerCount >= 4 ? "ゲスト 4" : "待機中..."} isHost={false} isActive={playerCount >= 4} />
                </div>
                <button onClick={() => setPlayerCount(prev => (prev < 4 ? prev + 1 : 1))} className="my-2 text-[9px] text-white/20 hover:text-white/40 self-center">[ 開発テスト用：人数を増やす ]</button>
                <div className="flex gap-4 pt-3 border-t border-white/5">
                    <Link href="/sentaku" className="flex-1 text-white"><button className="w-full bg-[#334155]/60 hover:bg-[#334155] py-4 rounded-2xl font-bold flex items-center justify-center gap-2 border border-white/5"><Icons.BackSmall /> 取り消し</button></Link>
                    {canStart ? (
                        <button onClick={() => router.push('/home')} className="flex-1 py-4 rounded-2xl bg-[#064e3b] hover:bg-[#065f46] font-black text-lg shadow-xl active:scale-95 flex items-center justify-center gap-2">決定 <Icons.ArrowRight /></button>
                    ) : (
                        <button disabled className="flex-1 py-4 rounded-2xl bg-black/20 text-white/20 font-black text-sm cursor-not-allowed flex items-center justify-center gap-2"><Icons.Wait /> 参加待機中...</button>
                    )}
                </div>
            </div>
        </div>
    );
}

function PlayerSlot({ number, name, isHost, isActive }: any) {
    return ( <div className={`p-3 rounded-[18px] border-2 transition-all flex items-center gap-4 ${isActive ? "bg-white/10 border-blue-500/50 shadow-md" : "bg-white/5 border-white/5 opacity-30"}`}> <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-black ${isActive ? "bg-blue-600 text-white" : "bg-white/10 text-white/20"}`}>{number}</div> <div className="flex-1"> <div className="flex items-center gap-2"> <span className={`text-lg font-bold ${isActive ? "text-white" : "text-white/40"}`}>{name}</span> {isHost && <span className="bg-orange-500 text-[8px] px-1.5 py-0.5 rounded font-black italic">HOST</span>} </div> {isActive && <p className="text-[9px] text-green-300 font-bold">⚡ 準備完了</p>} </div> {isActive && <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center shadow-lg"><Icons.Check /></div>} </div> );
}

const Icons = {
    Users: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-3-3.87"/><path d="M9 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    BackSmall: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="m15 18-6-6 6-6"/></svg>,
    Check: () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="M20 6 9 17l-5-5"/></svg>,
    Wait: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>,
    ArrowRight: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
};