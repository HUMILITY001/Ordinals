// 97c4acbee2msh5f2de429b45368cp1a34c5jsn1e80efec87c1

const options = {
  method: 'GET',
  headers: {
    'X-RapidAPI-Key': '53236220ecmsh56f984a4897930dp164487jsnd149aae65bff',
    'X-RapidAPI-Host': 'nftpf-api-v0.p.rapidapi.com'  // ← This is correct!
  }
};

export default async function api() {
  const res = await fetch('https://nftpf-api-v0.p.rapidapi.com/projects-v2', options)
  const data = await res.json()
  // console.log(data)
  return data;
}



export async function main() {
  const data = await api();
  const { projects } = data;

  // 🧩 Filter only Bitcoin chain projects (check chain / blockchain field)
  const btcProjects = projects.filter(
    (p) =>
      p.chain?.toLowerCase() === "btc" ||
      p.blockchain?.toLowerCase() === "bitcoin" ||
      p.network?.toLowerCase() === "bitcoin"
  );

  // 🧭 Map only the fields you need
  const clean = btcProjects.map((p) => ({
    name: p.name,
    id: p.stats.id,
    imageBlur: p.imageBlur,
    priceFloor: p.stats.floorInfo.currentFloorNative || null,
    lastChecked: Date.now()
  }));
  return clean;
  // console.log(clean);
}

