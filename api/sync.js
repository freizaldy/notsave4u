module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const tipe = (req.query.tipe || 'tender').toLowerCase();
  const targetUrl = tipe === 'nontender'
    ? 'https://spse.inaproc.id/cianjurkab/nontender'
    : 'https://spse.inaproc.id/cianjurkab/lelang';

  try {
    const resp = await fetch(targetUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7'
      }
    });

    if (!resp.ok) {
      return res.status(502).json({
        ok: false,
        error: `LPSE menolak koneksi awal (HTTP ${resp.status}). Gunakan auto-sync GitHub/PC Kantor atau Import CSV.`
      });
    }

    const html = await resp.text();
    return res.status(200).json({
      ok: true,
      source: targetUrl,
      syncedAt: new Date().toISOString(),
      bytes: html.length,
      items: []
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: `Gagal menghubungi server LPSE Cianjur (${err.message}).`
    });
  }
};
