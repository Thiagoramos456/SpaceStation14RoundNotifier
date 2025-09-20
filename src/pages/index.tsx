import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { fetchServer, fetchServerList } from '../../services/API';
import Server from '../../interfaces/Server';
import { useEffect, useState } from 'react';

export default function Home() {
  const [servers, setServers] = useState<Server[]>([]);
  const [selectedServers, setSelectedServers] = useState<Server[]>([]);
  const [filter, setFilter] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchServerList();
      setServers(data);
    };

    fetchData();
    setInterval(() => {
      fetchData();
    }, 10000);
  }, []);

  useEffect(() => {
    servers.forEach(server => {
      const serverMatch = selectedServers.find(s => s.address === server.address);
      if (serverMatch && serverMatch?.statusData?.run_level != 1) {
        console.log(serverMatch)
        const audio = new Audio('/alert.wav');
        audio.play().catch(e => console.error('Erro ao tocar áudio:', e));
      }
    });
  }, [servers]);

const registerServer = (server: Server) => {
  setSelectedServers([...selectedServers, server]);
};

const unregisterServer = (server: Server) => {
  setSelectedServers(selectedServers.filter(s => s.address !== server.address));
};

return (
  <div>
    <input type="text" placeholder="Filtrar servidores" value={filter} onChange={e => setFilter(e.target.value)} />
    <ul>
      {servers.filter(server => server.statusData.name.toLowerCase().includes(filter.toLowerCase())).map(server => (
        <li key={server.address}>{server.address} - {server.statusData.name}
          {!selectedServers.some(s => s.address === server.address) ? <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded' onClick={() => registerServer(server)}>Notify</button> : <button className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded' onClick={() => unregisterServer(server)}>Remove</button>}
        </li>
      ))}
    </ul>
  </div>
);
}
