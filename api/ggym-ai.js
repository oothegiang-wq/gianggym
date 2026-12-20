export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: "Thiếu GEMINI_API_KEY trên Vercel" });

  const { prompt = "", mode = "hypertrophy", place = "gym" } = req.body || {};
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `Bạn là HLV gym GGym. Chế độ: ${mode}, Địa điểm: ${place}. Trả lời ngắn gọn, khoa học bằng tiếng Việt: ${prompt}`
          }]
        }]
      })
    }
  );
  const data = await r.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Không có phản hồi.";
  return res.status(200).json({ reply });
}
