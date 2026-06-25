function ServiceCard(props) {
  return (
    <div className="service-card">
      <div className="service-icon">
        {props.icon}
      </div>

      <h3>{props.title}</h3>

      <p>{props.description}</p>

      
      <button
  className="btn btn-outline-primary"
  onClick={() => props.onSelect(props.title)}
>
  Ver proveedores
</button>

 
    </div>
  )
}

export default ServiceCard