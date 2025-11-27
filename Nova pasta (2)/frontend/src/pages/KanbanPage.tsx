import React, { useEffect, useState } from 'react';
import axios from 'axios';

type Status = { id:number, label:string, order:number };
type Card = { id:string, client:string, description:string, quantity:number, current_status:number };

export default function KanbanPage() {
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [cards, setCards] = useState<Card[]>([]);

  useEffect(() => {
    async function load() {
      const s = await axios.get('/api/statuses');
      setStatuses(s.data);
      // demo cards - in real use call /api/cards
      setCards([
        { id:'1', client:'Cliente A', description:'Peça X', quantity:2, current_status:1 },
        { id:'2', client:'Cliente B', description:'Peça Y', quantity:1, current_status:2 }
      ]);
    }
    load();
  }, []);

  return (
    <div style={{ padding:20 }}>
      <h2>MRTBUSMAR - Painel Kanban</h2>
      <div style={{ display:'flex', gap:12 }}>
        {statuses.sort((a,b)=>a.order-b.order).map(status => (
          <div key={status.id} style={{ width:220, minHeight:300, background:'#f0f4f8', padding:8, borderRadius:6 }}>
            <strong>{status.label}</strong>
            <div style={{ marginTop:8 }}>
              {cards.filter(c => c.current_status === status.id).map(c => (
                <div key={c.id} style={{ background:'white', padding:8, marginTop:8, borderRadius:4 }}>
                  <div><strong>{c.client}</strong></div>
                  <div>{c.description}</div>
                  <div>Qtd: {c.quantity}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
