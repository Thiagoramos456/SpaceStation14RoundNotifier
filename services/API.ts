// PreRoundLobby = 0,
// InRound = 1,
// PostRound = 2

import Server from '../interfaces/Server';

export async function fetchServerList(): Promise<Server[]> {
  const response = await fetch('https://hub.spacestation14.com/api/servers');
  const data = await response.json();
  return data;
}

export async function fetchServer(address: string): Promise<Server | null> {
  try {
    const response = await fetch(`${address}/status`);
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao buscar servidor:', error);
    return null;
  }
}