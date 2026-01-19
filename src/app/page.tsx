import { getRequestContext } from '@cloudflare/next-on-pages';
import { Service } from './types';

export const runtime = 'edge'; // Cloudflareで動かすために必須の設定
export const dynamic = 'force-dynamic';

export default async function Home() {
  // Cloudflare D1 (DB) にアクセスするための準備
  const db = getRequestContext().env.DB;

  // SQLを実行してサービス一覧を取得
  const { results } = await db.prepare("SELECT * FROM services").all<Service>();

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-blue-600">予約メニュー一覧</h1>
        
        <div className="grid gap-4">
          {results.map((service) => (
            <div key={service.id} className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold">{service.name}</h2>
                <span className="text-sm font-medium px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                  {service.duration_min}分
                </span>
              </div>
              <p className="text-gray-600">{service.description}</p>
              <button className="mt-4 w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                このメニューで予約する
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}