import React from "react";

function NotfoundPage() {
    return (
        <div className="flex flex-col items-center justify-center h-screen text-center">
            <h1 className="text-5xl font-bold text-red-600">404</h1>
            <p className="text-lg mt-4">
                Уучлаарай, таны хайсан хуудас олдсонгүй 😢
            </p>
            <a
                href="/"
                className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
                Нүүр хуудас руу буцах
            </a>
        </div>
    );
}

export default NotfoundPage;
