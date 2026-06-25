function ProviderCard(props) {
  return (
    <div className="provider-card">
      <h4>{props.name}</h4>
      <p>{props.specialty}</p>
      <p>⭐ {props.rating}</p>

      <button
      
      className="btn btn-success"
  onClick={() => props.onReserve(props.name)}
      
      >
        Reservar
      </button>
    </div>
  )
}












export default ProviderCard