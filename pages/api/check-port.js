export default async function handler(req, res) {
    if (req.method !== "GET") {
      return res.status(405).json({ error: "Only GET requests allowed" });
    }
  
    const { host, port } = req.query;
  
    if (!host || !port) {
      return res.status(400).json({ error: "Missing host or port" });
    }
  
    try {
      const response = await fetch(`https://portchecker.io/api/${encodeURIComponent(host)}/${encodeURIComponent(port)}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
  
      const data = await response.json();
      return res.status(200).json(data);
    } catch (error) {
      console.error("Error fetching port status:", error);
      return res.status(500).json({ error: "Failed to fetch port status" });
    }
  }