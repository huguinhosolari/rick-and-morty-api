import React from "react";

export default function CharacterCard({ character }) {
    const s = statusBadge(character.status);

    return (
        <article className="card">
            <img className="avatar" src={character.image} alt={character.name} />
            <div className="card-body">
                <h3 className="title">{character.name}</h3>
                <p className="line">
                    <span className={`dot dot-${s.variant}`} />
                    <strong>{character.status}</strong> - {character.species}
                </p>
                <p className="muted small">Última ubicación conocida</p>
                <p className="line">{character.location.name}</p>
            </div>
        </article> 
    );

}

function statusBadge(status) {
    const s = status.toLowerCase();
    if ( s === "alive") return { variant: "green" };
    if ( s === "dead") return { variant: "red" };
    return { variant: "gray" };

}