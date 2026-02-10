//Utiliser un conditionnel dans un composant de fonction

function TodaysPlan() {
    let task;
    let apocalypse = true;

    if (apocalypse) {
        task = 'Learn React';
    } else {
        task = 'Relax';
    }

    return (
        <div>
            <h1>Today's Plan</h1>
            //interpolation d'une variable dans JSX (mettre du JavaScript dans du JSX) :
            <p>{task} !</p>
        </div>
    );
}

const  element = <TodaysPlan/>;
ReactDOM.render(element, document.getElementById('root'));