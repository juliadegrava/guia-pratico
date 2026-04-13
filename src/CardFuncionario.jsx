
export default function CardFuncionario({ dados }) {
  return (
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', textAlign: 'center', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', width: '250px' }}>
      <img 
        src={dados.foto} 
        alt={`Foto de ${dados.nome}`} 
        style={{ width: '100px', height: '100px', borderRadius: '50%', marginBottom: '15px' }}
      />
      <h3 style={{ color: '#2c3e50', marginBottom: '5px' }}>{dados.nome}</h3>
      <p style={{ color: '#7f8c8d', margin: '0' }}>{dados.cargo}</p>
    </div>
  );
}