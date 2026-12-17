"use client";

import { useEffect, useState } from "react";

const weatherNames: Record<number, string> = {
  0: "Нарлаг",
  1: "Үүл багатай",
  2: "Үүлэрхэг",
  3: "Бүдэг",
  45: "Манантай",
  48: "Мөстлөг манантай",
  51: "Жижиг бороо",
  61: "Бороотой",
  71: "Цасан",
  80: "Салаа бороо",
  95: "Аянгатай бороо",
};

export default function EcoBroadcast() {
  const [temperature, setTemperature] = useState<number | null>(null);
  const [weatherCode, setWeatherCode] = useState<number | null>(null);
  const [pm25, setPm25] = useState<number | null>(null);
  const [items, setItems] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const weatherUrl =
      "https://api.open-meteo.com/v1/forecast?latitude=47.8864&longitude=106.9057&current=temperature_2m,weather_code&timezone=Asia%2FUlaanbaatar";
    const airUrl =
      "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=47.8864&longitude=106.9057&current=pm2_5&timezone=Asia%2FUlaanbaatar";

    Promise.all([fetch(weatherUrl), fetch(airUrl)])
      .then(async ([weatherResponse, airResponse]) => {
        if (!weatherResponse.ok || !airResponse.ok) throw new Error("Weather data unavailable");
        const [weather, air] = await Promise.all([weatherResponse.json(), airResponse.json()]);
        setTemperature(Math.round(weather.current?.temperature_2m));
        setWeatherCode(weather.current?.weather_code ?? null);
        setPm25(Math.round(air.current?.pm2_5 ?? 0));
      })
      .catch(() => {
        setTemperature(null);
        setPm25(null);
      })
      .finally(() => setLoaded(true));
  }, []);

  const pm25Status = pm25 === null ? "Мэдээлэл алга" : pm25 <= 35 ? "Сайн" : pm25 <= 55 ? "Анхааруулга" : "Хүнд";

  return (
    <section className="eco-broadcast page-width section-pad" id="broadcast">
      <div className="dashboard-heading">
        <div>
          <p className="eyebrow"><span /> ӨДӨР ТУТМЫН МЭДЭЭ</p>
          <h2>Өнөөдрийн Улаанбаатар,<br /><em>манай жижиг сорил.</em></h2>
        </div>
        <span className="data-badge">ШУУД МЭДЭЭ · УЛААНБААТАР</span>
      </div>

      <div className="dashboard-grid">
        <article className="planet-card planet-temperature">
          <span className="planet-card-label">АГААРЫН ТЕМПЕРАТУР</span>
          <strong>{loaded ? (temperature === null ? "—" : `${temperature}°`) : "…"}<small> C</small></strong>
          <p>{weatherCode === null ? "Цаг агаарын мэдээлэл ачаалж байна" : weatherNames[weatherCode] ?? "Өнөөдрийн цаг агаар"}</p>
        </article>

        <article className="planet-card planet-carbon">
          <span className="planet-card-label">АГААРЫН БОХИРДОЛ · PM2.5</span>
          <strong>{loaded ? (pm25 === null ? "—" : pm25) : "…"}<small> μg/m³</small></strong>
          <p>{loaded ? pm25Status : "Агаарын мэдээлэл ачаалж байна"}</p>
        </article>

        <article className="planet-note plastic-challenge">
          <div className="note-heading"><span aria-hidden="true">◆</span> 7 ХОНОГИЙН ХУВАНЦАР СОРИЛ</div>
          <p>Өнөөдөр хэдэн удаагийн хуванцар хэрэглэснээ тэмдэглээд үзээрэй. Маргааш нэгээр цөөлж чадах уу?</p>
          <div className="plastic-counter" aria-label="7 хоногт хэрэглэсэн хуванцар зүйлс">
            <button type="button" aria-label="Хуванцар ашигласан тоог бууруулах" onClick={() => setItems((value) => Math.max(0, value - 1))}>−</button>
            <strong>{items}</strong>
            <button type="button" aria-label="Хуванцар ашигласан тоог нэмэх" onClick={() => setItems((value) => value + 1)}>+</button>
          </div>
          <p className="source-note">Зорилго: нэг удаагийн хуванцар хэрэглээг багасгах.</p>
        </article>
      </div>

      <p className="broadcast-source">Цаг агаар, агаарын чанарын тоо Open-Meteo-оос ирдэг. Харин сорилын тоог чи өөрөө тэмдэглэнэ.</p>
    </section>
  );
}
