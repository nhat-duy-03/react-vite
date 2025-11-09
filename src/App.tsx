import { useState } from "react";
import Button from "./components/common/button";
import Card from "./components/common/card";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-600 flex flex-col items-center justify-center p-8 space-y-12">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-2xl w-full">
        <h1 className="text-6xl font-black text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
          Level 1 Complete!
        </h1>

        <p className="text-xl text-gray-700 text-center mb-12">
          Bạn đã nắm cấu trúc project React + Vite + TS
        </p>

        <div className="grid grid-cols-1 gap-6 mb-10">
          <Button onClick={() => setCount((c) => c + 1)}>Count: {count}</Button>

          <Button variant="secondary" onClick={() => setCount(0)}>
            Reset về 0
          </Button>

          <Button variant="danger" isLoading={true}>
            Không click được
          </Button>
        </div>

        <div className="text-center text-sm text-gray-500">
          <p>
            Component Button nằm trong{" "}
            <code className="bg-gray-200 px-2 py-1 rounded">
              src/components/
            </code>
          </p>
          <p className="mt-2">
            Bạn đã lên <strong className="text-green-600">LEVEL 2</strong>
          </p>
        </div>
      </div>

      {/* Thêm 3 Card dưới */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <Card
          title="Học React"
          description="Bắt đầu học React từ cơ bản đến nâng cao."
          icon="🚀"
        />
        <Card
          title="TypeScript"
          description="Tìm hiểu TypeScript để code an toàn hơn."
          icon="🛡️"
        />
        <Card
          title="Vite"
          description="Khám phá Vite – bundler nhanh cho dự án hiện đại."
          icon="⚡"
        />
      </div>
    </div>
  );
}

export default App;
