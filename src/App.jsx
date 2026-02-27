import React, { useState } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  useNodesState, 
  useEdgesState,
  MarkerType 
} from 'reactflow';
import 'reactflow/dist/style.css';
import { BookOpen, Share2, Binary, Activity, Calculator, Play, Code, Info } from 'lucide-react';

const data = {
  conceptos: {
    titulo: "Conceptos y Propiedades",
    info: [
      "• Definición: Un árbol es un grafo conexo y acíclico.",
      "• Propiedad 1: Si tiene n nodos, tiene exactamente n-1 aristas.",
      "• Propiedad 2: Existe un único camino entre cualquier par de nodos.",
      "• Diferencia: A diferencia de los grafos generales, los árboles no permiten ciclos ni bucles.",
      "• Clasificación: Binarios, N-arios, AVL (balanceados) y B-Tree."
    ],
    nodes: [
      { id: '1', data: { label: '🌳 Árbol Raíz' }, position: { x: 250, y: 0 }, type: 'input', style: { background: '#10b981', color: 'white' } },
      { id: '2', data: { label: 'Propiedad: Acíclico' }, position: { x: 100, y: 100 } },
      { id: '3', data: { label: 'Propiedad: n-1 aristas' }, position: { x: 400, y: 100 } },
      { id: '4', data: { label: 'Diferencia: El Grafo tiene ciclos' }, position: { x: 250, y: 200 }, style: { border: '2px solid #ef4444' } },
    ],
    edges: [
      { id: 'e1-2', source: '1', target: '2', animated: true },
      { id: 'e1-3', source: '1', target: '3', animated: true },
      { id: 'e2-4', source: '2', target: '4', animated: true },
    ],
    recorridoLogico: ['1', '2', '4', '3']
  },
  recorridos: {
    titulo: "Recorridos y Búsqueda",
    info: [
      "• Preorden: Raíz -> Izq -> Der (Usado para copiar árboles).",
      "• Inorden: Izq -> Raíz -> Der (Usado para obtener datos ordenados).",
      "• Postorden: Izq -> Der -> Raíz (Usado para borrar nodos o evaluar ecuaciones).",
      "• Búsqueda BFS: Explora nivel por nivel usando una cola.",
      "• Búsqueda DFS: Explora hasta el fondo usando una pila.",
      "• Aplicación: Análisis de rutas y organización de sistemas de archivos."
    ],
    nodes: [
      { id: 'R-A', data: { label: 'Raíz (A)' }, position: { x: 250, y: 0 }, style: { background: '#f59e0b', color: 'white' } },
      { id: 'R-B', data: { label: 'Izq (B)' }, position: { x: 150, y: 100 } },
      { id: 'R-C', data: { label: 'Der (C)' }, position: { x: 350, y: 100 } },
      { id: 'R-D', data: { label: 'Hoja (D)' }, position: { x: 100, y: 200 } },
      { id: 'R-E', data: { label: 'Hoja (E)' }, position: { x: 200, y: 200 } },
    ],
    edges: [
      { id: 'er-ab', source: 'R-A', target: 'R-B', animated: true },
      { id: 'er-ac', source: 'R-A', target: 'R-C', animated: true },
      { id: 'er-bd', source: 'R-B', target: 'R-D', animated: true },
      { id: 'er-be', source: 'R-B', target: 'R-E', animated: true },
    ],
    recorridoLogico: ['R-A', 'R-B', 'R-D', 'R-E', 'R-C']
  },
  huffman: {
    titulo: "Codificación de Huffman",
    info: [
      "• Propósito: Compresión de datos sin pérdida.",
      "• Procedimiento: Se asignan códigos cortos a caracteres frecuentes y largos a los menos frecuentes.",
      "• Regla: Izquierda = 0, Derecha = 1.",
      "• Decodificación: Se recorre el árbol desde la raíz siguiendo los bits hasta llegar a una hoja (carácter).",
      "• Aplicación: Formatos ZIP, JPEG y transmisiones de datos."
    ],
    nodes: [
      { id: 'H-root', data: { label: 'Frecuencia: 1.0' }, position: { x: 250, y: 0 } },
      { id: 'H-0', data: { label: '0' }, position: { x: 150, y: 100 }, style: { borderRadius: '50%' } },
      { id: 'H-1', data: { label: 'Letra A (1)' }, position: { x: 350, y: 100 }, style: { background: '#8b5cf6', color: 'white' } },
      { id: 'H-00', data: { label: 'Letra B (00)' }, position: { x: 100, y: 200 }, style: { background: '#8b5cf6', color: 'white' } },
      { id: 'H-01', data: { label: 'Letra C (01)' }, position: { x: 200, y: 200 }, style: { background: '#8b5cf6', color: 'white' } },
    ],
    edges: [
      { id: 'eh-r0', source: 'H-root', target: 'H-0', label: '0', animated: true },
      { id: 'eh-r1', source: 'H-root', target: 'H-1', label: '1', animated: true },
      { id: 'eh-000', source: 'H-0', target: 'H-00', label: '0', animated: true },
      { id: 'eh-001', source: 'H-0', target: 'H-01', label: '1', animated: true },
    ],
    recorridoLogico: ['H-root', 'H-0', 'H-00', 'H-01', 'H-1']
  },
  redes: {
    titulo: "Flujo y Redes de Petri",
    info: [
      "• Flujo Máximo: Determina la capacidad máxima de transporte en una red (Ford-Fulkerson).",
      "• Pareos: Asignación óptima de elementos de dos conjuntos distintos.",
      "• Redes de Petri: Modelan sistemas paralelos mediante Lugares (estados) y Transiciones (eventos).",
      "• Tokens: Las fichas dentro de los lugares indican que una condición se cumple.",
      "• Uso: Automatización industrial y protocolos de comunicación."
    ],
    nodes: [
      { id: 'P1', data: { label: 'Lugar P1' }, position: { x: 100, y: 150 }, style: { borderRadius: '50%', width: 60, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' } },
      { id: 'T1', data: { label: 'Transición' }, position: { x: 250, y: 155 }, style: { background: '#333', color: 'white', width: 80, height: 40 } },
      { id: 'P2', data: { label: 'Lugar P2' }, position: { x: 400, y: 150 }, style: { borderRadius: '50%', width: 60, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' } },
    ],
    edges: [
      { id: 'ep-1', source: 'P1', target: 'T1', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
      { id: 'ep-2', source: 'T1', target: 'P2', animated: true, markerEnd: { type: MarkerType.ArrowClosed } },
    ],
    recorridoLogico: ['P1', 'T1', 'P2']
  }
};

export default function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(data.conceptos.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(data.conceptos.edges);
  const [activeTab, setActiveTab] = useState('conceptos');
  const [isAnimating, setIsAnimating] = useState(false);

  const switchTab = (tab) => {
    setActiveTab(tab);
    setNodes(data[tab].nodes);
    setEdges(data[tab].edges);
    setIsAnimating(false);
  };

  const reproducirRecorrido = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    setNodes((nds) => nds.map(n => ({ ...n, style: { ...n.style, background: n.style?.background?.includes('#10') || n.style?.background?.includes('#f5') || n.style?.background?.includes('#8b') || n.style?.background?.includes('#33') ? n.style.background : '#fff', color: n.style?.color || '#000' } })));

    const sequence = data[activeTab].recorridoLogico;
    sequence.forEach((nodeId, index) => {
      setTimeout(() => {
        setNodes((nds) =>
          nds.map((node) => {
            if (node.id === nodeId) {
              return { ...node, style: { ...node.style, background: '#f59e0b', color: 'white', transition: 'all 0.4s' } };
            }
            return node;
          })
        );
        if (index === sequence.length - 1) setIsAnimating(false);
      }, index * 800);
    });
  };

  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#f1f5f9', display: 'flex', flexDirection: 'column', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      
      <nav style={{ padding: '12px 25px', background: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 100, boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Share2 color="#10b981" size={20} />
            <h2 style={{ margin: 0, fontSize: '1.1rem', color: '#1e293b' }}>Estructuras de Datos Interactivas</h2>
          </div>
          <span style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 'bold', marginLeft: '30px', letterSpacing: '0.5px' }}>
            DESARROLLADO POR: ANGEL RAUL GONZALEZ ARANO
          </span>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button onClick={() => switchTab('conceptos')} style={btnStyle(activeTab === 'conceptos')}><BookOpen size={14}/> Conceptos</button>
          <button onClick={() => switchTab('recorridos')} style={btnStyle(activeTab === 'recorridos')}><Activity size={14}/> Recorridos</button>
          <button onClick={() => switchTab('huffman')} style={btnStyle(activeTab === 'huffman')}><Binary size={14}/> Huffman</button>
          <button onClick={() => switchTab('redes')} style={btnStyle(activeTab === 'redes')}><Calculator size={14}/> Petri</button>
          <button onClick={reproducirRecorrido} disabled={isAnimating} style={{ ...btnStyle(false), backgroundColor: '#1e293b', color: 'white', marginLeft: '10px' }}>
            <Play size={14} fill="white"/> {isAnimating ? 'Animando...' : 'Reproducir'}
          </button>
        </div>
      </nav>

      <div style={{ flexGrow: 1, position: 'relative' }}>
    
        <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 10, width: '320px' }}>
          <div style={{ background: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <Info size={18} color="#10b981" />
              <h3 style={{ margin: 0, color: '#1e293b', fontSize: '1.1rem' }}>{data[activeTab].titulo}</h3>
            </div>
            <div style={{ height: '2px', background: '#10b981', width: '40px', marginBottom: '15px' }}></div>
            {data[activeTab].info.map((line, i) => (
              <p key={i} style={{ fontSize: '0.82rem', color: '#475569', lineHeight: '1.5', margin: '0 0 10px 0' }}>
                {line}
              </p>
            ))}
          </div>
        </div>

        <div style={{ 
          position: 'absolute', bottom: 20, left: 20, zIndex: 10, 
          background: 'rgba(15, 23, 42, 0.9)', color: 'white', 
          padding: '10px 18px', borderRadius: '30px', 
          display: 'flex', alignItems: 'center', gap: '10px',
          fontSize: '0.75rem', backdropFilter: 'blur(8px)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <Code size={14} color="#10b981" />
          <span style={{ letterSpacing: '0.3px' }}>PROGRAMADO POR <b style={{ color: '#10b981' }}>ANGEL RAUL GONZALEZ ARANO</b></span>
        </div>

        <ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} fitView>
          <Background variant="dots" gap={25} size={0.5} color="#94a3b8" />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}

const btnStyle = (active) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  padding: '8px 14px',
  borderRadius: '10px',
  border: 'none',
  cursor: 'pointer',
  backgroundColor: active ? '#10b981' : 'transparent',
  color: active ? 'white' : '#64748b',
  fontWeight: '600',
  fontSize: '0.8rem',
  transition: 'all 0.2s ease',
});