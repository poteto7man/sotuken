"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SentakuPage() {
    const router = useRouter();
    
    const [multiStep, setMultiStep] = useState<'init' | 'choice' | 'input'>('init');
    const [actionType, setActionType] = useState<'create' | 'join' | null>(null);
    const [roomCode, setRoomCode] = useState('');
    const [error, setError] = useState(''); // エラーメッセージ用

    // 決定処理（募集 or 参加）
    const handleFinalize = () => {
        setError('');
        if (roomCode.length !== 3) {
            setError("3桁の数字を入力してください");
            return;
        }

        if (actionType === 'create') {
            // 部屋を募集する場合：localStorageに保存して進む
            localStorage.setItem(`active_room_${roomCode}`, 'true');
            router.push('/maruchi');
        } else {
            // 参加する場合：localStorageに存在するかチェック
            const roomExists = localStorage.getItem(`active_room_${roomCode}`);
            if (roomExists === 'true') {
                router.push('/maruchi');
            } else {
                setError("指定された数字で募集している人が見つかりません");
            }
        }
    };

    // 入力制限（数字のみ3文字まで）
    const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setError('');
        const val = e.target.value.replace(/\D/g, '').slice(0, 3);
        setRoomCode(val);
    };

    // エンターキー押下時の処理
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && roomCode.length === 3) {
            handleFinalize();
        }
    };

    return (
        <div className="h-screen w-screen bg-[#34ac96] flex flex-col items-center justify-center p-4 overflow-hidden relative font-sans text-white antialiased">
            
            {/* 戻るボタン */}
            <div className="absolute top-8 left-8">
                <Link 
                    href="/login"
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-2.5 rounded-2xl transition-all text-white backdrop-blur-md"
                >
                    <Icons.Back />
                    <span className="font-bold">戻る</span>
                </Link>
            </div>

            <div className="w-full max-w-5xl flex flex-col items-center">
                
                {/* ヘッダー */}
                <div className="text-center mb-10">
                    <div className="flex justify-center mb-6">
                        <div className="w-20 h-20 bg-white/10 border border-white/20 rounded-full flex items-center justify-center shadow-inner backdrop-blur-sm text-white">
                            <Icons.CarHeader />
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-3 tracking-tight text-white uppercase italic">
                        交通ルールクイズ
                    </h1>
                    <p className="text-lg md:text-xl opacity-90 text-white font-medium">
                        みんなで作る、安全な街
                    </p>
                </div>

                {/* モード選択カード */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 w-full px-4 text-slate-800">

                    {/* ソロプレイ */}
                    <ModeCard 
                        icon={<Icons.Solo />}
                        title="ソロプレイ"
                        description="自分のペースでクイズに挑戦！交通ルールをしっかり学びましょう"
                    >
                        <Link href="/home" className="w-full max-w-[220px]">
                            <button className="w-full bg-[#004d40] hover:bg-[#003d33] text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all active:scale-95 text-lg">
                                スタート <Icons.ArrowRight />
                            </button>
                        </Link>
                    </ModeCard>

                    {/* マルチプレイ */}
                    <ModeCard 
                        icon={<Icons.Multi />}
                        title="マルチプレイ"
                        description={
                            multiStep === 'input' 
                            ? (actionType === 'create' ? "募集用の3桁の数字を決めてください" : "募集中の3桁の数字を入力してください")
                            : "友達と一緒にクイズで対戦！みんなで楽しく学びましょう"
                        }
                    >
                        {multiStep === 'init' && (
                            <button 
                                onClick={() => setMultiStep('choice')}
                                className="w-full max-w-[220px] bg-[#004d40] hover:bg-[#003d33] text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-3 transition-all active:scale-95 text-lg"
                            >
                                スタート <Icons.ArrowRight />
                            </button>
                        )}

                        {multiStep === 'choice' && (
                            <div className="flex flex-col gap-3 w-full max-w-[260px] animate-in fade-in duration-300">
                                <button 
                                    onClick={() => { setActionType('create'); setMultiStep('input'); }}
                                    className="w-full bg-[#004d40] hover:bg-[#003d33] text-white font-bold py-3.5 rounded-xl shadow-md flex items-center justify-center gap-2 active:scale-95 transition-all"
                                >
                                    <Icons.Recruit /> 部屋を募集する
                                </button>
                                <button 
                                    onClick={() => { setActionType('join'); setMultiStep('input'); }}
                                    className="w-full border-2 border-[#004d40] text-[#004d40] font-bold py-3 rounded-xl hover:bg-[#004d40]/5 flex items-center justify-center gap-2 active:scale-95 transition-all"
                                >
                                    <Icons.Join /> クイズに参加する
                                </button>
                                <button onClick={() => setMultiStep('init')} className="text-xs text-slate-400 font-bold hover:text-slate-600 underline mt-1">キャンセル</button>
                            </div>
                        )}

                        {multiStep === 'input' && (
                            <div className="flex flex-col items-center gap-4 w-full animate-in zoom-in duration-300">
                                <div className="flex flex-col items-center gap-2">
                                    <p className="text-[10px] font-black text-[#004d40] uppercase tracking-widest opacity-60">Enter 3-Digit Code</p>
                                    <input 
                                        type="text"
                                        inputMode="numeric"
                                        value={roomCode}
                                        onChange={handleCodeChange}
                                        onKeyDown={handleKeyDown} // エンターキー対応
                                        placeholder="000"
                                        autoFocus
                                        className="w-32 text-center text-4xl font-black tracking-[0.5em] pl-[0.5em] py-2 bg-transparent border-b-4 border-[#004d40] text-slate-800 outline-none placeholder:text-slate-100"
                                    />
                                </div>

                                {error && <p className="text-red-500 text-[10px] font-bold bg-red-50 px-3 py-1 rounded-full animate-shake">{error}</p>}
                                
                                <div className="flex flex-col gap-2 w-full max-w-[220px]">
                                    <button 
                                        onClick={handleFinalize}
                                        disabled={roomCode.length !== 3}
                                        className={`w-full py-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2 ${
                                            roomCode.length === 3 
                                            ? "bg-[#004d40] text-white active:scale-95 shadow-black/20" 
                                            : "bg-slate-200 text-slate-400 cursor-not-allowed"
                                        }`}
                                    >
                                        {actionType === 'create' ? "募集を開始" : "参加する"}
                                    </button>
                                    <button 
                                        onClick={() => { setMultiStep('choice'); setRoomCode(''); setError(''); }}
                                        className="text-xs text-slate-400 font-bold hover:text-slate-600 underline"
                                    >
                                        戻る
                                    </button>
                                </div>
                            </div>
                        )}
                    </ModeCard>
                </div>
            </div>
        </div>
    );
}

// カード部品
function ModeCard({ icon, title, description, children }: any) {
    return (
        <div className="bg-gray-50 rounded-[40px] p-8 md:p-10 flex flex-col items-center text-center shadow-2xl transition-all font-sans min-h-[400px]">
            <div className="w-20 h-20 bg-[#1e7e6d] rounded-full flex items-center justify-center mb-6 shadow-lg text-white">
                {icon}
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-3">{title}</h2>
            <p className="text-slate-500 leading-relaxed mb-8 text-sm md:text-base font-medium px-4 h-12 flex items-center justify-center italic">
                {description}
            </p>
            <div className="w-full flex flex-col items-center justify-center flex-1">
                {children}
            </div>
        </div>
    );
}

const Icons = {
    Back: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>,
    CarHeader: () => <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" /><circle cx="7" cy="17" r="2" /><circle cx="15" cy="17" r="2" /></svg>,
    Solo: () => <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>,
    Multi: () => <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-3-3.87" /><path d="M9 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>,
    ArrowRight: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>,
    Recruit: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5v14"/></svg>,
    Join: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13.8 12H3"/></svg>,
};