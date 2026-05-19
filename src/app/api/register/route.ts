import { NextResponse } from 'next/server';
import { Pool } from 'pg';

// --- データベース接続設定 ---
const pool = new Pool({
  user: 'postgres',           // デフォルトのユーザー名
  // DockerコンテナからWindows本体のDBに接続するためのホスト名
  host: 'host.docker.internal', 
  database: 'postgres',       // pgAdminで作成したデータベース名（通常は postgres）
  password: 'soisoi', // ★ここを pgAdmin4 のパスワードに書き換えてください
  port: 5432,                 // PostgreSQLの標準ポート
});

export async function POST(request: Request) {
  try {
    // 1. フロントエンド（newlogin/page.tsx）から送られてきたデータを受け取る
    const { username, email, password } = await request.json();

    // 入力チェック（念のため）
    if (!username || !email || !password) {
      return NextResponse.json({ error: '入力項目が不足しています。' }, { status: 400 });
    }

    // 2. SQL実行：usersテーブルにデータを保存
    // pgAdminで作ったテーブルのカラム名に合わせています
    const query = `
      INSERT INTO users (username, email, password_hash) 
      VALUES ($1, $2, $3) 
      RETURNING *;
    `;
    const values = [username, email, password];

    const result = await pool.query(query, values);

    // ターミナルに成功ログを出す（デバッグ用）
    console.log('DB登録成功:', result.rows[0]);

    // 3. 成功レスポンスを返す
    return NextResponse.json({ 
      message: '登録に成功しました', 
      user: result.rows[0] 
    }, { status: 201 });

  } catch (error: any) {
    // エラー内容をターミナルに詳しく表示
    console.error('データベース接続/実行エラー:', error.message);

    // メールアドレスやユーザー名の重複（PostgreSQLのエラーコード 23505）
    if (error.code === '23505') {
      return NextResponse.json({ 
        error: 'このユーザー名またはメールアドレスは既に登録されています。' 
      }, { status: 400 });
    }

    // その他のエラー
    return NextResponse.json({ 
      error: 'データベース登録に失敗しました。パスワードやテーブル名を確認してください。' 
    }, { status: 500 });
  }
}