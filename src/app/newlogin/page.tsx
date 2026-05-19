"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NewLoginPage() {
    const router = useRouter();
    const [username, setUsername] = useState(''); // ユーザー名を追加
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        // 1. 入力チェック
        if (!username.trim() || !email.trim() || !password.trim()) {
            setError('すべての項目を入力してください。');
            return;
        }

        try {
            // 2. サーバーのAPI（/api/register）にデータを送信
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password }), // usernameを送信に含める
            });

            const data = await response.json();

            if (response.ok) {
                // 3. 成功処理
                setSuccess('pgAdmin4（データベース）への登録が完了しました！');
                
                // ログイン画面でも使えるようにlocalStorageにも保存
                localStorage.setItem('userAccount', JSON.stringify({ username, email, password }));

                setTimeout(() => {
                    router.push('/login');
                }, 1500);
            } else {
                setError(data.error || '登録に失敗しました。');
            }
        } catch (err) {
            setError('サーバーとの通信に失敗しました。');
        }
    };

    return (
        <div className="min-h-screen bg-[#34ac96] flex items-center justify-center p-4 antialiased text-slate-800 font-sans">
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* --- 左側：アプリ紹介セクション（login/page.tsxと統一） --- */}
                <section className="text-white space-y-8">
                    <div className="flex gap-2">
                        <IconWrapper><Icons.Bike /></IconWrapper>
                        <IconWrapper><Icons.Car /></IconWrapper>
                    </div>
                    <div>
                        <h1 className="text-5xl font-bold mb-2 tracking-tight">交通ルールクイズ</h1>
                        <p className="text-xl opacity-90 text-white/90 font-medium">知識を蓄え、事故のない未来へ</p>
                    </div>
                    <div className="space-y-4">
                        <FeatureCard 
                            icon={<Icons.Alert />} 
                            title="最新法規への対応" 
                            description="2026年改正の青切符制度や、厳罰化された最新の自転車・自動車ルールを網羅しています。" 
                        />
                        <FeatureCard 
                            icon={<Icons.Shield />} 
                            title="反則金シミュレート" 
                            description="クイズを間違えると所持金が減少。実際の違反金を意識したリアルな学習が可能です。" 
                        />
                        <FeatureCard 
                            icon={<Icons.Users />} 
                            title="みんなで競い合う" 
                            description="ソロプレイで自分を磨くのはもちろん、マルチプレイで仲間と知識を競うこともできます。" 
                        />
                    </div>
                </section>

                {/* --- 右側：新規登録フォーム --- */}
                <section className="flex justify-center md:justify-end">
                    <div className="bg-white w-full max-w-[450px] p-8 md:p-10 rounded-[40px] shadow-2xl">
                        <form className="space-y-6 text-gray-600" onSubmit={handleSubmit}>
                            
                            <div className="space-y-1 text-center">
                                <h2 className="text-3xl font-bold text-slate-900">新規登録</h2>
                                <p className="text-sm text-slate-400 font-medium">アカウントを作成してクイズを始めよう</p>
                            </div>

                            {error && <p className="text-red-500 text-sm font-bold text-center animate-bounce">{error}</p>}
                            {success && <p className="text-green-600 text-sm font-bold text-center">{success}</p>}

                            {/* ユーザー名入力（追加） */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold ml-1 text-gray-500">ユーザー名</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><Icons.Users /></div>
                                    <input 
                                        required type="text" value={username} onChange={(e) => setUsername(e.target.value)} 
                                        placeholder="あなたの名前" 
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#34ac96]/20 transition-all text-slate-900" 
                                    />
                                </div>
                            </div>

                            {/* メールアドレス入力 */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold ml-1 text-gray-500">メールアドレス</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><Icons.Mail /></div>
                                    <input 
                                        required type="email" value={email} onChange={(e) => setEmail(e.target.value)} 
                                        placeholder="example@email.com" 
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3.5 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#34ac96]/20 transition-all text-slate-900" 
                                    />
                                </div>
                            </div>

                            {/* パスワード入力 */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold ml-1 text-gray-500">パスワード</label>
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"><Icons.Lock /></div>
                                    <input 
                                        required type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} 
                                        placeholder="パスワードを入力" 
                                        className="w-full bg-gray-50 border border-gray-100 rounded-xl py-3.5 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-[#34ac96]/20 transition-all text-slate-900" 
                                    />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#34ac96] p-1">
                                        {showPassword ? <Icons.EyeOff /> : <Icons.Eye />}
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className="w-full bg-[#004d40] hover:bg-[#003d33] text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-[0.98]">
                                アカウントを作成する ➜
                            </button>

                            <div className="pt-4 text-center">
                                <Link href="/login" className="text-sm text-[#34ac96] font-bold hover:underline">
                                    ログインページへ戻る
                                </Link>
                            </div>
                        </form>
                    </div>
                </section>
            </div>
        </div>
    );
}

// --- コンポーネント・アイコン ---
function IconWrapper({ children }: { children: React.ReactNode }) { return <div className="bg-white/20 p-2 rounded-lg flex items-center justify-center">{children}</div>; }
function FeatureCard({ icon, title, description }: any) { return ( <div className="bg-black/10 border border-white/10 p-5 rounded-3xl flex items-start gap-4 backdrop-blur-sm"> <div className="bg-[#34ac96] p-2.5 rounded-xl shadow-inner flex-shrink-0 text-white">{icon}</div> <div> <h3 className="font-bold text-lg text-white mb-0.5">{title}</h3> <p className="text-sm opacity-80 leading-relaxed text-white font-medium">{description}</p> </div> </div> ); }
const Icons = {
    Bike: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>,
    Car: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><circle cx="15" cy="17" r="2"/></svg>,
    Alert: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    Shield: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    Users: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-3-3.87"/><path d="M9 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    Mail: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><rect width="20" height="16" x="2" y="4" rx="2"/></svg>,
    Lock: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    Eye: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>,
    EyeOff: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>
};