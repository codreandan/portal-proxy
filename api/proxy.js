export default async function handler(req, res) {
  const key = req.headers["x-proxy-key"];
  if (key !== process.env.PROXY_SECRET) {
    return res.status(403).json({ error: "Unauthorized" });
  }

  const targetUrl = req.query.url;
  if (!targetUrl || !targetUrl.includes("portal.just.ro")) {
    return res.status(400).json({ error: "Invalid URL" });
  }

  try {
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "ro-RO,ro;q=0.9,en;q=0.8",
      },
    });
    const body = await response.text();
    res.setHeader("Content-Type", response.headers.get("content-type") || "text/html");
    return res.status(response.status).send(body);
  } catch (e) {
    return res.status(502).json({ error: e.message });
  }
}
