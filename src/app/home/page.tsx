import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-[#34ac96]">
      <div className="text-center">
        <div className="mb-10 text-3xl">
          🚙
        </div>

        <h1 className="text-6xl font-bold">
          交通ルールクイズ
        </h1>

        <p className="mt-2 text-2xl text-white-300">
          みんなで作る、安全な街
        </p>

        <p className="mt-1 text-gray-300">
          自動車・自転車・歩行者の交通ルールを学ぼう！
        </p>

        <Link href="/quiz">
          <Button
            className="mt-14 px-12 py-6 text-lg bg-white text-green-800 hover:bg-blue-300"
          >
            スタート ⇒
          </Button>
        </Link>
      </div>
    </main>
  )
}