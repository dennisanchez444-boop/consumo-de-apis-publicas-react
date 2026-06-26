function PersonajeCard({ personaje }) {
    return (
        <div className="card">
            <img
                src={personaje.image}
                alt={personaje.name}
            />

            <h2>{personaje.name}</h2>

            <p>
                <strong>Especie:</strong> {personaje.species}
            </p>

            <p>
                <strong>Estado:</strong> {personaje.status}
            </p>

            <p>
                <strong>Género:</strong> {personaje.gender}
            </p>
        </div>
    );
}

export default PersonajeCard;