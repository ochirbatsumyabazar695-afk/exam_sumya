export default function Overview() {
  return (
    <div className="bg-[#f5f5f5] text-gray-800 px-10 py-12 space-y-16">

      {/* 01 */}
      <section>
        <h2 className="text-xl font-semibold border-b pb-2">
          <span className="text-orange-500 mr-2">01</span> Системийн тойм
        </h2>

        <div className="bg-black text-white rounded-xl p-6 mt-6">
          <p className="leading-7">
            Та React ашиглан LMS вэб апп хөгжүүлнэ. JSON Server backend ашиглана.
            Role-based auth, CRUD системтэй.
          </p>
        </div>
      </section>

      {/* 02 */}
      <section>
        <h2 className="text-xl font-semibold border-b pb-2">
          <span className="text-orange-500 mr-2">02</span> Функциональ шаардлагууд
        </h2>

        <div className="grid grid-cols-3 gap-5 mt-6">
          {[
            "Нэвтрэлт & Бүртгэл",
            "Хичээлийн удирдлага",
            "Даалгавар",
            "Дүн",
            "Хэрэглэгч",
            "Хайлт",
          ].map((t, i) => (
            <div key={i} className="bg-white p-5 rounded-lg border shadow-sm">
              <h3 className="font-semibold">{t}</h3>
              <p className="text-sm text-gray-500 mt-2">Description...</p>
            </div>
          ))}
        </div>

        <div className="bg-blue-100 text-blue-800 p-4 rounded mt-6">
          Анхааруулга: Архитектур зөв байх нь чухал
        </div>
      </section>

      {/* 03 */}
      <section>
        <h2 className="text-xl font-semibold border-b pb-2">
          <span className="text-orange-500 mr-2">03</span> Роль ба эрхүүд
        </h2>

        <div className="space-y-6 mt-6">
          {["Багш", "Сурагч", "Админ"].map((role, i) => (
            <div key={i} className="bg-white rounded-xl border">
              <div className="p-4 bg-gray-100 font-semibold">{role}</div>
              <div className="p-4 space-y-2 text-sm text-gray-600">
                <p>CRUD эрх</p>
                <p>Хандах эрх</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 04 */}
      <section>
        <h2 className="text-xl font-semibold border-b pb-2">
          <span className="text-orange-500 mr-2">04</span> Route бүтэц
        </h2>

        <div className="space-y-3 mt-6">
          {[
            "/login",
            "/register",
            "/dashboard",
            "/courses",
            "/grades",
          ].map((r) => (
            <div key={r} className="bg-white p-3 rounded border flex justify-between">
              <span className="text-blue-600">{r}</span>
              <span className="text-xs bg-gray-200 px-2 rounded">Бүгд</span>
            </div>
          ))}
        </div>

        <div className="bg-yellow-100 p-4 mt-6 rounded">
          Route guard: login шаардлагатай
        </div>
      </section>

      {/* 05 */}
      <section>
        <h2 className="text-xl font-semibold border-b pb-2">
          <span className="text-orange-500 mr-2">05</span> Технологи
        </h2>

        <div className="grid grid-cols-2 gap-6 mt-6">
          <div className="bg-white p-5 border rounded">
            <h3 className="font-semibold">Заавал</h3>
            <ul className="mt-3 text-sm space-y-1">
              <li>React + Vite</li>
              <li>Router</li>
              <li>Hooks</li>
              <li>JSON Server</li>
            </ul>
          </div>

          <div className="bg-white p-5 border rounded">
            <h3 className="font-semibold">Сонголт</h3>
            <ul className="mt-3 text-sm space-y-1">
              <li>Axios</li>
              <li>Redux</li>
              <li>TypeScript</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 06 */}
      <section>
        <h2 className="text-xl font-semibold border-b pb-2">
          <span className="text-orange-500 mr-2">06</span> Hooks
        </h2>

        <div className="grid grid-cols-4 gap-4 mt-6">
          {[
            "useState",
            "useEffect",
            "useContext",
            "useReducer",
            "useCallback",
            "useMemo",
            "useRef",
            "Custom Hook",
          ].map((h) => (
            <div key={h} className="bg-black text-white p-4 rounded">
              {h}
            </div>
          ))}
        </div>

        <div className="bg-yellow-100 p-4 mt-6 rounded">
          Яагаад hook ашигласан бэ гэдгийг тайлбарлана
        </div>
      </section>

      {/* 07 */}
      <section>
        <h2 className="text-xl font-semibold border-b pb-2">
          <span className="text-orange-500 mr-2">07</span> Үнэлгээ
        </h2>

        <div className="grid grid-cols-5 gap-4 mt-6">
          {[20, 20, 15, 12, 33].map((n) => (
            <div key={n} className="bg-white p-6 rounded border text-center">
              <h1 className="text-2xl text-orange-500">{n}</h1>
            </div>
          ))}
        </div>

        <div className="bg-blue-100 p-4 mt-6 rounded">
          Аман хамгаалалт асуулт орно
        </div>
      </section>

    </div>
  );
}