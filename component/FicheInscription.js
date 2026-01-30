const Fiche = (props) => {
  return (
   
    <section>
      <h1>Nom: {props.nom}</h1>
      <h2>Prenoms: {props.prenom}</h2>
      <h3>Genre: {props.genre} </h3>
      <h4>Filière: {props.filiere} </h4>

    </section>
  );
};   
export default Fiche;