// Écouteur d'événements et gestionnaires d'événements dans un composant

// Vos composants de fonction peuvent inclure des gestionnaires d’événements. 
// Avec les gestionnaires d'événements, nous pouvons exécuter du code en réponse aux interactions avec l'interface, 
// comme un clic.
function Button() {
     function handleClick() {
    alert('Submission Successful.');
  }
    return (
        <div>
            <button id='click' onClick={handleClick}>
                Click me
            </button>
        </div>
    );
}
//Cette fonction affiche une alerte avec le message 'Submission Successful.' quand elle est appelée
 
ReactDOM.render(<Button />, document.getElementById('root'));
