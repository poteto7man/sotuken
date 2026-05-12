import Link from "next/link"
export default function Home() {         

    return (
        <main className="flex items-center justify-center min-h-screen">

            <div className="text-center">
                <div className="mb-10 text-3xl">
                    🚙
                </div>
                <h1 className ="text-6xl font-bold">
                    交通ルールクイズ
                </h1>
                <p className="mt-2 text-2xl text-white-300">
                    みんなで作る、安全な街
                </p>
                <p className="mt-1 text-gray-300">
                    自動車・自転車・歩行者の交通ルールを学ぼう！
                </p>
                <Link href="/quiz">
                    <button className="mt-14 px-12 py-4 bg-white text-green-800 rounded-lg shadow-[0_6px_0_rgba(0,0,0,0.2)] hover:bg-blue-300 transition-colors">
                        スタート  ⇒
                    </button>
                </Link>
            </div>

        </main>
    );
}
